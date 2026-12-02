import ProcessFlow from "../shared/ProcessFlow";
import Icon from "../common/Icon";
import { ArrowButton, Eyebrow, twoLines } from "../common/ui";

/* Each system tag takes one of the three logo colours */
const SYSTEMS = [
  ["PLC", "bg-navy"],
  ["SCADA", "bg-brand"],
  ["MES", "bg-accent"],
];

const BENEFITS = [
  ["check", "Consistent quality", "Recipe and parameter control at every batch."],
  ["chart", "Real-time monitoring", "Live oversight of vessels, lines and inventory."],
  ["shield", "Safer operations", "Leak, pressure and hazard detection built in."],
];

export default function Automation() {
  return (
    <section id="automation" aria-labelledby="automation-title" className="section-y border-y border-line bg-white">
      <div className="container-x">
        {/* Header */}
        <div className="mb-[clamp(40px,4vw,64px)] grid gap-6 md:grid-cols-2 md:items-end md:gap-10">
          <div className="@container">
            <Eyebrow data-reveal="">04 / Intelligent Automation</Eyebrow>
            <h2 id="automation-title" className="h2-display whitespace-nowrap text-navy" data-reveal=""
                {...twoLines(["Smarter Processes.", "Greater Control."])} />
          </div>
          <div className="md:justify-self-end" data-reveal="">
            <p className="text-lead mb-5 max-w-[46ch] text-muted">
              PLC, SCADA and MES automation for consistent quality, real-time monitoring and safer distillery operations.
            </p>
            <ul aria-label="Automation systems" className="flex flex-wrap gap-2">
              {SYSTEMS.map(([name, dot]) => (
                <li key={name} className="inline-flex items-center gap-2 border border-line bg-white px-3 py-1.5 font-head text-xs font-bold tracking-[0.12em] text-navy">
                  <i aria-hidden="true" className={`size-2 rounded-full ${dot}`} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive process overview */}
        <div data-reveal="">
          <ProcessFlow />
        </div>

        {/* Benefits + CTA */}
        <div className="mt-10 grid gap-8 border-t border-line pt-10 md:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-center lg:gap-10">
          {BENEFITS.map(([icon, title, text]) => (
            <div key={title} className="flex items-start gap-4" data-reveal="">
              <span className="grid size-11 flex-none place-items-center bg-accent/15 text-accent-strong">
                <Icon name={icon} className="size-5" />
              </span>
              <div>
                <p className="font-head text-base font-bold text-navy">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
          <div className="md:col-span-3 lg:col-span-1" data-reveal="">
            <ArrowButton to="/services/distillery-automation" className="max-[360px]:w-full">Explore Distillery Automation</ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
