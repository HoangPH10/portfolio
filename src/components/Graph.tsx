import React from 'react';

/** Start time of a .trace-* animation (see globals.css) */
export const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as React.CSSProperties;

const svgClass = 'absolute inset-0 size-full fill-none';

/**
 * Curves from one centered node to `count` equal columns below it, or from the columns back to one node with `flip`.
 * With a count of 1 it is a straight line. `active` lists the columns whose line lights up.
 */
export function Edges({
  count,
  active,
  start,
  flip,
  label,
  className = 'h-12',
}: {
  count: number;
  active: number[];
  start: number;
  flip?: boolean;
  label?: string;
  className?: string;
}) {
  const columns = Array.from({ length: count }, (_, column) => ((column + 0.5) / count) * 100);
  const path = (x: number) => (flip ? `M${x} 0C${x} 60 50 40 50 100` : `M50 0C50 60 ${x} 40 ${x} 100`);
  return (
    <div className={`relative ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={`${svgClass} stroke-line`}
      >
        {columns.map((x) => (
          <path key={x} d={path(x)} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {active.length > 0 && (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`${svgClass} trace-line ${flip ? 'stroke-signal-2' : 'stroke-signal'}`}
          strokeWidth="3"
          style={delay(start)}
        >
          {active.map((column) => (
            <path key={column} d={path(columns[column])} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
      )}
      {label &&
        columns.map((x) => (
          <span
            key={x}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-page px-2 py-0.5 text-xs whitespace-nowrap text-body"
            style={{ left: `${(50 + x) / 2}%` }}
          >
            {label}
          </span>
        ))}
    </div>
  );
}

export const pillClass =
  'inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-node px-3 py-1.5 text-left text-sm text-body transition-colors hover:border-signal hover:text-heading aria-pressed:border-signal aria-pressed:bg-blue-500/20 aria-pressed:text-link';
