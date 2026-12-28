export function tabs(root: HTMLElement, opened: (panel: HTMLElement) => void): void {
  const all = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const open = (target: HTMLButtonElement): void => {
    all.forEach((tab) => {
      const on = tab === target;
      const panel = document.getElementById(tab.getAttribute("aria-controls")!)!;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
      if (on) opened(panel);
    });
  };
  all.forEach((tab, i) => {
    tab.addEventListener("click", () => open(tab));
    tab.addEventListener("keydown", (event) => {
      const last = all.length - 1;
      const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = all[(next + all.length) % all.length]!;
      open(target);
      target.focus();
    });
  });
}
