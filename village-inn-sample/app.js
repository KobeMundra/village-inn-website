const scrollingRoot = () => document.scrollingElement || document.documentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.body.classList.add("is-ready");

function installHeaderState() {
  const header = document.querySelector(".site-header");

  if (!header) {
    return;
  }

  const update = () => {
    header.classList.toggle("is-scrolled", scrollingRoot().scrollTop > 16);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function installHeroParallax() {
  if (reducedMotion) {
    return;
  }

  const hero = document.querySelector(".hero");

  if (!hero) {
    return;
  }

  let ticking = false;

  const update = () => {
    const shift = Math.min(scrollingRoot().scrollTop * 0.08, 34);
    hero.style.setProperty("--hero-shift", `${shift}px`);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
}

function installPageTransitions() {
  if (reducedMotion) {
    return;
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");

    if (!link || link.target || link.hasAttribute("download")) {
      return;
    }

    const url = new URL(link.href);
    const current = new URL(window.location.href);

    if (url.origin !== current.origin || url.pathname === current.pathname && url.hash) {
      return;
    }

    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 160);
  });
}

function installSectionNavigation() {
  const sectionLinks = [...document.querySelectorAll("[data-section-link]")];
  const navLinks = [...document.querySelectorAll(".primary-nav [data-section-link]")];
  const sections = [...document.querySelectorAll("[data-section]")];
  let scrollAnimation = null;

  if (!sectionLinks.length || !sections.length) {
    return;
  }

  const headerOffset = () => {
    const header = document.querySelector(".site-header");
    const strip = document.querySelector(".top-strip");
    const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
    const stripBottom = strip ? strip.getBoundingClientRect().bottom : 0;

    return Math.max(headerBottom, stripBottom) + 18;
  };

  const setActiveSection = (sectionId) => {
    navLinks.forEach((link) => {
      const isActive = link.dataset.sectionLink === sectionId;
      link.classList.toggle("is-active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
        const nav = link.closest(".primary-nav");

        if (nav && nav.scrollWidth > nav.clientWidth) {
          nav.scrollTo({
            left: link.offsetLeft - (nav.clientWidth - link.clientWidth) / 2,
            behavior: reducedMotion ? "auto" : "smooth",
          });
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const stopAnimatedScroll = () => {
    if (scrollAnimation !== null) {
      window.cancelAnimationFrame(scrollAnimation);
      scrollAnimation = null;
    }
  };

  const scrollToSection = (top) => {
    stopAnimatedScroll();

    const root = scrollingRoot();
    const start = root.scrollTop;
    const distance = top - start;
    const duration = reducedMotion ? 0 : 340;
    const startedAt = performance.now();

    if (!duration || Math.abs(distance) < 3) {
      window.scrollTo(0, top);
      return;
    }

    const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);

    const step = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      window.scrollTo(0, Math.round(start + distance * easeOutCubic(progress)));

      if (progress < 1) {
        scrollAnimation = window.requestAnimationFrame(step);
      } else {
        scrollAnimation = null;
      }
    };

    scrollAnimation = window.requestAnimationFrame(step);
  };

  sectionLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const sectionId = link.dataset.sectionLink;
      const section = document.querySelector(`[data-section="${sectionId}"]`);

      if (!section) {
        return;
      }

      event.preventDefault();
      const top = section.getBoundingClientRect().top + scrollingRoot().scrollTop - headerOffset();
      scrollToSection(top);
      setActiveSection(sectionId);
      window.history.replaceState(null, "", `#${sectionId}`);
    });
  });

  let ticking = false;

  const updateActiveFromScroll = () => {
    const root = scrollingRoot();
    const maxScroll = root.scrollHeight - root.clientHeight;
    const marker = root.scrollTop + headerOffset() + 72;
    let activeSection = sections[0];

    if (root.scrollTop >= maxScroll - 8) {
      activeSection = sections[sections.length - 1];
    } else {
      sections.forEach((section) => {
        if (section.offsetTop <= marker) {
          activeSection = section;
        }
      });
    }

    setActiveSection(activeSection.dataset.section);
    ticking = false;
  };

  const requestActiveUpdate = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActiveFromScroll);
      ticking = true;
    }
  };

  setActiveSection(window.location.hash.replace("#", "") || "home");
  updateActiveFromScroll();
  window.addEventListener("scroll", requestActiveUpdate, { passive: true });
  window.addEventListener("resize", requestActiveUpdate);
  ["wheel", "touchstart", "keydown"].forEach((eventName) => {
    window.addEventListener(eventName, stopAnimatedScroll, { passive: true });
  });
}

function installRevealAnimations() {
  const items = document.querySelectorAll(".reveal");

  items.forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${Math.min(index * 45, 220)}ms`);
  });

  if (!items.length || reducedMotion) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((item) => observer.observe(item));
}

function installTiltCards() {
  if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) {
    return;
  }

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -7}deg) rotateY(${x * 8}deg) translateY(-2px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

installHeaderState();
installHeroParallax();
installSectionNavigation();
installPageTransitions();
installRevealAnimations();
installTiltCards();
