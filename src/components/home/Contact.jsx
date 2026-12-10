import EnquiryForm from "../shared/EnquiryForm";
import { ArrowButton, Img, twoLines } from "../common/ui";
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
          <h2 id="cta-title" className="mb-6 whitespace-nowrap font-head text-[min(clamp(2rem,1.15rem+2.55vw,2.375rem),var(--fit))] font-bold leading-[1.12] tracking-[-0.025em]" data-reveal=""
              {...twoLines(["Looking for an Industrial", "Engineering Design Partner?"])} />
          <p className="text-lead mb-9 max-w-[46ch] text-on-dark/85" data-reveal="">Whether you are developing a new processing facility, expanding an existing plant or optimising industrial operations, our engineering team can help you explore the right design solutions.</p>
          <div className="flex flex-wrap gap-3" data-reveal="">
            <ArrowButton href="#enquiry" onClick={focusForm} className="max-[420px]:w-full">Discuss Your Engineering Requirements</ArrowButton>
          </div>
        </div>

        <EnquiryForm className="lg:col-span-5 lg:col-start-8" />
      </div>
    </section>
  );
}
