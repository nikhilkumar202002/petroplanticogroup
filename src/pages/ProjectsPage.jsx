import { Link } from "react-router-dom";
import PageHeader from "../components/shared/PageHeader";
import CtaBand from "../components/shared/CtaBand";
import Icon from "../components/common/Icon";
import { Eyebrow } from "../components/common/ui";
import { IMAGES, SERVICES } from "../data/content";
import { usePageMeta } from "../hooks";

/* No verified project information has been supplied yet — nothing here is invented.
   When case studies are ready, add them as an array in content.js and render cards here. */
export default function ProjectsPage() {
  usePageMeta("Projects", "Petroplantico project case studies — process, piping and 3D plant design.");

  return (
    <>
      <PageHeader
        eyebrow="Our Projects"
        title="Engineering Expertise in Action."
        intro="Since our establishment, we have worked to deliver the best services to our clients — completing our projects with excellence and efficiency."
        image={{ ...IMAGES.plant, position: "50% 45%" }}
        crumbs={[{ label: "Projects" }]}
      />

      <section aria-labelledby="cases-title" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Eyebrow data-reveal="">Case Studies</Eyebrow>
            <h2 id="cases-title" className="h2-display mb-6" data-reveal="">Selected case studies are on their way.</h2>
            <p className="text-lead text-muted" data-reveal="">
              We're preparing detailed project write-ups. In the meantime, our team is happy to talk you through relevant experience for your project.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted" data-reveal="">Project work by service</p>
            <ul className="border-t border-line" data-reveal="">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-5 transition-colors hover:text-brand">
                    <Icon name={s.icon} className="size-6 text-brand" />
                    <span>
                      <span className="block font-head text-lg font-bold tracking-[-0.01em]">{s.title}</span>
                      <span className="block text-sm text-muted">{s.items.join(" · ")}</span>
                    </span>
                    <Icon name="arrow" className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="Have a project in mind?" text="Share your requirements and we'll show you how we can help." />
    </>
  );
}
