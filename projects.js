const projects = {
  railopt: {
    title: "Railopt",
    languages: ["Angular", "TypeScript", "Node.js", "Electron", "SQL"],
    description: "A desktop application for optimizing freight transportation. It compares road and rail transport based on costs, delivery times and CO2 emissions.",
    github: "https://github.com/deticek/railopt"
  },

  ducky: {
    title: "Ducky Terminal",
    languages: ["C#", ".NET 10", "Avalonia"],
    description: "A cross-platform terminal emulator with multiple terminal panes, workspaces, customizable themes, configuration and custom commands.",
    github: "https://github.com/deticek/ducky-terminal-emulator",
    website: "https://ducky-terminal-emulator.vercel.app"
  },

  portfolio: {
    title: "Developer Portfolio",
    languages: ["HTML", "CSS", "JavaScript"],
    description: "My personal developer portfolio showcasing my programming skills, experience and projects. Designed to present my work, technologies and development journey.",
    github: "https://github.com/deticek/portfolio"
  },

  brainbuzz: {
    title: "BrainBuzz",
    languages: ["TypeScript", "Angular", "Java", "Spring Boot", "MySQL"],
    description: "An online quiz platform where users can create and participate in quizzes. The application uses Angular for the frontend and Spring Boot for the backend.",
    github: "https://github.com/deticek/quizapp"
  },

  carlovers: {
    title: "CarLovers",
    languages: ["Angular", "TypeScript", "C#", ".NET", "MongoDB"],
    description: "A full-stack car marketplace developed as a high school graduation project. Users can browse, search and publish car listings.",
    github: "https://github.com/deticek/avtonet-angular-c-"
  },

  studybee: {
    title: "StudyBee",
    languages: ["Java", "Android"],
    description: "An Android productivity application focused on studying and time management. It includes a Pomodoro timer, session history and productivity statistics.",
    github: "https://github.com/deticek/studybee"
  },

  casemind: {
    title: "CaseMind",
    languages: ["HTML", "CSS", "JavaScript", "JSON"],
    description: "A detective investigation game where players solve fictional cases by examining evidence, questioning suspects and finding contradictions.",
    github: "https://github.com/deticek/CaseMind",
    website: "https://casemind.deticek-aleks.workers.dev"
  },

  bank: {
    title: "Bank System",
    languages: ["PHP", "SQL", "HTML", "CSS"],
    description: "A school project implementing a basic banking system with a web interface and database.",
    github: "https://github.com/deticek/bank-system-PHP-SQL-HTML-CSS-"
  },

  battleship: {
    title: "Battleship",
    languages: ["C#"],
    description: "A classic Battleship game developed in C# as a school programming project.",
    github: "https://github.com/deticek/battleship"
  },

  dragonslayer: {
    title: "Dragon Slayer",
    languages: ["C++"],
    description: "A terminal-based text adventure game. Explore different locations, fight enemies, visit shops, upgrade your character and defeat the final dragon.",
    github: "https://github.com/deticek/text-advanture"
  },

  puzzle15: {
    title: "15 Puzzle Game",
    languages: ["HTML", "CSS", "JavaScript"],
    description: "A classic sliding puzzle game where the player arranges numbered tiles in the correct order.",
    github: "https://github.com/deticek/15-puzzle-game",
    website: "/projects/15-puzzle-game/"
  },

  calculator: {
    title: "Calculator",
    languages: ["HTML", "CSS", "JavaScript"],
    description: "A simple web calculator with a clean interface and basic mathematical operations.",
    github: "https://github.com/deticek/calculator-in-html-css-and-js"
  },

  todo: {
    title: "ToDo App",
    languages: ["Java"],
    description: "A simple task management application developed in Java.",
    github: "https://github.com/deticek/todoapp"
  },

  schoolwebsite: {
    title: "School Website",
    languages: ["HTML", "CSS"],
    description: "A simple website created as a school project.",
    github: "https://github.com/deticek/school-website-project"
  },

  angularform: {
    title: "Angular Form",
    languages: ["TypeScript", "Angular"],
    description: "An experimental Angular project focused on working with forms and user input.",
    github: "https://github.com/deticek/form"
  },

  devvlogger: {
    title: "Angular DevVlogger",
    languages: ["Angular", "HTML"],
    description: "An experimental web project built with Angular.",
    github: "https://github.com/deticek/angular-devvlogger"
  }
};


// ---------- Izris projektov (enak videz kot na naslovni strani) ----------

const projectsList = document.getElementById("projectsList");

if (projectsList) {
  const keys = Object.keys(projects);
  const total = keys.length;

  projectsList.innerHTML = keys
    .map((key, index) => {
      const project = projects[key];
      const number = String(index + 1).padStart(2, "0");

      const tags = project.languages
        .map((language) => `<span>${language}</span>`)
        .join("");

      const websiteLink = project.website
        ? `<a class="project-entry-link" href="${project.website}" target="_blank" rel="noopener noreferrer">Try it out ↗</a>`
        : "";

      return `
        <article class="project-entry reveal">
          <div class="project-entry-heading">
            <div>
              <span class="project-entry-type">${number} / ${total}</span>
              <h3>${project.title}</h3>
              <p>${project.description}</p>
            </div>

            <div class="project-entry-links">
              <a class="project-entry-link" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              ${websiteLink}
            </div>
          </div>

          <div class="tags project-languages">${tags}</div>
        </article>
      `;
    })
    .join("");
}