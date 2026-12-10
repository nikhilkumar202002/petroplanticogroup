import PageHeader from "../components/shared/PageHeader";
import Approach from "../components/shared/Approach";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { Eyebrow, Img, SectionHead } from "../components/common/ui";
import { ABOUT, IMAGES } from "../data/content";
import { usePageMeta } from "../hooks";

export default function AboutPage() {
  usePageMeta("About Us", "Petroplantico Group specialises in industrial engineering design and consultancy services for chemical, petrochemical, oil & gas, power and pharmaceutical industries.");

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title={ABOUT.title}
        intro={ABOUT.intro}
        image={{ ...IMAGES.engineers, position: "62% 40%" }}
        crumbs={[{ label: "About Us" }]}
      />

      {/* Who we are */}
      <section aria-labelledby="who-title" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-x-6">
          <div className="lg:col-span-6">
            <Eyebrow data-reveal="">Who We Are</Eyebrow>
            <h2 id="who-title" className="h2-display mb-7" data-reveal="">{ABOUT.whoTitle}</h2>
            {ABOUT.story.map((p, i) => (
              <p key={p.slice(0, 20)} className={i === 0 ? "text-lead mb-5 leading-normal" : "mb-4 text-muted"} data-reveal="">{p}</p>
            ))}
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
          <SectionHead id="pillars-title" label="What We Stand For" title={ABOUT.pillarsTitle} />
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
            <h2 id="why-title" className="h2-display text-white" data-reveal="">{ABOUT.whyTitle}</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lead mb-8 text-on-dark" data-reveal="">{ABOUT.whyUs}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {ABOUT.whyPoints.map((t) => (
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
          <h2 id="vm-title" className="sr-only">Vision &amp; Mission</h2>
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            {[["Our Vision", ABOUT.vision], ["Our Mission", ABOUT.mission]].map(([label, text]) => (
              <div key={label} className="border-t border-ink pt-5" data-reveal="">
                <Eyebrow className="mb-3!">{label}</Eyebrow>
                <p className="font-head text-[clamp(1.25rem,1.05rem+0.8vw,1.875rem)] font-medium leading-snug tracking-[-0.015em]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-mist"><Approach label="Our Approach" title={ABOUT.approachTitle} steps={ABOUT.steps} /></div>
      <CtaBand eyebrow={null} title={ABOUT.cta.title} text={ABOUT.cta.text} cta={ABOUT.cta.label} />
    </>
  );
}
