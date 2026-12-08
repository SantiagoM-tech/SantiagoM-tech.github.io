// Cria um elemento HTML com texto e classe opcionais.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function externalLink(href, text) {
  const link = el("a", "", text);
  link.href = href;
  if (!href.startsWith("mailto:")) {
    link.target = "_blank";
    link.rel = "noopener";
  }
  return link;
}

function tagList(items) {
  const list = el("ul", "tags");
  items.forEach((item) => list.append(el("li", "", item)));
  return list;
}

/* ---------- Componentes ---------- */
function renderSkills(lang) {
  const t = TRANSLATIONS[lang];
  const items = SKILLS.map((skill) => {
    const item = el("li", skill.featured ? "skill featured" : "skill");
    const title = el("h3");
    const dot = el("span", skill.featured ? "dot dot-featured" : "dot");
    dot.setAttribute("role", "img");
    dot.setAttribute("aria-label", t[skill.featured ? "skills.featured" : "skills.other"]);
    title.append(dot, skill.name[lang]);

    const body = el("div");
    body.append(el("p", "", skill.text[lang]));
    if (skill.tools.length) body.append(tagList(skill.tools));

    item.append(title, body);
    return item;
  });
  document.getElementById("skills-list").replaceChildren(...items);
}

function renderProjects(lang) {
  const t = TRANSLATIONS[lang];
  const cards = PROJECTS.map((project) => {
    const card = el("article", project.wide ? "project wide" : "project");

    const image = el("img");
    image.src = project.image;
    image.alt = `${t["projects.preview"]}: ${project.name[lang]}`;
    image.width = 640;
    image.height = 360;
    image.loading = "lazy";

    const body = el("div", "project-body");
    const footer = el("div", "project-footer");
    footer.append(
      el("span", "badge", t[`status.${project.status}`]),
      project.repo
        ? externalLink(project.repo, t["projects.repo"])
        : el("span", "muted", project.status === "practice" ? "" : t["projects.soon"])
    );
    body.append(el("h3", "", project.name[lang]), el("p", "", project.text[lang]), tagList(project.tech), footer);

    card.append(image, body);
    return card;
  });
  document.getElementById("projects-list").replaceChildren(...cards);
}

function renderSoftSkills(lang) {
  const items = SOFT_SKILLS.map((skill) => {
    const item = el("li");
    item.append(el("h3", "", skill.name[lang]), el("p", "", skill.text[lang]));
    return item;
  });
  document.getElementById("soft-list").replaceChildren(...items);
}

function renderContacts() {
  const entries = [
    ["GitHub", CONTACTS.github, "SantiagoM-tech"],
    ["Email", CONTACTS.email && `mailto:${CONTACTS.email}`, CONTACTS.email],
    ["LinkedIn", CONTACTS.linkedin, "Santiago Martins"]
  ].filter(([, href]) => href);

  document.querySelectorAll("[data-contacts]").forEach((list) => {
    const full = list.dataset.contacts === "full";
    list.replaceChildren(...entries.map(([label, href, value]) => {
      const item = el("li");
      if (full) item.append(el("span", "muted", label), externalLink(href, value));
      else item.append(externalLink(href, label));
      return item;
    }));
  });
}

/* ---------- Língua ---------- */
const langButton = document.getElementById("lang-toggle");

function setLanguage(lang) {
  const t = TRANSLATIONS[lang];
  document.documentElement.lang = lang === "pt" ? "pt-PT" : "en";
  document.querySelector('meta[name="description"]').content = t["meta.description"];

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t[node.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-label]").forEach((node) => {
    node.setAttribute("aria-label", t[node.dataset.i18nLabel]);
  });

  langButton.setAttribute("aria-label", t["lang.switch"]);
  langButton.querySelectorAll("span").forEach((span) => {
    span.classList.toggle("active", span.dataset.lang === lang);
  });

  renderSkills(lang);
  renderProjects(lang);
  renderSoftSkills(lang);

  // Guardar a escolha. Pode falhar em modo privado, daí o try.
  try { localStorage.setItem("lang", lang); } catch (error) { /* ignorar */ }
}

function savedLanguage() {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "pt";
  } catch (error) {
    return "pt";
  }
}

langButton.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "en" ? "pt" : "en");
});

/* ---------- Menu no telemóvel ---------- */
const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

/* ---------- Animações e secção ativa ---------- */
function setupObservers() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((node) => node.classList.add("visible"));
    return;
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    });
  });
  reveals.forEach((node) => revealObserver.observe(node));

}

// Marca no menu a secção atual.
function updateActiveLink() {
  const sections = [...document.querySelectorAll("main > section")];
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const current = atBottom
    ? sections[sections.length - 1]
    : sections.filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.4).pop() || sections[0];

  nav.querySelectorAll("a").forEach((link) => {
    link.setAttribute("aria-current", String(link.hash === `#${current.id}`));
  });
}

/* ---------- Arranque ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
renderContacts();
setLanguage(savedLanguage());
setupObservers();
updateActiveLink();
window.addEventListener("scroll", updateActiveLink, { passive: true });
