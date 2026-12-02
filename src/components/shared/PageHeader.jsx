import { Link } from "react-router-dom";
import { Eyebrow, Img } from "../common/ui";

/** Dark banner used at the top of every inner page (the header sits transparently over it). */
export default function PageHeader({ eyebrow, title, intro, image, crumbs = [], children }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
      {image && (
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Img image={image} eager alt="" sizes="100vw" className="size-full animate-hero-image object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
      )}
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-x pb-[clamp(56px,6vw,96px)] pt-[calc(var(--header-h)+clamp(48px,6vw,96px))]">
        <nav aria-label="Breadcrumb" className="mb-8 animate-fade-up text-[13px] text-on-dark-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <Eyebrow light className="animate-fade-up">{eyebrow}</Eyebrow>}
        <h1 className="max-w-[18ch] animate-fade-up font-head text-[clamp(2.25rem,1.3rem+3.6vw,4.5rem)] font-bold leading-[1.06] tracking-[-0.03em] [animation-delay:80ms]">
          {title}
        </h1>
        {intro && <p className="text-lead mt-6 max-w-[54ch] animate-fade-up text-on-dark/85 [animation-delay:160ms]">{intro}</p>}
        {children && <div className="mt-8 animate-fade-up [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  );
}
