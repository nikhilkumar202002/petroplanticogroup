import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/shared/PageHeader";
import ProcessFlow from "../components/shared/ProcessFlow";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { ArrowButton, Eyebrow, SectionHead } from "../components/common/ui";
import { SERVICES, SERVICE_PAGES, serviceBySlug } from "../data/content";
import { usePageMeta } from "../hooks";
import NotFoundPage from "./NotFoundPage";
import ServiceLongPage from "./ServiceLongPage";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  usePageMeta(service ? service.title : "Page not found", service?.intro);
  if (!service) return <NotFoundPage />;
  if (SERVICE_PAGES[slug]) return <ServiceLongPage service={service} page={SERVICE_PAGES[slug]} />;

  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHeader
        title={service.title}
        intro={service.intro}
        image={service.headerImage}
        crumbs={[{ label: "Services", to: "/services" }, { label: service.title }]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <ArrowButton to="/contact">Discuss Your Project</ArrowButton>
        </div>
      </PageHeader>

      {/* Overview + capabilities */}
      <section aria-labelledby="overview-title" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-7">
            <Eyebrow data-reveal="">Overview</Eyebrow>
            <h2 id="overview-title" className="mb-8 text-balance font-head text-[clamp(1.5rem,1.2rem+1.2vw,2.375rem)] font-bold leading-tight tracking-[-0.02em]" data-reveal="">{service.text}</h2>
            {service.overview.map((p) => (
              <p key={p.slice(0, 24)} className="mb-5 text-[17px] leading-relaxed text-muted" data-reveal="">{p}</p>
            ))}
            {service.note && (
              <p className="mt-8 border-l-2 border-brand pl-5 font-head font-semibold leading-snug" data-reveal="">{service.note}</p>
            )}
          </div>

          <aside aria-labelledby="caps-title" className="lg:col-span-4 lg:col-start-9">
            <div className="border border-line bg-mist p-7 lg:sticky lg:top-[calc(var(--header-h)+24px)]" data-reveal="">
              <h3 id="caps-title" className="mb-5 flex items-center gap-3 font-head text-lg font-bold">
                <Icon name={service.icon} className="size-6 text-brand" /> What we deliver
              </h3>
              <ul className="grid">
                {service.capabilities.map((c) => (
                  <li key={c} className="flex gap-3 border-t border-line py-3 text-[15px]">
                    <Icon name="check" className="mt-[3px] size-4 text-brand" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-title" className="section-y bg-mist">
        <div className="container-x">
          <SectionHead id="benefits-title" label={service.slug === "distillery-automation" ? "Key Features & Advantages" : "Why It Matters"} title="Designed for performance, safety and value." />
          <div className={`grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 ${service.benefits.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {service.benefits.map((b) => (
              <article key={b.title} className="bg-white p-7" data-reveal="">
                <Icon name={b.icon} className="mb-6 size-8 text-brand" />
                <h3 className="mb-2 font-head text-lg font-bold tracking-[-0.01em]">{b.title}</h3>
                <p className="text-[15px] text-muted">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Distillery automation: interactive process overview */}
      {service.slug === "distillery-automation" && (
        <section aria-labelledby="process-title" className="section-y border-y border-line bg-white">
          <div className="container-x">
            <SectionHead split id="process-title" label="Process Overview" title="Automation at every stage."
                         text="Select a stage to see what automation controls. Available as fully or semi-automated solutions." />
            <ProcessFlow />
          </div>
        </section>
      )}

      {/* Industries + other services */}
      <section aria-labelledby="sectors-title" className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Eyebrow data-reveal="">Sectors</Eyebrow>
            <h2 id="sectors-title" className="h2-display mb-8" data-reveal="">Industries we serve with this service.</h2>
            <ul className="flex flex-wrap gap-2" data-reveal="">
              {service.industries.map((ind) => (
                <li key={ind} className="rounded-[2px] border border-line px-4 py-2 text-[15px] font-medium">{ind}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow data-reveal="">Related Services</Eyebrow>
            <ul className="border-t border-line" data-reveal="">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`/services/${o.slug}`} className="group flex items-center gap-4 border-b border-line py-5 transition-colors hover:text-brand">
                    <Icon name={o.icon} className="size-6 text-brand" />
                    <span className="flex-1 font-head text-lg font-bold tracking-[-0.01em]">{o.title}</span>
                    <Icon name="arrow" className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title={`Planning a ${service.title.toLowerCase().replace(" & engineering", "")} project?`} />
    </>
  );
}
