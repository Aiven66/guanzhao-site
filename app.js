// 观照官网 — 轻量交互
(function () {
  'use strict';

  var doc = document.documentElement;
  var nav = document.getElementById('nav');
  var scrollBar = document.getElementById('scrollBar');
  var themeToggle = document.getElementById('themeToggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  /* ---------- 滚动进度与导航状态 ---------- */
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var top = window.scrollY || window.pageYOffset;
      var max = doc.scrollHeight - window.innerHeight;
      if (scrollBar) {
        scrollBar.style.width = (max > 0 ? (top / max) * 100 : 0) + '%';
      }
      if (nav) {
        nav.classList.toggle('is-scrolled', top > 24);
      }
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 入场动效 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('in');
    });
  }

  /* ---------- 夜观模式 ---------- */
  var STORAGE_KEY = 'guanzhao-theme';

  function applyTheme(theme) {
    doc.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', theme === 'dark' ? '切换浅色模式' : '切换深色模式');
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#141a17' : '#f6f3ea');
    }
  }

  var saved = null;
  try {
    saved = window.localStorage.getItem(STORAGE_KEY);
  } catch (err) {
    saved = null;
  }
  var prefersDark =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved === 'dark' || saved === 'light' ? saved : prefersDark ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch (err) {
        /* 忽略隐私模式下的存储限制 */
      }
    });
  }

  /* ---------- FAQ：一次只展开一项 ---------- */
  document.querySelectorAll('.faq__list details').forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      document.querySelectorAll('.faq__list details[open]').forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
