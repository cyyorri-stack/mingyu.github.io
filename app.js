import { projects, site } from "./content.js";

const view = document.querySelector("[data-view]");
const header = document.querySelector("[data-header]");
const footer = document.querySelector("[data-footer]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const pageWipe = document.querySelector("[data-page-wipe]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCaption = document.querySelector("[data-lightbox-caption]");
const lightboxCount = document.querySelector("[data-lightbox-count]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let currentLightboxItems = [];
let currentLightboxIndex = 0;
let routeTransitioning = false;

const escapeHTML = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const pad = (number) => String(number).padStart(2, "0");

function updateMetadata(title, description) {
  document.title = title;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", description);
  document
    .querySelector('meta[property="og:title"]')
    ?.setAttribute("content", title);
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute("content", description);
}

function projectByIndex(index) {
  return projects[(index + projects.length) % projects.length];
}

function projectCard(project, index, compact = false) {
  return `
    <article class="work-card work-card--${index + 1}${compact ? " work-card--compact" : ""}" data-reveal>
      <a class="work-card-link" href="#/project/${project.id}" aria-label="View ${escapeHTML(project.title)}">
        <figure class="work-media">
          <img
            src="${escapeHTML(project.cover)}"
            alt="${escapeHTML(project.coverAlt)}"
            loading="${index < 2 ? "eager" : "lazy"}"
            width="1600"
            height="1200"
          />
          <span class="work-view" aria-hidden="true">View project</span>
        </figure>
        <div class="work-caption">
          <div class="work-index">${pad(index + 1)}</div>
          <div>
            <h3>${escapeHTML(project.title)}</h3>
            <p>${escapeHTML(project.category)}</p>
          </div>
          <span class="work-year">${escapeHTML(project.year)}</span>
        </div>
      </a>
    </article>
  `;
}

function worksSection({ compact = false } = {}) {
  return `
    <section class="works-section" id="selected-works" aria-labelledby="works-heading">
      <header class="section-header" data-reveal>
        <span class="eyebrow">Portfolio / ${pad(projects.length)} projects</span>
        <h2 id="works-heading">Selected Works</h2>
        <p>Animation, visual development, character design, and moving-image studies.</p>
      </header>
      <div class="works-grid">
        ${projects.map((project, index) => projectCard(project, index, compact)).join("")}
      </div>
    </section>
  `;
}

function homePage() {
  return `
    <section class="cover cover--artwork" aria-labelledby="cover-title">
      <h1 class="sr-only" id="cover-title">LIMINAL — Portfolio of Mingyu Cai</h1>
      <figure class="cover-artwork">
        <img
          src="${escapeHTML(site.cover.src)}"
          alt="${escapeHTML(site.cover.alt)}"
          width="${escapeHTML(site.cover.width)}"
          height="${escapeHTML(site.cover.height)}"
          fetchpriority="high"
          decoding="async"
        />
      </figure>
      <a class="scroll-cue" href="#selected-works" data-scroll-cue>
        <span>Scroll to explore</span>
        <i aria-hidden="true"></i>
      </a>
    </section>
  
    ${worksSection({ compact: true })}

    <section class="home-statement" data-reveal>
      <p class="eyebrow">Practice / Point of view</p>
      <blockquote>
        “Exploring the quiet space between character, motion, and emotion.”
      </blockquote>
      <a class="text-link" href="#/about">About the artist <span aria-hidden="true">↗</span></a>
    </section>
     <iframe width="560" height="315" src="https://www.youtube.com/embed/q-1N_9RzBSk?si=bhYr1m0c-zLEOl0s" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/Zu1GRRgEWDw?si=Uisdd1FlbQ9fPWMt" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  `;
}

function workPage() {
  return `
    <section class="interior-intro page-top" aria-labelledby="work-title">
      <div class="interior-number" aria-hidden="true">01</div>
      <div class="interior-heading" data-reveal>
        <span class="eyebrow">Archive / Selected projects</span>
        <h1 id="work-title">Work</h1>
      </div>
      <p class="interior-copy" data-reveal>
        A collection of animation, character, and visual development projects.
        Individual pages provide expanded space for process, stills, and film.
      </p>
    </section>
    ${worksSection()}
    <iframe width="560" height="315" src="https://www.youtube.com/embed/q-1N_9RzBSk?si=bhYr1m0c-zLEOl0s" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/Zu1GRRgEWDw?si=Uisdd1FlbQ9fPWMt" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `;
}

function aboutPage() {
  const skillGroups = Object.entries(site.skills)
    .map(
      ([title, skills]) => `
        <div class="skill-row">
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(skills)}</p>
        </div>
      `,
    )
    .join("");

  const cvLink = site.cv.href
    ? `<a class="button-link" href="${escapeHTML(site.cv.href)}" download>${escapeHTML(site.cv.label)} <span aria-hidden="true">↓</span></a>`
    : `<span class="button-link button-link--disabled" aria-disabled="true">${escapeHTML(site.cv.label)} <small>Add a CV link in content.js</small></span>`;

  return `
    <section class="interior-intro page-top" aria-labelledby="about-title">
      <div class="interior-number" aria-hidden="true">02</div>
      <div class="interior-heading" data-reveal>
        <span class="eyebrow">Artist / Profile</span>
        <h1 id="about-title">About</h1>
      </div>
      <p class="interior-copy" data-reveal>
        ${escapeHTML(site.introduction)}
      </p>
    </section>

    <section class="about-portrait" data-reveal>
      <figure class="portrait-placeholder">
        <div class="portrait-figure" aria-hidden="true">
          <span></span>
        </div>
        <figcaption>Portrait or personal artwork / Replace in content.js</figcaption>
      </figure>
      <div class="portrait-note">
        <span class="eyebrow">Field</span>
        <p>${escapeHTML(site.discipline)}</p>
      </div>
    </section>

    <section class="about-grid">
      <aside data-reveal>
        <span class="eyebrow">01 / Introduction</span>
      </aside>
      <div class="about-body" data-reveal>
        <h2>Between image<br />and feeling.</h2>
        <p>${escapeHTML(site.introduction)}</p>
        <p>
          Replace this editable introduction with a more personal statement about
          the ideas, questions, and experiences that shape your practice.
        </p>
      </div>
    </section>

    <section class="about-grid">
      <aside data-reveal>
        <span class="eyebrow">02 / Creative interests</span>
      </aside>
      <div class="interest-list" data-reveal>
        ${site.interests
          .map(
            (interest, index) => `
            <div><span>${pad(index + 1)}</span>${escapeHTML(interest)}</div>
          `,
          )
          .join("")}
      </div>
    </section>

    <section class="about-grid">
      <aside data-reveal>
        <span class="eyebrow">03 / Artistic approach</span>
      </aside>
      <div class="about-body about-body--large" data-reveal>
        <p>${escapeHTML(site.approach)}</p>
      </div>
    </section>

    <section class="about-grid">
      <aside data-reveal>
        <span class="eyebrow">04 / Skills</span>
      </aside>
      <div class="skills-list" data-reveal>
        ${skillGroups}
      </div>
    </section>

    <section class="about-grid">
      <aside data-reveal>
        <span class="eyebrow">05 / Education</span>
      </aside>
      <div class="education-row" data-reveal>
        <div>
          <h3>${escapeHTML(site.education.institution)}</h3>
          <p>${escapeHTML(site.education.degree)}</p>
        </div>
        <span>${escapeHTML(site.education.dates)}</span>
      </div>
    </section>

    <section class="cv-section" data-reveal>
      <div>
        <span class="eyebrow">Curriculum vitae</span>
        <h2>Experience, education,<br />and selected recognition.</h2>
      </div>
      ${cvLink}
    </section>
  `;
}

function contactLink(label, value) {
  if (!value) return "";

  let href = value;
  if (label === "Email" && !value.startsWith("mailto:")) href = `mailto:${value}`;
  if (!value.startsWith("http") && !value.startsWith("mailto:")) href = `https://${value}`;

  return `
    <a href="${escapeHTML(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""}>
      <span>${escapeHTML(label)}</span>
      <span aria-hidden="true">↗</span>
    </a>
  `;
}

function contactPage() {
  const links = [
    contactLink("Email", site.social.email),
    contactLink("Instagram", site.social.instagram),
    contactLink("ArtStation", site.social.artstation),
    contactLink("Behance", site.social.behance),
    contactLink("LinkedIn", site.social.linkedin),
  ]
    .filter(Boolean)
    .join("");

  return `
    <section class="contact-page page-top" aria-labelledby="contact-title">
      <div class="contact-index" aria-hidden="true">03</div>
      <div class="contact-heading" data-reveal>
        <span class="eyebrow">Conversations / Collaborations</span>
        <h1 id="contact-title">
          Let’s make<br />
          something<br />
          moving.
        </h1>
      </div>
      <div class="contact-body" data-reveal>
        <p>
          For project enquiries, collaboration, or a conversation about
          animation and visual storytelling, get in touch.
        </p>
        ${
          links
            ? `<div class="contact-links">${links}</div>`
            : `<div class="contact-empty">
                <span class="eyebrow">Contact details not yet published</span>
                <p>Add your verified email and social links in <code>content.js</code>. Only supplied links will appear here.</p>
              </div>`
        }
      </div>
    </section>
    <section class="contact-footer-note" data-reveal>
      <span>Based between imagination and motion.</span>
      <span>Available for selected projects.</span>
    </section>
  `;
}

function renderGallery(project) {
  const imageItems = project.gallery.filter((item) => item.type === "image");

  const videoBlock = project.videos.length
    ? `
      <section class="project-section project-section--video">
        <aside data-reveal>
          <span class="eyebrow">Film / Motion</span>
        </aside>
        <div class="video-grid">
          ${project.videos
            .map(
              (video) => `
                <figure data-reveal>
                  <video controls preload="metadata" ${video.poster ? `poster="${escapeHTML(video.poster)}"` : ""}>
                    <source src="${escapeHTML(video.src)}" type="${escapeHTML(video.mimeType || "video/mp4")}" />
                  </video>
                  <figcaption>${escapeHTML(video.caption || "")}</figcaption>
                </figure>
              `,
            )
            .join("")}
        </div>
      </section>
    `
    : "";

  return `
    <section class="project-gallery-section" aria-labelledby="project-gallery-title">
      <header class="project-section-title" data-reveal>
        <span class="eyebrow">Visual archive</span>
        <h2 id="project-gallery-title">Stills & Process</h2>
      </header>
      <div class="project-gallery">
        ${imageItems
          .map((item, index) => {
            const lightboxIndex = imageItems.findIndex((candidate) => candidate === item);
            return `
              <figure class="gallery-item gallery-item--${(index % 4) + 1}" data-reveal>
                <button
                  class="image-open"
                  type="button"
                  data-lightbox-open
                  data-image-index="${lightboxIndex}"
                  aria-label="Enlarge image: ${escapeHTML(item.caption || item.alt)}"
                >
                  <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt)}" loading="lazy" width="1600" height="1200" />
                </button>
                <figcaption><span>${pad(index + 1)}</span>${escapeHTML(item.caption || "")}</figcaption>
              </figure>
            `;
          })
          .join("")}
      </div>
    </section>
    ${videoBlock}
  `;
}

