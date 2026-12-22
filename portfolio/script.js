// script.js – Portfolio interactivity

// Feature: "Say Hello" button that displays a personalised message
document.addEventListener("DOMContentLoaded", function () {
  const greetBtn = document.getElementById("greetBtn");
  const greetMessage = document.getElementById("greetMessage");

  const messages = [
    "Hello there! 👋 Thanks for visiting my portfolio.",
    "Hi! Always happy to connect with fellow tech enthusiasts.",
    "Hey! Feel free to explore my projects on GitHub.",
    "Namaste! 🙏 Glad you stopped by.",
    "Hello! Let's build something amazing together."
  ];

  let index = 0;

  greetBtn.addEventListener("click", function () {
    greetMessage.textContent = messages[index];
    greetMessage.style.opacity = 1;
    index = (index + 1) % messages.length;
  });

  // Smooth active-link highlight while scrolling (small bonus feature)
  const navLinks = document.querySelectorAll("nav ul li a");

  window.addEventListener("scroll", function () {
    let current = "";
    document.querySelectorAll("section").forEach(function (section) {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.style.backgroundColor = "";
      link.style.color = "#ffffff";
      if (link.getAttribute("href") === "#" + current) {
        link.style.backgroundColor = "#fbbf24";
        link.style.color = "#0a2463";
      }
    });
  });
});