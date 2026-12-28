import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Stage } from "./stage";

const clamp = (value: number): number => Math.min(1, Math.max(0, value));
const all = (selector: string, root: ParentNode = document): HTMLElement[] => [...root.querySelectorAll<HTMLElement>(selector)];

function trip(): void {
  const page = document.documentElement;
  const canvas = document.querySelector<HTMLCanvasElement>("[data-stage]")!;
  const hero = document.querySelector<HTMLElement>("[data-hero]")!;
  const text = document.querySelector<HTMLElement>("[data-hero-text]")!;
  const hint = document.querySelector<HTMLElement>("[data-hero-hint]")!;
  const worlds = all("[data-world]");
  const rail = all("[data-rail]");
  const solid = document.querySelector<HTMLElement>("[data-solid]")!;
  const dawn = document.querySelector<HTMLElement>("[data-dawn]")!;
  let stage: Stage | undefined;

  const update = (): void => {
    const high = innerHeight;
    const flown = clamp(-hero.getBoundingClientRect().top / (hero.offsetHeight - high));
    const gone = clamp(flown / 0.26);
    text.style.opacity = String(1 - gone);
    text.style.transform = `translate3d(0, ${-gone * 70}px, 0)`;
    text.style.visibility = gone === 1 ? "hidden" : "";
    hint.style.opacity = String(1 - clamp(flown / 0.08));
    hero.style.setProperty("--veil", String(1 - gone));

    const tops = worlds.map((world) => world.getBoundingClientRect().top);
    let at = 0;
    tops.forEach((top, i) => {
      if (top < high) at = i;
    });
    const mix = clamp(1 - tops[at]! / high);

    worlds.forEach((world, i) => {
      const stay = world.offsetHeight - high;
      const through = -tops[i]! / stay;
      world.toggleAttribute("data-in", tops[i]! < high * 0.42 && through < 1.16);
      world.toggleAttribute("data-late", through > 0.5);
      rail[i]!.style.setProperty("--p", `${clamp((high * 0.42 - tops[i]!) / (stay + high * 0.42)) * 100}%`);
      const now = tops[i]! < high * 0.5 && tops[i]! + world.offsetHeight > high * 0.5;
      if (now) rail[i]!.setAttribute("aria-current", "true");
      else rail[i]!.removeAttribute("aria-current");
    });

    const morning = dawn.getBoundingClientRect();
    if (morning.top < high) stage?.show(morning.bottom > 0 ? { kind: "dawn", at: clamp(1 - morning.top / high) } : { kind: "off" });
    else if (solid.getBoundingClientRect().top <= 0) stage?.show({ kind: "off" });
    else stage?.show({ kind: "trip", at: flown < 1 ? flown : at === 0 ? 1 : at + mix });
  };

  const lost = (): void => {
    page.classList.remove("live", "staged");
    ScrollTrigger.refresh();
  };

  import("./stage")
    .then(async ({ mountStage }) => {
      stage = await mountStage(canvas, worlds.map((world) => world.dataset.world!), () => page.classList.add("staged"), lost);
      update();
    })
    .catch(lost);

  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();

  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const tilts = all("[data-tilt]").map((el) => ({
    x: gsap.quickTo(el, "rotationY", { duration: 0.9, ease: "power3.out" }),
    y: gsap.quickTo(el, "rotationX", { duration: 0.9, ease: "power3.out" }),
  }));
  addEventListener("pointermove", (event) => {
    const at = worlds.findIndex((world) => world.hasAttribute("data-in"));
    tilts[at]?.x((event.clientX / innerWidth - 0.5) * 22 - 7);
    tilts[at]?.y((0.5 - event.clientY / innerHeight) * 16);
  }, { passive: true });
}

function smoothScroll(): void {
  void import("lenis").then(({ default: Lenis }) => {
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.addEventListener("click", (event) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']:not(.skip)");
      const target = link && link.pathname === location.pathname ? document.getElementById(link.hash.slice(1)) : null;
      if (!target || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      history.pushState(null, "", link!.hash);
      lenis.scrollTo(target, { duration: 1.4 });
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    });
  });
}

function race(): void {
  const root = document.querySelector<HTMLElement>("[data-race]")!;
  const lanes = all(".lane", root).map((lane) => ({
    ms: Number(lane.dataset.ms),
    bar: lane.querySelector<HTMLElement>(".track i")!,
    clock: lane.querySelector<HTMLElement>("[data-clock]")!,
  }));
  const clock = { ms: 0 };
  const end = Math.max(...lanes.map((lane) => lane.ms));
  const paint = (): void =>
    lanes.forEach((lane) => {
      const at = Math.min(clock.ms, lane.ms);
      lane.bar.style.clipPath = `inset(0 ${100 - (at / lane.ms) * 100}% 0 0)`;
      lane.clock.textContent = at.toFixed(1);
    });
  paint();
  gsap.to(clock, { ms: end, duration: (end * 110) / 1000, ease: "none", onUpdate: paint, scrollTrigger: { trigger: root, start: "top 70%", once: true } });
}

function arrivals(): void {
  document.querySelectorAll<HTMLElement>("[data-statement]").forEach((block) =>
    gsap.fromTo(block.querySelectorAll(".sw"), { opacity: 0.16 }, { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: block, start: "top 78%", end: "bottom 50%", scrub: true } }),
  );

  all("[data-lines]").forEach((heading) =>
    gsap.from(heading.querySelectorAll(".word > span"), { yPercent: 112, duration: 1.1, ease: "expo.out", stagger: 0.045, scrollTrigger: { trigger: heading, start: "top 86%", once: true } }),
  );

  const blocks = all("[data-reveal]");
  gsap.set(blocks, { opacity: 0, y: 26 });
  ScrollTrigger.batch(blocks, {
    start: "top 90%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.07, overwrite: true }),
  });

  all("[data-count]").forEach((el) => {
    const state = { value: 0 };
    const target = Number(el.dataset.count);
    gsap.to(state, { value: target, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 95%", once: true }, onUpdate: () => (el.textContent = String(Math.round(state.value))) });
  });
}

export function initHome(): void {
  gsap.registerPlugin(ScrollTrigger);
  const bar = document.querySelector<HTMLElement>("[data-site-header]")!;
  const stick = (): boolean => bar.classList.toggle("is-stuck", scrollY > 40);
  addEventListener("scroll", stick, { passive: true });
  stick();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  smoothScroll();
  if (document.documentElement.classList.contains("live")) trip();
  race();
  arrivals();
}
