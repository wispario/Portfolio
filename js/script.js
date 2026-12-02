document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav-link");

  // 1. Фон у шапки при прокрутке
  const toggleHeaderBg = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  toggleHeaderBg();
  window.addEventListener("scroll", toggleHeaderBg, { passive: true });

  // 2. Мобильное меню и плавная прокрутка к разделам
  burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const targetEl = document.querySelector(targetId);

      if (targetEl) {
        event.preventDefault();
        let headerOffset = 64;
        if (targetId === "#home") headerOffset = 0;
        if (targetId === "#about") headerOffset = 124;

        const topPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
          top: topPosition,
          behavior: "smooth",
        });
      }

      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Бесконечный слайдер с боковыми превью (gallery1–2, gif1) + Lightbox (gallery1–8)
  const projects = [
    {
      img: "pictures/gallery1.jpg",
      title: "Генератор Qr-кодов с большим количеством байтов коррекции",
      desc: "Саморучно написанный генертор Qr-кодов с уровнем корекции 40 байт на один блок.",
    },
    {
      img: "pictures/gallery2.jpg",
      title: "Сайт-читалка для комикса",
      desc: "Сайт для чтения комикса от одного автора. В дальнейшем из читалки превратиться в личный блог этого автора, появяться разделы обсуждение, комментарии и стена с постами.",
    },
    {
      img: "pictures/gif1.gif",
      title: "Motion Design — Анимация и монтаж",
      desc: "Работа с графикой и монтаж видео в Davinci Resolve и CapCut для блогера с аудиторией более 5000 подписчиков.",
    },
  ];

  const sliderImg = document.getElementById("sliderImg");
  const sliderImgPrev = document.getElementById("sliderImgPrev");
  const sliderImgNext = document.getElementById("sliderImgNext");
  const sliderSidePrev = document.getElementById("sliderSidePrev");
  const sliderSideNext = document.getElementById("sliderSideNext");
  const sliderTitle = document.getElementById("sliderTitle");
  const sliderDesc = document.getElementById("sliderDesc");
  const sliderInfo = document.getElementById("sliderInfo");
  const sliderFrame = document.getElementById("sliderFrame");
  const sliderPrev = document.getElementById("sliderPrev");
  const sliderNext = document.getElementById("sliderNext");
  const sliderDots = document.getElementById("sliderDots");

  let currentSlide = 0;
  let isAnimating = false;

  projects.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Проект ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    sliderDots.appendChild(dot);
  });

  const renderSlide = (index) => {
    const prevIndex = (index - 1 + projects.length) % projects.length;
    const nextIndex = (index + 1) % projects.length;
    const item = projects[index];

    sliderImg.src = item.img;
    sliderImg.alt = item.title;
    sliderImgPrev.src = projects[prevIndex].img;
    sliderImgNext.src = projects[nextIndex].img;

    sliderTitle.textContent = item.title;
    sliderDesc.textContent = item.desc;

    sliderDots.querySelectorAll(".slider-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  };

  const goToSlide = (newIndex) => {
    if (isAnimating) return;
    const normalized = (newIndex + projects.length) % projects.length;
    if (normalized === currentSlide) return;

    isAnimating = true;
    sliderImg.classList.add("fading");
    sliderImgPrev.classList.add("fading");
    sliderImgNext.classList.add("fading");
    sliderInfo.classList.add("fading");

    setTimeout(() => {
      currentSlide = normalized;
      renderSlide(currentSlide);
      sliderImg.classList.remove("fading");
      sliderImgPrev.classList.remove("fading");
      sliderImgNext.classList.remove("fading");
      sliderInfo.classList.remove("fading");
      isAnimating = false;
    }, 200);
  };

  renderSlide(currentSlide);

  sliderPrev.addEventListener("click", () => goToSlide(currentSlide - 1));
  sliderNext.addEventListener("click", () => goToSlide(currentSlide + 1));
  sliderSidePrev.addEventListener("click", () => goToSlide(currentSlide - 1));
  sliderSideNext.addEventListener("click", () => goToSlide(currentSlide + 1));

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const openLightbox = (src, caption) => {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Просмотр работы";
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  sliderFrame.addEventListener("click", () => {
    const item = projects[currentSlide];
    openLightbox(item.img, item.title);
  });

  document.querySelectorAll(".portfolio-gallery .gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      openLightbox(item.dataset.full, item.dataset.caption);
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  // 4. Валидация формы обратной связи
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    formStatus.className = "form-status";

    if (!name) {
      formStatus.textContent = "Пожалуйста, введите имя.";
      formStatus.classList.add("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.includes("@") || !emailRegex.test(email)) {
      formStatus.textContent = "Введите корректный Email (должен содержать @ и домен).";
      formStatus.classList.add("error");
      return;
    }

    if (!message) {
      formStatus.textContent = "Пожалуйста, напишите сообщение.";
      formStatus.classList.add("error");
      return;
    }

    formStatus.textContent = "Сообщение успешно отправлено! (Демо-режим)";
    formStatus.classList.add("success");
    contactForm.reset();
  });

  // 5. Кнопка Play / Pause в шапке
  const musicBtn = document.getElementById("musicBtn");
  const bgMusic = document.getElementById("bgMusic");

  if (musicBtn && bgMusic) {
    bgMusic.volume = 0.10;

    musicBtn.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          musicBtn.classList.add("playing");
          musicBtn.setAttribute("aria-pressed", "true");
          musicBtn.setAttribute("aria-label", "Поставить музыку на паузу");
        }).catch((err) => {
          console.error("Ошибка запуска аудио:", err);
        });
      } else {
        bgMusic.pause();
        musicBtn.classList.remove("playing");
        musicBtn.setAttribute("aria-pressed", "false");
        musicBtn.setAttribute("aria-label", "Включить музыку");
      }
    });
  }

  // 6. Полноценный пиксельный 3D-скроллбар Windows
  const winScrollbar = document.getElementById("winScrollbar");
  const winSbTrack = document.getElementById("winSbTrack");
  const winSbThumb = document.getElementById("winSbThumb");
  const winSbUp = document.getElementById("winSbUp");
  const winSbDown = document.getElementById("winSbDown");
  const winSbPageFlash = document.getElementById("winSbPageFlash");

  if (winScrollbar && winSbTrack && winSbThumb && winSbUp && winSbDown) {
    let isDragging = false;
    let dragStartY = 0;
    let dragStartScrollTop = 0;
    let holdTimer = null;
    let holdInterval = null;

    const getScrollMetrics = () => {
      const viewportHeight = window.innerHeight;
      const docHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      const maxScroll = Math.max(0, docHeight - viewportHeight);
      const trackHeight = winSbTrack.clientHeight;
      const rawThumbHeight = docHeight > 0 ? (viewportHeight / docHeight) * trackHeight : trackHeight;
      const thumbHeight = Math.min(trackHeight, Math.max(24, Math.round(rawThumbHeight)));
      const maxThumbTop = Math.max(0, trackHeight - thumbHeight);

      return { viewportHeight, docHeight, maxScroll, trackHeight, thumbHeight, maxThumbTop };
    };

    const syncScrollbar = () => {
      const { maxScroll, thumbHeight, maxThumbTop } = getScrollMetrics();
      winSbThumb.style.height = `${thumbHeight}px`;

      if (maxScroll <= 0 || maxThumbTop <= 0) {
        winSbThumb.style.transform = "translateY(0px)";
        return;
      }

      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const thumbTop = Math.round(ratio * maxThumbTop);
      winSbThumb.style.transform = `translateY(${thumbTop}px)`;
    };

    const stopHold = () => {
      clearTimeout(holdTimer);
      clearInterval(holdInterval);
      winSbUp.classList.remove("pressed");
      winSbDown.classList.remove("pressed");
      if (winSbPageFlash) winSbPageFlash.style.display = "none";
    };

    const startHold = (stepAction) => {
      stopHold();
      stepAction();
      holdTimer = setTimeout(() => {
        holdInterval = setInterval(stepAction, 45);
      }, 320);
    };

    // Перетаскивание ползунка
    winSbThumb.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      event.stopPropagation();
      isDragging = true;
      dragStartY = event.clientY;
      dragStartScrollTop = window.scrollY;
      winSbThumb.classList.add("dragging");
      winSbThumb.setPointerCapture(event.pointerId);
    });

    winSbThumb.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      const { maxScroll, maxThumbTop } = getScrollMetrics();
      if (maxThumbTop <= 0) return;

      const deltaY = event.clientY - dragStartY;
      const scrollDelta = (deltaY / maxThumbTop) * maxScroll;
      window.scrollTo({
        top: dragStartScrollTop + scrollDelta,
        behavior: "instant",
      });
    });

    const endDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      winSbThumb.classList.remove("dragging");
      if (event.pointerId !== undefined && winSbThumb.hasPointerCapture(event.pointerId)) {
        winSbThumb.releasePointerCapture(event.pointerId);
      }
    };

    winSbThumb.addEventListener("pointerup", endDrag);
    winSbThumb.addEventListener("pointercancel", endDrag);

    // Кнопки со стрелками вверх / вниз
    winSbUp.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      winSbUp.classList.add("pressed");
      startHold(() => {
        window.scrollBy({ top: -60, behavior: "instant" });
      });
    });

    winSbDown.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      winSbDown.classList.add("pressed");
      startHold(() => {
        window.scrollBy({ top: 60, behavior: "instant" });
      });
    });

    // Клик по шахматной дорожке (постраничная прокрутка PageUp / PageDown)
    winSbTrack.addEventListener("pointerdown", (event) => {
      if (event.target === winSbThumb) return;
      event.preventDefault();

      const trackRect = winSbTrack.getBoundingClientRect();
      const thumbRect = winSbThumb.getBoundingClientRect();
      const clickY = event.clientY;
      const isAboveThumb = clickY < thumbRect.top;

      startHold(() => {
        const currentThumbRect = winSbThumb.getBoundingClientRect();
        if (isAboveThumb && clickY >= currentThumbRect.top) {
          stopHold();
          return;
        }
        if (!isAboveThumb && clickY <= currentThumbRect.bottom) {
          stopHold();
          return;
        }

        if (winSbPageFlash) {
          winSbPageFlash.style.display = "block";
          if (isAboveThumb) {
            winSbPageFlash.style.top = "0px";
            winSbPageFlash.style.height = `${Math.max(0, currentThumbRect.top - trackRect.top)}px`;
          } else {
            winSbPageFlash.style.top = `${Math.max(0, currentThumbRect.bottom - trackRect.top)}px`;
            winSbPageFlash.style.height = `${Math.max(0, trackRect.bottom - currentThumbRect.bottom)}px`;
          }
        }

        const pageStep = Math.round(window.innerHeight * 0.88);
        window.scrollBy({
          top: isAboveThumb ? -pageStep : pageStep,
          behavior: "instant",
        });
      });
    });

    window.addEventListener("pointerup", stopHold);
    window.addEventListener("pointercancel", stopHold);
    window.addEventListener("blur", stopHold);

    window.addEventListener("scroll", syncScrollbar, { passive: true });
    window.addEventListener("resize", syncScrollbar);

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(syncScrollbar).observe(document.body);
    }

    syncScrollbar();
  }
});