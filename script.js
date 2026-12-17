const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

function closeMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.remove("open");
  menuToggle.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation",
    );
  });

  navItems.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    const clickedOutside =
      !navLinks.contains(event.target) && !menuToggle.contains(event.target);

    if (clickedOutside) closeMenu();
  });
}

// Active navigation link
const sections = document.querySelectorAll("main section[id]");

function setActiveLink(sectionId) {
  navItems.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window && sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleSections.length) {
        setActiveLink(visibleSections[0].target.id);
      }
    },
    {
      rootMargin: "-25% 0px -60% 0px",
      threshold: [0, 0.1, 0.25, 0.5, 0.75],
    },
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
} else if (sections.length) {
  setActiveLink(sections[0].id);
}

// Image fallbacks
const images = document.querySelectorAll(
  ".project-image img, .about-image-frame img, .hero-v2-visual img",
);

images.forEach((img) => {
  const wrapper = img.closest(
    ".project-image, .about-image-frame, .hero-v2-visual",
  );

  if (!wrapper) return;

  function updateImageState() {
    wrapper.classList.toggle("image-missing", !img.naturalWidth);
  }

  img.addEventListener("load", updateImageState);
  img.addEventListener("error", updateImageState);

  if (img.complete) updateImageState();
});

// Process section
const processData = {
  discover: {
    index: "PHASE 01",
    symbol: "⌕",
    title: "Understand the idea.",
    description:
      "Every project starts with a question. I explore what needs to be solved, who it's for, and what the experience should actually accomplish.",
    output: "OUTPUT / CLEAR DIRECTION",
  },

  design: {
    index: "PHASE 02",
    symbol: "✳",
    title: "Shape the experience.",
    description:
      "I think through the structure, layout, visual language, and interactions before turning the idea into an interface.",
    output: "OUTPUT / PRODUCT STRUCTURE",
  },

  develop: {
    index: "PHASE 03",
    symbol: "</>",
    title: "Bring it to life.",
    description:
      "This is where the interface meets engineering. I build the frontend, connect backend services, work with data, and make the pieces work together.",
    output: "OUTPUT / WORKING APPLICATION",
  },

  deliver: {
    index: "PHASE 04",
    symbol: "↗",
    title: "Refine and improve.",
    description:
      "I test the experience, fix what doesn't work, improve the details, and prepare the product for people to use.",
    output: "OUTPUT / REFINED PRODUCT",
  },
};

const processSteps = document.querySelectorAll(".process-step");
const processIndex = document.querySelector("#process-index");
const processSymbol = document.querySelector("#process-symbol");
const processTitle = document.querySelector("#process-title");
const processDescription = document.querySelector("#process-description");
const processOutput = document.querySelector("#process-output");

processSteps.forEach((step) => {
  step.setAttribute("aria-pressed", String(step.classList.contains("active")));

  step.addEventListener("click", () => {
    const data = processData[step.dataset.step];

    if (!data) return;

    processSteps.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    step.classList.add("active");
    step.setAttribute("aria-pressed", "true");

    if (processIndex) processIndex.textContent = data.index;
    if (processSymbol) processSymbol.textContent = data.symbol;
    if (processTitle) processTitle.textContent = data.title;

    if (processDescription) {
      processDescription.textContent = data.description;
    }

    if (processOutput) {
      processOutput.textContent = data.output;
    }
  });
});

// Toast messages
const toast = document.querySelector("#toast");
let toastTimeout;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// Unpublished project links
document.querySelectorAll(".link-placeholder").forEach((button) => {
  button.addEventListener("click", () => {
    showToast("Project links will be added when they're published.");
  });
});
