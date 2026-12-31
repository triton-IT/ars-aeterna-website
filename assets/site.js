/* Ars Aeterna — site behaviour. No dependencies, no network. */
(() => {
  const root = document.documentElement;
  root.classList.add("js");

  /* Navigation + sous-menu ------------------------------------------------ */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#navigation");
  const suiteGroups = [...document.querySelectorAll(".nav__item--suite")];

  const setSuiteOpen = (group, open) => {
    const trigger = group.querySelector(".nav__trigger");
    group.classList.toggle("is-open", open);
    if (trigger) trigger.setAttribute("aria-expanded", String(open));
  };

  const closeSuites = (except) => {
    suiteGroups.forEach((group) => {
      if (group !== except) setSuiteOpen(group, false);
    });
  };

  suiteGroups.forEach((group) => {
    const trigger = group.querySelector(".nav__trigger");
    const submenu = group.querySelector(".nav__submenu");
    if (!trigger || !submenu) return;

    const hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)");
    const desktopNav = window.matchMedia("(min-width: 1201px)");

    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") !== "true";
      closeSuites(group);
      setSuiteOpen(group, open);
    });

    group.addEventListener("mouseenter", () => {
      if (hoverCapable.matches && desktopNav.matches) setSuiteOpen(group, true);
    });

    group.addEventListener("mouseleave", () => {
      if (hoverCapable.matches && desktopNav.matches) setSuiteOpen(group, false);
    });

    group.addEventListener("focusout", (event) => {
      if (!group.contains(event.relatedTarget)) setSuiteOpen(group, false);
    });

    submenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setSuiteOpen(group, false);
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav__item--suite")) closeSuites();
  });

  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      nav.classList.toggle("is-open", open);
      if (!open) closeSuites();
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        const openSuite = nav.querySelector(".nav__item--suite.is-open");
        if (openSuite) {
          const trigger = openSuite.querySelector(".nav__trigger");
          setSuiteOpen(openSuite, false);
          trigger?.focus({ preventScroll: true });
          return;
        }
        setOpen(false);
        toggle.focus({ preventScroll: true });
      }
    });

    document.addEventListener("click", (event) => {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });
  }

  /* Scroll progress ------------------------------------------------------- */
  let frame = 0;
  const setProgress = () => {
    frame = 0;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    root.style.setProperty("--scroll", value.toFixed(4));
    document.querySelector(".site-header")?.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  const onScroll = () => {
    if (!frame) frame = window.requestAnimationFrame(setProgress);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  setProgress();

  /* Local clock ----------------------------------------------------------- */
  const clock = document.querySelector("[data-clock]");
  if (clock) {
    const tick = () => {
      clock.textContent = new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
    };
    tick();
    window.setInterval(tick, 1000);
  }

  /* Contact --------------------------------------------------------------- */
  const contactForm = document.querySelector("[data-contact-form]");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const status = contactForm.querySelector("[data-contact-status]");
      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();

      if (!name || !email || !message) {
        if (status) status.textContent = "Complétez les trois champs.";
        return;
      }

      const subject = `Message de ${name}`;
      const body = `${message}\n\n— ${name}\n${email}`;
      const mailto = `mailto:bonjour@ars-aeterna.studio?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (status) {
        status.textContent =
          "Votre messagerie va s’ouvrir : relisez et envoyez. Sinon, écrivez à bonjour@ars-aeterna.studio.";
      }

      window.location.assign(mailto);
    });
  }

  /* Pending downloads ----------------------------------------------------- */
  const downloadLinks = document.querySelectorAll("[data-download-pending]");

  if (downloadLinks.length) {
    downloadLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const status = document.querySelector("[data-download-status]");
        if (status) {
          status.textContent = `Le téléchargement de ${link.dataset.downloadPending} arrive bientôt. Écrivez-nous à bonjour@ars-aeterna.studio et on vous envoie le lien.`;
        }
      });
    });
  }

  /* Reveal ---------------------------------------------------------------- */
  const targets = [...document.querySelectorAll("[data-reveal]")];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((element) => element.classList.add("is-in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    targets.forEach((element) => observer.observe(element));

    /* A safety net: content is never kept invisible by a failed observer. */
    window.setTimeout(() => {
      targets.forEach((element) => element.classList.add("is-in"));
    }, 1800);
  }

  /* Current year ---------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();
