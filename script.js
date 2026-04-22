const categoryTabs = document.getElementById("category-tabs");
const projectList = document.getElementById("project-list");
const projectDetail = document.getElementById("project-detail");
const workOverview = document.getElementById("work-overview");
const featuredGrid = document.getElementById("featured-grid");

const state = {
  activeCategory: "campaign",
  activeProjectId: "dicos-pineapple"
};

function getProjectsByCategory(categoryId) {
  return portfolioData.projects.filter((project) => project.category === categoryId);
}

function getProjectById(projectId) {
  return portfolioData.projects.find((project) => project.id === projectId);
}

function activateCategory(categoryId) {
  const projects = getProjectsByCategory(categoryId);
  if (!projects.length) {
    return;
  }

  state.activeCategory = categoryId;
  state.activeProjectId = projects[0].id;
  renderTabs();
  renderProjects();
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

  if (shouldScroll) {
    document.getElementById("works").scrollIntoView({ behavior: "smooth" });
  }
}

function renderProfile() {
  const heroSummary = document.getElementById("hero-summary");
  if (heroSummary) {
    heroSummary.textContent = portfolioData.profile.summary;
  }

  document.getElementById("profile-bio").textContent = portfolioData.profile.bio;

  const profileMeta = document.getElementById("profile-meta");
  profileMeta.innerHTML = portfolioData.profile.meta.map((item) => `<li>${item}</li>`).join("");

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
}

function renderFeatured() {
  const projects = portfolioData.featuredProjectIds.map(getProjectById).filter(Boolean);
  featuredGrid.innerHTML = projects
    .map(
      (project, index) => {
        const featuredAsset =
          project.id === "ikea-good-life" ? "./assets/custom/featured-ikea-good-life.png" : project.assets[0];

        return `
        <article class="featured-card">
          <button class="featured-media" type="button" data-featured-project="${project.id}">
            <img src="${featuredAsset}" alt="${project.title} 精选视觉" loading="lazy" decoding="async" />
            <span>${String(index + 1).padStart(2, "0")}</span>
          </button>
          <div class="featured-copy">
            <p class="mini-label">${project.brand}</p>
            <h3>${project.title}</h3>
            ${project.headline ? `<p>${project.headline}</p>` : ""}
          </div>
        </article>
      `;
      }
    )
    .join("");

  featuredGrid.querySelectorAll("[data-featured-project]").forEach((button) => {
    button.addEventListener("click", () => activateProject(button.dataset.featuredProject));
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
        </button>
      `;
    })
    .join("");

  workOverview.querySelectorAll("[data-overview-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activateCategory(button.dataset.overviewCategory);
      document.getElementById("works").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderTabs() {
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
        >
          <span>${category.label}</span>
        </button>
      `
    )
    .join("");

  categoryTabs.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => activateCategory(button.dataset.category));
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
          ${project.headline ? `<span class="project-kicker">${project.headline}</span>` : ""}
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

  const activeProject = projects.find((project) => project.id === state.activeProjectId) || projects[0];
  if (!activeProject) {
    projectDetail.innerHTML = "";
    return;
  }

  state.activeProjectId = activeProject.id;

  const hasTextContent =
    (Array.isArray(activeProject.copy) && activeProject.copy.length > 0) ||
    (Array.isArray(activeProject.notes) && activeProject.notes.length > 0);
  const usesStructuredGallery = ["uniqlo-changsha"].includes(activeProject.id);
  const keepsFullImages = ["retainer", "other"].includes(activeProject.category);
  const usesVideoGallery = activeProject.category === "video";

  const imageMarkup = activeProject.assets.length
    ? activeProject.assets
        .map(
          (asset, index) => `
            <figure class="detail-asset detail-asset-${(index % 3) + 1}">
              <img src="${asset}" alt="${activeProject.title} 视觉 ${index + 1}" loading="lazy" decoding="async" />
            </figure>
          `
        )
        .join("")
    : "";

  const detailLines = activeProject.copy;

  const copyMarkup = detailLines.length
    ? `
      <div class="detail-copy">
        ${detailLines.map((line) => `<p>${line}</p>`).join("")}
      </div>
    `
    : "";

  const notesMarkup = activeProject.notes.length
    ? `
      <div class="detail-notes">
        ${activeProject.notes.map((line) => `<p>${line}</p>`).join("")}
      </div>
    `
    : "";

  projectDetail.innerHTML = `
    <div class="detail-header">
      <p class="eyebrow">${activeProject.brand}</p>
      <h3>${activeProject.title}</h3>
      ${activeProject.headline ? `<p class="detail-campaign-line">${activeProject.headline}</p>` : ""}
    </div>
    <div class="detail-editorial${imageMarkup ? " has-gallery" : ""}${!hasTextContent ? " is-image-only" : ""}${keepsFullImages ? " is-no-crop" : ""}${usesVideoGallery ? " is-video" : ""}">
      ${
        hasTextContent
          ? `
      <div class="detail-text-flow">
        ${copyMarkup}
        ${notesMarkup}
      </div>`
          : ""
      }
      ${imageMarkup ? `<div class="detail-assets${usesStructuredGallery ? " is-structured" : ""}">${imageMarkup}</div>` : ""}
    </div>
  `;
}

renderProfile();
renderFeatured();
renderOverview();
renderTabs();
renderProjects();
