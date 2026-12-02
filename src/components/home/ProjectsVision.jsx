import { ArrowButton, Eyebrow, twoLines } from "../common/ui";

/* No verified project information has been supplied, so this is a compact
   "coming soon" band. Replace with real case studies when available. */
export default function ProjectsVision() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y bg-mist">
      <div className="container-x grid gap-6 pb-[clamp(40px,5vw,72px)] md:grid-cols-2 md:items-end">
        <div className="@container">
          <Eyebrow data-reveal="">07 / Our Projects</Eyebrow>
          <h2 id="projects-title" className="h2-display whitespace-nowrap" data-reveal="" {...twoLines(["Engineering Expertise", "in Action."])} />
        </div>
        <div className="text-lead grid content-end justify-items-start gap-5 text-muted md:justify-self-end" data-reveal="">
          <p>Selected case studies will be published here soon.</p>
          <ArrowButton to="/projects" variant="outline">View All Projects</ArrowButton>
        </div>
      </div>

      <div id="vision" className="container-x grid gap-10 md:grid-cols-2 md:gap-14">
        {[
          ["Vision", "Design services that meet international standards and help build sustainable industrial environments."],
          ["Mission", "High-quality, future-ready plant, process and piping design — efficient and cost-effective."],
        ].map(([label, text]) => (
          <div key={label} className="border-t border-ink pt-5" data-reveal="">
            <Eyebrow className="mb-3!">{label}</Eyebrow>
            <p className="font-head text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] font-medium leading-snug tracking-[-0.015em]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
