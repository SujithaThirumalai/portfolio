// ───── Register ScrollTrigger ─────
gsap.registerPlugin(ScrollTrigger);

// ───── Initialize Locomotive Scroll ─────
const scroll = new LocomotiveScroll({
  el: document.querySelector("#scroll-container"),
  smooth: true,
  lerp: 0.08,
  multiplier: 1,
  getDirection: true,
  tablet: { smooth: true },
  smartphone: { smooth: true }
});

// ───── Connect ScrollTrigger & Locomotive Scroll ─────
ScrollTrigger.scrollerProxy("#scroll-container", {
  scrollTop(value) {
    return arguments.length
      ? scroll.scrollTo(value, 0, 0)
      : scroll.scroll.instance.scroll.y;
  },
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight
    };
  },
  pinType: document.querySelector("#scroll-container").style.transform
    ? "transform"
    : "fixed"
});

// ───── Sync ScrollTrigger with Locomotive ─────
scroll.on("scroll", ScrollTrigger.update);
ScrollTrigger.addEventListener("refresh", () => scroll.update());
ScrollTrigger.refresh();

// ───── Animations ─────

// Hero Section Title Animation
gsap.from(".hero h1", {
  opacity: 0,
  y: 80,
  duration: 1.3,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".hero h1",
    scroller: "#scroll-container",
    start: "top 80%",
    toggleActions: "play none none reset"
  }
});

// Typing Text ("#typed") Animation
gsap.from("#typed", {
  opacity: 0,
  y: 30,
  duration: 1,
  delay: 0.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#typed",
    scroller: "#scroll-container",
    start: "top 90%",
    toggleActions: "play none none reset"
  }
});

// About Section Fade-In
gsap.from("#about p", {
  opacity: 0,
  y: 60,
  duration: 1.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#about p",
    scroller: "#scroll-container",
    start: "top 85%",
    toggleActions: "play none none reset"
  }
});

// Glow Text Entrance Animation
gsap.from(".glow-text", {
  opacity: 0,
  scale: 0.95,
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".glow-text",
    scroller: "#scroll-container",
    start: "top 85%",
    toggleActions: "play none none reset"
  }
});

// Project Cards: Fade and Lift with Stagger
gsap.utils.toArray(".project-card").forEach((card, i) => {
  gsap.from(card, {
    opacity: 0,
    y: 100,
    duration: 1.2,
    ease: "power2.out",
    delay: i * 0.1,
    scrollTrigger: {
      trigger: card,
      scroller: "#scroll-container",
      start: "top 85%",
      toggleActions: "play none none reset"
    }
  });
});

// Contact Section Slide-In
gsap.from("#contact p", {
  opacity: 0,
  y: 40,
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#contact",
    scroller: "#scroll-container",
    start: "top 90%",
    toggleActions: "play none none reset"
  }
});
