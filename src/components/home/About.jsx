import { ArrowLink, Eyebrow, Img, twoLines } from "../common/ui";
import { IMAGES } from "../../data/content";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-x-6 lg:gap-y-0">
        <div className="relative lg:col-span-6" data-reveal="image">
          <figure className="aspect-[4/3] overflow-hidden bg-navy lg:aspect-[5/4]">
            <Img image={IMAGES.engineers} sizes="(min-width: 1024px) 45vw, 92vw" position="62% 50%" className="size-full object-cover"
                 alt="Two engineers in hard hats reviewing technical documents beside a process tank and pipework" />
          </figure>
          <span aria-hidden="true" className="pointer-events-none absolute -left-3 -top-3 size-9 border-l border-t border-brand" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-3 -right-3 size-9 border-b border-r border-brand" />
        </div>

        <div className="@container lg:col-span-5 lg:col-start-8">
          <Eyebrow data-reveal="">01 / Who We Are</Eyebrow>
          <h2 id="about-title" className="h2-display mb-7 whitespace-nowrap" data-reveal="" {...twoLines(["Your Engineering Partner for", "Industrial Plant Development"])} />
          <p className="text-lead leading-normal" data-reveal="">
            Petroplantico Group is an industrial engineering design company providing integrated engineering and consultancy solutions for chemical, petrochemical, oil &amp; gas, power and process industries.
          </p>
          <div className="mb-8 mt-5 grid gap-4 text-muted" data-reveal="">
            <p>Our expertise spans chemical process simulation, industrial piping design, equipment modelling, detailed 3D plant design and process automation.</p>
            <p>By combining engineering principles with advanced digital design technologies, we help industrial businesses develop new facilities, optimize existing plants and address complex engineering challenges.</p>
          </div>
          <ArrowLink to="/about" data-reveal="">About Petroplantico</ArrowLink>
        </div>
      </div>
    </section>
  );
}
