/* ============================================================
   交互：时钟 / 主题 / 风格 / 菜单 / 导航高亮 / 滚动头
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'd5-theme';
  var MODE_KEY = 'd5-mode';

  /* ---------- 主题 ---------- */
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
  if (saved) root.dataset.theme = saved;

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#121211' : '#ECE9E2');
  });

  /* ---------- 时钟 ---------- */
  var clock = document.getElementById('clock');
  function tickClock() {
    if (!clock) return;
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : String(n); };
    clock.textContent = p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  tickClock();
  setInterval(tickClock, 1000);

  /* ---------- 风格切换（文案） ---------- */
  var MODES = {
    neko: {
      title: '你好喵，我是 <em>deepseekv5</em>。',
      foot: '本站纯静态 · 没有统计 · 安心看喵'
    },
    funny: {
      title: '你好，我是 deepseekv5<em>（真人）</em>。',
      foot: '本站纯静态 · 没有追踪 · 想看多久看多久'
    },
    terminal: {
      title: 'deepseekv5@macbook ~ % <em>whoami</em>',
      foot: '-- end of file --'
    },
    paper: {
      title: '你好，我是 <em>deepseekv5</em>。',
      foot: '本站无广告 · 无追踪'
    },
    blueprint: {
      title: 'PROFILE SHEET / <em>REV. 2026</em>',
      foot: 'DRAFT'
    },
    note: {
      title: '放学后写的代码，<em>都记在这里</em>。',
      foot: '写完了，谢谢你看'
    },
    pixel: {
      title: 'PLAYER 1 READY<em>.</em> PRESS START',
      foot: 'THANKS FOR PLAYING'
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
  var nav = document.getElementById('navLinks');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 头部滚动态 ---------- */
  var head = document.querySelector('.head');
  function onScroll() {
    if (head) head.classList.toggle('scrolled', window.scrollY > 12);
    var links = [].slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    var pos = window.scrollY + 130, cur = -1;
    links.forEach(function (a, i) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.offsetTop <= pos) cur = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('cur', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
