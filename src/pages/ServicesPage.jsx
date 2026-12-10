import PageHeader from "../components/shared/PageHeader";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { ArrowLink, Img } from "../components/common/ui";
import { IMAGES, SERVICES, SERVICES_PAGE } from "../data/content";
import { usePageMeta } from "../hooks";

export default function ServicesPage() {
  usePageMeta("Services", SERVICES_PAGE.intro);

  return (
    <>
      <PageHeader
        title={SERVICES_PAGE.title}
        intro={SERVICES_PAGE.intro}
        image={{ ...IMAGES.refinery, position: "60% 60%" }}
        crumbs={[{ label: "Services" }]}
      />

      {/* Introduction */}
      <section aria-labelledby="services-intro-title" className="section-y border-b border-line bg-mist">
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-x-6">
          <h2 id="services-intro-title" className="h2-display lg:col-span-5" data-reveal="">{SERVICES_PAGE.introTitle}</h2>
          <div className="grid gap-4 lg:col-span-6 lg:col-start-7" data-reveal="">
            {SERVICES_PAGE.introText.map((p, i) => (
              <p key={p.slice(0, 20)} className={i === 0 ? "text-lead leading-normal" : "text-muted"}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-label="Service list" className="section-y">
        <div className="container-x grid gap-[clamp(56px,7vw,112px)]">
          {SERVICES.map((s, i) => {
            const copy = SERVICES_PAGE.services[s.slug];
            const flip = i % 2 === 1;
            return (
              <article key={s.slug} id={s.slug} className="group grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-x-6">
                {/* The image stays in view on desktop while the longer text scrolls past */}
                <figure className={`aspect-[16/10] overflow-hidden bg-navy lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`} data-reveal="image">
                  <Img image={s.image} sizes="(min-width: 1024px) 50vw, 92vw" className="size-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]" />
                </figure>
                <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="">
                    <span className="text-xs font-semibold tracking-[0.12em] text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px w-8 bg-line" />
                    <Icon name={s.icon} className="size-6 text-brand" />
                  </div>
                  <h2 className="mb-5 font-head text-[clamp(1.75rem,1.3rem+1.5vw,2.375rem)] font-bold leading-tight tracking-[-0.025em]" data-reveal="">{copy.title}</h2>
                  <div className="mb-8 grid gap-4 text-muted" data-reveal="">
                    {copy.text.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
                  </div>
                  <ArrowLink to={`/services/${s.slug}`} data-reveal="">{copy.cta}</ArrowLink>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand eyebrow={null} title={SERVICES_PAGE.cta.title} text={SERVICES_PAGE.cta.text} cta={SERVICES_PAGE.cta.label} />
    </>
  );
}
