import type { CSSProperties, ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  accent,
  lead,
  video,
  poster,
  image,
  imageAlt = "",
  focus,
  children,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  lead: string;
  video?: string;
  poster?: string;
  image?: string;
  imageAlt?: string;
  focus?: string;
  children?: ReactNode;
}) {
  const src = image || poster || "";
  const heroFocus = focus || (
    src.includes("paint-correction") ? "center 64%" :
    src.includes("exterior-detail") ? "center 72%" :
    src.includes("full-detail") ? "center 32%" :
    src.includes("hero-main") ? "center 42%" :
    src.includes("hero-detail") || src.includes("work-03") ? "center 48%" :
    src.includes("paint-finish") ? "center 78%" :
    src.includes("on-site") ? "center 42%" :
    "center 40%"
  );

  return (
    <section className="page-hero" aria-label={title} style={{ "--hero-focus": heroFocus } as CSSProperties}>
      <div className="page-hero__media">
        {video ? (
          <video src={video} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" data-autoplay-video style={{ objectPosition: heroFocus }} />
        ) : image ? (
          <img src={image} alt={imageAlt} width={1600} height={900} style={{ objectPosition: heroFocus }} />
        ) : null}
        <div className="page-hero__veil" />
      </div>
      <div className="container page-hero__inner">
        {eyebrow ? <p className="eyebrow eyebrow--on-dark">{eyebrow}</p> : null}
        <h1 className="page-hero__title">
          {title}
          {accent ? (
            <>
              <br />
              <span className="page-hero__accent">{accent}</span>
            </>
          ) : null}
        </h1>
        <p className="page-hero__lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}
