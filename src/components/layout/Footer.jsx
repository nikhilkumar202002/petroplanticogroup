import { Link } from "react-router-dom";
import Icon from "../common/Icon";
import { CONTACT, INDUSTRIES, SERVICES } from "../../data/content";

const COMPANY = [["About Us", "/about"], ["Services", "/services"], ["Industries", "/industries"], ["Projects", "/projects"], ["Contact", "/contact"]];
const SHORT = { "process-design": "Process Design", "piping-design": "Piping Design", "3d-plant-design": "3D Plant Design", "distillery-automation": "Distillery Automation" };

function Col({ title, children, id }) {
  return (
    <div id={id}>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white">{title}</h3>
      {children}
    </div>
  );
}

const linkCls = "inline-block py-[3px] transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer aria-labelledby="footer-heading" className="on-dark bg-deep pt-[clamp(64px,6vw,104px)] text-[15px] text-on-dark-muted">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="container-x">
        <div className="grid gap-10 pb-14 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-[4fr_2fr_2fr_2fr_3fr]">
          <div className="max-w-[34ch] sm:col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" aria-label="Petroplantico — home" className="inline-block">
              <img src={`${import.meta.env.BASE_URL}PETROPLANTICO-logo-white.png`} width="871" height="844" alt="" className="h-32 w-auto" />
            </Link>
            <p className="mt-5">Petroplantico Group is an industrial engineering design company offering process engineering, piping design, 3D plant modelling and distillery automation solutions for process industries.</p>
          </div>

          <nav aria-label="Company">
            <Col title="Company">
              <ul className="grid gap-2">{COMPANY.map(([l, to]) => <li key={l}><Link to={to} className={linkCls}>{l}</Link></li>)}</ul>
            </Col>
          </nav>

          <nav aria-label="Services">
            <Col title="Services">
              <ul className="grid gap-2">
                {SERVICES.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className={linkCls}>{SHORT[s.slug]}</Link></li>)}
              </ul>
            </Col>
          </nav>

          <nav aria-label="Industries">
            <Col title="Industries">
              <ul className="grid gap-2">
                {INDUSTRIES.slice(0, 5).map((ind) => <li key={ind.id}><Link to={`/industries#${ind.id}`} className={linkCls}>{ind.name}</Link></li>)}
              </ul>
            </Col>
          </nav>

          {/* DEV: address, phone, email and LinkedIn to be supplied — do not invent. */}
          <Col title="Contact" id="footer-contact">
            <ul className="grid gap-3">
              {CONTACT.map((c) => (
                <li key={c.label} className="grid">
                  <span className="text-[11px] uppercase tracking-[0.14em] opacity-80">{c.label}</span>
                  <span className={c.value ? "text-on-dark" : "text-todo"}>{c.value || "To be confirmed"}</span>
                </li>
              ))}
            </ul>
          </Col>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/14 pb-8 pt-6 text-[13px]">
          <p>© {new Date().getFullYear()} Petroplantico. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
          </ul>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="group inline-flex items-center gap-2.5 py-2 text-on-dark hover:text-white">
            Back to top <Icon name="arrow-up" className="size-5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
