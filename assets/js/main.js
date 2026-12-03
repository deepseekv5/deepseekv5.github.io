/* ============================================================
   极简设计 · 交互
   主题 / 菜单 / 滚动渐入 / 导航高亮 / 时钟
   ============================================================ */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js-ready');

  var THEME_KEY = 'd5-theme';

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
    if (meta) meta.setAttribute('content', next === 'light' ? '#ffffff' : '#0d0d0c');
  });

  /* ---------- 时钟（小说页） ---------- */
  var clock = document.getElementById('clock');
  function tickClock() {
    if (!clock) return;
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : String(n); };
    clock.textContent = p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  if (clock) { tickClock(); setInterval(tickClock, 1000); }

  /* ---------- 移动端菜单：首页 ---------- */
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

  /* ---------- 移动端菜单：小说页 ---------- */
  var burger = document.getElementById('burger');
  var headNav = document.querySelector('.head .nav') || document.getElementById('nav');
  if (burger && headNav) {
    burger.addEventListener('click', function () {
      var open = headNav.classList.toggle('open');
      burger.classList.toggle('open', open);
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
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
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
    var pos = window.scrollY + 140, cur = -1;
    links.forEach(function (a, i) {
      var sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.offsetTop <= pos) cur = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('cur', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
