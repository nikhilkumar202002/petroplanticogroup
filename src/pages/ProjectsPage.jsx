import { Link } from "react-router-dom";
import PageHeader from "../components/shared/PageHeader";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { Eyebrow } from "../components/common/ui";
import { IMAGES, PROJECTS as P, SERVICES } from "../data/content";
import { usePageMeta } from "../hooks";

/* No verified project information has been supplied yet — nothing here is invented.
   When case studies are ready, add them as an array in content.js and render cards here. */
export default function ProjectsPage() {
  usePageMeta("Projects", P.intro);

  return (
    <>
      <PageHeader
        title={P.title}
        intro={P.intro}
        image={{ ...IMAGES.plant, position: "50% 45%" }}
        crumbs={[{ label: "Projects" }]}
      />

      <section aria-labelledby="portfolio-title" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Eyebrow data-reveal="">{P.portfolioLabel}</Eyebrow>
            <h2 id="portfolio-title" className="h2-display mb-6" data-reveal="">{P.portfolioTitle}</h2>
            {P.portfolioText.map((p) => (
              <p key={p.slice(0, 24)} className="mb-5 text-[17px] leading-relaxed text-muted" data-reveal="">{p}</p>
            ))}
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-line" data-reveal="">
              {SERVICES.map((s) => {
                const copy = P.services[s.slug] ?? { title: s.title, text: s.short };
                return (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-line py-6 transition-colors hover:text-brand">
                      <Icon name={s.icon} className="mt-1 size-6 text-brand" />
                      <span>
                        <span className="mb-1 block font-head text-lg font-bold tracking-[-0.01em]">{copy.title}</span>
                        <span className="block text-[15px] leading-relaxed text-muted">{copy.text}</span>
                      </span>
                      <Icon name="arrow" className="mt-1.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand eyebrow={P.cta.eyebrow} title={P.cta.title} text={P.cta.text} cta={P.cta.label} />
    </>
  );
}
