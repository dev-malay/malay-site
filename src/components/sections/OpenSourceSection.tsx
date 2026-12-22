import { useEffect, useMemo, useState } from 'react';
import { GITHUB_USERNAME } from '@/constants/data';
import { SectionHeading } from '@/components/ui/SectionHeading';

const CACHE_KEY = 'oss-contribs-cache-v1';
const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour

type OssStatus = 'open' | 'merged' | 'closed';
type OssKind = 'pr' | 'issue';

interface OssItem {
  id: number | string;
  repo: string;
  title: string;
  number: number;
  kind: OssKind;
  status: OssStatus;
  url: string;
  updatedAt: string;
}

interface OssGroup {
  repo: string;
  items: OssItem[];
}

interface CachePayload {
  timestamp: number;
  items: OssItem[];
}

interface GitHubSearchItem {
  id?: number;
  title?: string;
  number?: number;
  state?: string;
  state_reason?: string | null;
  html_url?: string;
  repository_url?: string;
  updated_at?: string;
  created_at?: string;
  pull_request?: { merged_at?: string | null } | null;
}

function parseRepoFullName(item: GitHubSearchItem): string {
  // Prefer repository_url: https://api.github.com/repos/{owner}/{repo}
  if (typeof item.repository_url === 'string') {
    const parts = item.repository_url.split('/repos/');
    if (parts[1]) return parts[1];
  }
  // Fallback: parse html_url https://github.com/{owner}/{repo}/...
  if (typeof item.html_url === 'string') {
    const match = item.html_url.match(/github\.com\/([^/]+\/[^/]+)/);
    if (match) return match[1];
  }
  return 'unknown/unknown';
}

function toOssItem(item: GitHubSearchItem): OssItem | null {
  const repo = parseRepoFullName(item);
  const owner = repo.split('/')[0]?.toLowerCase();
  // Exclude own repos — mirrors bit2swaz "across repos outside my own"
  if (owner === GITHUB_USERNAME.toLowerCase()) return null;

  const kind: OssKind = item.pull_request ? 'pr' : 'issue';
  const state: string = item.state ?? 'open';

  let status: OssStatus;
  if (state === 'open') {
    status = 'open';
  } else if (kind === 'pr') {
    status = item.pull_request?.merged_at ? 'merged' : 'closed';
  } else {
    // Issues: closed as completed => resolved (✓), closed as not_planned => closed (✕)
    status = item.state_reason === 'not_planned' ? 'closed' : 'merged';
  }

  const number = item.number ?? 0;
  return {
    id: item.id ?? `${repo}#${number}`,
    repo,
    title: item.title ?? '(no title)',
    number,
    kind,
    status,
    url: item.html_url ?? `https://github.com/${repo}`,
    updatedAt: item.updated_at ?? item.created_at ?? '',
  };
}

async function fetchSearch(query: string): Promise<GitHubSearchItem[]> {
  const res = await fetch(
    `https://api.github.com/search/issues?q=${query}&per_page=100`,
    {
      headers: { Accept: 'application/vnd.github+json' },
    },
  );
  if (res.status === 403) {
    throw new Error('rate-limited');
  }
  if (!res.ok) {
    throw new Error(`github-${res.status}`);
  }
  const data: { items?: GitHubSearchItem[] } = await res.json();
  return Array.isArray(data.items) ? data.items : [];
}

