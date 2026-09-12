/**
 * iOS Spring Motion & Interactive Experience - Diversion 2K26 Theme
 * Features:
 * - Ultra-smooth custom cursor physics with spring follower
 * - iOS Dynamic Island navbar behavior with scroll spy & tactile squish
 * - IntersectionObserver with staggered iOS spring reveal animations
 * - Neo-brutalist 3D card tilt & tactile button compression
 * - Dynamic Spring Toast notification system
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Custom Cursor with Spring Physics (Desktops & Laptops)
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (cursorDot && cursorRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }, { passive: true });

    // Spring damping loop for ring
    const renderCursor = () => {
      const springFactor = 0.18; // iOS fluid spring feel
      ringX += (mouseX - ringX) * springFactor;
      ringY += (mouseY - ringY) * springFactor;

      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    };
    renderCursor();

    // Hover effect on interactive items
    const hoverTargets = document.querySelectorAll('a, button, .retro-card, .social-chip, .ios-skill-chip');
    hoverTargets.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  }

  // 3. iOS Floating Dynamic Island Navbar
  const islandNav = document.getElementById('island-nav');
  const islandMenu = document.getElementById('island-menu');
  const menuToggle = document.getElementById('menu-toggle');

  const onScroll = () => {
    if (window.scrollY > 50) {
      islandNav?.classList.add('scrolled');
    } else {
      islandNav?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  if (menuToggle && islandMenu) {
    menuToggle.addEventListener('click', () => {
      islandMenu.classList.toggle('open');
    });

    islandMenu.querySelectorAll('.island-link').forEach((link) => {
      link.addEventListener('click', () => {
        islandMenu.classList.remove('open');
      });
    });
  }

  // 4. ScrollSpy with Active Indicator
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.island-link');

  const updateActiveSection = () => {
    const scrollPosition = window.pageYOffset + 180;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveSection, { passive: true });

  // 5. iOS Spring Scroll Reveal (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            // Stagger animation timing subtly
            setTimeout(() => {
              entry.target.classList.add('in-view');
            }, (idx % 3) * 110);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('in-view'));
  }

  // 6. Interactive Card Spring Tilt on Desktop & Laptops
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tiltCards = document.querySelectorAll('.retro-card');

    tiltCards.forEach((card) => {
      let isHovered = false;

      card.addEventListener('mouseenter', () => {
        isHovered = true;
        card.style.transition = 'transform 0.1s ease-out, box-shadow 0.25s var(--spring-easing)';
      });

      card.addEventListener('mousemove', (e) => {
        if (!isHovered) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const deltaX = (x - centerX) / centerX;
        const deltaY = (y - centerY) / centerY;

        // Subtle 3D rotation with lift
        const rotateX = deltaY * -5;
        const rotateY = deltaX * 5;

        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      });

      card.addEventListener('mouseleave', () => {
        isHovered = false;
        card.style.transition = 'transform 0.5s var(--spring-easing), box-shadow 0.5s var(--spring-easing)';
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  // 7. Tactile Button Tap Effect (iOS Haptic Feeling)
  const buttons = document.querySelectorAll('.retro-btn, .social-chip, .social-tile-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('mousedown', () => {
      btn.style.transform = 'scale(0.96) translate(2px, 2px)';
    });
    btn.addEventListener('mouseup', () => {
      btn.style.transform = '';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // 8. iOS Spring Toast & Copy to Clipboard
  const copyBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');
  const emailStr = 'rayanshuman4@gmail.com';
  let toastTimer = null;

  const triggerToast = (message) => {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = message;

    clearTimeout(toastTimer);
    toast.classList.add('active');

    toastTimer = setTimeout(() => {
      toast.classList.remove('active');
    }, 2800);
  };

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(emailStr);
        } else {
          const tempInput = document.createElement('textarea');
          tempInput.value = emailStr;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        triggerToast('Email copied to clipboard!');
      } catch (err) {
        triggerToast(emailStr);
      }
    });
  }
});
