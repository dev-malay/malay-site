import { useEffect, useRef, useState } from 'react';

export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export type ContributionWeek = (ContributionDay | null)[];

const COLORS = [
  'var(--graph-0)',
  'var(--graph-1)',
  'var(--graph-2)',
  'var(--graph-3)',
  'var(--graph-4)',
] as const;

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const ALIGN = {
  left: 'translate-x-0',
  center: '-translate-x-1/2',
  right: '-translate-x-full',
} as const;

type Tooltip = {
  text: string;
  x: number;
  y: number;
  align: keyof typeof ALIGN;
};

export function ContributionGrid({ weeks }: { weeks: ContributionWeek[] }) {
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setWidth(node.clientWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const columns =
    width === null ? null : Math.max(1, Math.floor((width + 2) / 12));
  const visible = weeks.slice(-(columns ?? weeks.length));
  const cell =
    width !== null && visible.length === weeks.length
      ? (width + 2) / visible.length
      : 12;
  const size = { width: cell - 2, height: cell - 2 };

  return (
    <div
      ref={containerRef}
      className={`flex w-full justify-end overflow-x-clip ${
        columns === null ? 'invisible' : ''
      }`}
    >
      <div
        ref={innerRef}
        className="relative pt-4"
        onMouseLeave={() => setTooltip(null)}
      >
        {visible.map((week, weekIndex) => {
          const first = week.find(Boolean);
          if (
            !first ||
            new Date(first.date).getUTCDate() > 7 ||
            (visible.length - weekIndex) * cell < 20
          ) {
            return null;
          }
          return (
            <span
              key={`label-${weekIndex}`}
              className="absolute top-0 font-mono text-[10px] leading-none text-faint"
              style={{ left: weekIndex * cell }}
            >
              {MONTHS[new Date(first.date).getUTCMonth()]}
            </span>
          );
        })}
        <div className="flex gap-[2px]">
          {visible.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-[2px]">
              {week.map((day, dayIndex) =>
                day ? (
                  <span
                    key={dayIndex}
                    className="rounded-[2px]"
                    style={{
                      ...size,
                      backgroundColor: COLORS[day.level] ?? COLORS[0],
                    }}
                    onMouseEnter={(event) => {
                      const target = event.currentTarget;
                      const innerWidth = innerRef.current?.offsetWidth ?? 0;
                      const x =
                        target.offsetLeft + target.offsetWidth / 2;
                      const date = new Date(day.date).toLocaleDateString(
                        'en-US',
                        {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          timeZone: 'UTC',
                        },
                      );
                      setTooltip({
                        text:
                          day.count === 0
                            ? `No contributions on ${date}`
                            : `${day.count} contribution${
                                day.count === 1 ? '' : 's'
                              } on ${date}`,
                        x,
                        y: target.offsetTop,
                        align:
                          x < 90
                            ? 'left'
                            : x > innerWidth - 90
                              ? 'right'
                              : 'center',
                      });
                    }}
                  />
                ) : (
                  <span key={dayIndex} style={size} />
                ),
              )}
            </div>
          ))}
        </div>
        {tooltip && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute z-10 -translate-y-full rounded-md bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background ${ALIGN[tooltip.align]}`}
            style={{ left: tooltip.x, top: tooltip.y - 6 }}
          >
            {tooltip.text}
          </span>
        )}
      </div>
    </div>
  );
}
