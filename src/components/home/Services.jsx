import { useRef, useState } from "react";
import Icon from "../common/Icon";
import { ArrowLink, Img, SectionHead } from "../common/ui";
import { HOME, SERVICES } from "../../data/content";
import { arrowKeyHandler, useIsDesktop } from "../../hooks";

/* Homepage order: Distillery Automation first, then the rest in their usual order. */
const ORDERED = [
  ...SERVICES.filter((s) => s.slug === "distillery-automation"),
  ...SERVICES.filter((s) => s.slug !== "distillery-automation"),
];

/**
 * Desktop (≥1024px): four horizontal panels, the active one expands.
 * Mobile/tablet: accordion (the open panel can also be closed).
 */
export default function Services() {
  const [active, setActive] = useState(0);
  const isDesktop = useIsDesktop();
  const current = isDesktop && active === null ? 0 : active; // desktop always shows one panel
  const btnRefs = useRef([]);
  const onKeyDown = arrowKeyHandler(btnRefs);

  const toggle = (i) => setActive(!isDesktop && current === i ? null : i);

  return (
    <section id="services" aria-labelledby="services-title" className="section-y bg-mist">
      <div className="container-x">
        <SectionHead
          split
          id="services-title"
          label="02 / Our Engineering Capabilities"
          title={["Comprehensive Industrial", "Engineering Solutions"]}
          text="From conceptual engineering to detailed design, our multidisciplinary capabilities support industrial projects across different stages of plant development."
        />

        <div className="border-t border-line lg:flex lg:h-[clamp(520px,40vw,580px)] lg:border lg:bg-white">
          {ORDERED.map((s, i) => {
            const open = current === i;
            const copy = { ...s, ...HOME.services[s.slug] };
            return (
              <article
                key={s.slug}
                id={`service-${s.slug}`}
                className={`group border-b border-line transition-[flex-grow,flex-basis,background-color] duration-[600ms] ease-out-expo
                  lg:flex lg:min-w-0 lg:flex-col lg:border-b-0 lg:border-r lg:last:border-r-0
                  ${open ? "lg:flex-1" : "lg:flex-[0_0_96px] lg:hover:bg-mist xl:flex-[0_0_112px]"}`}
              >
                <h3 className={open ? "lg:flex-none" : "lg:flex lg:flex-1"}>
                  <button
                    ref={(el) => (btnRefs.current[i] = el)}
                    type="button"
                    id={`svc-btn-${i}`}
                    aria-expanded={open}
                    aria-controls={`svc-body-${i}`}
                    onClick={() => toggle(i)}
                    onKeyDown={onKeyDown(i)}
                    className={`grid min-h-18 w-full grid-cols-[auto_auto_1fr_auto] items-center gap-4 py-[22px] text-left md:gap-[22px] md:py-[26px]
                      ${open
                        ? "lg:flex lg:cursor-default lg:flex-row lg:border-b lg:border-line lg:px-10"
                        : "lg:flex lg:h-full lg:flex-col lg:items-center lg:gap-[18px] lg:py-7"}`}
                  >
                    <span className="text-xs font-semibold tracking-[0.12em] text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <Icon name={s.icon} className="size-6 text-brand" />
                    <span
                      className={`font-head text-[19px] font-bold leading-tight tracking-[-0.015em] md:text-2xl
                        ${open ? "lg:whitespace-nowrap lg:text-[26px]" : "lg:mt-auto lg:rotate-180 lg:whitespace-nowrap lg:text-xl lg:[writing-mode:vertical-rl]"}`}
                    >
                      {copy.title}
                    </span>
                    <Icon name="plus" className={`transition-transform duration-300 lg:hidden ${open ? "rotate-45" : ""}`} />
                  </button>
                </h3>

                {open && (
                  <div
                    id={`svc-body-${i}`}
                    role="region"
                    aria-labelledby={`svc-btn-${i}`}
                    className="grid gap-6 pb-8 md:grid-cols-2 md:items-start md:gap-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-stretch lg:gap-0 lg:overflow-hidden lg:pb-0"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-navy lg:aspect-auto lg:h-full">
                      <Img image={s.image} className="size-full animate-image-in object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]" />
                    </div>
                    <div className="lg:overflow-auto lg:px-9 lg:py-8">
                      <p className="mb-5 animate-fade-up-fast text-muted">{copy.text}</p>
                      {copy.items.length > 0 && <ul className="mb-6 animate-fade-up-fast border-t border-line [animation-delay:60ms]">
                        {copy.items.map((item) => (
                          <li key={item} className="relative border-b border-line py-2.5 pl-[22px] text-[15px] font-medium before:absolute before:left-0.5 before:top-1/2 before:h-px before:w-2 before:bg-brand">
                            {item}
                          </li>
                        ))}
                      </ul>}
                      <ArrowLink to={`/services/${s.slug}`} className="animate-fade-up-fast [animation-delay:120ms]">
                        {copy.cta}
                      </ArrowLink>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
