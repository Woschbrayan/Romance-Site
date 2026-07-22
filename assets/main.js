(function () {
  /* Headline typewriter */
  (function initHeadlineTypewriter() {
    var el = document.getElementById('headlineType');
    if (!el) return;

    var phrases = ['empreenda com a Romance.', 'tenha renda extra.', 'venda com confiança.', 'realize seus sonhos.'];
    var sizer = document.getElementById('headlineTypeSizer');
    var content = el.parentElement;
    var cursor = content && content.querySelector('.headline-cursor');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (sizer) {
      sizer.textContent = phrases.reduce(function (longest, phrase) {
        return phrase.length > longest.length ? phrase : longest;
      }, '');
    }

    if (reduced) {
      el.textContent = phrases[0];
      if (cursor) cursor.hidden = true;
      return;
    }

    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function loop() {
      var text = phrases[phraseIndex];
      el.textContent = text.slice(0, charIndex);
      el.classList.toggle('is-glow', !deleting && charIndex === text.length);

      if (!deleting) {
        if (charIndex < text.length) {
          charIndex += 1;
          setTimeout(loop, 65 + Math.random() * 45);
        } else {
          setTimeout(function () {
            deleting = true;
            el.classList.remove('is-glow');
            loop();
          }, 2400);
        }
        return;
      }

      if (charIndex > 0) {
        charIndex -= 1;
        setTimeout(loop, 38);
      } else {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(loop, 320);
      }
    }

    loop();
  })();

  /* Steps timeline — animação ao entrar na tela */
  (function initStepsTimeline() {
    var wrap = document.querySelector('.js-steps-timeline');
    if (!wrap) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth <= 1024) {
      wrap.classList.add('is-visible');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          wrap.classList.add('is-visible');
          observer.disconnect();
        }
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -40px 0px' });

    observer.observe(wrap);
  })();

  /* Setores + Vantagens — animação ao scroll */
  (function initSetoresVantagensReveal() {
    function revealOnScroll(selector) {
      var el = document.querySelector(selector);
      if (!el) return;

      var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        el.classList.add('is-visible');
        return;
      }

      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            observer.disconnect();
          }
        });
      }, { threshold: 0.22, rootMargin: '0px 0px -40px 0px' });

      observer.observe(el);
    }

    revealOnScroll('.js-setores-panel');
    revealOnScroll('.js-vantagens-bento');
  })();

  /* Resultados — animação dos cards ao entrar na tela */
  (function initResultadosCarousel() {
    var carousel = document.querySelector('.js-resultados-carousel');
    if (!carousel) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      carousel.classList.add('is-visible');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          carousel.classList.add('is-visible');
          observer.disconnect();
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -30px 0px' });

    observer.observe(carousel);
  })();

  /* Números — contagem animada ao entrar na tela */
  (function initNumbersSection() {
    var section = document.querySelector('.js-numbers-section');
    if (!section) return;

    var counters = section.querySelectorAll('.number-value[data-count]');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var played = false;

    function formatPt(value) {
      return Math.floor(value).toLocaleString('pt-BR');
    }

    function renderValue(el, value) {
      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var format = el.getAttribute('data-format');

      if (format === 'pt') {
        el.textContent = formatPt(value);
        return;
      }

      el.textContent = prefix + Math.floor(value) + suffix;
    }

    function animateCounter(el, target, delay) {
      var duration = target > 10000 ? 2200 : 1600;

      setTimeout(function () {
        el.classList.add('is-counting');
        var start = performance.now();

        function frame(now) {
          var t = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - t, 4);
          renderValue(el, target * eased);

          if (t < 1) {
            requestAnimationFrame(frame);
          } else {
            renderValue(el, target);
            el.classList.remove('is-counting');
          }
        }

        requestAnimationFrame(frame);
      }, delay);
    }

    function play() {
      if (played) return;
      played = true;
      section.classList.add('is-visible');

      if (reduced) {
        counters.forEach(function (el) {
          var target = parseInt(el.getAttribute('data-count'), 10);
          if (target) renderValue(el, target);
        });
        return;
      }

      counters.forEach(function (el) {
        renderValue(el, 0);
      });

      counters.forEach(function (el, i) {
        var target = parseInt(el.getAttribute('data-count'), 10);
        if (!target) return;
        animateCounter(el, target, 350 + i * 180);
      });
    }

    if (reduced) {
      play();
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          play();
          observer.disconnect();
        }
      });
    }, { threshold: 0.35, rootMargin: '0px 0px -40px 0px' });

    observer.observe(section);
  })();

  /* Footer — animação ao entrar na tela */
  (function initFooter() {
    var footer = document.querySelector('.js-footer');
    if (!footer) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      footer.classList.add('is-visible');
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          footer.classList.add('is-visible');
          observer.disconnect();
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -20px 0px' });

    observer.observe(footer);
  })();

  var header = document.querySelector('.header-bar--hero, .header-bar--hero-v2');
  var hero = document.querySelector('.hero-wrap, .hero-wrap--v2');
  if (header && hero) {
    function onScroll() {
      header.classList.toggle('scrolled', window.scrollY > 48);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Carousels */
  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    var track = carousel.querySelector('.carousel-track');
    var slides = Array.from(track.children);
    var prevBtn = carousel.querySelector('.carousel-btn--prev');
    var nextBtn = carousel.querySelector('.carousel-btn--next');
    var dotsWrap = carousel.querySelector('.carousel-dots');
    var index = 0;
    var perView = 1;

    function getPerView() {
      if (window.innerWidth <= 640) return 1;
      if (carousel.classList.contains('carousel--testimonials')) return window.innerWidth <= 960 ? 1 : 2;
      return window.innerWidth <= 960 ? 1 : 3;
    }

    function maxIndex() {
      return Math.max(0, slides.length - perView);
    }

    function buildDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      var total = maxIndex() + 1;
      for (var i = 0; i < total; i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === index ? ' is-active' : '');
        dot.setAttribute('aria-label', 'Slide ' + (i + 1));
        dot.addEventListener('click', function (j) {
          return function () { goTo(j); };
        }(i));
        dotsWrap.appendChild(dot);
      }
    }

    function update() {
      perView = getPerView();
      if (index > maxIndex()) index = maxIndex();
      var slide = slides[0];
      var gap = 16;
      var slideWidth = slide ? slide.offsetWidth + gap : 0;
      track.style.transform = 'translateX(-' + (index * slideWidth) + 'px)';
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.carousel-dot').forEach(function (dot, i) {
          dot.classList.toggle('is-active', i === index);
        });
      }
    }

    function goTo(i) {
      index = Math.max(0, Math.min(i, maxIndex()));
      update();
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });

    buildDots();
    update();
    window.addEventListener('resize', function () { buildDots(); update(); });

    var autoplay = setInterval(function () {
      goTo(index >= maxIndex() ? 0 : index + 1);
    }, 5000);

    carousel.addEventListener('mouseenter', function () { clearInterval(autoplay); });
  });

  /* Produtos — rotação automática entre linhas */
  (function initProductFeatureRotator() {
    var root = document.querySelector('.js-product-feature');
    if (!root) return;

    var items = Array.from(root.querySelectorAll('.product-line'));
    var image = root.querySelector('.js-product-feature-image');
    var dots = Array.from(root.querySelectorAll('[data-product-dot]'));
    var currentLabel = root.querySelector('.js-product-feature-current');
    if (!items.length || !image) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var current = Math.max(0, items.findIndex(function (item) {
      return item.classList.contains('is-active');
    }));
    var autoplay = null;

    function apply(index, animate) {
      var item = items[index];
      if (!item) return;

      items.forEach(function (line, i) {
        line.classList.toggle('is-active', i === index);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
      });

      var src = item.getAttribute('data-product-image') || image.getAttribute('src');
      var alt = item.getAttribute('data-product-alt') || item.querySelector('h3').textContent;
      var name = item.getAttribute('data-product-name') || item.querySelector('h3').textContent;

      if (currentLabel) currentLabel.textContent = name;

      if (animate) image.classList.add('is-switching');
      setTimeout(function () {
        image.setAttribute('src', src);
        image.setAttribute('alt', alt);
        image.classList.remove('is-switching');
      }, animate ? 170 : 0);
    }

    function startAutoplay() {
      if (reduced) return;
      clearInterval(autoplay);
      autoplay = setInterval(function () {
        current = (current + 1) % items.length;
        apply(current, true);
      }, 3200);
    }

    items.forEach(function (item, index) {
      item.addEventListener('click', function () {
        current = index;
        apply(current, true);
        startAutoplay();
      });
    });

    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () {
        current = index;
        apply(current, true);
        startAutoplay();
      });
    });

    root.addEventListener('mouseenter', function () { clearInterval(autoplay); });
    root.addEventListener('mouseleave', startAutoplay);

    apply(current, false);
    startAutoplay();
  })();

  /* FAQ */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
        openItem.classList.remove('is-open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* Modal form */
  var TOTAL_STEPS = 4;
  var overlay = document.getElementById('leadModal');
  var form = document.getElementById('leadForm');
  if (!overlay || !form) return;

  var steps = Array.from(form.querySelectorAll('.form-step'));
  var btnNext = document.getElementById('btnNext');
  var btnBack = document.getElementById('btnBack');
  var progressText = document.getElementById('progressText');
  var progressFill = document.getElementById('progressFill');
  var currentStep = 1;

  function openModal() {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    resetForm();
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function resetForm() {
    currentStep = 1;
    form.reset();
    hideAllErrors();
    updateStepUI();
  }

  function hideAllErrors() {
    form.querySelectorAll('.form-error').forEach(function (el) { el.classList.remove('is-visible'); });
  }

  function showError(field) {
    var err = form.querySelector('[data-error="' + field + '"]');
    if (err) err.classList.add('is-visible');
  }

  function validateStep(step) {
    hideAllErrors();
    if (step === 1 && document.getElementById('leadName').value.trim().length < 2) { showError('nome'); return false; }
    if (step === 2 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(document.getElementById('leadEmail').value.trim())) { showError('email'); return false; }
    if (step === 3 && document.getElementById('leadPhone').value.replace(/\D/g, '').length < 10) { showError('telefone'); return false; }
    if (step === 4 && !document.getElementById('leadRamo').value) { showError('ramo'); return false; }
    return true;
  }

  function updateStepUI() {
    steps.forEach(function (step, i) { step.classList.toggle('is-active', i + 1 === currentStep); });
    btnBack.hidden = currentStep === 1;
    btnNext.textContent = currentStep === TOTAL_STEPS ? 'Enviar no WhatsApp →' : 'Continuar →';
    progressText.textContent = 'Etapa ' + currentStep + ' de ' + TOTAL_STEPS;
    progressFill.style.width = ((currentStep / TOTAL_STEPS) * 100) + '%';
  }

  function openWhatsApp(data) {
    closeModal();
    var message = [
      'Olá! Quero ser uma Empreendedora Romance.',
      '',
      'Nome: ' + data.nome,
      'E-mail: ' + data.email,
      'WhatsApp: ' + data.telefone,
      'Interesse: ' + data.ramo
    ].join('\n');
    var url = 'https://wa.me/5551982740505?text=' + encodeURIComponent(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function nextStep() {
    if (!validateStep(currentStep)) return;
    if (currentStep === TOTAL_STEPS) {
      openWhatsApp({
        nome: document.getElementById('leadName').value.trim(),
        email: document.getElementById('leadEmail').value.trim(),
        telefone: document.getElementById('leadPhone').value.trim(),
        ramo: document.getElementById('leadRamo').value
      });
      return;
    }
    currentStep += 1;
    updateStepUI();
  }

  document.querySelectorAll('.js-open-modal').forEach(function (btn) {
    btn.addEventListener('click', openModal);
  });

  document.getElementById('modalClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
  });

  btnNext.addEventListener('click', nextStep);
  btnBack.addEventListener('click', function () {
    if (currentStep > 1) { currentStep -= 1; hideAllErrors(); updateStepUI(); }
  });

  document.getElementById('leadPhone').addEventListener('input', function (e) {
    var digits = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) e.target.value = digits.replace(/^(\d{0,2})/, '($1');
    else if (digits.length <= 7) e.target.value = digits.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    else e.target.value = digits.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
  });

  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.matches('.form-input, .form-select')) {
      e.preventDefault();
      nextStep();
    }
  });
})();
