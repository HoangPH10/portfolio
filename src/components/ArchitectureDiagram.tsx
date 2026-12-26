import React, { useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { Edges, delay, pillClass } from './Graph';

type Box = {
  name: string;
  does?: string;
  kind: 'main' | 'agent' | 'system';
  /** Label on the line leading into this box */
  via?: string;
};

export type Diagram = {
  title: string;
  /** Boxes run top to bottom, then split into one column per branch. Branches have the same length. */
  steps: Box[];
  branches?: Box[][];
  /** Requests a visitor can follow. Without routes the whole diagram lights up. */
  routes?: Array<{
    label: string;
    result: string;
    /** Branches this request goes through */
    branches: number[];
    /** Index of the last step reached, when the request stops before the branches */
    lastStep?: number;
  }>;
  caption: string;
};

const STEP = 0.5;
const LINE = 0.35;
/** Line into row `row` starts here; the row's boxes light up when the line arrives */
const lineStart = (row: number) => 0.2 + (row - 1) * STEP;

const activeStyles = {
  main: 'border-signal-2/60 bg-purple-500/20 text-heading',
  agent: 'border-signal bg-blue-600 text-white',
  system: 'border-signal bg-blue-500/20 text-heading',
};

function Node({ box, row, active }: { box: Box; row: number; active: boolean }) {
  return (
    <div
      className={`flex h-full flex-col justify-center rounded-lg border px-2 py-3 text-center sm:px-4 ${
        active ? `trace-node ${activeStyles[box.kind]}` : 'border-line bg-node text-subtle'
      }`}
      style={active ? delay(row === 0 ? 0 : lineStart(row) + LINE) : undefined}
    >
      <p className="text-sm font-semibold sm:text-base">{box.name}</p>
      {box.does && <p className="mt-1 text-xs sm:text-sm">{box.does}</p>}
    </div>
  );
}

/** An architecture diagram that lights up along the path a request takes, once it is on screen. */
export function ArchitectureDiagram({ title, steps, branches = [], routes, caption }: Diagram) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const [selected, setSelected] = useState(0);
  const [run, setRun] = useState(0);

  const route = routes?.[selected];
  const lastStep = route?.lastStep ?? steps.length - 1;
  const activeBranches = seen ? (route ? route.branches : branches.map((_, index) => index)) : [];
  const levels = branches[0]?.map((_, level) => branches.map((branch) => branch[level])) ?? [];
  const lastRow = activeBranches.length > 0 ? steps.length + levels.length - 1 : lastStep;
  const stepActive = (index: number) => seen && index <= lastStep;

  const play = (index: number) => {
    setSelected(index);
    setRun(run + 1);
  };

  return (
    <figure className="flex w-full flex-col self-start rounded-xl border border-signal/40 bg-well p-4 sm:p-6">
      <p className="mb-3 font-semibold text-heading">{title}</p>
      <div className="flex flex-wrap gap-2">
        {routes ? (
          routes.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={index === selected}
              onClick={() => play(index)}
              className={pillClass}
            >
              {label}
            </button>
          ))
        ) : (
          <button type="button" onClick={() => play(0)} className={`${pillClass} motion-reduce:hidden`}>
            <RotateCcw aria-hidden="true" className="size-3.5" /> Play again
          </button>
        )}
      </div>

      {/* The key restarts the animation */}
      <div key={run} ref={ref} className="mt-6">
        {steps.map((box, index) => (
          <React.Fragment key={index}>
            {index > 0 && (
              <Edges
                count={1}
                active={stepActive(index) ? [0] : []}
                start={lineStart(index)}
                label={box.via}
                className={box.via ? 'h-14' : 'h-8'}
              />
            )}
            <div className="mx-auto max-w-72">
              <Node box={box} row={index} active={stepActive(index)} />
            </div>
          </React.Fragment>
        ))}
        {/* Columns use padding, not a gap, so the curves end at their centers */}
        <div className="-mx-1 sm:-mx-2">
          {levels.map((boxes, level) => {
            const row = steps.length + level;
            return (
              <React.Fragment key={level}>
                {level === 0 ? (
                  <Edges
                    count={boxes.length}
                    active={activeBranches}
                    start={lineStart(row)}
                    label={boxes[0].via}
                    className="h-16"
                  />
                ) : (
                  <div className="grid grid-cols-2">
                    {boxes.map((_, column) => (
                      <Edges
                        key={column}
                        count={1}
                        active={activeBranches.includes(column) ? [0] : []}
                        start={lineStart(row)}
                        className="h-8"
                      />
                    ))}
                  </div>
                )}
                <div className="grid grid-cols-2">
                  {boxes.map((box, column) => (
                    <div key={column} className="px-1 sm:px-2">
                      <Node box={box} row={row} active={activeBranches.includes(column)} />
                    </div>
                  ))}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {route && (
        <div
          aria-live="polite"
          className="mt-6 flex min-h-20 items-center rounded-lg border border-signal-2/50 bg-purple-500/15 px-4 py-3"
        >
          {seen && (
            <p key={run} className="trace-answer leading-relaxed text-strong" style={delay(lineStart(lastRow) + 0.7)}>
              {route.result}
            </p>
          )}
        </div>
      )}
      <figcaption className="mt-4 text-sm text-subtle">{caption}</figcaption>
    </figure>
  );
}
