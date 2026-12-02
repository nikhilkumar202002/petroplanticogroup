import { useRef, useState } from "react";
import Icon from "../common/Icon";
import { STAGES } from "../../data/content";
import { arrowKeyHandler, useIsDesktop } from "../../hooks";

const pad = (n) => String(n + 1).padStart(2, "0");

/** Interactive, indicative distillery process overview (ARIA tabs): stage list + detail panel. Not a live control system. */
export default function ProcessFlow() {
  const [stage, setStage] = useState(0);
  const tabRefs = useRef([]);
  const panelRef = useRef(null);
  const isDesktop = useIsDesktop();
  const onKeyDown = arrowKeyHandler(tabRefs, setStage);
  const s = STAGES[stage];
  const last = STAGES.length - 1;

  const select = (i) => {
    setStage(i);
    if (!isDesktop) {
      const r = panelRef.current?.getBoundingClientRect();
      if (r && r.top > window.innerHeight - 120) panelRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <div className="grid overflow-hidden border border-line bg-white shadow-[0_32px_64px_-40px_rgba(12,32,67,0.4)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Stage list */}
      <div className="border-b border-line bg-mist lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between border-b border-line px-5 py-4 text-[11px] font-semibold tracking-[0.16em] text-muted lg:px-7">
          <span>PROCESS STAGES</span>
          <span className="text-brand">{pad(stage)} / {pad(last)}</span>
        </div>
        <div role="tablist" aria-label="Distillery process stages" aria-orientation="vertical" className="grid py-2">
          {STAGES.map((st, i) => {
            const on = i === stage;
            const done = i < stage;
            return (
              <button
                key={st.label}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                type="button"
                id={`stage-tab-${i}`}
                aria-selected={on}
                aria-controls="stage-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={onKeyDown(i)}
                className={`group relative grid grid-cols-[28px_40px_1fr_auto] items-center gap-3 px-5 py-2.5 text-left transition-colors lg:px-7
                  before:absolute before:inset-y-1 before:left-0 before:w-[3px] before:transition-colors
                  ${on ? "bg-white text-navy before:bg-brand" : "text-muted before:bg-transparent hover:bg-white/60 hover:text-navy"}`}
              >
                <span className={`text-xs font-semibold tracking-[0.08em] ${on ? "text-brand" : done ? "text-accent-strong" : ""}`}>{pad(i)}</span>
                <span className={`relative grid size-10 place-items-center border transition-colors
                  ${on ? "border-brand bg-brand text-white" : done ? "border-accent/50 bg-white text-accent-strong" : "border-line bg-white text-brand group-hover:border-brand"}`}>
                  <Icon name={st.icon} className="size-[18px]" />
                  {done && (
                    <span className="absolute -right-1.5 -top-1.5 grid size-4 place-items-center rounded-full bg-accent text-white">
                      <Icon name="check" className="size-2" />
                    </span>
                  )}
                </span>
                <span className="font-head text-[15px] font-semibold leading-tight">{st.label}</span>
                <Icon name="arrow" className={`size-3.5 text-brand transition-all ${on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail panel */}
      <div
        ref={panelRef}
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${stage}`}
        aria-live="polite"
        tabIndex={0}
        className="relative flex flex-col"
      >
        <div aria-hidden="true" className="logo-stripe h-1" />
        <div className="flex flex-1 flex-col p-6 md:p-9 lg:p-12">
          <div className="mb-8 flex items-center gap-4">
            <span className="whitespace-nowrap text-[11px] font-semibold tracking-[0.16em] text-muted">STAGE {pad(stage)} OF {pad(last)}</span>
            <span aria-hidden="true" className="grid flex-1 grid-cols-7 gap-1">
              {STAGES.map((st, i) => (
                <i key={st.label} className={`h-1 transition-colors duration-300 ${i < stage ? "bg-brand" : i === stage ? "bg-accent" : "bg-line"}`} />
              ))}
            </span>
          </div>

          <div key={stage} className="flex-1 animate-fade-up-fast">
            <div className="mb-7 flex items-start gap-5">
              <span className="grid size-16 flex-none place-items-center bg-brand/10 text-brand md:size-20">
                <Icon name={s.icon} className="size-8 md:size-10" />
              </span>
              <div>
                <p className="mb-1 font-head text-sm font-bold text-accent-strong">{s.label}</p>
                <h3 className="font-head text-[clamp(1.5rem,1.15rem+1vw,2.25rem)] font-bold leading-tight tracking-[-0.02em] text-navy">{s.title}</h3>
              </div>
            </div>

            <p className="mb-4 text-[11px] font-semibold tracking-[0.16em] text-muted">WHAT AUTOMATION CONTROLS</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {s.caps.map((c) => (
                <li key={c} className="flex items-center gap-3 border border-line px-4 py-3.5 text-[15px] font-medium text-ink">
                  <span className="grid size-6 flex-none place-items-center rounded-full bg-accent/15 text-accent-strong">
                    <Icon name="check" className="size-3" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="text-xs text-muted">Indicative schematic — not a live control system.</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => select(Math.max(stage - 1, 0))} disabled={stage === 0}
                      className="grid size-11 place-items-center border border-line text-navy transition-colors hover:border-brand hover:text-brand disabled:opacity-35 disabled:hover:border-line disabled:hover:text-navy">
                <span className="sr-only">Previous stage</span>
                <Icon name="arrow" className="size-4 rotate-180" />
              </button>
              <button type="button" onClick={() => select(Math.min(stage + 1, last))} disabled={stage === last}
                      className="grid size-11 place-items-center bg-brand text-white transition-colors hover:bg-brand-hover disabled:opacity-35 disabled:hover:bg-brand">
                <span className="sr-only">Next stage</span>
                <Icon name="arrow" className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
