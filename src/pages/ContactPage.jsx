import PageHeader from "../components/shared/PageHeader";
import EnquiryForm from "../components/shared/EnquiryForm";
import Icon from "../components/common/Icon";
import { Eyebrow } from "../components/common/ui";
import { CONTACT_EMAILS, IMAGES } from "../data/content";
import { usePageMeta } from "../hooks";

export default function ContactPage() {
  usePageMeta("Contact", "Contact Petroplantico to discuss your process, piping or 3D plant design project.");

  return (
    <>
      <PageHeader
        title="Your Next Engineering Project Starts Here."
        intro="Planning a new industrial facility or optimising an existing plant? Let’s explore the right engineering solutions for your requirements."
        image={{ ...IMAGES.refinery, position: "70% 50%" }}
        crumbs={[{ label: "Contact" }]}
      />

      <section aria-labelledby="contact-title" className="section-y bg-mist">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-5">
            <Eyebrow>Get in Touch</Eyebrow>
            <h2 id="contact-title" className="h2-display mb-6">Let's Discuss Your Engineering Needs.</h2>
            <p className="text-lead mb-10 text-muted">Share your project requirements with our engineering team, and we’ll connect with you to explore tailored solutions and the next steps.</p>

            <ul aria-label="Email addresses" className="grid gap-px overflow-hidden border border-line bg-line">
              {CONTACT_EMAILS.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="group flex items-center gap-4 bg-white p-5 transition-colors hover:bg-mist">
                    <span className="grid size-11 flex-none place-items-center border border-line text-brand transition-colors group-hover:border-brand">
                      <Icon name="mail" className="size-5" />
                    </span>
                    <span className="grid min-w-0">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Email</span>
                      <span className="break-all font-medium text-ink group-hover:text-brand">{email}</span>
                    </span>
                  </a>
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
