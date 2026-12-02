import Icon from "../common/Icon";
import { ArrowLink, Eyebrow, Img, twoLines } from "../common/ui";
import { IMAGES } from "../../data/content";

const POINTS = [
  ["layers", "Integrated engineering expertise"],
  ["cube", "Advanced design technologies"],
  ["shield", "Safety-focused engineering"],
  ["compass", "International design standards"],
];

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
          <h2 id="about-title" className="h2-display mb-7 whitespace-nowrap" data-reveal="" {...twoLines(["Designing Today.", "Engineering Tomorrow."])} />
          <p className="text-lead leading-normal" data-reveal="">
            Petroplantico is an engineering design company specializing in process design, piping engineering and 3D plant modelling for the chemical, petrochemical, oil &amp; gas and power industries.
          </p>
          <ul className="my-7 grid border-t border-line md:grid-cols-2 md:gap-x-8">
            {POINTS.map(([icon, text]) => (
              <li key={text} data-reveal="" className="flex items-center gap-3.5 border-b border-line py-4 font-head font-semibold">
                <Icon name={icon} className="size-5 text-brand" /> {text}
              </li>
            ))}
          </ul>
          <ArrowLink to="/about" data-reveal="">Discover Petroplantico</ArrowLink>
        </div>
      </div>
    </section>
  );
}
