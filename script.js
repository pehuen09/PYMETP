// =========================================
// MOTORESPRO - INTERACTIVIDAD Y FUNCIONES
// =========================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. Menú móvil responsive
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // 2. Animación de contadores en la página principal
  const counters = document.querySelectorAll(".stat-number");
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute("data-target"));
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));

    const updateCounter = () => {
      current += step;
      if (current >= target) {
        counter.textContent = target;
      } else {
        counter.textContent = current;
        requestAnimationFrame(updateCounter);
      }
    };
    updateCounter();
  });

  // 3. Filtro de motores en index.html
  const engineFilterBtns = document.querySelectorAll("#engineFilters .filter-btn");
  const engineCards = document.querySelectorAll("#enginesGrid .engine-card");

  engineFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      engineFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      engineCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        card.style.display = filter === "all" || category === filter ? "block" : "none";
      });
    });
  });

  // 4. Formulario de contacto en index.html
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const servicio = document.getElementById("tipoServicio").value;
      formFeedback.textContent = `¡Gracias, ${nombre}! Recibimos tu consulta sobre "${servicio}". Un asesor te contactará pronto.`;
      contactForm.reset();
    });
  }

  // 5. Filtro de galería en fotos.html
  const galleryFilterBtns = document.querySelectorAll("#galleryFilters .filter-btn");
  const galleryItems = document.querySelectorAll("#galleryGrid .gallery-item");

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      galleryFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-gallery");
      galleryItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        item.style.display = filter === "all" || category === filter ? "block" : "none";
      });
    });
  });

  // 6. Modal Lightbox al hacer clic en una foto de fotos.html
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && galleryItems.length > 0) {
    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        const title = item.querySelector("h3").textContent;
        const desc = item.querySelector("p").textContent;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        lightbox.classList.add("open");
      });
    });

    lightboxClose.addEventListener("click", () => {
      lightbox.classList.remove("open");
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove("open");
      }
    });
  }
});
