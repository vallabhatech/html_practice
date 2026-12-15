export function matchesCategory(categories, filter) {
  return filter === "all" || categories.split(/\s+/).includes(filter);
}

export function formatMessage(name, email, message) {
  return `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
}

export function initialize(document, window) {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  const links = [...nav.querySelectorAll("a")];
  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  links.forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  const desktop = window.matchMedia("(min-width: 761px)");
  desktop.addEventListener("change", closeMenu);

  // Native anchors provide keyboard navigation and update the URL fragment.
  const sections = links.map(link => document.querySelector(link.getAttribute("href")));
  if ("IntersectionObserver" in window) {
    const observer = new window.IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach(link => {
        if (link.getAttribute("href") === `#${visible.target.id}`) {
          link.setAttribute("aria-current", "location");
        } else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-75px 0px -45% 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }

  const filters = [...document.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll("[data-category]")];
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    let count = 0;
    projects.forEach(project => {
      const show = matchesCategory(project.dataset.category, button.dataset.filter);
      project.hidden = !show;
      if (show) count++;
    });
    document.querySelector("#project-status").textContent = `${count} projects shown.`;
  }));

  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new window.FormData(form);
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    if (!name || message.length < 10) {
      status.textContent = "Enter your name and a message of at least 10 characters.";
      return;
    }
    const text = formatMessage(name, String(data.get("email")), message);
    try {
      await window.navigator.clipboard.writeText(text);
      status.textContent = "Message copied. Paste it into LinkedIn.";
    } catch {
      const output = document.createElement("textarea");
      output.value = text;
      output.readOnly = true;
      output.setAttribute("aria-label", "Message to copy");
      status.replaceChildren(output);
      output.focus();
      output.select();
    }
  });
  document.querySelector("#year").textContent = String(new Date().getFullYear());
}

if (typeof document !== "undefined") initialize(document, window);
