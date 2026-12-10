import Icon from "../common/Icon";
import { Img, SectionHead } from "../common/ui";
import { ADVANTAGES, IMAGES } from "../../data/content";

/* Bento layout: each panel gets its own size/placement on desktop. */
const LAYOUT = {
  feature: "md:col-span-2 lg:col-span-6 lg:row-span-2 min-h-[340px] lg:min-h-0",
  tech: "bg-mist lg:col-span-6 lg:col-start-7 lg:row-start-1",
  quality: "lg:col-span-3 lg:col-start-7 lg:row-start-2",
  cost: "lg:col-span-3 lg:col-start-10 lg:row-start-2",
  client: "lg:col-span-5 lg:row-start-3",
  schedule: "md:col-span-2 lg:col-span-7 lg:col-start-6 lg:row-start-3 border-brand bg-brand text-white lg:grid lg:grid-cols-[auto_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-7",
};

export default function Advantage() {
  return (
    <section id="advantage" aria-labelledby="advantage-title" className="section-y">
      <div className="container-x">
        <SectionHead id="advantage-title" label="03 / The Petroplantico Advantage" title={["Engineering Solutions Built", "Around Industrial Requirements"]} />

        <div className="grid gap-4 md:grid-cols-2 lg:auto-rows-[minmax(180px,auto)] lg:grid-cols-12">
          {ADVANTAGES.map((a) =>
            a.key === "feature" ? (
              <article key={a.key} data-reveal="" className={`on-dark group relative flex flex-col justify-end overflow-hidden bg-navy text-white ${LAYOUT.feature}`}>
                <Img image={IMAGES.plant} alt="" sizes="(min-width: 1024px) 45vw, 92vw" position="30% 50%"
                     className="absolute inset-0 size-full object-cover opacity-85 transition-transform duration-[900ms] group-hover:scale-[1.03]" />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,32,67,0.1)_0%,rgba(12,32,67,0.92)_75%)]" />
                <div className="relative grid gap-3 px-7 py-8 lg:p-10">
                  <Icon name={a.icon} className="size-8 text-accent-soft" />
                  <h3 className="font-head text-[clamp(1.375rem,1.1rem+0.75vw,2rem)] font-bold leading-tight tracking-[-0.015em]">{a.title}</h3>
                  <p className="max-w-[48ch] text-[15px] text-on-dark">{a.text}</p>
                </div>
              </article>
            ) : (
              <article key={a.key} data-reveal="" className={`flex flex-col gap-3 border border-line px-7 py-8 lg:px-8 lg:py-9 ${LAYOUT[a.key]}`}>
                <Icon name={a.icon} className={`mb-2 size-8 lg:row-span-2 ${a.key === "schedule" ? "text-white" : "text-brand"}`} />
                <h3 className="font-head text-[21px] font-bold leading-tight tracking-[-0.015em]">{a.title}</h3>
                <p className={`text-[15px] ${a.key === "schedule" ? "text-white/85" : "text-muted"}`}>{a.text}</p>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
