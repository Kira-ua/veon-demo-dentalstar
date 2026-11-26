// Small progressive enhancements. The page works and shows all content without this file.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = window.matchMedia("(min-width: 900px)");

// Mobile menu (native popover): close after an anchor is chosen.
const menu = document.getElementById("mobile-menu") as (HTMLElement & { hidePopover?: () => void }) | null;
document.querySelectorAll<HTMLAnchorElement>("[data-close-menu]").forEach((a) => {
  a.addEventListener("click", () => menu?.hidePopover?.());
});

// Services: one open direction (list + panel on desktop, accordion on mobile).
document.querySelectorAll<HTMLElement>("[data-svc]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>(".svc__tab"));
  const panelOf = (t: HTMLButtonElement) => document.getElementById(t.getAttribute("aria-controls") ?? "");
  const open = (target: HTMLButtonElement) => {
    const wasOpen = target.getAttribute("aria-expanded") === "true";
    // On desktop one panel is always visible; on mobile a tap on the open item folds it.
    const closeOnly = wasOpen && !desktop.matches;
    if (wasOpen && desktop.matches) return;
    tabs.forEach((t) => {
      const on = t === target && !closeOnly;
      t.setAttribute("aria-expanded", String(on));
      panelOf(t)?.classList.toggle("is-open", on);
    });
    if (!desktop.matches && !closeOnly) {
      const r = target.getBoundingClientRect();
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
      if (r.top < header) window.scrollTo({ top: window.scrollY + r.top - header - 8, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };
  tabs.forEach((t) => t.addEventListener("click", () => open(t)));
  // Back to desktop with everything folded: reopen the first direction.
  desktop.addEventListener("change", () => {
    if (desktop.matches && !tabs.some((t) => t.getAttribute("aria-expanded") === "true") && tabs[0]) open(tabs[0]);
  });
});

// Works: category tabs (arrow keys) and picking a pair inside a category.
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((list) => {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls") ?? "")?.classList.toggle("is-active", on);
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const k = e.key;
      let next = -1;
      if (k === "ArrowRight") next = (i + 1) % tabs.length;
      else if (k === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (k === "Home") next = 0;
      else if (k === "End") next = tabs.length - 1;
      if (next >= 0) { e.preventDefault(); select(tabs[next], true); }
    });
  });
});
document.querySelectorAll<HTMLElement>("[data-works]").forEach((panel) => {
  const shots = Array.from(panel.querySelectorAll<HTMLElement>("[data-shot]"));
  const picks = Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-pick]"));
  picks.forEach((b) => b.addEventListener("click", () => {
    const n = b.dataset.pick;
    shots.forEach((s) => s.classList.toggle("is-active", s.dataset.shot === n));
    picks.forEach((p) => p.setAttribute("aria-pressed", String(p === b)));
  }));
});

// Call bar (mobile): shows once the hero has left the screen. Cookie line sits above it.
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const cookie = document.querySelector<HTMLElement>("[data-cookie]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", show);
    cookie?.classList.toggle("is-raised", show);
  }).observe(hero);
} else {
  bar?.classList.add("is-shown");
}

// Cookie note: compact, remembered locally once dismissed.
const KEY = "ds-cookie-ok";
let dismissed = false;
try { dismissed = localStorage.getItem(KEY) === "1"; } catch { dismissed = false; }
if (cookie && !dismissed) {
  cookie.hidden = false;
  cookie.querySelector("[data-cookie-ok]")?.addEventListener("click", () => {
    cookie.hidden = true;
    try { localStorage.setItem(KEY, "1"); } catch { /* storage blocked: the note just closes */ }
  });
}

// FutureLink: on touch there is no hover, so a tap shows the note for a moment; Enter/Space do the same.
document.querySelectorAll<HTMLElement>(".future-link").forEach((el) => {
  let timer = 0;
  const flash = () => {
    el.classList.add("is-tapped");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => el.classList.remove("is-tapped"), 1800);
  };
  el.addEventListener("click", flash);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flash(); }
  });
});