function readCache(): CachePayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachePayload;
    if (!parsed?.timestamp || !Array.isArray(parsed.items)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function statusGlyph(status: OssStatus) {
  if (status === 'open') {
    return { char: '○', color: 'text-[#3fb950]', label: 'open' };
  }
  if (status === 'merged') {
    return { char: '✓', color: 'text-[#a371f7]', label: 'merged' };
  }
  return { char: '✕', color: 'text-[#f85149]', label: 'closed' };
}

export function OpenSourceSection() {
  const [items, setItems] = useState<OssItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      // Show fresh cache instantly (stale-while-revalidate)
      const cached = readCache();
      if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
        if (!cancelled) {
          setItems(cached.items);
          setLoading(false);
        }
      }

      try {
        const [prs, issues] = await Promise.all([
          fetchSearch(
            `author%3A${GITHUB_USERNAME}+type%3Apr+-user%3A${GITHUB_USERNAME}`,
          ),
          fetchSearch(
            `author%3A${GITHUB_USERNAME}+type%3Aissue+-user%3A${GITHUB_USERNAME}`,
          ),
        ]);
        const mapped = [...prs, ...issues]
          .map(toOssItem)
          .filter((item): item is OssItem => item !== null)
          // newest activity first
          .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));

        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), items: mapped }),
          );
        } catch {
          /* ignore quota errors */
        }

        if (!cancelled) {
          setItems(mapped);
          setError(null);
          setLoading(false);
        }
      } catch (caught: unknown) {
        if (cancelled) return;
        const message = caught instanceof Error ? caught.message : '';
        // If we have stale cache (even expired), keep showing it
        const stale = readCache();
        if (stale && stale.items.length > 0) {
          setItems(stale.items);
          setError(
            message === 'rate-limited'
              ? 'github rate limit hit — showing cached data.'
              : 'live update failed — showing cached data.',
          );
        } else {
          setError(
            message === 'rate-limited'
              ? 'github rate limit hit. try again in a minute.'
              : "couldn't load contributions right now.",
          );
        }
        setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  const retry = () => {
    setError(null);
    if (items.length === 0) setLoading(true);
    setReloadToken((value) => value + 1);
  };

  const groups: OssGroup[] = useMemo(() => {
    const map = new Map<string, OssItem[]>();
    for (const item of items) {
      if (!map.has(item.repo)) map.set(item.repo, []);
      map.get(item.repo)!.push(item);
    }

    return [...map.entries()]
      .map(([repo, repoItems]) => ({
        repo,
        items: [...repoItems].sort((a, b) => b.number - a.number),
      }))
      // most recently updated repo first
      .sort((a, b) => {
        const aMax = Math.max(
          ...a.items.map((item) => +new Date(item.updatedAt || 0)),
        );
        const bMax = Math.max(
          ...b.items.map((item) => +new Date(item.updatedAt || 0)),
        );
        return bMax - aMax;
      });
  }, [items]);

  return (
    <section
      id="open-source"
      aria-label="open source"
      className="pb-4"
    >
      <SectionHeading className="mb-4">Open Source</SectionHeading>

      {loading && items.length === 0 ? (
        <div className="space-y-5" aria-label="loading">
          {[0, 1].map((group) => (
            <div key={group}>
              <div className="mb-2 h-3 w-32 animate-pulse rounded-sm bg-surface" />
              <div className="space-y-2">
                {[0, 1].map((row) => (
                  <div key={row} className="flex items-center gap-2.5 py-1">
                    <div className="size-3 animate-pulse rounded-sm bg-surface" />
                    <div className="h-3 flex-1 animate-pulse rounded-sm bg-surface" />
                    <div className="h-3 w-16 animate-pulse rounded-sm bg-surface" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : error && items.length === 0 ? (
        <div className="py-1">
          <p className="font-mono text-xs text-faint">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-3 cursor-pointer font-mono text-xs text-foreground underline decoration-faint underline-offset-4 transition-colors hover:decoration-foreground"
          >
            retry
          </button>
        </div>
      ) : groups.length === 0 ? (
        <p className="py-1 font-mono text-xs text-faint">
          no contributions found.
        </p>
      ) : (
        <div className="space-y-5">
          {groups.map((group) => (
            <div key={group.repo}>
              <h3 className="mb-1.5 font-mono text-xs font-normal text-faint">
                {group.repo}
              </h3>
              <div>
                {group.items.map((item) => {
                  const glyph = statusGlyph(item.status);
                  return (
                    <a
                      key={`${item.repo}#${item.number}`}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-baseline gap-2.5 py-1.5 no-underline"
                    >
                      <span
                        className={`w-3 shrink-0 text-center font-mono text-xs ${glyph.color}`}
                        title={glyph.label}
                        aria-label={glyph.label}
                      >
                        {glyph.char}
                      </span>
                      <span className="min-w-0 flex-1 text-sm text-muted transition-colors group-hover:text-foreground">
                        {item.title}
                      </span>
                      <span className="flex shrink-0 items-baseline gap-1.5 font-mono text-xs text-faint">
                        <span className="rounded-sm border border-line px-1 py-px text-[10px] uppercase tracking-wide">
                          {item.kind}
                        </span>
                        <span>#{item.number}</span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {error && items.length > 0 && (
        <p className="mt-3 font-mono text-[11px] text-faint">{error}</p>
      )}

      <div className="mt-5 flex justify-start">
        <a
          href={`https://github.com/search?q=author%3A${GITHUB_USERNAME}+type%3Apr&type=pullrequests`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-faint underline decoration-line underline-offset-4 transition-colors hover:text-foreground hover:decoration-faint"
        >
          view all on github →
        </a>
      </div>
    </section>
  );
}
