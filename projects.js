// ---------- Podatki projektov ----------

const projects = {
  railopt: {
    title: "Railopt",
    category: "Desktop",
    languages: ["Angular", "TypeScript", "Node.js", "Electron", "SQL"],
    description: "A desktop application for optimizing freight transportation. It compares road and rail transport based on costs, delivery times and CO2 emissions.",
    github: "https://github.com/deticek/railopt"
  },

  ducky: {
    title: "Ducky Terminal",
    category: "Desktop",
    languages: ["C#", ".NET 10", "Avalonia"],
    description: "A cross-platform terminal emulator with multiple terminal panes, workspaces, customizable themes, configuration and custom commands.",
    github: "https://github.com/deticek/ducky-terminal-emulator",
    website: "https://ducky-terminal-emulator.vercel.app"
  },

  portfolio: {
    title: "My Portfolio",
    category: "Web",
    languages: ["HTML", "CSS", "JavaScript"],
    description: "My personal developer portfolio showcasing my programming skills, experience and projects. Designed to present my work, technologies and development journey.",
    github: "https://github.com/deticek/deticek.github.io",
    website: "https://deticek.vercel.app/"
  },

  brainbuzz: {
    title: "BrainBuzz",
    category: "Web",
    languages: ["TypeScript", "Angular", "Java", "Spring Boot", "MySQL"],
    description: "An online quiz platform where users can create and participate in quizzes. The application uses Angular for the frontend and Spring Boot for the backend.",
    github: "https://github.com/deticek/quizapp"
  },

  carlovers: {
    title: "CarLovers",
    category: "Web",
    languages: ["Angular", "TypeScript", "C#", ".NET", "MongoDB"],
    description: "A full-stack car marketplace developed as a high school graduation project. Users can browse, search and publish car listings.",
    github: "https://github.com/deticek/avtonet-angular-c-"
  },

  studybee: {
    title: "StudyBee",
    category: "Mobile",
    languages: ["Java", "Android"],
    description: "An Android productivity application focused on studying and time management. It includes a Pomodoro timer, session history and productivity statistics.",
    github: "https://github.com/deticek/studybee"
  },

  casemind: {
    title: "CaseMind",
    category: "Games",
    languages: ["HTML", "CSS", "JavaScript", "JSON"],
    description: "A detective investigation game where players solve fictional cases by examining evidence, questioning suspects and finding contradictions.",
    github: "https://github.com/deticek/CaseMind",
    website: "https://casemind.deticek-aleks.workers.dev"
  },

  bank: {
    title: "Bank System",
    category: "Web",
    languages: ["PHP", "SQL", "HTML", "CSS"],
    description: "A school project implementing a basic banking system with a web interface and database.",
    github: "https://github.com/deticek/bank-system-PHP-SQL-HTML-CSS-"
  },

  battleship: {
    title: "Battleship",
    category: "Games",
    languages: ["C#"],
    description: "A classic Battleship game developed in C# as a school programming project.",
    github: "https://github.com/deticek/battleship"
  },

  dragonslayer: {
    title: "Dragon Slayer",
    category: "Games",
    languages: ["C++"],
    description: "A terminal-based text adventure game. Explore different locations, fight enemies, visit shops, upgrade your character and defeat the final dragon.",
    github: "https://github.com/deticek/text-advanture"
  },

  puzzle15: {
    title: "15 Puzzle Game",
    category: "Games",
    languages: ["HTML", "CSS", "JavaScript"],
    description: "A classic sliding puzzle game where the player arranges numbered tiles in the correct order.",
    github: "https://github.com/deticek/15-puzzle-game",
    website: "/projects/15-puzzle-game/"
  },

  calculator: {
    title: "Calculator",
    category: "Web",
    languages: ["HTML", "CSS", "JavaScript"],
    description: "A simple web calculator with a clean interface and basic mathematical operations.",
    github: "https://github.com/deticek/calculator-in-html-css-and-js"
  },

  todo: {
    title: "ToDo App",
    category: "Other",
    languages: ["Java"],
    description: "A simple task management application developed in Java.",
    github: "https://github.com/deticek/todoapp"
  },

  schoolwebsite: {
    title: "School Website",
    category: "Web",
    languages: ["HTML", "CSS"],
    description: "A simple website created as a school project.",
    github: "https://github.com/deticek/school-website-project"
  },

  angularform: {
    title: "Angular Form",
    category: "Web",
    languages: ["TypeScript", "Angular"],
    description: "An experimental Angular project focused on working with forms and user input.",
    github: "https://github.com/deticek/form"
  },

  devvlogger: {
    title: "Angular DevVlogger",
    category: "Web",
    languages: ["Angular", "HTML"],
    description: "An experimental web project built with Angular.",
    github: "https://github.com/deticek/angular-devvlogger"
  }
};


// ---------- Nastavitve filtrov ----------

const categories = [
  "All",
  "Web",
  "Desktop",
  "Mobile",
  "Games",
  "Other"
];

let selectedCategory = "All";
let selectedTechnology = "";
let searchTerm = "";


// ---------- HTML elementi ----------

