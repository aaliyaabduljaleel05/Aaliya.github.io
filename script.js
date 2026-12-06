// Update these values with your own contact details before publishing.
const portfolioContact = {
  email: "YOUR_EMAIL@example.com",
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME/",
  github: "https://github.com/YOUR-GITHUB-USERNAME"
};

document.getElementById("year").textContent = new Date().getFullYear();

const emailLink = document.getElementById("email");
const linkedinLink = document.getElementById("linkedin");
const githubLink = document.getElementById("github");

emailLink.href = `mailto:${portfolioContact.email}`;
linkedinLink.href = portfolioContact.linkedin;
githubLink.href = portfolioContact.github;

const menuButton = document.querySelector(".menu");
const navLinks = document.querySelector(".links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
