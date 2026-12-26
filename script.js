const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    document.querySelectorAll('.project-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

document.getElementById('year').textContent = new Date().getFullYear();


const freelanceProjects = [
  {
    title: "Project 01 - Update this title",
    category: "QA AUTOMATION",
    description: "Add a short description of the client project and the solution you delivered.",
    technologies: ["Playwright", "JavaScript"]
  },
  {
    title: "Project 02 - Update this title",
    category: "WEB SCRAPING",
    description: "Describe the data extraction or scraping solution you completed.",
    technologies: ["Python", "Playwright"]
  },
  {
    title: "Project 03 - Update this title",
    category: "API TESTING",
    description: "Describe the API testing or automation work delivered.",
    technologies: ["API", "Postman"]
  },
  {
    title: "Project 04 - Update this title",
    category: "QA AUTOMATION",
    description: "Add your actual client project details here.",
    technologies: ["Selenium", "Java"]
  },
  {
    title: "Project 05 - Update this title",
    category: "WEB SCRAPING",
    description: "Add your actual client project details here.",
    technologies: ["Python", "pandas"]
  },
  {
    title: "Project 06 - Update this title",
    category: "DATA EXTRACTION",
    description: "Add your actual client project details here.",
    technologies: ["Python", "Excel"]
  },
  {
    title: "Project 07 - Update this title",
    category: "QA AUTOMATION",
    description: "Add your actual client project details here.",
    technologies: ["Playwright", "JavaScript"]
  },
  {
    title: "Project 08 - Update this title",
    category: "WEB SCRAPING",
    description: "Add your actual client project details here.",
    technologies: ["Python", "BeautifulSoup"]
  },
  {
    title: "Project 09 - Update this title",
    category: "API TESTING",
    description: "Add your actual client project details here.",
    technologies: ["REST API", "Postman"]
  },
  {
    title: "Project 10 - Update this title",
    category: "QA AUTOMATION",
    description: "Add your actual client project details here.",
    technologies: ["Selenium", "Java"]
  },
  {
    title: "Project 11 - Update this title",
    category: "DATA EXTRACTION",
    description: "Add your actual client project details here.",
    technologies: ["Python", "CSV"]
  },
  {
    title: "Project 12 - Update this title",
    category: "WEB SCRAPING",
    description: "Add your actual client project details here.",
    technologies: ["Python", "Playwright"]
  },
  {
    title: "Project 13 - Update this title",
    category: "QA AUTOMATION",
    description: "Add your actual client project details here.",
    technologies: ["Playwright", "API"]
  },
  {
    title: "Project 14 - Update this title",
    category: "DATA EXTRACTION",
    description: "Add your actual client project details here.",
    technologies: ["Python", "Excel"]
  }
];

const freelanceGrid = document.getElementById("freelance-project-grid");

if (freelanceGrid) {
  freelanceProjects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "freelance-card";

    const category = document.createElement("div");
    category.className = "project-type";
    category.textContent =
      `${project.category}  /  ${String(index + 1).padStart(2, "0")}`;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "tags";

    project.technologies.forEach(technology => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      tags.appendChild(tag);
    });

    card.append(category, title, description, tags);
    freelanceGrid.appendChild(card);
  });
}

