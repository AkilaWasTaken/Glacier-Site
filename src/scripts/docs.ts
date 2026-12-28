const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const morph = (change: () => void): ViewTransition | undefined => {
  if (reduced || !document.startViewTransition) {
    change();
    return undefined;
  }
  return document.startViewTransition(change);
};

function clips(): void {
  document.querySelectorAll<HTMLVideoElement>("[data-film] video").forEach((video) => {
    const button = video.parentElement?.querySelector("[data-hold]");
    let held = reduced;
    let seen = false;

    const sync = (): void => {
      if (seen && !held) void video.play().catch(() => undefined);
      else video.pause();
      button?.setAttribute("aria-pressed", String(held));
    };

    new IntersectionObserver(([entry]) => {
      seen = entry?.isIntersecting ?? false;
      sync();
    }).observe(video);
    button?.addEventListener("click", () => {
      held = !held;
      sync();
    });
  });
}

function glide(): void {
  document.querySelectorAll<HTMLElement>("[data-glide]").forEach((list) => {
    list.addEventListener("pointerover", (event) => {
      const link = (event.target as Element).closest("a");
      if (!link || event.pointerType !== "mouse") return;
      const top = link.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientTop;
      list.style.setProperty("--y", `${top}px`);
      list.style.setProperty("--n", `${link.offsetHeight}px`);
      void list.offsetWidth;
      list.dataset.on = "";
    });
    list.addEventListener("pointerleave", () => delete list.dataset.on);
  });
}

function drawer(): void {
  const shell = document.querySelector<HTMLElement>("[data-shell]");
  const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const side = document.querySelector<HTMLElement>("[data-nav]");

  const setOpen = (open: boolean): void => {
    shell?.classList.toggle("is-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggle?.addEventListener("click", () => setOpen(!shell?.classList.contains("is-open")));
  document.querySelector("[data-nav-scrim]")?.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });

  const active = side?.querySelector<HTMLElement>('[aria-current="page"]');
  if (side && active && active.offsetTop > side.clientHeight * 0.8) side.scrollTop = active.offsetTop - side.clientHeight / 2;
}

function pictures(): void {
  const zoomable = document.querySelectorAll<HTMLButtonElement>("[data-zoom]");
  if (zoomable.length === 0) return;

  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-label", "Picture");
  const large = document.createElement("img");
  viewer.append(large);
  document.querySelector("[data-shell]")?.append(viewer);

  let from: HTMLImageElement | null = null;

  const close = (): void => {
    const origin = from;
    if (!origin) return;
    from = null;
    large.style.viewTransitionName = "picture";
    const change = morph(() => {
      large.style.viewTransitionName = "";
      origin.style.viewTransitionName = "picture";
      viewer.close();
    });
    void change?.finished.finally(() => (origin.style.viewTransitionName = ""));
    if (!change) origin.style.viewTransitionName = "";
  };

  zoomable.forEach((button) =>
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      if (!image) return;
      from = image;
      large.src = image.currentSrc;
      large.alt = image.alt;
      large.width = image.naturalWidth;
      large.height = image.naturalHeight;
      image.style.viewTransitionName = "picture";
      const change = morph(() => {
        image.style.viewTransitionName = "";
        large.style.viewTransitionName = "picture";
        viewer.showModal();
      });
      void change?.finished.finally(() => (large.style.viewTransitionName = ""));
    }),
  );

  viewer.addEventListener("click", close);
  viewer.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
}

function copying(): void {
  const wire = (button: HTMLButtonElement, text: () => string | Promise<string>): void => {
    let timer = 0;
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(await text());
      button.dataset.copied = "";
      clearTimeout(timer);
      timer = window.setTimeout(() => delete button.dataset.copied, 1600);
    });
  };

  document.querySelectorAll<HTMLButtonElement>("[data-copy-page]").forEach((button) =>
    wire(button, () => fetch(button.dataset.copyPage ?? "").then((response) => response.text())),
  );
  document.querySelectorAll<HTMLButtonElement>("[data-copy-code]").forEach((button) =>
    wire(button, () => button.closest(".code-frame")?.querySelector("code")?.innerText ?? ""),
  );
}

clips();
glide();
drawer();
pictures();
copying();
