import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP scroll reveals for [data-reveal] elements, step items and images.
 * Only elements below the fold are hidden (and only after JS runs), so content
 * is never hidden if scripts fail. Disabled under prefers-reduced-motion.
 */
export function useScrollReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const below = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92;
      const text = gsap.utils.toArray("[data-reveal]:not([data-reveal='image'])").filter(below);
      const images = gsap.utils.toArray("[data-reveal='image']").filter(below);
      const steps = gsap.utils.toArray("[data-step]").filter(below);

      gsap.set(text, { autoAlpha: 0, y: 24 });
      ScrollTrigger.batch(text, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.08, overwrite: true }),
      });

      images.forEach((el) =>
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, {
          clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "power3.out", clearProps: "clipPath",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        })
      );

      if (steps.length) {
        gsap.set(steps, { autoAlpha: 0, y: 20 });
        ScrollTrigger.create({
          trigger: steps[0].parentElement, start: "top 80%", once: true,
          onEnter: () => gsap.to(steps, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.12 }),
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => { window.removeEventListener("load", refresh); ctx.revert(); };
  }, [pathname]); // re-run for each page
}
