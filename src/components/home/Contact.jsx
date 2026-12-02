import EnquiryForm from "../shared/EnquiryForm";
import { ArrowButton, Eyebrow, Img, twoLines } from "../common/ui";
import { IMAGES } from "../../data/content";

export default function Contact() {
  const focusForm = (e) => {
    e.preventDefault();
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => document.getElementById("enquiry-name")?.focus({ preventScroll: true }), 500);
  };

  return (
    <section id="contact" aria-labelledby="cta-title" className="section-y on-dark relative isolate overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Img image={IMAGES.plant} alt="" sizes="100vw" position="50% 40%" className="size-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(12,32,67,0.95)_0%,rgba(12,32,67,0.88)_50%,rgba(12,32,67,0.72)_100%)]" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0">
        <div className="@container lg:col-span-6">
          <Eyebrow light data-reveal="">Your Next Project Starts Here</Eyebrow>
          <h2 id="cta-title" className="mb-6 whitespace-nowrap font-head text-[min(clamp(2.5rem,1.4rem+3.8vw,5rem),var(--fit))] font-bold leading-[1.04] tracking-[-0.035em]" data-reveal=""
              {...twoLines(["Let's Engineer", "What's Next."])} />
          <p className="text-lead mb-9 max-w-[40ch] text-on-dark/85" data-reveal="">Tell us about your project and we'll help you find the right design solution.</p>
          <div className="flex flex-wrap gap-3" data-reveal="">
            <ArrowButton href="#enquiry" onClick={focusForm} className="max-[360px]:w-full">Discuss Your Project</ArrowButton>
            <ArrowButton to="/contact" variant="ghost" className="max-[360px]:w-full">Contact Our Team</ArrowButton>
          </div>
        </div>

        <EnquiryForm className="lg:col-span-5 lg:col-start-8" />
      </div>
    </section>
  );
}
