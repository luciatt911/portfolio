const categoryTabs = document.getElementById("category-tabs");
const projectList = document.getElementById("project-list");
const projectDetail = document.getElementById("project-detail");
const planningGrid = document.getElementById("planning-grid");
const pitchList = document.getElementById("pitch-list");
const workOverview = document.getElementById("work-overview");
const featuredGrid = document.getElementById("featured-grid");

const state = {
  activeCategory: "campaign",
  activeProjectId: "dicos-pineapple"
};

function renderProfile() {
  document.getElementById("hero-summary").textContent = portfolioData.profile.summary;
  document.getElementById("profile-bio").textContent = portfolioData.profile.bio;

  const heroTags = document.getElementById("hero-tags");
  heroTags.innerHTML = portfolioData.profile.tags
    .map((tag) => `<span>${tag}</span>`)
    .join("");

  const heroStats = document.getElementById("hero-stats");
  heroStats.innerHTML = portfolioData.profile.stats
    .map(
      (stat) => `
        <div class="hero-stat">
          <strong>${stat.value}</strong>
          <span>${stat.label}</span>
        </div>
      `
    )
    .join("");

  const profileMeta = document.getElementById("profile-meta");
  profileMeta.innerHTML = portfolioData.profile.meta
    .map((item) => `<li>${item}</li>`)
    .join("");

  const educationList = document.getElementById("education-list");
  educationList.innerHTML = portfolioData.profile.education
    .map(
      (item) => `
        <div class="timeline-item">
          <p class="timeline-period">${item.period}</p>
          <h4>${item.school}</h4>
          <p>${item.degree}</p>
        </div>
      `
    )
    .join("");

  const experienceList = document.getElementById("experience-list");
  experienceList.innerHTML = portfolioData.profile.experience
    .map(
      (item) => `
        <div class="timeline-item">
          <p class="timeline-period">${item.period}</p>
          <h4>${item.company} / ${item.role}</h4>
          <p>${item.details}</p>
        </div>
      `
    )
    .join("");

  const brandStrip = document.getElementById("brand-strip");
  const brandMarkup = portfolioData.brands
    .concat(portfolioData.brands)
    .map((brand) => `<span>${brand}</span>`)
    .join("");
  brandStrip.innerHTML = `<div class="brand-marquee">${brandMarkup}</div>`;
}

function setCategoryAnchor(categoryId) {
  const category = portfolioData.categories.find((item) => item.id === categoryId);
  if (!category) {
    return;
  }
  history.replaceState(null, "", `#${category.anchor}`);
}

function getProjectsByCategory(categoryId) {
  return portfolioData.projects.filter((project) => project.category === categoryId);
}

function getProjectById(projectId) {
  return portfolioData.projects.find((project) => project.id === projectId);
}

function activateCategory(categoryId, shouldUpdateHash = true) {
  const projects = getProjectsByCategory(categoryId);
  if (!projects.length) {
    return;
  }

  state.activeCategory = categoryId;
  state.activeProjectId = projects[0].id;
  renderTabs();
  renderProjects();

  if (shouldUpdateHash) {
    setCategoryAnchor(categoryId);
  }
}

function activateProject(projectId, shouldScroll = true) {
  const project = getProjectById(projectId);
  if (!project) {
    return;
  }

  state.activeCategory = project.category;
  state.activeProjectId = project.id;
  renderTabs();
  renderProjects();
  setCategoryAnchor(project.category);

  if (shouldScroll) {
    document.getElementById("campaign").scrollIntoView({ behavior: "smooth" });
  }
}

