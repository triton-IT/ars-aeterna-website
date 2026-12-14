/* Ars Aeterna — site behaviour. No dependencies, no network. */
(() => {
  const root = document.documentElement;
  root.classList.add("js");

  /* Mobile navigation ----------------------------------------------------- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#navigation");

  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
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
          "Votre logiciel de messagerie va s’ouvrir pour confirmer l’envoi. Sinon, écrivez à bonjour@ars-aeterna.studio.";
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
          status.textContent = `Le téléchargement de ${link.dataset.downloadPending} sera publié prochainement. Écrivez-nous à bonjour@ars-aeterna.studio pour recevoir le lien.`;
        }
      });
    });
  }

  /* Film ---------------------------------------------------------------- */
  const film = document.querySelector("[data-film]");
  const filmToggle = document.querySelector("[data-film-toggle]");

  if (film) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let userPaused = false;

    const setFilmLabel = (playing) => {
      if (!filmToggle) return;
      filmToggle.textContent = playing ? "Pause" : "Lecture";
      filmToggle.setAttribute(
        "aria-label",
        playing ? "Mettre le film en pause" : "Lire le film",
      );
    };

    const playFilm = () => {
      film.play().then(
        () => {
          userPaused = false;
        },
        () => {},
      );
    };

    filmToggle?.addEventListener("click", () => {
      if (film.paused) {
        playFilm();
      } else {
        userPaused = true;
        film.pause();
      }
    });

    const filmFigure = film.closest(".film");

    film.addEventListener("play", () => setFilmLabel(true));
    film.addEventListener("timeupdate", () => {
      if (film.currentTime > 0.55) filmFigure?.classList.add("is-started");
    });
    film.addEventListener("pause", () => setFilmLabel(false));
    setFilmLabel(!film.paused);

    if (reducedMotion.matches) {
      film.pause();
      setFilmLabel(false);
    } else {
      playFilm();
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              film.pause();
            } else if (!userPaused && !reducedMotion.matches) {
              playFilm();
            }
          });
        },
        { threshold: 0.15 },
      );
      observer.observe(film);
    }

    reducedMotion.addEventListener?.("change", (event) => {
      if (event.matches) {
        userPaused = true;
        film.pause();
        setFilmLabel(false);
      }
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
