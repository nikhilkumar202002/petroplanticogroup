import { ArrowButton, Eyebrow, twoLines } from "../common/ui";

/* Projects teaser. No verified case studies yet — the full list lives on /projects. */
export default function ProjectsVision() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y bg-mist">
      <div className="container-x grid gap-6 md:grid-cols-2 md:items-end">
        <div className="@container">
          <Eyebrow data-reveal="">06 / Our Project Portfolio</Eyebrow>
          <h2 id="projects-title" className="h2-display whitespace-nowrap" data-reveal="" {...twoLines(["Industrial Engineering", "Projects"])} />
        </div>
        <div className="text-lead grid content-end justify-items-start gap-5 text-muted md:justify-self-end" data-reveal="">
          <p className="max-w-[46ch]">Explore our engineering capabilities across process design, piping engineering and 3D plant modelling for industrial facilities.</p>
          <ArrowButton to="/projects" variant="outline">View Projects</ArrowButton>
        </div>
      </div>
    </section>
  );
}
