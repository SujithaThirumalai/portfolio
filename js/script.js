document.addEventListener("DOMContentLoaded", function () {
  // =========================
  // 1. Typed.js Animation
  // =========================
  new Typed("#typed", {
    strings: ["Frontend Developer", "UI Designer", "Creative Coder"],
    typeSpeed: 70,
    backSpeed: 40,
    loop: true,
  });

  // =========================
  // 2. AOS Initialization
  // =========================
  AOS.init({
    duration: 1000,
    once: true,
  });

  // =========================
  // 3. Cursor Trail Effect
  // =========================
  const trail = document.createElement("div");
  trail.classList.add("cursor-trail");
  document.body.appendChild(trail);

  document.addEventListener("mousemove", (e) => {
    trail.style.left = `${e.clientX}px`;
    trail.style.top = `${e.clientY}px`;
  });

  // =========================
  // 4. Sparkle Button Animation
  // =========================
  document.querySelectorAll(".sparkle-button").forEach((button) => {
    button.addEventListener("click", (e) => {
      const count = 20;
      const rect = button.getBoundingClientRect();

      for (let i = 0; i < count; i++) {
        const sparkle = document.createElement("span");
        sparkle.classList.add("sparkle");

        const x = Math.random() * 100 - 50;
        const y = Math.random() * 100 - 50;

        sparkle.style.setProperty("--x", `${x}px`);
        sparkle.style.setProperty("--y", `${y}px`);

        sparkle.style.left = `${e.clientX - rect.left}px`;
        sparkle.style.top = `${e.clientY - rect.top}px`;

        button.appendChild(sparkle);

        setTimeout(() => {
          sparkle.remove();
        }, 600);
      }
    });
  });

  // =========================
  // 5. Magical Book Animation
  // =========================
  const book = document.getElementById("magicalBook");
  if (book) {
    book.addEventListener("click", () => {
      book.classList.toggle("open");
    });

    window.addEventListener("scroll", () => {
      book.classList.remove("open");
    });

    book.addEventListener("mouseleave", () => {
      book.classList.remove("open");
    });

    document.addEventListener("click", (e) => {
      if (!book.contains(e.target)) {
        book.classList.remove("open");
      }
    });
  }

  // ================================
  // 6. Intersection Observer Projects
  // ================================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".project-card").forEach((card) => {
    observer.observe(card);
  });

  // =========================
  // 7. Vanilla Tilt Effect (Only one instance kept)
  // =========================
  VanillaTilt.init(document.querySelectorAll(".project-card"), {
    max: 10,
    speed: 500,
    glare: true,
    "max-glare": 0.15,
  });

  // ===============================
  // 8. Crystal Viewer Unlock Logic
  // ===============================
 document.addEventListener("DOMContentLoaded", () => {
  const viewer = document.getElementById("magicCrystal");
  const aboutCard = document.querySelector(".about-card");
  const instruction = document.getElementById("instruction");

  let isUnlocked = false;

  viewer.addEventListener("camera-change", () => {
    const orbit = viewer.getAttribute("camera-orbit");
    if (!orbit || isUnlocked) return;

    const thetaDeg = parseFloat(orbit.split(" ")[0]);
    if (Math.abs(thetaDeg) > 40) {
      isUnlocked = true;
      aboutCard.classList.add("visible");
      instruction.style.opacity = "0";
      setTimeout(() => instruction.remove(), 600);
    }
  });
});


  // =========================
  // 9. Parallax Scroll Background
  // =========================
  window.addEventListener("scroll", () => {
    const bg = document.querySelector(".parallax-background");
    if (bg) {
      const offset = window.scrollY * 0.4;
      bg.style.transform = `translateY(${offset}px)`;
    }
  });



  // =========================
  // 11. Viewer Debug Log (optional - can be removed in production)
  // =========================
  if (viewer) {
    viewer.addEventListener("camera-change", () => {
      console.log("camera-change triggered");
      const orbitAttr = viewer.getAttribute("camera-orbit");
      console.log("Orbit:", orbitAttr);
    });
  }
});
let currentVision = 0;
const cards = document.querySelectorAll('.vision-card');

function cycleVision() {
  cards[currentVision].classList.remove('active');
  currentVision = (currentVision + 1) % cards.length;
  cards[currentVision].classList.add('active');
}
window.onload = () => {
  tsParticles.load("tsparticles", {
    fullScreen: {
      enable: true,
      zIndex: -1
    },
    particles: {
      number: {
        value: 300,
        density: {
          enable: true,
          area: 800
        }
      },
      color: {
        value: ["#ff0099", "#00ffe5", "#ffcc00", "#00ff96", "#0096ff"]
      },
      shape: {
        type: "square"
      },
      opacity: {
        value: 2.5,
        random: true
      },
      size: {
        value: 1.7,
        random: true
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        outModes: "out"
      }
    },
    background: {
      color: {
        value: "transparent"
      }
    }
  });
};

  function flipCard(el) {
    el.classList.toggle('flipped');
  }

  gsap.registerPlugin(ScrollTrigger);

  // Avatar float-in
  gsap.from(".flip-box", {
    scrollTrigger: {
      trigger: ".flip-box",
      start: "top 80%",
    },
    opacity: 0,
    scale: 0.4,
    duration: 1,
    ease: "power4.out",
  });

  // Heading slide
  gsap.from(".funky-info h1", {
    scrollTrigger: {
      trigger: ".funky-info h1",
      start: "top 85%",
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "back.out(1.7)",
  });

  // Subheading
  gsap.from(".funky-info h3", {
    scrollTrigger: {
      trigger: ".funky-info h3",
      start: "top 85%",
    },
    x: 100,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    ease: "power2.out",
  });

  // Paragraph
  gsap.from(".about-desc", {
    scrollTrigger: {
      trigger: ".about-desc",
      start: "top 90%",
    },
    y: 50,
    opacity: 0,
    duration: 1.2,
    delay: 0.3,
    ease: "power2.out",
  });

  // Skills and Interests tags
  gsap.from(".tag-list li", {
    scrollTrigger: {
      trigger: ".tag-list",
      start: "top 90%",
    },
    opacity: 0,
    scale: 0.5,
    stagger: 0.1,
    ease: "elastic.out(1, 0.4)",
    duration: 0.8,
  });

  // Resume Button glow
  gsap.from(".resume-btn", {
    scrollTrigger: {
      trigger: ".resume-btn",
      start: "top 90%",
    },
    opacity: 0,
    y: 30,
    duration: 1,
    ease: "back.out(1.7)",
  });

// nav styles
document.querySelectorAll('.nav-circle button').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `rotateX(${(-y / 10)}deg) rotateY(${(x / 10)}deg) scale(1.1)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1)';
  });
});
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the card
      const y = e.clientY - rect.top;  // y position within the card

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = -(y - centerY) / 20;
      const rotateY = (x - centerX) / 20;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
  const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    });

    document.querySelectorAll(".section").forEach((sec) => {
      observer.observe(sec);
    });

document.querySelectorAll('[data-project]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -(y - centerY) / 20;
    const rotateY = (x - centerX) / 20;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0) rotateY(0)';
  });
});

  document.querySelectorAll('.project-portal').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = -(y - centerY) / 20;
      const rotateY = (x - centerX) / 20;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });




  

 
 









