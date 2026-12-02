import PageHeader from "../components/shared/PageHeader";
import { usePageMeta } from "../hooks";

/* TEMPLATE CONTENT — generic structure only. Must be reviewed, completed and approved by
   Petroplantico's legal counsel before publishing. Bracketed items need real details. */
const LEGAL = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["Introduction", "This policy explains how Petroplantico (“we”, “us”) collects, uses and protects personal information when you visit this website or contact us."],
      ["Information we collect", "When you submit an enquiry we collect the details you provide, such as your name, email address, company, phone number and project information. Our website may also collect basic technical data such as browser type and pages visited."],
      ["How we use information", "We use your information to respond to enquiries, discuss potential projects and improve our website. We do not sell your personal information."],
      ["Sharing", "We may share information with service providers who help us operate the website or handle enquiries, under appropriate confidentiality obligations, or where required by law."],
      ["Retention", "We keep enquiry information only for as long as needed for the purposes above, or as required by law. [Retention period to be confirmed.]"],
      ["Your rights", "Depending on applicable law, you may request access to, correction of or deletion of your personal information. Contact us using the details below."],
      ["Contact", "For privacy questions, contact us at [email address to be confirmed]."],
    ],
  },
  terms: {
    title: "Terms & Conditions",
    sections: [
      ["Use of this website", "By using this website you agree to these terms. The content is provided for general information about Petroplantico's services and may change without notice."],
      ["No professional advice", "Information on this website does not constitute engineering advice for any specific project. Engineering services are provided only under a written agreement."],
      ["Intellectual property", "All content, logos and images on this website are owned by or licensed to Petroplantico and may not be reproduced without permission."],
      ["Limitation of liability", "To the extent permitted by law, Petroplantico is not liable for any loss arising from use of this website or reliance on its content."],
      ["External links", "Links to third-party websites are provided for convenience; we are not responsible for their content."],
      ["Governing law", "These terms are governed by the laws of [jurisdiction to be confirmed]."],
      ["Contact", "Questions about these terms can be sent to [email address to be confirmed]."],
    ],
  },
};

export default function LegalPage({ kind }) {
  const page = LEGAL[kind];
  usePageMeta(page.title);
  return (
    <>
      <PageHeader eyebrow="Legal" title={page.title} crumbs={[{ label: page.title }]} />
      <section className="section-y">
        <div className="container-x">
          <div className="max-w-[72ch]">
            <p className="mb-10 rounded-[2px] border border-pending-line bg-pending-bg px-5 py-4 text-sm text-pending" role="note">
              Template content — to be reviewed and completed by Petroplantico's legal counsel before publishing.
            </p>
            {page.sections.map(([h, p], i) => (
              <div key={h} className="mb-8">
                <h2 className="mb-2 font-head text-xl font-bold tracking-[-0.01em]">{i + 1}. {h}</h2>
                <p className="text-muted">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
