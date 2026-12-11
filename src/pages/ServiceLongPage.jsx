import { Link } from "react-router-dom";
import PageHeader from "../components/shared/PageHeader";
import Approach from "../components/shared/Approach";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { ArrowButton, Eyebrow, SectionHead } from "../components/common/ui";
import { SERVICES } from "../data/content";

const pad = (n) => String(n + 1).padStart(2, "0");
const paras = (t) => (Array.isArray(t) ? t : [t]);

/** Long-form service layout (rendered by ServiceDetailPage for slugs in SERVICE_PAGES). `page` holds the copy. */
export default function ServiceLongPage({ service, page: D }) {
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHeader
        title={D.title}
        intro={D.intro}
        image={service.headerImage}
        crumbs={[{ label: "Services", to: "/services" }, { label: D.title }]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <ArrowButton to="/contact">{D.heroCta}</ArrowButton>
        </div>
      </PageHeader>

      {/* Overview */}
      <section aria-labelledby="overview-title" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-7">
            <Eyebrow data-reveal="">Overview</Eyebrow>
            <h2 id="overview-title" className="h2-display mb-8" data-reveal="">{D.overviewTitle}</h2>
            {D.overview.map((p) => (
              <p key={p.slice(0, 24)} className="mb-5 text-[17px] leading-relaxed text-muted" data-reveal="">{p}</p>
            ))}
          </div>

          <aside aria-labelledby="areas-list-title" className="lg:col-span-4 lg:col-start-9">
            <div className="border border-line bg-mist p-7 lg:sticky lg:top-[calc(var(--header-h)+24px)]" data-reveal="">
              <h3 id="areas-list-title" className="mb-5 flex items-center gap-3 font-head text-lg font-bold">
                <Icon name={service.icon} className="size-6 text-brand" /> {D.coverageTitle}
              </h3>
              <ul className="grid">
                {[...D.areas, ...D.controls].map((a) => (
                  <li key={a.title} className="flex gap-3 border-t border-line py-3 text-[15px]">
                    <Icon name="check" className="mt-[3px] size-4 text-brand" /> {a.title}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Automation areas */}
      <section aria-labelledby="areas-title" className="section-y bg-mist">
        <div className="container-x">
          <div className="mb-[clamp(40px,4vw,72px)] md:grid md:grid-cols-2 md:items-end md:gap-10">
            <div>
              <Eyebrow data-reveal="">{D.areasLabel}</Eyebrow>
              <h2 id="areas-title" className="h2-display" data-reveal="">{D.areasTitle}</h2>
            </div>
            <div className="mt-5 grid gap-4 md:mt-0">
              {D.areasIntro.map((p) => (
                <p key={p.slice(0, 24)} className="text-muted" data-reveal="">{p}</p>
              ))}
            </div>
          </div>
          <ol className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {D.areas.map((a, i) => (
              <li key={a.title} className="bg-white p-7" data-reveal="">
                <div className="mb-6 flex items-center justify-between">
                  <Icon name={a.icon} className="size-8 text-brand" />
                  <span className="font-head text-sm font-bold text-muted">{pad(i)}</span>
                </div>
                <h3 className="mb-3 font-head text-lg font-bold tracking-[-0.01em]">{a.title}</h3>
                {paras(a.text).map((p) => (
                  <p key={p.slice(0, 24)} className="mb-3 text-[15px] leading-relaxed text-muted last:mb-0">{p}</p>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Control systems */}
      <section aria-labelledby="controls-title" className="section-y">
        <div className="container-x">
          <SectionHead split id="controls-title" label={D.controlsLabel} title={D.controlsTitle} text={D.controlsIntro} />
          <div className={`grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 ${D.controls.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {D.controls.map((c) => (
              <article key={c.title} className="bg-white p-7" data-reveal="">
                <Icon name={c.icon} className="mb-6 size-8 text-brand" />
                <h3 className="mb-3 font-head text-lg font-bold tracking-[-0.01em]">{c.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{c.text}</p>
              </article>
            ))}
          </div>
          {D.controlsNote && (
            <p className="mt-8 max-w-[70ch] border-l-2 border-brand pl-5 font-head font-semibold leading-snug" data-reveal="">{D.controlsNote}</p>
          )}
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="benefits-title" className="section-y bg-mist">
        <div className="container-x">
          <SectionHead id="benefits-title" label="Key Benefits" title={D.benefitsTitle} />
          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {D.benefits.map((b) => (
              <article key={b.title} className="bg-white p-7" data-reveal="">
                <Icon name={b.icon} className="mb-6 size-8 text-brand" />
                <h3 className="mb-2 font-head text-lg font-bold tracking-[-0.01em]">{b.title}</h3>
                <p className="text-[15px] text-muted">{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* New and existing distilleries */}
      <section aria-labelledby="integrated-title" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Eyebrow data-reveal="">Integrated Engineering</Eyebrow>
            <h2 id="integrated-title" className="h2-display mb-6" data-reveal="">{D.integratedTitle}</h2>
            <p className="text-lead text-muted" data-reveal="">{D.integratedIntro}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {D.integratedCases.map((c) => (
                <article key={c.title} className="bg-white p-7" data-reveal="">
                  <h3 className="mb-3 font-head text-lg font-bold tracking-[-0.01em]">{c.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{c.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 border-l-2 border-brand pl-5 font-head font-semibold leading-snug" data-reveal="">{D.integratedClose}</p>
          </div>
        </div>
      </section>

      <div className="border-y border-line bg-mist">
        <Approach label="Our Approach" title={D.approachTitle} steps={D.steps} />
      </div>

      {/* Applications + why us + related services */}
      <section aria-labelledby="applications-title" className="section-y">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Eyebrow data-reveal="">Sectors</Eyebrow>
            <h2 id="applications-title" className="h2-display mb-6" data-reveal="">{D.applicationsTitle}</h2>
            <p className="mb-6 text-muted" data-reveal="">{D.applicationsIntro}</p>
            <ul className="mb-6 flex flex-wrap gap-2" data-reveal="">
              {D.applications.map((a) => (
                <li key={a} className="rounded-[2px] border border-line px-4 py-2 text-[15px] font-medium">{a}</li>
              ))}
            </ul>
            <p className="text-[15px] text-muted" data-reveal="">{D.applicationsNote}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow data-reveal="">Why Petroplantico</Eyebrow>
            <h2 className="mb-6 font-head text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-bold leading-tight tracking-[-0.02em]" data-reveal="">{D.whyTitle}</h2>
            {D.why.map((p) => (
              <p key={p.slice(0, 24)} className="mb-5 text-[17px] leading-relaxed text-muted" data-reveal="">{p}</p>
            ))}

            <Eyebrow className="mt-12" data-reveal="">Related Services</Eyebrow>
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

      <CtaBand eyebrow={D.cta.eyebrow} title={D.cta.title} text={D.cta.text} cta={D.cta.label} />
    </>
  );
}
