document.addEventListener("DOMContentLoaded", () => {
  /* 1. Cabeçalho ao rolar */
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");

  const handleScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 40);
    if (backToTop) backToTop.classList.toggle("visible", y > 400);
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 2. Menu Mobile */
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    const toggleMenu = (force) => {
      const isOpen = typeof force === "boolean" ? force : !mainNav.classList.contains("open");
      mainNav.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
    };

    menuToggle.addEventListener("click", () => toggleMenu());
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleMenu(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mainNav.classList.contains("open")) {
        toggleMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* 3. Seletor de Idioma (PT / EN) */
  const langBtns = document.querySelectorAll(".lang-btn");
  const applyLanguage = (lang) => {
    const dict = window.VILLA_I18N && window.VILLA_I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    localStorage.setItem("villa_imperial_lang", lang);
  };

  const savedLang = localStorage.getItem("villa_imperial_lang") || "pt";
  applyLanguage(savedLang);

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  /* 4. Animação leve durante a rolagem (Scroll Reveal) */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* 5. Lightbox da Galeria */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastTrigger = null;

  if (lightbox && lightboxImg && lightboxClose) {
    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.src = "";
      if (lastTrigger) lastTrigger.focus();
    };

    document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lastTrigger = trigger;
        lightboxImg.src = trigger.getAttribute("data-lightbox-src");
        lightboxImg.alt = trigger.getAttribute("data-lightbox-alt") || "";
        if (lightboxCaption) lightboxCaption.textContent = lightboxImg.alt;
        lightbox.hidden = false;
        lightboxClose.focus();
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  /* 6. Validação do Formulário Demonstrativo (pages/contato.html) */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.querySelectorAll(".form-error").forEach((el) => el.remove());

      const name = contactForm.querySelector("#name");
      const email = contactForm.querySelector("#email");
      const message = contactForm.querySelector("#message");
      const feedback = document.getElementById("form-feedback");
      let valid = true;

      const addError = (input, text) => {
        valid = false;
        const err = document.createElement("span");
        err.className = "form-error";
        err.setAttribute("role", "alert");
        err.textContent = text;
        input.parentNode.appendChild(err);
      };

      if (!name.value.trim() || name.value.trim().length < 3) {
        addError(name, "Informe seu nome completo (mínimo 3 caracteres).");
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        addError(email, "Informe um endereço de e-mail válido.");
      }
      if (!message.value.trim() || message.value.trim().length < 10) {
        addError(message, "Escreva uma breve mensagem (mínimo 10 caracteres).");
      }

      if (valid && feedback) {
        feedback.hidden = false;
        feedback.textContent =
          "Modo Demonstração: validação concluída com sucesso! Nenhum dado foi enviado e nenhuma reserva real foi criada.";
        contactForm.reset();
      }
    });
  }
});