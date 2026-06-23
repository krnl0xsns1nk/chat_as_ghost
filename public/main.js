(function () {
  'use strict';

  var reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var nav = document.getElementById('siteNav');
  var navLinks = document.getElementById('navLinks');
  var navToggle = document.getElementById('navToggle');

  function onScroll() {
    if (window.scrollY > 12) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    navLinks.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  navToggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });

  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  var canvas = document.getElementById('starfield');
  var ctx = canvas.getContext('2d');
  var stars = [];
  var shootingStars = [];
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w, h;

  function resizeCanvas() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildStars();
  }

  function buildStars() {
    var density = w < 640 ? 9000 : 6000;
    var count = Math.max(60, Math.floor((w * h) / density));
    stars = [];
    for (var i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.3,
        baseAlpha: Math.random() * 0.5 + 0.25,
        speed: Math.random() * 0.015 + 0.004,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function maybeSpawnShootingStar() {
    if (reduceMotion) return;
    if (Math.random() < 0.0035 && shootingStars.length < 2) {
      var startX = Math.random() * w * 0.6 + w * 0.1;
      var startY = Math.random() * h * 0.3;
      shootingStars.push({
        x: startX,
        y: startY,
        len: Math.random() * 80 + 60,
        speed: Math.random() * 6 + 8,
        angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1),
        life: 1,
      });
    }
  }

  function drawShootingStars() {
    for (var i = shootingStars.length - 1; i >= 0; i--) {
      var s = shootingStars[i];
      var dx = Math.cos(s.angle) * s.speed;
      var dy = Math.sin(s.angle) * s.speed;
      s.x += dx;
      s.y += dy;
      s.life -= 0.018;

      var tailX = s.x - Math.cos(s.angle) * s.len;
      var tailY = s.y - Math.sin(s.angle) * s.len;
      var grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
      grad.addColorStop(0, 'rgba(200,215,255,' + Math.max(s.life, 0) + ')');
      grad.addColorStop(1, 'rgba(200,215,255,0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();

      if (s.life <= 0 || s.x > w + 100 || s.y > h + 100) {
        shootingStars.splice(i, 1);
      }
    }
  }

  var t = 0;
  function tick() {
    ctx.clearRect(0, 0, w, h);
    t += 1;

    for (var i = 0; i < stars.length; i++) {
      var st = stars[i];
      var alpha = reduceMotion
        ? st.baseAlpha
        : st.baseAlpha + Math.sin(t * st.speed + st.phase) * 0.25;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(225,232,255,' + Math.max(alpha, 0.05) + ')';
      ctx.fill();
    }

    maybeSpawnShootingStar();
    drawShootingStars();

    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  requestAnimationFrame(tick);

  // float particles

  var particlesLayer = document.getElementById('particlesLayer');
  var particleCount = window.innerWidth < 640 ? 10 : 18;

  for (var p = 0; p < particleCount; p++) {
    var el = document.createElement('span');
    el.className = 'particle';
    var size = (Math.random() * 3 + 1.5).toFixed(1);
    var left = (Math.random() * 100).toFixed(2);
    var duration = (Math.random() * 18 + 16).toFixed(1);
    var delay = (Math.random() * -duration).toFixed(1);
    var drift = (Math.random() * 60 - 30).toFixed(0);

    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.left = left + '%';
    el.style.setProperty('--duration', duration + 's');
    el.style.setProperty('--delay', delay + 's');
    el.style.setProperty('--drift', drift + 'px');
    particlesLayer.appendChild(el);
  }

  var glow = document.getElementById('cursorGlow');
  var hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (hasFinePointer && !reduceMotion) {
    var gx = window.innerWidth / 2,
      gy = window.innerHeight / 2;
    var cx = gx,
      cy = gy;
    var active = false;

    document.addEventListener('mousemove', function (e) {
      gx = e.clientX;
      gy = e.clientY;
      if (!active) {
        active = true;
        glow.style.opacity = '1';
      }
    });

    function animateGlow() {
      cx += (gx - cx) * 0.08;
      cy += (gy - cy) * 0.08;
      glow.style.transform =
        'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(animateGlow);
    }
    requestAnimationFrame(animateGlow);
  } else {
    glow.style.display = 'none';
  }

  var sections = document.querySelectorAll('section, .nav-inner');
  sections.forEach(function (section) {
    var items = section.querySelectorAll('[data-reveal]');
    items.forEach(function (el, i) {
      el.style.transitionDelay = reduceMotion ? '0ms' : i * 70 + 'ms';
    });
  });

  if (reduceMotion) {
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      observer.observe(el);
    });
  }

  function scrambleReveal(el) {
    var final = el.getAttribute('data-text') || el.textContent;
    if (reduceMotion) {
      el.textContent = final;
      return;
    }
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=';
    var revealed = 0;

    var interval = setInterval(function () {
      var out = '';
      for (var i = 0; i < final.length; i++) {
        if (i < revealed || final[i] === ' ') {
          out += final[i];
        } else {
          out += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      el.textContent = out;
      revealed++;
      if (revealed > final.length) {
        clearInterval(interval);
        el.textContent = final;
      }
    }, 32);
  }

  var cipherEl = document.getElementById('cipherText');
  if (cipherEl) {
    var cipherObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            scrambleReveal(cipherEl);
            cipherObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    cipherObserver.observe(cipherEl);
  }

  var statusPill = document.getElementById('statusPill');
  var signupSequence = [
    'Preparing your account…',
    'Securing your session…',
    'Redirecting to sign up…',
  ];

  function runSignupDemo(button) {
    if (button.classList.contains('is-busy')) return;
    button.classList.add('is-busy');
    var label = button.querySelector('.btn-label');
    var originalLabel = label.textContent;
    var destination = button.getAttribute('data-href') || '/auth';
    var step = 0;

    if (statusPill) statusPill.classList.add('is-active');

    function nextStep() {
      if (statusPill) statusPill.textContent = signupSequence[step];
      step++;
      if (step < signupSequence.length) {
        setTimeout(nextStep, 650);
      } else {
        setTimeout(function () {
          window.location.href = destination;
        }, 600);
      }
    }
    nextStep();
  }

  ['primaryCta', 'ctaButton'].forEach(function (id) {
    var btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', function () {
        runSignupDemo(btn);
      });
    }
  });
})();