function projectPage(project, index) {
  const prev = projectByIndex(index - 1);
  const next = projectByIndex(index + 1);

  return `
    <article class="project-page">
      <section class="project-hero page-top">
        <div class="project-topline" data-reveal>
          <a class="back-link" href="#/work"><span aria-hidden="true">←</span> Back to works</a>
          <span class="eyebrow">Project ${pad(index + 1)} / ${pad(projects.length)}</span>
        </div>
        <header class="project-title-block" data-reveal>
          <div>
            <span class="eyebrow">${escapeHTML(project.category)}</span>
            <h1>${escapeHTML(project.title)}</h1>
          </div>
          <span class="project-year">${escapeHTML(project.year)}</span>
        </header>
        <figure
          class="project-cover${project.coverLayout ? ` project-cover--${escapeHTML(project.coverLayout)}` : ""}"
          data-reveal
          data-lightbox-open
          data-image-index="0"
          role="button"
          tabindex="0"
          aria-label="Enlarge project cover image"
        >
          <img src="${escapeHTML(project.cover)}" alt="${escapeHTML(project.coverAlt)}" width="1600" height="1200" />
          <figcaption>Click to enlarge</figcaption>
        </figure>
        <div class="project-meta-grid">
          <div data-reveal>
            <span class="eyebrow">Introduction</span>
            <p>${escapeHTML(project.intro)}</p>
          </div>
          <div data-reveal>
            <span class="eyebrow">Contribution</span>
            <p>${escapeHTML(project.contribution)}</p>
          </div>
          <div data-reveal>
            <span class="eyebrow">Credits</span>
            <p>${escapeHTML(project.credits)}</p>
          </div>
        </div>
      </section>

      ${project.sections
        .map(
          (section, sectionIndex) => `
            <section class="project-section" id="section-${sectionIndex + 1}">
              <aside data-reveal>
                <span class="eyebrow">${escapeHTML(section.number)} / ${escapeHTML(section.label)}</span>
              </aside>
              <div class="project-section-copy" data-reveal>
                <h2>${escapeHTML(section.title)}</h2>
                ${section.body.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join("")}
              </div>
              ${
                sectionIndex === 0
                  ? `
                    <figure class="section-image section-image--wide" data-reveal>
                      <img src="./assets/detail/reference-board.svg" alt="Visual reference board placeholder" loading="lazy" width="1600" height="900" />
                      <figcaption>Visual references / Replace with research imagery</figcaption>
                    </figure>
                  `
                  : ""
              }
            </section>
          `,
        )
        .join("")}

      ${renderGallery(project)}

      <nav class="project-pagination" aria-label="Project navigation">
        <a href="#/project/${prev.id}">
          <span class="eyebrow">Previous project</span>
          <strong><span aria-hidden="true">←</span> ${escapeHTML(prev.title)}</strong>
        </a>
        <a href="#/project/${next.id}">
          <span class="eyebrow">Next project</span>
          <strong>${escapeHTML(next.title)} <span aria-hidden="true">→</span></strong>
        </a>
      </nav>
    </article>
  `;
}

