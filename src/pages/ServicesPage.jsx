import PageHeader from "../components/shared/PageHeader";
import Approach from "../components/shared/Approach";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { ArrowLink, Img } from "../components/common/ui";
import { IMAGES, SERVICES } from "../data/content";
import { usePageMeta } from "../hooks";

export default function ServicesPage() {
  usePageMeta("Services", "Process design, piping design and engineering, 3D plant design and distillery process automation services.");

  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Engineering Solutions Across the Plant Lifecycle."
        intro="Integrated design capabilities — from process simulation to piping, 3D plant models and automation — for efficient, reliable industrial operations."
        image={{ ...IMAGES.refinery, position: "60% 60%" }}
        crumbs={[{ label: "Services" }]}
      />

      <section aria-label="Service list" className="section-y">
        <div className="container-x grid gap-[clamp(56px,7vw,112px)]">
          {SERVICES.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={s.slug} id={s.slug} className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-6">
                <figure className={`aspect-[16/10] overflow-hidden bg-navy lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`} data-reveal="image">
                  <Img image={s.image} sizes="(min-width: 1024px) 50vw, 92vw" className="size-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]" />
                </figure>
                <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="">
                    <span className="text-xs font-semibold tracking-[0.12em] text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-8 bg-line" />
                    <Icon name={s.icon} className="size-6 text-brand" />
                  </div>
                  <h2 className="mb-4 font-head text-[clamp(1.75rem,1.3rem+1.5vw,2.75rem)] font-bold leading-tight tracking-[-0.025em]" data-reveal="">{s.title}</h2>
                  <p className="mb-6 text-muted" data-reveal="">{s.intro}</p>
                  <ul className="mb-8 grid gap-x-6 border-t border-line sm:grid-cols-2" data-reveal="">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 border-b border-line py-3 text-[15px] font-medium">
                        <Icon name="check" className="size-4 text-brand" /> {item}
                      </li>
                    ))}
                  </ul>
                  <ArrowLink to={`/services/${s.slug}`} data-reveal="">Explore {s.title}</ArrowLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="bg-mist"><Approach /></div>
      <CtaBand />
    </>
  );
}
