// Sample portfolio interactions — all JavaScript is kept in this external file.

const greetingElement = document.getElementById("greeting");
const currentHour = new Date().getHours();

let greetingText;
if (currentHour < 12) {
  greetingText = "Good morning";
} else if (currentHour < 17) {
  greetingText = "Good afternoon";
} else {
  greetingText = "Good evening";
}
greetingElement.textContent = greetingText;

document.getElementById("year").textContent = new Date().getFullYear();

// Show a short welcome message once when the page loads.
window.addEventListener("load", () => {
  alert("Welcome to Mounika's sample portfolio!");
});

// Theme switcher, with the selected theme remembered after refresh.
const themeButton = document.getElementById("themeBtn");
const savedTheme = localStorage.getItem("portfolioTheme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  themeButton.textContent = "☾ Dark";
}

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeButton.textContent = isLight ? "☾ Dark" : "☀ Light";
  localStorage.setItem("portfolioTheme", isLight ? "light" : "dark");
});

// Generate skill cards from an array using a loop.
const skills = [
  { name: "HTML5", icon: "H" },
  { name: "CSS3", icon: "C" },
  { name: "JavaScript", icon: "JS" },
  { name: "Python", icon: "Py" },
  { name: "Git & GitHub", icon: "Git" },
  { name: "Responsive Design", icon: "R" },
  { name: "SQL Basics", icon: "DB" },
  { name: "Problem Solving", icon: "✦" }
];

const skillGrid = document.getElementById("skillGrid");
skills.forEach((skill) => {
  const card = document.createElement("div");
  card.className = "skill-card";
  card.innerHTML = `<span class="skill-icon">${skill.icon}</span><span>${skill.name}</span>`;
  skillGrid.appendChild(card);
});

// Project cards are also created from data. Replace the demo links with your own URLs.
const projects = [
  {
    title: "Campus Event Hub",
    type: "web",
    image: "images/project-events.svg",
    description: "A responsive page concept for browsing student events and campus activities.",
    url: "https://github.com/"
  },
  {
    title: "Personal Expense Tracker",
    type: "python",
    image: "images/project-expense.svg",
    description: "A beginner Python project that records expenses and displays simple totals.",
    url: "https://github.com/"
  },
  {
    title: "Recipe Finder UI",
    type: "web",
    image: "images/project-recipe.svg",
    description: "A clean interface concept for discovering recipes by category and ingredient.",
    url: "https://github.com/"
  }
];

const projectGrid = document.getElementById("projectGrid");

function renderProjects(filter = "all") {
  projectGrid.innerHTML = "";
  const visibleProjects = projects.filter((project) =>
    filter === "all" || project.type === filter
  );

  visibleProjects.forEach((project) => {
    const article = document.createElement("article");
    article.className = "project-card";
    article.innerHTML = `
      <img src="${project.image}" alt="Illustration for ${project.title}">
      <div class="project-content">
        <span class="project-type">${project.type} project</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a class="project-link" href="${project.url}" target="_blank"
           rel="noopener noreferrer" data-project-link>View project ↗</a>
      </div>`;
    projectGrid.appendChild(article);
  });
}
renderProjects();

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active")?.classList.remove("active");
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

// Ask for confirmation before following an external project link.
projectGrid.addEventListener("click", (event) => {
  const projectLink = event.target.closest("[data-project-link]");
  if (projectLink && !confirm("This link opens an external website. Continue?")) {
    event.preventDefault();
  }
});

// Contact form validation: name >= 3, valid email, message >= 10.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMsg");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  formMessage.textContent = "";

  let valid = true;
  if (name.length < 3) {
    document.getElementById("nameError").textContent = "Please enter at least 3 characters.";
    valid = false;
  }
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Your message must contain at least 10 characters.";
    valid = false;
  }

  if (valid) {
    formMessage.textContent = `Thanks, ${name}! Your message passed the sample validation.`;
    contactForm.reset();
  }
});

// Back-to-top button appears only after the page has been scrolled 300px.
const backTopButton = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backTopButton.classList.add("visible");
  } else {
    backTopButton.classList.remove("visible");
  }
});
backTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
