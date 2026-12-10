import { useState } from "react";
import Icon from "../common/Icon";
import { ArrowButton, Eyebrow, Img } from "../common/ui";
import { IMAGES } from "../../data/content";

const BANNER_VIDEOS = [`${import.meta.env.BASE_URL}video/hero-banner-1.mp4`, `${import.meta.env.BASE_URL}video/herobanner-2.mp4`];

const CAPS = [
  ["process", "Process Engineering"],
  ["piping", "Piping Engineering"],
  ["cube", "3D Plant Design"],
  ["automation", "Distillery Automation"],
];

const delay = (s) => ({ animationDelay: `${s}s` });

export default function Hero() {
  const [videoIndex, setVideoIndex] = useState(0);

  return (
    <section id="home" aria-labelledby="hero-title" className="on-dark relative isolate flex h-screen min-h-fit flex-col justify-end overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 -z-10">
        <Img image={IMAGES.refinery} eager fetchPriority="high" sizes="100vw" position="72% 50%"
             className="size-full object-cover"
             alt="" />
        <video
          key={BANNER_VIDEOS[videoIndex]}
          src={BANNER_VIDEOS[videoIndex]}
          poster={IMAGES.refinery.src}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={() => setVideoIndex((index) => (index + 1) % BANNER_VIDEOS.length)}
          className="absolute inset-0 size-full object-cover"
          aria-hidden="true"
        />
      </div>
      <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-x @container pb-10 pt-[calc(var(--header-h)+64px)] md:pb-[72px] lg:pb-24">
        <Eyebrow light className="mb-6 animate-fade-up whitespace-nowrap max-xs:text-[10px] max-xs:tracking-[0.1em] max-xs:before:hidden" style={delay(0.05)}>Integrated Engineering &amp; Design Solutions</Eyebrow>
        {/* Mobile/tablet: larger text that wraps. Desktop: exactly two lines, sized to fit. */}
        <h1 id="hero-title" className="font-head text-[clamp(1.875rem,1.2rem+3vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] lg:whitespace-nowrap lg:text-[min(clamp(1.25rem,1rem+3.6vw,4.5rem),var(--fit))] lg:leading-[1.06]" style={{ "--fit": "4.24cqi" }}>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="inline-block animate-rise" style={delay(0.15)}>Industrial Engineering Design Services</span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="inline-block animate-rise" style={delay(0.3)}>for Complex <span className="text-accent-soft">Process Industries</span></span>
          </span>
        </h1>
        <p className="text-lead mt-7 max-w-[40rem] animate-fade-up leading-relaxed text-on-dark/90" style={delay(0.5)}>
          From process simulation and piping engineering to advanced 3D plant design, we develop integrated engineering solutions for efficient, reliable and sustainable industrial operations.
        </p>
        <div className="mt-9 flex animate-fade-up flex-wrap gap-3" style={delay(0.62)}>
          <ArrowButton href="#services" className="max-[360px]:w-full">Explore Our Services</ArrowButton>
          <ArrowButton to="/contact" variant="ghost" className="max-[360px]:w-full">Discuss Your Project</ArrowButton>
        </div>
      </div>

      <div className="container-x border-t border-white/15 pb-6 pt-5">
        {/* Mobile: capabilities scroll in an endless loop (two copies, the second hidden from screen readers) */}
        <div className="-mx-5 animate-fade-up overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto md:hidden" style={delay(0.8)}>
          <div className="flex w-max animate-marquee motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-label={copy ? undefined : "Capabilities"} aria-hidden={copy ? "true" : undefined}
                  className="flex shrink-0 gap-8 pr-8 text-sm font-medium text-on-dark/80">
                {CAPS.map(([icon, label]) => (
                  <li key={label} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                    <Icon name={icon} className="size-5 text-accent-soft" />
                    {label}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <ul aria-label="Capabilities" className="hidden animate-fade-up flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-on-dark/80 md:flex" style={delay(0.8)}>
          {CAPS.map(([icon, label]) => (
            <li key={label} className="inline-flex items-center gap-2.5">
              <Icon name={icon} className="size-5 text-accent-soft" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