function renderFeatured() {
  const projects = portfolioData.featuredProjectIds
    .map((projectId) => getProjectById(projectId))
    .filter(Boolean);

  featuredGrid.innerHTML = projects
    .map((project, index) => {
      const asset = project.assets[0] || "./assets/ppt-media/image168.png";
      return `
        <article class="featured-card">
          <button class="featured-media" type="button" data-featured-project="${project.id}">
            <img src="${asset}" alt="${project.title} 精选视觉" loading="lazy" decoding="async" />
            <span>${String(index + 1).padStart(2, "0")}</span>
          </button>
          <div class="featured-copy">
            <p class="mini-label">${project.brand}</p>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <button class="text-link" type="button" data-featured-project="${project.id}">
              查看这个案例
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  featuredGrid.querySelectorAll("[data-featured-project]").forEach((button) => {
    button.addEventListener("click", () => {
      activateProject(button.dataset.featuredProject);
    });
  });
}

function renderOverview() {
  workOverview.innerHTML = portfolioData.categories
    .map((category) => {
      const projects = getProjectsByCategory(category.id);
      return `
        <button class="overview-card" type="button" data-overview-category="${category.id}">
          <span>${String(projects.length).padStart(2, "0")}</span>
          <strong>${category.label}</strong>
          <small>${projects.map((project) => project.brand).slice(0, 3).join(" / ")}</small>
        </button>
      `;
    })
    .join("");

  workOverview.querySelectorAll("[data-overview-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activateCategory(button.dataset.overviewCategory);
      document.getElementById("campaign").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderTabs() {
  document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.navCategory === state.activeCategory);
  });

  workOverview.querySelectorAll("[data-overview-category]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.overviewCategory === state.activeCategory);
  });

  categoryTabs.innerHTML = portfolioData.categories
    .map(
      (category) => `
        <button
          class="category-tab${state.activeCategory === category.id ? " is-active" : ""}"
          type="button"
          data-category="${category.id}"
          role="tab"
          aria-selected="${state.activeCategory === category.id}"
        >
          <span>${category.label}</span>
        </button>
      `
    )
    .join("");

  categoryTabs.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activateCategory(button.dataset.category);
    });
  });
}

function renderProjects() {
  const projects = getProjectsByCategory(state.activeCategory);
  projectList.innerHTML = projects
    .map(
      (project) => `
        <button
          class="project-card${state.activeProjectId === project.id ? " is-active" : ""}"
          type="button"
          data-project-id="${project.id}"
        >
          <span class="project-brand">${project.brand}</span>
          <strong>${project.title}</strong>
          <p>${project.summary}</p>
          <span class="project-kicker">${project.kicker}</span>
        </button>
      `
    )
    .join("");

  projectList.querySelectorAll("[data-project-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeProjectId = button.dataset.projectId;
      renderProjects();
    });
  });

  const activeProject =
    projects.find((project) => project.id === state.activeProjectId) || projects[0];

  if (!activeProject) {
    projectDetail.innerHTML = "";
    return;
  }

  state.activeProjectId = activeProject.id;

  const assetsMarkup = activeProject.assets.length
    ? activeProject.assets
        .map(
          (asset, index) => `
            <figure class="detail-asset">
              <img src="${asset}" alt="${activeProject.title} 视觉 ${index + 1}" loading="lazy" decoding="async" />
            </figure>
          `
        )
        .join("")
    : `<div class="detail-placeholder">This section is kept concise because the PPT only provided the project title and category direction.</div>`;

  projectDetail.innerHTML = `
    <div class="detail-header">
      <p class="eyebrow">${activeProject.brand}</p>
      <h3>${activeProject.title}</h3>
      <p class="detail-kicker">${activeProject.kicker}</p>
      <p class="detail-summary">${activeProject.summary}</p>
    </div>

    <div class="detail-assets">${assetsMarkup}</div>

    <div class="detail-grid">
      <div>
        <h4>项目背景</h4>
        <p>${activeProject.background}</p>
      </div>
      <div>
        <h4>创意概念</h4>
        <p>${activeProject.concept}</p>
      </div>
    </div>

    <div class="detail-grid">
      <div>
        <h4>我的角色</h4>
        <ul class="detail-list">
          ${activeProject.role.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div>
        <h4>产出内容</h4>
        <div class="chip-group">
          ${activeProject.deliverables.map((item) => `<span>${item}</span>`).join("")}
        </div>
      </div>
    </div>

    <div>
      <h4>关键词</h4>
      <div class="chip-group">
        ${activeProject.tags.map((item) => `<span>${item}</span>`).join("")}
      </div>
    </div>
  `;
}

function renderPlanning() {
  const planningProjects = getProjectsByCategory("planning");
  planningGrid.innerHTML = planningProjects
    .map(
      (project) => `
        <article class="planning-card">
          ${project.assets[0] ? `<img src="${project.assets[0]}" alt="${project.title} 视觉" loading="lazy" decoding="async" />` : ""}
          <div class="planning-card-copy">
            <p class="mini-label">${project.brand}</p>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
            <div class="chip-group">
              ${project.tags.map((item) => `<span>${item}</span>`).join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderOther() {
  const otherProjects = getProjectsByCategory("other").filter(
    (project) => project.id !== "spinn-brandbook"
  );
  pitchList.innerHTML = otherProjects
    .map(
      (project) => `
        <article class="pitch-card">
          <p class="mini-label">${project.brand}</p>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="chip-group">
            ${project.deliverables.map((item) => `<span>${item}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function setupNavigation() {
  document.querySelectorAll("[data-nav-category]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      activateCategory(link.dataset.navCategory);
      document.getElementById("campaign").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function applyHashState() {
  const hash = window.location.hash.replace("#", "");
  const matchedCategory = portfolioData.categories.find((category) => category.anchor === hash);

  if (matchedCategory) {
    activateCategory(matchedCategory.id, false);
  }
}

renderProfile();
renderFeatured();
renderOverview();
renderTabs();
renderProjects();
renderPlanning();
renderOther();
setupNavigation();
applyHashState();
