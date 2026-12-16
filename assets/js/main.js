/* ============================================
   Nrepesh Joshi | Portfolio 2026
   Vanilla JS: no jQuery, no frameworks
   ============================================ */

(() => {
  'use strict';

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Floating profile links (inner pages only) ---
  if (!document.body.classList.contains('landing-page')) {
    const scriptSrc = document.currentScript && document.currentScript.src;
    const resumeHref = new URL('../../resume/nrepesh-joshi-resume.pdf', scriptSrc || location.href).href;
    const quickLinks = [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nrepeshjoshi', icon: 'i-linkedin', external: true },
      { label: 'GitHub', href: 'https://github.com/nrepesh', icon: 'i-github', external: true },
      { label: 'Download resume', href: resumeHref, icon: 'i-download', download: true }
    ];

    const rail = document.createElement('nav');
    rail.className = 'quick-links-rail';
    rail.setAttribute('aria-label', 'Profile links');

    for (const item of quickLinks) {
      const link = document.createElement('a');
      link.href = item.href;
      link.title = item.label;
      link.setAttribute('aria-label', item.label);
      if (item.external) {
        link.target = '_blank';
        link.rel = 'noopener';
      }
      if (item.download) link.setAttribute('download', '');

      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('class', 'icon');
      icon.setAttribute('aria-hidden', 'true');
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#' + item.icon);
      icon.appendChild(use);
      link.appendChild(icon);
      rail.appendChild(link);
    }

    document.body.appendChild(rail);
  }

  // --- Reveal on scroll: adds .aos-in as each [data-aos] block comes into view ---
  const reveal = document.querySelectorAll('[data-aos]');
  if (reveal.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveal.forEach((el) => el.classList.add('aos-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          el.style.transitionDelay = (el.dataset.aosDelay || 0) + 'ms';
          el.classList.add('aos-in');
          io.unobserve(el);
        }
      }, { rootMargin: '0px 0px -80px 0px' });
      reveal.forEach((el) => io.observe(el));
    }
  }

  // --- Nav border once the page is scrolled ---
  const nav = document.getElementById('nav');
  if (nav) {
    let ticking = false;
    const update = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
      ticking = false;
    };
    update();
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
  }

  // --- Mobile menu ---
  // setMenu() is the only place the open state changes, so aria-expanded
  // always matches what is on screen.
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    const setMenu = (open) => {
      hamburger.classList.toggle('open', open);
      mobileNav.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    };

    hamburger.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
    mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) setMenu(false);
    });

    // Escape closes the menu and returns focus to the button
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        setMenu(false);
        hamburger.focus();
      }
    });

    // Widening past the phone layout hides the button, so close the menu too
    matchMedia('(min-width: 769px)').addEventListener('change', (e) => {
      if (e.matches) setMenu(false);
    });
  }

  // --- Typewriter: retypes the hero tag that is already in the markup ---
  // Only while the hero is still invisible: on a slow load the tag has already
  // started fading in by now, and clearing it would make it flash.
  const typewriter = document.getElementById('typewriter');
  if (typewriter && !reduceMotion && parseFloat(getComputedStyle(typewriter).opacity) < 0.1) {
    const text = typewriter.textContent.trim();
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    let pos = 0;

    const type = () => {
      pos++;
      typewriter.textContent = text.slice(0, pos);
      typewriter.appendChild(cursor);
      if (pos < text.length) setTimeout(type, 70 + Math.random() * 40);
    };

    typewriter.textContent = '';
    setTimeout(type, 600);
  }

  // --- Cursor halo: soft amber light that trails a mouse pointer ---
  const halo = document.getElementById('cursorHalo');
  if (halo && !reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const EASE = 0.06;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let visible = false;
    let running = false;

    // Runs only while the halo is still catching up, so an idle page costs nothing
    const loop = () => {
      x += (tx - x) * EASE;
      y += (ty - y) * EASE;
      halo.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - x) < 0.5 && Math.abs(ty - y) < 0.5) {
        running = false;
        return;
      }
      requestAnimationFrame(loop);
    };

    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        halo.classList.add('visible');
      }
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    }, { passive: true });

    document.documentElement.addEventListener('mouseleave', () => {
      visible = false;
      halo.classList.remove('visible');
    });
  }
})();
