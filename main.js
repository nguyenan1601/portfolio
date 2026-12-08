const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Duplicate the ticker list so the loop is seamless. */
const ticker = document.getElementById("ticker");
if (ticker && !reduceMotion) {
  const clone = ticker.firstElementChild.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  ticker.append(clone);
}

/* Reveal on scroll. */
const reveals = document.querySelectorAll(".reveal");
if (!reduceMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* Nav section state: color + weight only, never an underline. */
const navLinks = [...document.querySelectorAll(".nav__links a")];
const byId = new Map(navLinks.map((a) => [a.hash.slice(1), a]));
const navIO = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const link = byId.get(entry.target.id);
      if (!link) continue;
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      } else if (link.getAttribute("aria-current") === "true") {
        link.removeAttribute("aria-current");
      }
    }
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
byId.forEach((_, id) => {
  const section = document.getElementById(id);
  if (section) navIO.observe(section);
});

/* Local time in Ho Chi Minh City. */
const clockFmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Ho_Chi_Minh",
});
const clocks = [...document.querySelectorAll("#clock, #clock-foot")];
function tick() {
  const now = new Date();
  const text = clockFmt.format(now);
  clocks.forEach((el) => {
    el.textContent = text;
    el.dateTime = now.toISOString();
  });
}
tick();
setInterval(tick, 20000);

/* Copy email. */
const copyBtn = document.getElementById("copy");
if (copyBtn) {
  const label = copyBtn.querySelector(".copy__label");
  const original = label.textContent;
  copyBtn.addEventListener("click", async () => {
    const value = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    label.textContent = "Copied";
    copyBtn.classList.add("is-copied");
    setTimeout(() => {
      label.textContent = original;
      copyBtn.classList.remove("is-copied");
    }, 1800);
  });
}
