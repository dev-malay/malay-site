import { useCallback, useEffect, useState } from 'react';
import { GITHUB_USERNAME } from '@/constants/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  ContributionGrid,
  type ContributionDay,
  type ContributionWeek,
} from '@/components/ui/ContributionGrid';

const CACHE_KEY = 'github-activity-cache-v1';

interface ActivityCache {
  timestamp: number;
  total: number;
  contributions: ContributionDay[];
}

interface ActivityData {
  weeks: ContributionWeek[];
  total: number;
}

function readCache(): ActivityCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActivityCache>;
    if (
      typeof parsed.timestamp !== 'number' ||
      typeof parsed.total !== 'number' ||
      !Array.isArray(parsed.contributions)
    ) {
      return null;
    }
    return parsed as ActivityCache;
  } catch {
    return null;
  }
}

function isContributionDay(value: unknown): value is ContributionDay {
  if (!value || typeof value !== 'object') return false;
  const day = value as Record<string, unknown>;
  return (
    typeof day.date === 'string' &&
    typeof day.count === 'number' &&
    typeof day.level === 'number'
  );
}

function toWeeks(days: ContributionDay[]): ContributionWeek[] {
  if (days.length === 0) return [];
  const weeks: ContributionWeek[] = [];
  let current: ContributionWeek = new Array(7).fill(null);

  for (const day of days) {
    const dayOfWeek = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (dayOfWeek === 0 && current.some(Boolean)) {
      weeks.push(current);
      current = new Array(7).fill(null);
    }
    current[dayOfWeek] = day;
  }
  if (current.some(Boolean)) weeks.push(current);
  return weeks;
}

export function GithubActivitySection() {
  const [data, setData] = useState<ActivityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const cached = readCache();
    const usableCache =
      cached &&
      cached.contributions.length > 0 &&
      cached.contributions.every(isContributionDay)
        ? cached
        : null;

    if (usableCache) {
      setData({
        weeks: toWeeks(usableCache.contributions),
        total: usableCache.total,
      });
      setLoading(false);
    } else {
      setLoading(true);
      setData(null);
    }
    setError(null);

    const load = async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
        );
        if (!res.ok) throw new Error(`github-${res.status}`);
        const json = (await res.json()) as {
          contributions?: unknown;
          total?: { lastYear?: unknown };
        };
        const contributions = Array.isArray(json.contributions)
          ? json.contributions.filter(isContributionDay)
          : [];
        if (contributions.length === 0) throw new Error('empty-activity');

        const total =
          typeof json.total?.lastYear === 'number'
            ? json.total.lastYear
            : contributions.reduce((sum, day) => sum + day.count, 0);

        if (cancelled) return;
        setData({ weeks: toWeeks(contributions), total });
        setError(null);
        setLoading(false);
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              timestamp: Date.now(),
              total,
              contributions,
            } satisfies ActivityCache),
          );
        } catch {
          /* ignore quota errors */
        }
      } catch {
        if (cancelled) return;
        const stale = readCache();
        if (
          stale &&
          stale.contributions.length > 0 &&
          stale.contributions.every(isContributionDay)
        ) {
          setData({
            weeks: toWeeks(stale.contributions),
            total: stale.total,
          });
          setError('live update failed — showing cached data.');
        } else {
          setError("couldn't load GitHub activity.");
        }
        setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [reloadToken]);

  const retry = useCallback(() => setReloadToken((value) => value + 1), []);

  return (
    <section id="github-activity" aria-label="github activity" className="pb-4">
      <SectionHeading className="mb-4">GitHub Activity</SectionHeading>
      <figure>
        {data ? (
          <ContributionGrid weeks={data.weeks} />
        ) : loading ? (
          <div
            className="h-[102px] w-full animate-pulse rounded-md bg-surface"
            aria-label="loading GitHub activity"
          />
        ) : (
          <div className="flex h-[102px] flex-col justify-center gap-2">
            <p className="font-mono text-xs text-faint">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="cursor-pointer self-start font-mono text-xs text-foreground underline decoration-faint underline-offset-4 transition-colors hover:decoration-foreground"
            >
              retry
            </button>
          </div>
        )}
        {data && (
          <figcaption className="mt-2 flex items-center justify-between gap-2 font-mono text-xs text-faint">
            <span>
              {data.total.toLocaleString('en-US')} contributions
              <span className="max-sm:hidden"> in the last year</span>
            </span>
            <span className="flex items-center gap-1">
              Less
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className="size-2 rounded-[2px]"
                  style={{ backgroundColor: `var(--graph-${level})` }}
                />
              ))}
              More
            </span>
          </figcaption>
        )}
        {data && error && (
          <p className="mt-1 font-mono text-[11px] text-faint">{error}</p>
        )}
      </figure>
    </section>
  );
}
