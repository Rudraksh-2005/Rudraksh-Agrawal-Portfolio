/* ==========================================================================
   EFFECTS ENGINE — All 8 Bespoke Signature Interactions
   1. Opening Curtain Intro (once per session + Skip + Replay)
   2. Top Pour Spring Scroll Ribbon
   3. Editorial Sparkle Click Burst
   4. Hero Photo Trail
   5. Sunset Scroll Color Morph + Sinking Sun Orb + Hero Parallax
   6. 3D Book Flip Monograph (105° perspective page turning)
   7. Reveal + Skill Bar Sweep
   8. Live Role Caption Typing
   ========================================================================== */
(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Opening Curtain Intro ---------- */
  var splash = document.getElementById('introSplash');
  var introBar = document.getElementById('introBar');
  var skipBtn = document.getElementById('introSkip');
  var replayBtn = document.getElementById('replayIntro');
  var SESSION_KEY = 'ra_intro_seen_2026';

  function dismissIntro() {
    if (!splash) return;
    splash.classList.add('lift');
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) {}
    setTimeout(function () { splash.classList.add('gone'); }, 980);
  }

  function playIntro() {
    if (!splash) return;
    splash.classList.remove('gone', 'lift');
    if (introBar) {
      introBar.style.transition = 'none';
      introBar.style.width = '0%';
      void introBar.offsetWidth;
      introBar.style.transition = 'width 1.65s cubic-bezier(0.22, 1, 0.36, 1)';
      setTimeout(function () { introBar.style.width = '100%'; }, 60);
    }
    clearTimeout(playIntro._t);
    playIntro._t = setTimeout(dismissIntro, 1950);
  }

  if (splash) {
    var seen = false;
    try { seen = sessionStorage.getItem(SESSION_KEY) === '1'; } catch (e) {}
    if (seen || reduced) {
      splash.classList.add('gone');
    } else {
      playIntro();
    }
    if (skipBtn) skipBtn.addEventListener('click', function () {
      clearTimeout(playIntro._t);
      dismissIntro();
    });
    if (replayBtn) replayBtn.addEventListener('click', playIntro);
  }

  /* ---------- 2. Top Pour Spring Ribbon & 5. Sunset Scroll + Parallax ---------- */
  var ribbon = document.getElementById('scrollRibbon');
  var orb = document.getElementById('sunsetOrb');
  var heroParallax = document.getElementById('heroParallax');
  var targetProgress = 0, currentProgress = 0;

  var sunsetStops = [
    [249, 242, 226], // #F9F2E2
    [245, 228, 212], // #F5E4D4
    [238, 212, 196], // #EED4C4
    [232, 200, 182]  // warm blush before contact dusk
  ];

  function lerp(a, b, t) { return a + (b - a) * t; }

  function sampleSunset(p) {
    var scaled = Math.min(1, Math.max(0, p)) * (sunsetStops.length - 1);
    var idx = Math.floor(scaled);
    var next = Math.min(sunsetStops.length - 1, idx + 1);
    var t = scaled - idx;
    var r = Math.round(lerp(sunsetStops[idx][0], sunsetStops[next][0], t));
    var g = Math.round(lerp(sunsetStops[idx][1], sunsetStops[next][1], t));
    var b = Math.round(lerp(sunsetStops[idx][2], sunsetStops[next][2], t));
    return 'rgb(' + r + ', ' + g + ', ' + b + ')';
  }

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    targetProgress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function rafLoop() {
    currentProgress += (targetProgress - currentProgress) * 0.1;
    if (ribbon) ribbon.style.width = (currentProgress * 100).toFixed(2) + '%';

    document.documentElement.style.setProperty('--sunset-bg', sampleSunset(currentProgress));

    if (orb && !reduced) {
      var y = currentProgress * 58; // vh sink
      orb.style.transform = 'translate3d(0, ' + y.toFixed(1) + 'vh, 0) scale(' + (1 + currentProgress * 0.2).toFixed(3) + ')';
      orb.style.opacity = (0.85 - currentProgress * 0.35).toFixed(2);
    }

    if (heroParallax && !reduced && window.scrollY < 900) {
      var lift = window.scrollY * -0.09;
      heroParallax.style.transform = 'translate3d(0, ' + lift.toFixed(1) + 'px, 0)';
    }

    requestAnimationFrame(rafLoop);
  }
  requestAnimationFrame(rafLoop);

  /* ---------- 3. Editorial Sparkle Click Burst ---------- */
  if (!reduced) {
    var glyphs = ['✦', '✧', '◆', '•'];
    var colors = ['#8E1F24', '#E8C99B', '#4A1216', '#8aa385'];
    document.addEventListener('pointerdown', function (e) {
      // Avoid popping sparkles on button clicks inside intro
      var count = 7;
      for (var i = 0; i < count; i++) {
        var el = document.createElement('span');
        el.className = 'sparkle-burst';
        el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        el.style.color = colors[Math.floor(Math.random() * colors.length)];
        el.style.left = e.clientX + 'px';
        el.style.top = e.clientY + 'px';
        var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        var dist = 26 + Math.random() * 34;
        el.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
        el.style.setProperty('--dy', (Math.sin(angle) * dist).toFixed(1) + 'px');
        el.style.setProperty('--rot', (Math.random() * 140 - 70).toFixed(0) + 'deg');
        document.body.appendChild(el);
        setTimeout((function (node) { return function () { node.remove(); }; })(el), 580);
      }
    }, { passive: true });
  }

  /* ---------- 4. Photo Trail removed per user preference ---------- */

  /* ---------- 6. Bento Project Filters + Second Certificate Trigger ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('#projectFilters button'));
  var bentoCards = Array.prototype.slice.call(document.querySelectorAll('#bentoGrid .bento-card'));
  if (filterBtns.length && bentoCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.dataset.filter;
        filterBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        bentoCards.forEach(function (card) {
          var cats = (card.dataset.cat || '').split(' ');
          var show = f === 'all' || cats.indexOf(f) !== -1;
          card.classList.toggle('hidden-card', !show);
        });
      });
    });
  }

  var openCertBtn2 = document.getElementById('openCertBtn2');
  if (openCertBtn2) {
    openCertBtn2.addEventListener('click', function () {
      var modal = document.getElementById('certModal');
      if (modal) modal.hidden = false;
    });
  }

  /* ---------- Unused turntable code removed cleanly ---------- */

  /* ---------- Live IST Clock & One-Click Copy ---------- */
  var istEl = document.getElementById('istClock');
  if (istEl) {
    function updateClock() {
      try {
        var now = new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });
        istEl.textContent = 'IST · ' + now.toUpperCase();
      } catch (e) {
        istEl.textContent = 'DEHRADUN · IST';
      }
    }
    updateClock();
    setInterval(updateClock, 15000);
  }

  /* ---------- Certificate Lightbox Modal ---------- */
  var certModal = document.getElementById('certModal');
  var openCertBtn = document.getElementById('openCertBtn');
  var closeCertBtn = document.getElementById('closeCertBtn');
  var certBackdrop = document.getElementById('certBackdrop');

  function closeCert() {
    if (certModal) certModal.hidden = true;
  }
  if (openCertBtn && certModal) {
    openCertBtn.addEventListener('click', function () { certModal.hidden = false; });
  }
  if (closeCertBtn) closeCertBtn.addEventListener('click', closeCert);
  if (certBackdrop) certBackdrop.addEventListener('click', closeCert);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && certModal && !certModal.hidden) closeCert();
  });

  document.querySelectorAll('.copy-btn, .fp-chip[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.dataset.copy;
      if (!val || !navigator.clipboard) return;
      navigator.clipboard.writeText(val).then(function () {
        var old = btn.textContent;
        btn.textContent = 'Copied ✓';
        setTimeout(function () { btn.textContent = old; }, 1400);
      });
    });
  });

  /* ---------- 7. Scroll Reveal & Skill Bar Sweep ---------- */
  var reveals = document.querySelectorAll('.reveal');
  var skillLines = document.querySelectorAll('.skill-line i');
  skillLines.forEach(function (el) {
    el.dataset.target = el.style.width;
    el.style.width = '0%';
  });

  if ('IntersectionObserver' in window) {
    var rIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          rIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { rIo.observe(el); });

    var sIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.target;
          sIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    skillLines.forEach(function (el) { sIo.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
    skillLines.forEach(function (el) { el.style.width = el.dataset.target; });
  }

  /* ---------- 8. Subtle Live Role Caption ---------- */
  var target = document.getElementById('typedText');
  if (target) {
    var phrases = [
      'Full-Stack & AI Developer',
      'Building DocuVerse RAG AI',
      '500+ LeetCode DSA Solved',
      'Crafted in Dehradun, India'
    ];
    var p = 0, c = phrases[0].length, del = true;
    target.textContent = phrases[0];
    function typeTick() {
      var word = phrases[p];
      if (!del) {
        c++;
        target.textContent = word.slice(0, c);
        if (c === word.length) { del = true; setTimeout(typeTick, 2200); return; }
        setTimeout(typeTick, 62);
      } else {
        c--;
        target.textContent = word.slice(0, c);
        if (c <= 0) { c = 0; del = false; p = (p + 1) % phrases.length; setTimeout(typeTick, 260); return; }
        setTimeout(typeTick, 32);
      }
    }
    setTimeout(typeTick, 2200);
  }
})();