const projectsList = document.getElementById("projectsList");
const searchInput = document.getElementById("projectSearch");
const categoryFilters = document.getElementById("categoryFilters");
const technologyFilter = document.getElementById("technologyFilter");
const clearFilters = document.getElementById("clearFilters");
const resultsCount = document.getElementById("projectResultsCount");


// ---------- Prevajanje ----------

function projectText(text) {
  if (
    document.documentElement.lang === "sl" &&
    typeof SL !== "undefined" &&
    SL[text]
  ) {
    return SL[text];
  }

  return text;
}


// ---------- Ustvarjanje kategorij ----------

function renderCategories() {
  let html = "";

  categories.forEach((category) => {
    const active = selectedCategory === category ? "active" : "";

    html += `
      <button
        type="button"
        class="category-btn ${active}"
        data-category="${category}"
        aria-pressed="${selectedCategory === category}"
      >
        ${projectText(category)}
      </button>
    `;
  });

  categoryFilters.innerHTML = html;

  categoryFilters.querySelectorAll(".category-btn").forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      renderProjects();
    });
  });
}


// ---------- Ustvarjanje seznama tehnologij ----------

function renderTechnologies() {
  const technologies = [];

  Object.keys(projects).forEach((key) => {
    projects[key].languages.forEach((language) => {
      if (!technologies.includes(language)) {
        technologies.push(language);
      }
    });
  });

  technologies.sort();

  let html = `<option value="">${projectText("All technologies")}</option>`;

  technologies.forEach((technology) => {
    html += `
      <option value="${technology}">
        ${technology}
      </option>
    `;
  });

  technologyFilter.innerHTML = html;
  technologyFilter.value = selectedTechnology;
}


// ---------- Filtriranje projektov ----------

function filterProjects() {
  const filtered = [];

  Object.keys(projects).forEach((key) => {
    const project = projects[key];

    const title = project.title.toLowerCase();
    const description = project.description.toLowerCase();
    const languages = project.languages.join(" ").toLowerCase();
    const category = project.category.toLowerCase();

    const translatedDescription = projectText(project.description).toLowerCase();

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      title.includes(search) ||
      description.includes(search) ||
      translatedDescription.includes(search) ||
      languages.includes(search) ||
      category.includes(search) ||
      projectText(project.category).toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      project.category === selectedCategory;

    const matchesTechnology =
      selectedTechnology === "" ||
      project.languages.includes(selectedTechnology);

    if (matchesSearch && matchesCategory && matchesTechnology) {
      filtered.push({
        key: key,
        project: project
      });
    }
  });

  return filtered;
}


// ---------- Izris projektov ----------

function renderProjects() {
  renderCategories();
  renderTechnologies();

  const filtered = filterProjects();
  const total = Object.keys(projects).length;

  resultsCount.textContent =
    projectText("Showing") + " " +
    filtered.length + " " +
    projectText("of") + " " +
    total + " " +
    projectText("projects");

  if (filtered.length === 0) {
    projectsList.innerHTML = `
      <div class="no-projects">
        <span>:(</span>
        <h3>${projectText("No projects found.")}</h3>
        <p>${projectText("Try changing your search or filters.")}</p>
      </div>
    `;

    return;
  }

  let html = "";

  filtered.forEach((item, index) => {
    const project = item.project;
    const number = String(index + 1).padStart(2, "0");

    const tags = project.languages
      .map((language) => `<span>${language}</span>`)
      .join("");

    const websiteLink = project.website
      ? `
        <a
          class="project-entry-link"
          href="${project.website}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${projectText("Try it out")} ↗
        </a>
      `
      : "";

    html += `
      <article class="project-entry">
        <div class="project-entry-heading">
          <div>
            <span class="project-entry-type">
              ${number} / ${filtered.length} · ${projectText(project.category)}
            </span>

            <h3>${project.title}</h3>

            <p>${projectText(project.description)}</p>
          </div>

          <div class="project-entry-links">
            <a
              class="project-entry-link"
              href="${project.github}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${projectText("GitHub")} ↗
            </a>

            ${websiteLink}
          </div>
        </div>

        <div class="tags project-languages">
          ${tags}
        </div>
      </article>
    `;
  });

  projectsList.innerHTML = html;
}


// ---------- Event listenerji ----------

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value;
  renderProjects();
});

technologyFilter.addEventListener("change", () => {
  selectedTechnology = technologyFilter.value;
  renderProjects();
});

clearFilters.addEventListener("click", () => {
  selectedCategory = "All";
  selectedTechnology = "";
  searchTerm = "";

  searchInput.value = "";

  renderProjects();
});


// ---------- Ponovno izrisovanje ob spremembi jezika ----------

window.addEventListener("languageChanged", () => {
  renderProjects();

  searchInput.placeholder = projectText("Search projects...");
  searchInput.setAttribute("aria-label", projectText("Search projects"));
  technologyFilter.setAttribute("aria-label", projectText("Technology"));
  clearFilters.textContent = projectText("Clear filters") + " ↺";
});


// ---------- Začetni izris ----------

renderProjects();