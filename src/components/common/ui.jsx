import { Link } from "react-router-dom";
import Icon from "./Icon";

/** Renders a router <Link> for internal routes (`to`) or a plain <a> for anchors (`href`). */
function Anchor({ to, href, ...rest }) {
  return to ? <Link to={to} {...rest} /> : <a href={href} {...rest} />;
}

export function Eyebrow({ children, light = false, className = "", ...rest }) {
  return (
    <p className={`eyebrow ${light ? "eyebrow-light" : ""} ${className}`} {...rest}>
      {children}
    </p>
  );
}

export function ArrowButton({ variant = "primary", size, className = "", children, ...rest }) {
  return (
    <Anchor className={`btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`} {...rest}>
      {children} <Icon name="arrow" />
    </Anchor>
  );
}

export function ArrowLink({ light = false, className = "", children, ...rest }) {
  return (
    <Anchor className={`link-arrow ${light ? "text-accent-soft!" : ""} ${className}`} {...rest}>
      {children} <Icon name="arrow" />
    </Anchor>
  );
}

/**
 * Props for a heading that must stay on exactly two lines: each line is kept unbroken and the
 * font shrinks (via --fit, relative to the nearest @container) only when a line would not fit.
 */
export function twoLines([first, second]) {
  const longest = Math.max(first.length, second.length);
  return {
    style: { "--fit": `${(100 / (0.62 * longest)).toFixed(2)}cqi` },
    children: <>{first}<br />{second}</>,
  };
}

/** Section heading block. `split` puts supporting text in a right-hand column from md up. */
export function SectionHead({ label, title, text, split = false, dark = false, id, labelExtra }) {
  return (
    <div className={split ? "mb-[clamp(40px,4vw,72px)] md:grid md:grid-cols-2 md:items-end md:gap-10" : "mb-[clamp(40px,4vw,72px)] max-w-[820px]"}>
      <div className="@container">
        {label && (
          <Eyebrow light={dark} data-reveal="">
            {label} {labelExtra}
          </Eyebrow>
        )}
        {Array.isArray(title) ? (
          <h2 id={id} className={`h2-display whitespace-nowrap ${dark ? "text-white" : ""}`} data-reveal="" {...twoLines(title)} />
        ) : (
          <h2 id={id} className={`h2-display ${dark ? "text-white" : ""}`} data-reveal="">
            {title}
          </h2>
        )}
      </div>
      {text && (
        <p className={`text-lead mt-5 max-w-[46ch] md:mt-0 md:justify-self-end ${dark ? "text-on-dark-muted" : "text-muted"}`} data-reveal="">
          {text}
        </p>
      )}
    </div>
  );
}

/** Responsive <img> with explicit dimensions and lazy loading by default. */
export function Img({ image, alt, className = "", position, sizes, eager = false, ...rest }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes || image.sizes || "100vw"}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt ?? ""}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
      style={position || image.position ? { objectPosition: position || image.position } : undefined}
      {...rest}
    />
  );
}
