import { Link } from "react-router-dom";
import PageHeader from "../components/shared/PageHeader";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { IMAGES, INDUSTRIES, serviceBySlug } from "../data/content";
import { usePageMeta } from "../hooks";

export default function IndustriesPage() {
  usePageMeta("Industries", "Engineering design for the chemical, petrochemical, oil & gas, power and pharmaceutical industries.");

  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Engineering for a World of Industries."
        intro="Process, piping and plant design for the sectors that run on complex, safety-critical facilities."
        image={{ ...IMAGES.refinery, position: "18% 70%" }}
        crumbs={[{ label: "Industries" }]}
      />

      <section aria-label="Industries we serve" className="section-y">
        <div className="container-x grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
          {INDUSTRIES.map((ind, i) => (
            <article key={ind.id} id={ind.id} className="flex scroll-mt-[calc(var(--header-h)+24px)] flex-col bg-white p-7 md:p-10" data-reveal="">
              <div className="mb-8 flex items-start justify-between gap-4">
                <span className="grid size-14 place-items-center border border-line text-brand">
                  <Icon name={ind.icon} className="size-7" />
                </span>
                <span className="text-xs font-semibold tracking-[0.12em] text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="mb-3 flex flex-wrap items-center gap-3 font-head text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] font-bold tracking-[-0.02em]">
                {ind.name}
              </h2>
              <p className="mb-8 text-muted">{ind.text}</p>
              <div className="mt-auto">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Relevant services</p>
                <ul className="flex flex-wrap gap-2">
                  {ind.services.map((slug) => {
                    const s = serviceBySlug(slug);
                    return (
                      <li key={slug}>
                        <Link to={`/services/${slug}`} className="inline-flex items-center gap-2 rounded-[2px] border border-line px-3 py-2 text-sm font-medium transition-colors hover:border-brand hover:text-brand">
                          <Icon name={s.icon} className="size-4" /> {s.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand title="Working in one of these sectors?" />
    </>
  );
}
