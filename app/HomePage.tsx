import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { content, type Lang } from "~/content";
import { Header, HEADER_IMPACT_DELAY } from "~/Header";
import { usePrefersReducedMotion } from "~/usePrefersReducedMotion";
import { WorkRow } from "~/WorkRow";

gsap.registerPlugin(ScrollTrigger);

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function HomePage(props: { lang: Lang }) {
  const t = content[props.lang];
  const logoRef = useRef<SVGSVGElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const mouse = useMousePosition();

  // The letter impact brings up the hero light, then the room's ambient light.
  useGSAP(
    () => {
      if (prefersReduced) return;
      gsap.fromTo(
        ".hero-glow",
        { opacity: 0, scale: 0.32 },
        {
          opacity: 1,
          scale: 1,
          delay: HEADER_IMPACT_DELAY,
          duration: 1.8,
          ease: "power3.out",
        },
      );
      gsap.fromTo(
        rootRef.current,
        { "--light-level": 0 },
        {
          "--light-level": 1,
          delay: HEADER_IMPACT_DELAY + 0.12,
          duration: 2.2,
          ease: "power2.out",
        },
      );
    },
    { dependencies: [prefersReduced], scope: rootRef, revertOnUpdate: true },
  );

  // Logo drifts with the cursor and nudges the glow behind it.
  useGSAP(
    () => {
      if (prefersReduced) return;
      if (mouse.x === null && mouse.y === null) return;
      const xPercent =
        ((mouse.x ?? 1) / window.innerWidth) * 100;
      const yPercent =
        ((mouse.y ?? 1) / window.innerHeight) * 100;
      const swing = Math.max(xPercent, yPercent) - 50;
      const scale = 1 + swing * 0.002;

      gsap.to(logoRef.current, {
        rotate: swing * 0.1,
        scale,
        duration: 2,
      });
      gsap.to("#topFadeDecor", {
        scale: Math.max(1, scale),
        duration: 2,
      });
    },
    { dependencies: [mouse.x, mouse.y, prefersReduced] },
  );

  // One reveal for every row/section — a clean rise, no wobble.
  useGSAP(
    () => {
      if (prefersReduced) return;
      gsap.utils
        .toArray<HTMLElement>(".reveal")
        .forEach((el) => {
          // The hidden start state comes from critical CSS (.js .reveal),
          // so this only ever animates toward visible — nothing to snap.
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });
    },
    { dependencies: [prefersReduced], scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="site-shell relative isolate flex min-h-screen w-full flex-col"
    >
      <BackgroundDecor />
      <Header logoRef={logoRef} lang={props.lang} />

      <main className="relative mx-auto w-full max-w-5xl px-6 sm:px-8">
        <div className="rule-fade" aria-hidden="true" />

        {/* Thesis ------------------------------------------------ */}
        <section className="reveal py-16 sm:py-20 lg:py-24">
          <h2 className="display max-w-4xl text-3xl leading-[1.08] sm:text-5xl lg:text-6xl">
            {t.intro.statement}
          </h2>
          <div className="mt-8 grid max-w-3xl gap-6 md:grid-cols-2 md:gap-10">
            {t.intro.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-orange-50/70 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Capabilities ------------------------------------------ */}
        <section className="border-t border-line py-16 sm:py-20 lg:py-24">
          <SectionHeading>{t.services.heading}</SectionHeading>
          <ul className="mt-10 grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3 lg:gap-x-14">
            {t.services.items.map((service, i) => (
              <li
                key={service.title}
                className="row row--tight reveal border-t border-line pt-5 pb-7"
              >
                <span className="ordinal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-bold text-orange-50/90">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-orange-50/60">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Work -------------------------------------------------- */}
        <section className="section-light section-light--work border-t border-line py-16 sm:py-20 lg:py-24">
          <SectionHeading>{t.projects.heading}</SectionHeading>
          <div className="mt-10">
            {t.projects.items.map((project, i) => (
              <WorkRow
                key={project.client}
                project={project}
                index={i}
              />
            ))}
          </div>
        </section>

        {/* Contact ----------------------------------------------- */}
        <section className="section-light section-light--contact border-t border-line py-16 sm:py-20 lg:py-24">
          <div className="reveal">
            <h2 className="display max-w-3xl text-3xl leading-[1.08] sm:text-5xl lg:text-6xl">
              {t.contact.heading}
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-orange-50/70 sm:text-base">
              {t.contact.lead}
            </p>
            <a
              href={`mailto:${t.contact.emailLabel}`}
              className="ember-link mt-10 inline-flex items-baseline gap-3 text-xl font-extrabold tracking-tight text-orange-100 transition-colors hover:text-white sm:text-3xl lg:text-4xl"
            >
              {t.contact.emailLabel}
              <span aria-hidden="true" className="text-[0.55em]">
                ↗
              </span>
            </a>
          </div>
        </section>
      </main>

      <footer className="relative mx-auto w-full max-w-5xl px-6 pb-14 sm:px-8">
        <div className="flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-orange-50/50">
            {t.contact.location}
          </p>
          <ul
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label={t.contact.socialLabel}
          >
            {t.contact.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-orange-50/60 transition-colors hover:text-orange-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading(props: { children: ReactNode }) {
  return (
    <h2 className="reveal display max-w-2xl text-2xl leading-tight sm:text-4xl">
      {props.children}
    </h2>
  );
}

function BackgroundDecor() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-black"
      aria-hidden="true"
    >
      <div id="topFadeDecor" className="hero-light-position">
        <div className="hero-glow" />
      </div>
      <div className="ambient-light absolute inset-0">
        <div className="light-grid absolute inset-0" />
        <div className="light-wash absolute inset-0" />
      </div>
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ background: NOISE }}
      />
    </div>
  );
}

function useMousePosition() {
  const [pos, setPos] = useState<{
    x: number | null;
    y: number | null;
  }>({ x: null, y: null });

  useEffect(() => {
    const onMove = (ev: MouseEvent) =>
      setPos({ x: ev.clientX, y: ev.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return pos;
}
