import { useRef } from "react";
import { SectionHead } from "../common/ui";
import { STEPS } from "../../data/content";
import { useInView } from "../../hooks";

/* Proposed workflow — requires client approval (see README). */
export default function Approach({ label = "05 / Our Approach", title = ["Precision at", "Every Stage."], steps = STEPS }) {
  const ref = useRef(null);
  const drawn = useInView(ref);

  return (
    <section id="approach" aria-labelledby="approach-title" className="section-y">
      <div className="container-x">
        <SectionHead id="approach-title" label={label} title={title} />
        <ol ref={ref} className="relative grid gap-9 lg:grid-cols-5 lg:gap-8">
          <li aria-hidden="true" role="presentation"
              className="absolute bottom-7 left-[27px] top-7 w-px bg-line lg:bottom-auto lg:left-7 lg:h-px lg:w-[calc((100%+32px)*0.8)]">
            <span className={`absolute inset-0 origin-top bg-brand transition-transform duration-[1400ms] ease-out-expo lg:origin-left
              ${drawn ? "scale-x-100 scale-y-100" : "scale-y-0 lg:scale-x-0 lg:scale-y-100"}`} />
          </li>
          {steps.map((step, i) => (
            <li key={step.title} data-step="" className="relative pl-[84px] lg:pl-0 lg:pt-[88px]">
              <span
                className={`absolute -top-1.5 left-0 grid size-14 place-items-center rounded-full border bg-white font-head text-[15px] font-bold text-brand transition-colors duration-500 lg:top-0
                  ${drawn ? "border-brand" : "border-line"}`}
                style={{ transitionDelay: drawn ? `${i * 250}ms` : "0ms" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-1.5 font-head text-[22px] font-bold tracking-[-0.015em]">{step.title}</h3>
              <p className="max-w-[30ch] text-[15px] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
