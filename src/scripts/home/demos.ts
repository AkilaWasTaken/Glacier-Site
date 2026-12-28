import { gsap } from "gsap";

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number): Promise<void> => new Promise((done) => setTimeout(done, still ? Math.min(ms, 300) : ms));

function demo(name: string, run: (root: HTMLElement, say: (text: string) => void) => (() => Promise<void> | void) | void): void {
  const root = document.querySelector<HTMLElement>(`[data-demo="${name}"]`);
  if (!root) return;
  const out = root.querySelector<HTMLElement>("[data-out]")!;
  const button = root.querySelector<HTMLButtonElement>("[data-act]");
  const act = run(root, (text) => (out.textContent = text));
  if (!act || !button) return;
  let busy = false;
  button.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    await act();
    busy = false;
  });
}

demo("crash", (root, say) => {
  const items = [...root.querySelectorAll<HTMLElement>(".slot i")];
  return async () => {
    say("Crashed. The hotbar is gone.");
    if (still) gsap.set(items, { autoAlpha: 0 });
    else
      items.forEach((item, i) =>
        gsap.to(item, { x: gsap.utils.random(-60, 60), y: 130, rotation: gsap.utils.random(-160, 160), autoAlpha: 0, duration: 0.7, delay: i * 0.03, ease: "power2.in" }),
      );
    await wait(1300);
    say("Starting again. The saved copy is on disk.");
    await wait(1100);
    gsap.set(items, { x: 0, rotation: 0, y: still ? 0 : -26 });
    gsap.to(items, { y: 0, autoAlpha: 1, duration: still ? 0 : 0.5, ease: "bounce.out", stagger: still ? 0 : 0.07 });
    await wait(900);
    say("All six are back.");
  };
});

demo("config", (root, say) => {
  const fresh = root.querySelectorAll("[data-new]");
  const version = root.querySelector<HTMLElement>("[data-version]")!;
  const input = root.querySelector("input")!;
  const button = root.querySelector("[data-act]")!;
  let updated = false;
  return () => {
    updated = !updated;
    fresh.forEach((line) => line.classList.toggle("on", updated));
    version.textContent = updated ? "4" : "3";
    button.textContent = updated ? "Go back" : "Update the plugin";
    say(updated ? `Two settings added. "${input.value}" is still yours.` : "Change the welcome line first, if you like.");
  };
});

demo("folia", (root, say) => {
  const chunks = root.querySelectorAll('[data-region="a"]');
  const button = root.querySelector("[data-act]")!;
  let slow = false;
  return () => {
    slow = !slow;
    chunks.forEach((chunk) => chunk.classList.toggle("slow", slow));
    button.textContent = slow ? "Let it catch up" : "Slow one region down";
    say(slow ? "One region lags. The other two don't notice." : "Three regions, each ticking on its own thread.");
  };
});

demo("jar", (root, say) => {
  const plugs = [...root.querySelectorAll<HTMLButtonElement>("[data-plug]")];
  plugs.forEach((plug) =>
    plug.addEventListener("click", () => {
      const on = plug.getAttribute("aria-pressed") !== "true";
      plug.setAttribute("aria-pressed", String(on));
      const left = plugs.filter((other) => other.getAttribute("aria-pressed") === "true").length;
      say(on ? `${plug.textContent} found and switched on.` : left ? `${plug.textContent} is gone. Everything else keeps running.` : "Running fine on its own again.");
    }),
  );
});

demo("stop", (root, say) => {
  const items = [...root.querySelectorAll<HTMLElement>(".stack li")];
  const button = root.querySelector("[data-act]")!;
  let stopped = false;
  return async () => {
    stopped = !stopped;
    for (const item of stopped ? [...items].reverse() : items) {
      item.classList.toggle("gone", stopped);
      say(`${item.textContent} ${stopped ? "released" : "registered"}.`);
      await wait(260);
    }
    button.textContent = stopped ? "Start it again" : "Stop the module";
    say(stopped ? "Last in, first out. Nothing left behind." : "The module holds five things.");
  };
});
