import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "../common/Icon";
import { ArrowButton, Eyebrow, ArrowLink } from "../common/ui";
import { NAV, SERVICES, IMAGES } from "../../data/content";
import { useIsDesktop, useScrolled } from "../../hooks";

function Logo({ light }) {
  return light ? (
    <img src={`${import.meta.env.BASE_URL}PETROPLANTICO-logo-white.png`} width="871" height="844" alt=""
         aria-hidden="true" className="block h-[68px] w-auto md:h-[84px]" />
  ) : (
    <img src={`${import.meta.env.BASE_URL}PETROPLANTICO-logo.png`} width="1277" height="1220" alt=""
         aria-hidden="true" className="block h-[68px] w-auto md:h-[84px]" />
  );
}

export default function Header() {
  const scrolled = useScrolled();
  const isDesktop = useIsDesktop();
  const { pathname } = useLocation();

  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);

  const headerRef = useRef(null);
  const megaLiRef = useRef(null);
  const megaBtnRef = useRef(null);
  const menuBtnRef = useRef(null);
  const mobileNavRef = useRef(null);
  const hoverTimer = useRef();

  const solid = (scrolled || megaOpen) && !menuOpen;
  const servicesActive = pathname.startsWith("/services");

  // Close menus whenever the route changes
  useEffect(() => { setMegaOpen(false); setMenuOpen(false); setSubOpen(false); }, [pathname]);

  // Escape closes menus; click outside closes the mega menu
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (megaOpen) { setMegaOpen(false); megaBtnRef.current?.focus(); }
      if (menuOpen) { setMenuOpen(false); menuBtnRef.current?.focus(); }
    };
    const onClick = (e) => { if (megaOpen && !megaLiRef.current?.contains(e.target)) setMegaOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [megaOpen, menuOpen]);

  // Lock scroll and move focus into the mobile menu while it's open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) mobileNavRef.current?.querySelector("a, button")?.focus();
  }, [menuOpen]);
  useEffect(() => { if (isDesktop) setMenuOpen(false); }, [isDesktop]);

  // Keep Tab focus inside the header while the mobile menu is open
  const trapFocus = (e) => {
    if (!menuOpen || e.key !== "Tab") return;
    const items = [...headerRef.current.querySelectorAll("a, button")].filter((el) => el.offsetParent !== null);
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const hoverOpen = (open) => {
    if (!isDesktop || !window.matchMedia("(hover: hover)").matches) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMegaOpen(open), open ? 120 : 200);
  };

  const megaKeys = (e) => {
    const items = [...megaLiRef.current.querySelectorAll("[data-mega-item]")];
    const i = items.indexOf(document.activeElement);
    if (["ArrowDown", "ArrowRight"].includes(e.key)) { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  };

  const navLink = (on) =>
    `relative inline-flex h-[var(--header-h)] items-center gap-1.5 px-1.5 font-head text-[15px] font-semibold transition-opacity lg:max-xl:text-sm
     after:absolute after:inset-x-1.5 after:bottom-[30px] after:h-0.5 after:origin-left after:transition-transform after:duration-300
     ${solid ? "after:bg-brand" : "after:bg-accent"}
     ${on ? "opacity-100 after:scale-x-100" : "opacity-90 after:scale-x-0 hover:opacity-100 hover:after:scale-x-100"}`;

  return (
    <header
      ref={headerRef}
      onKeyDown={trapFocus}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px
        ${solid ? "bg-white text-ink" : menuOpen ? "on-dark bg-navy text-white after:bg-white/15" : "on-dark text-white after:bg-white/15"}`}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link to="/" aria-label="Petroplantico — home" className="flex-none">
          <Logo light={!solid} />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden flex-1 lg:block">
          <ul className="flex justify-center gap-[clamp(2px,1.6vw,28px)]">
            {NAV.map((item) =>
              item.mega ? (
                <li key={item.id} ref={megaLiRef} onMouseEnter={() => hoverOpen(true)} onMouseLeave={() => hoverOpen(false)}
                    onBlur={(e) => { if (!megaLiRef.current.contains(e.relatedTarget)) setMegaOpen(false); }}>
                  <button
                    ref={megaBtnRef}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="mega-services"
                    onClick={() => setMegaOpen((o) => !o)}
                    onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setMegaOpen(true); setTimeout(() => megaLiRef.current.querySelector("[data-mega-item]")?.focus(), 30); } }}
                    className={navLink(servicesActive || megaOpen)}
                  >
                    {item.label} <Icon name="chevron" className={`size-4 transition-transform ${megaOpen ? "rotate-180" : ""}`} />
                  </button>

                  {/* Mega menu */}
                  <div
                    id="mega-services"
                    onKeyDown={megaKeys}
                    className={`absolute inset-x-0 top-full border-t border-line bg-white text-ink shadow-[0_24px_48px_-24px_rgba(12,32,67,0.28)] transition duration-200 [--focus:var(--color-brand)]
                      ${megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"}`}
                  >
                    <div className="mx-auto grid max-w-[1440px] grid-cols-[3fr_6fr_3fr] items-start gap-12 px-[clamp(48px,4.5vw,80px)] pb-11 pt-10">
                      <div>
                        <Eyebrow>Engineering services</Eyebrow>
                        <p className="mb-6 font-head text-xl font-semibold leading-snug tracking-tight">Integrated design across process, piping and plant.</p>
                        <ArrowLink to="/services" data-mega-item="">All services</ArrowLink>
                      </div>
                      <ul className="grid grid-cols-2 border-l border-t border-line">
                        {SERVICES.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/services/${s.slug}`}
                              data-mega-item=""
                              className="flex h-full items-start gap-4 border-b border-r border-line px-5 py-[22px] transition-colors hover:bg-mist focus-visible:bg-mist"
                            >
                              <span className="grid size-11 flex-none place-items-center border border-line bg-white text-brand">
                                <Icon name={s.icon} className="size-[22px]" />
                              </span>
                              <span>
                                <span className="mb-1 block font-head text-[15px] font-bold leading-snug">
                                  {s.title}
                                </span>
                                <span className="block text-sm leading-normal text-muted">{s.short}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <figure className="aspect-[4/4.4] overflow-hidden bg-navy">
                        <img src={IMAGES.plant.src} width="800" height="586" loading="lazy" decoding="async" className="size-full object-cover"
                             alt="Stainless steel distillation columns, vessels and heat exchangers at a process plant" />
                      </figure>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.id}>
                  <NavLink to={item.to} end={item.to === "/"} className={({ isActive }) => navLink(isActive)}>
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>

        <ArrowButton to="/contact" size="sm" className="hidden lg:inline-flex lg:max-xl:[&_svg]:hidden">Discuss Your Project</ArrowButton>

        {/* Mobile menu toggle */}
        <button
          ref={menuBtnRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((o) => !o)}
          className="-mr-3 grid size-12 place-items-center lg:hidden"
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span className="relative h-3 w-[22px]" aria-hidden="true">
            <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-300 ${menuOpen ? "top-[5.25px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all duration-300 ${menuOpen ? "top-[5.25px] -rotate-45" : "top-[10.5px]"}`} />
          </span>
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div id="mobile-nav" ref={mobileNavRef} className="on-dark fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto overscroll-contain bg-navy px-5 pb-10 pt-4 text-white md:px-9 lg:hidden">
          <nav aria-label="Mobile">
            <ul className="mb-8">
              {NAV.map((item, n) => (
                <li key={item.id} className="animate-fade-up-fast border-b border-white/14" style={{ animationDelay: `${n * 40}ms` }}>
                  {item.mega ? (
                    <>
                      <button type="button" aria-expanded={subOpen} aria-controls="mobile-services" onClick={() => setSubOpen((o) => !o)}
                              className={`flex w-full items-center justify-between py-[18px] font-head text-2xl font-semibold ${servicesActive ? "text-accent-soft" : ""}`}>
                        {item.label} <Icon name="plus" className={`transition-transform ${subOpen ? "rotate-45" : ""}`} />
                      </button>
                      {subOpen && (
                        <ul id="mobile-services" className="pb-4">
                          <li><Link to="/services" onClick={() => setMenuOpen(false)} className="block border-l border-white/14 py-2.5 pl-4 text-on-dark-muted">All services</Link></li>
                          {SERVICES.map((s) => (
                            <li key={s.slug}>
                              <Link to={`/services/${s.slug}`} onClick={() => setMenuOpen(false)}
                                    className="block border-l border-white/14 py-2.5 pl-4 text-on-dark-muted">{s.title}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink to={item.to} end={item.to === "/"} onClick={() => setMenuOpen(false)}
                             className={({ isActive }) => `flex py-[18px] font-head text-2xl font-semibold ${isActive ? "text-accent-soft" : ""}`}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
            <ArrowButton to="/contact" className="w-full" onClick={() => setMenuOpen(false)}>Discuss Your Project</ArrowButton>
          </nav>
        </div>
      )}
    </header>
  );
}
