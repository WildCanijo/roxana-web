import * as React from "react";
import { lg, type Project } from "@/data/content";

/** Full-screen case view: project notes on the left, book pages on the right. */
export function ProjectViewer({
  project,
  index,
  total,
  onClose,
  onStep,
}: {
  project: Project;
  index: number;
  total: number;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}) {
  const scroller = React.useRef<HTMLDivElement>(null);
  const closeBtn = React.useRef<HTMLButtonElement>(null);

  // Lock the page behind, and give focus back to where it was on close.
  React.useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  // Start each project from the top.
  React.useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.id]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      className="fixed inset-0 z-[60] bg-background text-foreground"
    >
      <div ref={scroller} className="h-full overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 bg-background/80 px-4 py-4 backdrop-blur-xl md:px-8">
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            className="mono -ml-3 rounded-full px-3 py-2 uppercase transition hover:bg-muted"
          >
            ← Projects
          </button>
          <span className="mono hidden whitespace-pre md:inline">
            {`( _${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")} )`}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Previous project"
              className="mono rounded-full px-3 py-2 uppercase transition hover:bg-muted md:px-4"
            >
              ← <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Next project"
              className="mono rounded-full px-3 py-2 uppercase transition hover:bg-muted md:px-4"
            >
              <span className="hidden sm:inline">Next</span> →
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project"
              className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-foreground text-background transition hover:opacity-85"
            >
              <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden>
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid gap-10 px-4 py-10 md:px-8 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16 lg:py-14">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="mono uppercase">{project.category}</p>
            <h2 id="viewer-title" className="display mt-4">
              {project.title}
            </h2>
            <p className="mt-3 text-[1.1rem] text-muted-foreground">
              {project.subtitle}
              {project.year ? ` · ${project.year}` : ""}
            </p>
            <p className="mt-8 text-[1.1rem] leading-[1.5]">{project.summary}</p>

            {project.goals && (
              <div className="mt-8">
                <p className="mono whitespace-pre">{"( GOALS )"}</p>
                <ul className="mt-3 space-y-2 text-muted-foreground">
                  {project.goals.map((g) => (
                    <li key={g} className="flex gap-3">
                      <span>—</span>
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-2">
              {project.roles.map((r) => (
                <span key={r} className="mono rounded-full bg-muted px-3 py-1.5 text-[0.75rem] uppercase">
                  {r}
                </span>
              ))}
            </div>

            {project.credits && (
              <ul className="mono mt-8 space-y-1.5 text-[0.8rem] text-muted-foreground">
                {project.credits.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
          </aside>

          <div className="space-y-4 md:space-y-6">
            {project.pages.map((p, i) => (
              <img
                key={p}
                src={lg(p)}
                alt={`${project.title}, image ${i + 1} of ${project.pages.length}`}
                loading={i < 2 ? "eager" : "lazy"}
                className="aspect-video w-full rounded-[1.5rem] bg-muted object-cover"
              />
            ))}
            <button
              type="button"
              onClick={() => onStep(1)}
              className="group mt-6 flex w-full items-center justify-between border-t border-border pt-8 text-left"
            >
              <span className="mono uppercase">Next project</span>
              <span className="display transition group-hover:translate-x-2">→</span>
            </button>
            <button type="button" onClick={onClose} className="bar-link mono mt-6 uppercase">
              ← Back to all projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
