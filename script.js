const header = document.querySelector(".site-header");
const progress = document.getElementById("vineProgress");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
const glow = document.getElementById("cursorGlow");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

function updateScroll() {
  const max =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const percent = max > 0 ? (window.scrollY / max) * 100 : 0;

  if (progress) {
    progress.style.width = percent + "%";
  }

  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
}

window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(el => observer.observe(el));
} else {
  revealElements.forEach(el => el.classList.add("visible"));
}

if (!reduceMotion && !coarsePointer) {
  document.addEventListener("pointermove", e => {
    if (glow) {
      glow.style.opacity = "1";
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    }

    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    document.querySelectorAll("[data-depth]").forEach(layer => {
      const depth = Number(layer.dataset.depth || 0);

      layer.style.transform =
        `translate3d(${x * depth * 90}px, ${y * depth * 70}px, 0)`;
    });
  });

  document.addEventListener("pointerleave", () => {
    if (glow) {
      glow.style.opacity = "0";
    }
  });

  document.querySelectorAll(".magnetic").forEach(button => {
    button.addEventListener("pointermove", e => {
      const rect = button.getBoundingClientRect();

      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      button.style.transform =
        `translate(${x * 0.08}px, ${y * 0.08}px) translateY(-3px)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

