import { ArrowButton, Eyebrow, Img } from "../common/ui";
import { IMAGES } from "../../data/content";

/** Closing call-to-action band used at the bottom of inner pages. */
export default function CtaBand({ title = "Let's engineer what's next.", text = "Tell us about your project and we'll help you find the right design solution." }) {
  return (
    <section aria-labelledby="cta-band-title" className="section-y on-dark relative isolate overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Img image={IMAGES.plant} alt="" sizes="100vw" position="50% 40%" className="size-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(12,32,67,0.95)_0%,rgba(12,32,67,0.88)_55%,rgba(12,32,67,0.75)_100%)]" />
      </div>
      <div className="container-x grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Eyebrow light data-reveal="">Your Next Project Starts Here</Eyebrow>
          <h2 id="cta-band-title" className="h2-display max-w-[18ch]" data-reveal="">{title}</h2>
          <p className="text-lead mt-5 max-w-[46ch] text-on-dark/85" data-reveal="">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3" data-reveal="">
          <ArrowButton to="/contact" className="max-[360px]:w-full">Discuss Your Project</ArrowButton>
        </div>
      </div>
    </section>
  );
}