function notFoundPage() {
  return `
    <section class="not-found page-top">
      <span class="eyebrow">404 / Page not found</span>
      <h1>Lost<br />in between.</h1>
      <a class="button-link" href="#/">Return home <span aria-hidden="true">→</span></a>
    </section>
  `;
}

function updateNav(routeName) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const isActive =
      link.dataset.nav === routeName ||
      (routeName === "project" && link.dataset.nav === "work");
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function setFooterVisibility(isHome) {
  footer.hidden = isHome;
}

function setupReveals() {
  const elements = [...view.querySelectorAll("[data-reveal]")];
  if (reducedMotion.matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
  );

  elements.forEach((element) => observer.observe(element));
}

function routeContent(hash) {
  const cleanRoute = hash.replace(/^#\/?/, "").replace(/\/$/, "");
  const [route, id] = cleanRoute.split("/");

  if (!route) {
    return {
      name: "home",
      html: homePage(),
      title: "Mingyu Cai — 3D Animation & Digital Media",
      description:
        "The creative portfolio of Mingyu Cai, working in 3D animation, visual development, and digital media.",
    };
  }

  if (route === "work") {
    return {
      name: "work",
      html: workPage(),
      title: "Work — Mingyu Cai",
      description:
        "Selected animation, character design, and visual development projects by Mingyu Cai.",
    };
  }

  if (route === "about") {
    return {
      name: "about",
      html: aboutPage(),
      title: "About — Mingyu Cai",
      description:
        "About Mingyu Cai, a 3D animation artist and digital media designer.",
    };
  }

  if (route === "contact") {
    return {
      name: "contact",
      html: contactPage(),
      title: "Contact — Mingyu Cai",
      description: "Contact Mingyu Cai for project enquiries and collaboration.",
    };
  }

  if (route === "project") {
    const index = projects.findIndex((project) => project.id === id);
    if (index >= 0) {
      const project = projects[index];
      return {
        name: "project",
        html: projectPage(project, index),
        title: `${project.title} — Mingyu Cai`,
        description: project.shortDescription,
      };
    }
  }

  return {
    name: "not-found",
    html: notFoundPage(),
    title: "Page not found — Mingyu Cai",
    description: "The requested page could not be found.",
  };
}

async function renderRoute({ initial = false } = {}) {
  if (routeTransitioning) return;
  routeTransitioning = true;

  const routeHash = window.location.hash.startsWith("#/")
    ? window.location.hash
    : "#/";
  const content = routeContent(routeHash);
  closeMenu();

  if (!initial && !reducedMotion.matches) {
    pageWipe.classList.add("is-active");
    await new Promise((resolve) => setTimeout(resolve, 360));
  }

  view.innerHTML = content.html;
  updateMetadata(content.title, content.description);
  updateNav(content.name);
  setFooterVisibility(content.name === "home");
  window.scrollTo({ top: 0, behavior: "instant" });
  setupReveals();

  pageWipe.classList.remove("is-active");
  document.body.classList.remove("menu-open");
  routeTransitioning = false;

  requestAnimationFrame(() => {
    header.classList.toggle("header--over-cover", content.name === "home");
    view.classList.remove("route-enter");
    requestAnimationFrame(() => view.classList.add("route-enter"));
  });
}

function openMenu() {
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation");
  mobileMenu.setAttribute("aria-hidden", "false");
  mobileMenu.classList.add("is-open");
  document.body.classList.add("menu-open");
}

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  mobileMenu.setAttribute("aria-hidden", "true");
  mobileMenu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  if (mobileMenu.classList.contains("is-open")) closeMenu();
  else openMenu();
});

mobileMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
    closeMenu();
    menuToggle.focus();
  }

  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches("[data-lightbox-open]")
  ) {
    event.preventDefault();
    event.target.click();
  }
});

document.addEventListener("click", (event) => {
  const scrollCue = event.target.closest("[data-scroll-cue]");
  if (scrollCue) {
    event.preventDefault();
    document
      .getElementById("selected-works")
      ?.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    return;
  }

  const lightboxTrigger = event.target.closest("[data-lightbox-open]");
  if (lightboxTrigger) {
    const projectIndex = projects.findIndex((project) =>
      window.location.hash.includes(project.id),
    );
    if (projectIndex >= 0) {
      currentLightboxItems = projects[projectIndex].gallery.filter(
        (item) => item.type === "image",
      );
      openLightbox(Number(lightboxTrigger.dataset.imageIndex || 0));
    }
  }
});

function openLightbox(index) {
  if (!currentLightboxItems.length) return;
  currentLightboxIndex =
    (index + currentLightboxItems.length) % currentLightboxItems.length;
  const item = currentLightboxItems[currentLightboxIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = item.caption || "";
  lightboxCount.textContent = `${pad(currentLightboxIndex + 1)} / ${pad(currentLightboxItems.length)}`;
  lightbox.showModal();
  document.body.classList.add("lightbox-open");
}

function closeLightbox() {
  lightbox.close();
  document.body.classList.remove("lightbox-open");
}

document
  .querySelector("[data-lightbox-close]")
  .addEventListener("click", closeLightbox);
document
  .querySelector("[data-lightbox-prev]")
  .addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
document
  .querySelector("[data-lightbox-next]")
  .addEventListener("click", () => openLightbox(currentLightboxIndex + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener("close", () => {
  document.body.classList.remove("lightbox-open");
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") openLightbox(currentLightboxIndex - 1);
  if (event.key === "ArrowRight") openLightbox(currentLightboxIndex + 1);
});

window.addEventListener("hashchange", () => renderRoute());
reducedMotion.addEventListener?.("change", setupReveals);

renderRoute({ initial: true });
