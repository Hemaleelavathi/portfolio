const header = document.querySelector("header");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navAnchors = navLinks ? Array.from(navLinks.querySelectorAll("a")) : [];
const sections = Array.from(document.querySelectorAll("main section[id]"));
const resumeBtn = document.getElementById("download-resume-btn");
const messageEl = document.getElementById("message");

function setMenuState(isOpen) {
  if (!menuToggle || !navLinks) {
    return;
  }
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

if (menuToggle && navLinks) {
  // Toggle mobile navigation menu
  menuToggle.addEventListener("click", () => {
    const isOpen = !navLinks.classList.contains("open");
    setMenuState(isOpen);
  });

  // Close mobile menu when a navigation link is clicked
  navAnchors.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  // Close mobile menu when clicking outside the header
  document.addEventListener("click", (event) => {
    if (
      navLinks.classList.contains("open") &&
      header &&
      !header.contains(event.target)
    ) {
      setMenuState(false);
    }
  });

  // Close mobile menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      setMenuState(false);
      menuToggle.focus();
    }
  });

  // Reset mobile menu state when switching back to desktop viewport
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && navLinks.classList.contains("open")) {
      setMenuState(false);
    }
  });
}

// Highlight active navigation link while scrolling
if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        const activeId = `#${entry.target.id}`;
        navAnchors.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === activeId);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

// Show confirmation message when downloading resume
function showMessage(text = "Thanks for visiting my portfolio!") {
  if (messageEl) {
    messageEl.textContent = text;
  }
}

if (resumeBtn) {
  resumeBtn.addEventListener("click", () => {
    showMessage("Resume download started! Thanks for visiting my portfolio.");
  });
}
