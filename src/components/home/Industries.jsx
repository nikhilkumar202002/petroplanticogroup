import Icon from "../common/Icon";
import { ArrowLink, Eyebrow, Img, twoLines } from "../common/ui";
import { HOME, IMAGES } from "../../data/content";

export default function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="section-y on-dark overflow-hidden bg-navy text-on-dark">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0">
        <div className="@container lg:col-span-6">
          <Eyebrow light data-reveal="">04 / Industry Expertise</Eyebrow>
          <h2 id="industries-title" className="h2-display whitespace-nowrap text-white" data-reveal="" {...twoLines(["Engineering Design Services", "Across Process Industries"])} />
          <p className="text-lead mt-5 max-w-[48ch] text-on-dark/85" data-reveal="">
            We address the distinct engineering requirements of industrial sectors through integrated design and multidisciplinary engineering capabilities.
          </p>
          <ul className="mt-8 grid border-t border-white/14 md:grid-cols-2 md:gap-x-8">
            {HOME.industries.map((ind) => (
              <li key={ind.id} data-reveal="" className="flex items-start gap-3.5 border-b border-white/14 py-5 pr-2">
                <Icon name={ind.icon} className="mt-0.5 size-6 flex-none text-accent-soft" />
                <span>
                  <span className="block font-head text-[clamp(1rem,0.9rem+0.3vw,1.125rem)] font-semibold text-white">{ind.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-on-dark/75">{ind.text}</span>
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
