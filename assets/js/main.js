/* ============================================================
   Apple Design · 交互
   主题 / 风格 / 菜单 / 滚动渐入 / 导航高亮 / 时钟
   ============================================================ */
(function () {
  'use strict';
  document.documentElement.classList.add('js-ready');

  var root = document.documentElement;
  var THEME_KEY = 'd5-theme';
  var MODE_KEY = 'd5-mode';

  /* ---------- 主题 ---------- */
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
  if (saved) root.dataset.theme = saved;

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#fbfbfd' : '#000000');
  });

  /* ---------- 时钟 ---------- */
  var clock = document.getElementById('clock');
  function tickClock() {
    if (!clock) return;
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : String(n); };
    clock.textContent = p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  if (clock) { tickClock(); setInterval(tickClock, 1000); }

  /* ---------- 风格切换（文案） ---------- */
  var MODES = {
    neko: {
      title: '你好喵，我是 <em class="grad">deepseekv5</em>。',
      sub: '放学后写代码，写完了就开源喵。',
      foot: '本站纯静态 · 没有统计 · 安心浏览喵'
    },
    funny: {
      title: '你好，我是 deepseekv5<em class="grad">（真人）</em>。',
      sub: '更新节奏取决于作业多不多。',
      foot: '本站纯静态 · 没有追踪 · 连我自己都不知道有多少人看过'
    },
    terminal: {
      title: 'deepseekv5@macbook ~ % <em class="grad">whoami</em>',
      sub: '$ make something useful',
      foot: '-- end of file --'
    },
    paper: {
      title: '你好，我是 <em class="grad">deepseekv5</em>。',
      sub: '放学后写代码，写完了就开源。',
      foot: '本报为纯静态页面 · 无广告 · 无追踪'
    },
    blueprint: {
      title: 'PROFILE SHEET / <em class="grad">REV. 2026</em>',
      sub: 'PROFILE SHEET / REV. 2026',
      foot: 'DRAFT · 参数可能变更'
    },
    note: {
      title: '放学后写的代码，<em class="grad">都记在这里</em>。',
      sub: '放学后写的代码，都记在这里。',
      foot: '写完啦，谢谢看到这里'
    },
    pixel: {
      title: 'PLAYER 1 READY<em class="grad">.</em> PRESS START',
      sub: 'PLAYER 1 READY. INSERT COIN.',
      foot: 'INSERT COIN TO CONTINUE'
    }
  };

  var vEls = [].slice.call(document.querySelectorAll('[data-v]'));
  vEls.forEach(function (el) { el.setAttribute('data-orig', el.innerHTML); });

  function applyMode(m) {
    if (!m || m === 'normal') m = 'normal';
    root.dataset.mode = m;
    vEls.forEach(function (el) {
      var pack = MODES[m] || {};
      el.innerHTML = pack[el.getAttribute('data-v')] || el.getAttribute('data-orig');
    });
    var sel = document.getElementById('modeSelect');
    if (sel) sel.value = m;
    try { localStorage.setItem(MODE_KEY, m); } catch (e) {}
  }
  var selBox = document.getElementById('modeSelect');
  if (selBox) selBox.addEventListener('change', function () { applyMode(selBox.value); });
  var savedMode = null;
  try { savedMode = localStorage.getItem(MODE_KEY); } catch (e) {}
  if (savedMode && MODES[savedMode]) applyMode(savedMode);

  /* ---------- 菜单 ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 滚动渐入 ---------- */
  var reveals = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 滚动进度条 ---------- */
  var prog = document.getElementById('scrollProgress');
  function onProgress() {
    if (!prog) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')';
  }
  window.addEventListener('scroll', onProgress, { passive: true });
  onProgress();

  /* ---------- 导航高亮 ---------- */
  var links = [].slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  function onScroll() {
    var pos = window.scrollY + 120, cur = -1;
    links.forEach(function (a, i) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.offsetTop <= pos) cur = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('cur', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
