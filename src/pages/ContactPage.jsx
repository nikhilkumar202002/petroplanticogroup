import PageHeader from "../components/shared/PageHeader";
import EnquiryForm from "../components/shared/EnquiryForm";
import Icon from "../components/common/Icon";
import { Eyebrow } from "../components/common/ui";
import { CONTACT, IMAGES } from "../data/content";
import { usePageMeta } from "../hooks";

export default function ContactPage() {
  usePageMeta("Contact", "Contact Petroplantico to discuss your process, piping or 3D plant design project.");

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Engineer What's Next."
        intro="Do you have an upcoming project? Tell us about it — we'll help you find the right design solution."
        image={{ ...IMAGES.refinery, position: "70% 50%" }}
        crumbs={[{ label: "Contact" }]}
      />

      <section aria-labelledby="contact-title" className="section-y bg-mist">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Eyebrow>Get in Touch</Eyebrow>
            <h2 id="contact-title" className="h2-display mb-6">Talk to our engineering team.</h2>
            <p className="text-lead mb-10 text-muted">Share your requirements using the form and our team will get back to you to discuss the next steps.</p>

            {/* DEV: contact details not yet supplied — do not invent. */}
            <ul className="grid gap-px overflow-hidden border border-line bg-line">
              {CONTACT.map((c, i) => (
                <li key={c.label} className="flex items-center gap-4 bg-white p-5">
                  <span className="grid size-11 flex-none place-items-center border border-line text-brand">
                    <Icon name={["pin", "mail", "phone"][i]} className="size-5" />
                  </span>
                  <span className="grid">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{c.label}</span>
                    <span className={c.value ? "font-medium" : "font-medium text-pending"}>{c.value || "To be confirmed"}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <EnquiryForm full className="border border-line" />
          </div>
        </div>
      </section>
    </>
  );
}
