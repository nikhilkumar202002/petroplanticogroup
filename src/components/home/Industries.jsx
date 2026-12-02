import Icon from "../common/Icon";
import { ArrowLink, Eyebrow, Img, twoLines } from "../common/ui";
import { IMAGES, INDUSTRIES } from "../../data/content";

export default function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="section-y on-dark overflow-hidden bg-navy text-on-dark">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0">
        <div className="@container lg:col-span-6">
          <Eyebrow light data-reveal="">03 / Industries</Eyebrow>
          <h2 id="industries-title" className="h2-display whitespace-nowrap text-white" data-reveal="" {...twoLines(["Engineering for a", "World of Industries."])} />
          <ul className="mt-8 grid grid-cols-2 border-t border-white/14 md:grid-cols-3 lg:grid-cols-2">
            {INDUSTRIES.map((ind) => (
              <li key={ind.name} data-reveal="" className="flex items-center gap-3.5 border-b border-white/14 py-5 pr-2 font-head text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] font-semibold text-white">
                <Icon name={ind.icon} className="size-6 text-accent-soft" />
                <span>
                  {ind.name}
                </span>
              </li>
            ))}
          </ul>
          <ArrowLink to="/industries" light className="mt-8" data-reveal="">Explore Industries</ArrowLink>
        </div>
        <figure className="aspect-[4/3] overflow-hidden bg-deep lg:col-span-5 lg:col-start-8 lg:aspect-[4/5]" data-reveal="image">
          <Img image={IMAGES.refinery} sizes="(min-width: 1024px) 90vw, 200vw" position="18% 70%" className="size-full object-cover"
               alt="Spherical storage tanks and process units at a petrochemical complex" />
        </figure>
      </div>
    </section>
  );
}
