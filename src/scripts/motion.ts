import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function smoothScroll(): void {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.hash.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target || link.pathname !== window.location.pathname) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -40 });
    });
  });
}

function hero(): void {
  const section = document.querySelector<HTMLElement>("[data-hero]");
  const terrain = section?.querySelector<HTMLElement>("[data-hero-terrain]");
  const prop = section?.querySelector<HTMLElement>("[data-hero-prop]");
  const canvas = prop?.querySelector<HTMLCanvasElement>("[data-igloo]");
  if (!section || !terrain || !prop || !canvas) return;

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.5 },
    })
      .to(terrain, { y: 48 }, 0)
      .to(prop, { y: 10 }, 0);

    let active = true;
    let dispose: (() => void) | undefined;
    void import("./igloo").then(({ mountIgloo }) => {
      if (active) dispose = mountIgloo(canvas, section);
    }).catch(() => undefined);

    return () => {
      active = false;
      dispose?.();
    };
  });
}

function statement(): void {
  document.querySelectorAll<HTMLElement>("[data-statement]").forEach((block) => {
    gsap.fromTo(
      block.querySelectorAll(".sw"),
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: { trigger: block, start: "top 78%", end: "bottom 45%", scrub: true },
      },
    );
  });
}

function showcase(): void {
  gsap.matchMedia().add("(min-width: 901px)", () => {
    gsap.utils.toArray<HTMLElement>("[data-showcase]").forEach((project) => {
      const lines = [...project.querySelectorAll<HTMLElement>("[data-console-line]")];
      let shown = -1;

      const render = (count: number): void => {
        if (count === shown) return;
        lines.forEach((line, i) => line.classList.toggle("is-on", i < count));
        shown = count;
      };

      ScrollTrigger.create({
        trigger: project,
        start: "top 60%",
        end: "bottom bottom",
        onUpdate: (self) => render(Math.min(lines.length, Math.ceil(self.progress * (lines.length + 1)))),
        onLeave: () => render(lines.length),
      });

      gsap.from(project.querySelector(".console"), {
        y: 80,
        rotate: 1.2,
        autoAlpha: 0,
        ease: "expo.out",
        duration: 1.4,
        scrollTrigger: { trigger: project, start: "top 75%", once: true },
      });
    });
  });
}

function counters(): void {
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count ?? "0");
    const prefix = el.dataset.prefix ?? "";
    const suffix = el.dataset.suffix ?? "";
    const state = { value: 0 };
    el.textContent = `${prefix}0${suffix}`;
    gsap.to(state, {
      value: target,
      duration: 1.6,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top bottom", once: true },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(state.value)}${suffix}`;
      },
    });
  });
}

function reveals(): void {
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1.1, ease: "expo.out", stagger: 0.08, overwrite: true }),
  });

  gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((heading) => {
    gsap.set(heading, { visibility: "visible" });
    gsap.from(heading.querySelectorAll(".word > span"), {
      yPercent: 115,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.05,
      scrollTrigger: { trigger: heading, start: "top 85%", once: true },
    });
  });
}

function approach(): void {
  const section = document.querySelector<HTMLElement>("[data-approach]");
  const pin = section?.querySelector<HTMLElement>("[data-approach-pin]");
  const track = section?.querySelector<HTMLElement>("[data-approach-track]");
  const bar = section?.querySelector<HTMLElement>("[data-approach-bar]");
  if (!section || !pin || !track) return;

  gsap.matchMedia().add("(min-width: 901px)", () => {
    const distance = (): number => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin,
        start: "top top",
        end: () => `+=${distance()}`,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    if (bar) gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, scrub: true } });

    track.querySelectorAll<HTMLElement>(".panel").forEach((panel) => {
      gsap.from(panel, {
        y: 60,
        rotate: 2,
        autoAlpha: 0.2,
        ease: "power2.out",
        scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 95%", end: "left 60%", scrub: true },
      });
    });
  });
}

function magnetic(): void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    el.addEventListener("pointermove", (event) => {
      const box = el.getBoundingClientRect();
      x((event.clientX - box.left - box.width / 2) * 0.25);
      y((event.clientY - box.top - box.height / 2) * 0.35);
    });
    el.addEventListener("pointerleave", () => {
      x(0);
      y(0);
    });
  });
}

function header(): void {
  const bar = document.querySelector<HTMLElement>("[data-site-header]");
  if (!bar) return;
  ScrollTrigger.create({
    start: 40,
    onToggle: (self) => bar.classList.toggle("is-stuck", self.isActive),
  });
}

export function initMotion(): void {
  header();
  hero();
  if (reducedMotion) {
    gsap.set("[data-lines], [data-reveal]", { visibility: "visible", opacity: 1, y: 0 });
    return;
  }
  smoothScroll();
  statement();
  approach();
  showcase();
  magnetic();
  counters();
  reveals();
}
