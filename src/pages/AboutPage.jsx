import PageHeader from "../components/shared/PageHeader";
import Approach from "../components/shared/Approach";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { ArrowLink, Eyebrow, Img, SectionHead } from "../components/common/ui";
import { ABOUT, IMAGES, SERVICES } from "../data/content";
import { usePageMeta } from "../hooks";

export default function AboutPage() {
  usePageMeta("About Us", "Petroplantico is an engineering design partner for the chemical, petrochemical, oil & gas and power industries.");

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Designing Today. Engineering Tomorrow."
        intro={ABOUT.intro}
        image={{ ...IMAGES.engineers, position: "62% 40%" }}
        crumbs={[{ label: "About Us" }]}
      />

      {/* Who we are */}
      <section aria-labelledby="who-title" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-x-6">
          <div className="lg:col-span-6">
            <Eyebrow data-reveal="">Who We Are</Eyebrow>
            <h2 id="who-title" className="h2-display mb-7" data-reveal="">An engineering partner for the process industries.</h2>
            {ABOUT.story.map((p) => (
              <p key={p.slice(0, 20)} className="mb-4 text-muted" data-reveal="">{p}</p>
            ))}
            <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal="">
              {SERVICES.slice(0, 3).map((s) => (
                <li key={s.slug}>
                  <ArrowLink to={`/services/${s.slug}`}>{s.title}</ArrowLink>
                </li>
              ))}
            </ul>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden bg-navy lg:col-span-5 lg:col-start-8 lg:aspect-[4/5]" data-reveal="image">
            <Img image={IMAGES.plant} sizes="(min-width: 1024px) 40vw, 92vw" position="40% 50%" className="size-full object-cover"
                 alt="Stainless steel columns, vessels and heat exchangers at a process plant" />
          </figure>
        </div>
      </section>

      {/* Pillars */}
      <section aria-labelledby="pillars-title" className="section-y bg-mist">
        <div className="container-x">
          <SectionHead id="pillars-title" label="What We Stand For" title="Expertise, quality and integrity in every design." />
          <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
            {ABOUT.pillars.map((p, i) => (
              <article key={p.title} className="bg-white p-7 md:p-10" data-reveal="">
                <div className="mb-6 flex items-center justify-between">
                  <Icon name={p.icon} className="size-8 text-brand" />
                  <span className="text-xs font-semibold tracking-[0.12em] text-muted">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mb-3 font-head text-[22px] font-bold tracking-[-0.015em]">{p.title}</h3>
                <p className="text-muted">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section aria-labelledby="why-title" className="section-y on-dark tech-grid bg-deep text-on-dark">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Eyebrow light data-reveal="">Why Petroplantico</Eyebrow>
            <h2 id="why-title" className="h2-display text-white" data-reveal="">A technical partner for profitable plants.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lead mb-8 text-on-dark" data-reveal="">{ABOUT.whyUs}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {["Integrated engineering expertise", "Advanced design technologies", "Safety-focused engineering", "International design standards", "Cost-effective solutions", "Commitment to project schedules"].map((t) => (
                <li key={t} className="flex items-center gap-3 border-b border-white/14 pb-3 font-head font-semibold text-white" data-reveal="">
                  <Icon name="check" className="size-5 text-accent-soft" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section id="vision" aria-labelledby="vm-title" className="section-y">
        <div className="container-x">
          <SectionHead id="vm-title" label="Vision & Mission" title="Engineering a Better Industrial Future." />
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            {[["Vision", ABOUT.vision], ["Mission", ABOUT.mission]].map(([label, text]) => (
              <div key={label} className="border-t border-ink pt-5" data-reveal="">
                <Eyebrow className="mb-3!">{label}</Eyebrow>
                <p className="font-head text-[clamp(1.25rem,1.05rem+0.8vw,1.875rem)] font-medium leading-snug tracking-[-0.015em]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-mist"><Approach /></div>
      <CtaBand />
    </>
  );
}
