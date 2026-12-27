// 小途软件 GitHub Pages 轻量交互脚本（零外部依赖）
(function () {
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // Mobile nav toggle
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Tabs (supports multiple independent tab groups via data-tab-group)
  document.querySelectorAll('[data-tab-group]').forEach((group) => {
    const buttons = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-panel') === target));
      });
    });
  });

  // Copy buttons (SHA-256 checksum / QQ group / CLI commands)
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || '';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const ta = document.createElement('textarea');
          ta.value = value;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast(btn.getAttribute('data-toast') || '已复制到剪贴板');
      } catch (_) {
        showToast('复制失败，请手动选中复制');
      }
    });
  });

  // Lightbox zoom modal for screenshots, mindmaps, GIFs and QR codes
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  const lbClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = caption || '';
    if (lbCap) {
      lbCap.textContent = caption || '';
      lbCap.style.display = caption ? 'block' : 'none';
    }
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const img = el.tagName === 'IMG' ? el : el.querySelector('img');
      if (!img) return;
      openLightbox(img.getAttribute('src') || '', el.getAttribute('data-caption') || img.alt || '');
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Back-to-top button & lightweight scrollspy
  const backTopBtn = document.getElementById('back-top');
  const sectionAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'))
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (backTopBtn) backTopBtn.classList.toggle('show', y > 520);
    let current = null;
    for (const item of sectionAnchors) {
      if (item.section.getBoundingClientRect().top <= 120) current = item;
    }
    sectionAnchors.forEach((item) => item.link.classList.toggle('active', item === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Silently hydrate GitHub Star count (fails gracefully without console noise)
  const starPill = document.getElementById('gh-star-pill');
  if (starPill && typeof fetch === 'function') {
    const match = (starPill.getAttribute('href') || '').match(/github\.com\/([^/]+\/[^/?#]+)/);
    if (match) {
      fetch(`https://api.github.com/repos/${match[1]}`, { headers: { Accept: 'application/vnd.github+json' } })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && typeof data.stargazers_count === 'number' && data.stargazers_count > 0) {
            starPill.textContent = `★ Star ${data.stargazers_count}`;
          }
        })
        .catch(() => {});
    }
  }
})();
