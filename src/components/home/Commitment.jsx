import { twoLines } from "../common/ui";

export default function Commitment() {
  return (
    <section id="commitment" aria-labelledby="commitment-title" className="section-y">
      <div className="container-x grid gap-8 md:grid-cols-2 md:gap-14">
        <div className="@container border-t border-ink pt-6">
          <h2 id="commitment-title" className="h2-display whitespace-nowrap" data-reveal="" {...twoLines(["Committed to Quality, Innovation", "and Engineering Excellence"])} />
        </div>
        <div className="grid content-start gap-5 md:pt-6" data-reveal="">
          <p className="text-lead leading-normal">
            At Petroplantico Group, we believe effective industrial engineering goes beyond technical design. It requires an understanding of operational challenges, project economics, safety considerations and long-term facility requirements.
          </p>
          <p className="text-muted">
            Our approach combines responsible engineering practices with advanced design technologies to develop practical, reliable and efficient industrial solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
