/**
 * iOS Spring Motion, Dynamic GitHub Pinned Repos & Multiplayer Live-Building Choreography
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
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (cursorDot && cursorRing && isFinePointer) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }, { passive: true });

    const renderCursor = () => {
      const springFactor = 0.18;
      ringX += (mouseX - ringX) * springFactor;
      ringY += (mouseY - ringY) * springFactor;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    };
    renderCursor();

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, .retro-card, .social-chip, .ios-skill-chip')) {
        cursorRing.classList.add('active');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest('a, button, .retro-card, .social-chip, .ios-skill-chip')) {
        cursorRing.classList.remove('active');
      }
    });
  }

  // 3. iOS Floating Dynamic Island Navbar
  const islandNav = document.getElementById('island-nav');
  const islandMenu = document.getElementById('island-menu');
  const menuToggle = document.getElementById('menu-toggle');

  const onScrollNav = () => {
    if (window.scrollY > 50) {
      islandNav?.classList.add('scrolled');
    } else {
      islandNav?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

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
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveSection, { passive: true });

  // 5. Interactive Card Spring Tilt on Desktop & Laptops (supports dynamically added cards)
  const bindCardTilt = (card) => {
    if (!isFinePointer || card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';
    let isHovered = false;

    card.addEventListener('mouseenter', () => {
      isHovered = true;
      card.style.transition = 'transform 0.1s ease-out, box-shadow 0.25s var(--spring-easing)';
    });

    card.addEventListener('mousemove', (e) => {
      if (!isHovered) return;
      const rect = card.getBoundingClientRect();
      const deltaX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const deltaY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      const rotateX = deltaY * -4;
      const rotateY = deltaX * 4;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      isHovered = false;
      card.style.transition = 'transform 0.5s var(--spring-easing), box-shadow 0.5s var(--spring-easing)';
      card.style.transform = '';
    });
  };

  document.querySelectorAll('.retro-card:not(.repo-skeleton)').forEach(bindCardTilt);

  // 6. Tactile Button Tap Effect
  document.addEventListener('mousedown', (e) => {
    const btn = e.target.closest('.retro-btn, .social-chip, .social-tile-btn');
    if (btn) btn.style.transform = 'scale(0.96) translate(2px, 2px)';
  });
  document.addEventListener('mouseup', (e) => {
    const btn = e.target.closest('.retro-btn, .social-chip, .social-tile-btn');
    if (btn) btn.style.transform = '';
  });

  // 7. iOS Spring Toast & Copy to Clipboard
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
      } catch {
        triggerToast(emailStr);
      }
    });
  }

  // =========================================================================
  // 8. Multiplayer Cursors "Live Building" Choreography
  // =========================================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cursorLayer = document.getElementById('mp-cursor-layer');
  const selectionBox = document.getElementById('mp-selection-box');
  const dimensionTag = document.getElementById('mp-dimension-tag');
  const skipBtn = document.getElementById('mp-skip-btn');

  const allActors = Array.from(document.querySelectorAll('.mp-actor'));
  const builtSections = new Set();
  let isSkipped = prefersReducedMotion;
  let activeSelectionTarget = null;
  let selectionHideTimer = null;

  const getActiveActors = () => {
    const isMobile = window.innerWidth < 640;
    return isMobile
      ? allActors.filter((a) => !a.classList.contains('mp-desktop-only'))
      : allActors;
  };

  const attachCornerHandles = (block) => {
    if (block.querySelector(':scope > .build-corner-handle')) return;
    ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
      const handle = document.createElement('span');
      handle.className = `build-corner-handle ${pos}`;
      handle.setAttribute('aria-hidden', 'true');
      block.appendChild(handle);
    });
  };

  const prepareBlock = (block) => {
    if (isSkipped) {
      block.classList.remove('build-blueprint');
      block.classList.add('build-solid');
      return;
    }
    if (!block.classList.contains('build-solid')) {
      attachCornerHandles(block);
      block.classList.add('build-blueprint');
    }
  };

  document.querySelectorAll('[data-build-block]').forEach(prepareBlock);

  const updateSelectionBoxPosition = () => {
    if (!selectionBox || !activeSelectionTarget || !selectionBox.classList.contains('active')) return;
    const rect = activeSelectionTarget.getBoundingClientRect();
    selectionBox.style.transform = `translate3d(${rect.left - 4}px, ${rect.top - 4}px, 0)`;
    selectionBox.style.width = `${rect.width + 8}px`;
    selectionBox.style.height = `${rect.height + 8}px`;
    if (dimensionTag) {
      dimensionTag.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
    }
  };

  const showSelectionBox = (block) => {
    if (!selectionBox || isSkipped) return;
    activeSelectionTarget = block;
    updateSelectionBoxPosition();
    selectionBox.classList.add('active');
    clearTimeout(selectionHideTimer);
    selectionHideTimer = setTimeout(() => {
      selectionBox.classList.remove('active');
      activeSelectionTarget = null;
    }, 260);
  };

  const moveActorTo = (actor, x, y) => {
    const clampedX = Math.max(12, Math.min(window.innerWidth - 96, x));
    const clampedY = Math.max(12, Math.min(window.innerHeight - 44, y));
    actor.classList.remove('is-idle');
    actor.classList.add('is-visible');
    actor.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  };

  const parkActorsIdle = (actors) => {
    if (isSkipped) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const corners = [
      { x: Math.max(20, vw * 0.06), y: Math.max(90, vh * 0.22) },
      { x: Math.min(vw - 120, vw * 0.86), y: Math.max(100, vh * 0.25) },
      { x: Math.max(24, vw * 0.08), y: Math.min(vh - 90, vh * 0.78) },
      { x: Math.min(vw - 120, vw * 0.84), y: Math.min(vh - 95, vh * 0.76) },
    ];
    actors.forEach((actor, idx) => {
      const pos = corners[idx % corners.length];
      actor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      actor.classList.add('is-visible', 'is-idle');
    });
  };

  const snapBlockSolid = (block) => {
    block.classList.remove('build-blueprint');
    block.classList.add('build-solid');
  };

  const assembleBlocks = (blocks, options = {}) => {
    const pending = blocks.filter((b) => !b.classList.contains('build-solid'));
    if (pending.length === 0) return Promise.resolve();

    if (isSkipped) {
      pending.forEach(snapBlockSolid);
      return Promise.resolve();
    }

    const actors = getActiveActors();
    const stepMs = options.stepMs || 260;
    const arriveMs = options.arriveMs || 300;
    const totalDuration = pending.length * stepMs + arriveMs + 220;

    pending.forEach((block, index) => {
      const actor = actors[index % actors.length];
      const dispatchDelay = index * stepMs;

      setTimeout(() => {
        if (isSkipped || block.classList.contains('build-solid')) return;
        const rect = block.getBoundingClientRect();
        const targetX = rect.left + Math.min(rect.width * 0.72, Math.max(24, rect.width - 40));
        const targetY = rect.top + Math.min(rect.height * 0.35, 64);
        moveActorTo(actor, targetX, targetY);

        setTimeout(() => {
          if (isSkipped) return;
          actor.classList.add('is-clicking');
          showSelectionBox(block);
          setTimeout(() => {
            actor.classList.remove('is-clicking');
            snapBlockSolid(block);
          }, 150);
        }, arriveMs);
      }, dispatchDelay);
    });

    return new Promise((resolve) => {
      setTimeout(() => {
        if (!isSkipped) parkActorsIdle(actors);
        resolve();
      }, totalDuration);
    });
  };

  const skipAllBuilds = () => {
    isSkipped = true;
    document.querySelectorAll('[data-build-block]').forEach(snapBlockSolid);
    if (selectionBox) selectionBox.classList.remove('active');
    if (skipBtn) skipBtn.classList.add('is-hidden');
    if (cursorLayer) {
      allActors.forEach((a) => a.classList.remove('is-visible', 'is-idle', 'is-clicking'));
    }
  };

  if (skipBtn) {
    if (prefersReducedMotion) {
      skipBtn.classList.add('is-hidden');
    } else {
      skipBtn.addEventListener('click', skipAllBuilds);
    }
  }

  window.addEventListener('scroll', updateSelectionBoxPosition, { passive: true });
  window.addEventListener('resize', () => {
    updateSelectionBoxPosition();
    if (!isSkipped) {
      parkActorsIdle(getActiveActors());
    }
  }, { passive: true });

  // Stage 1: Initial Hero Assembly (~1.8s - 2.1s)
  if (!prefersReducedMotion) {
    const actors = getActiveActors();
    actors.forEach((actor, idx) => {
      const startPositions = [
        { x: 24, y: 72 },
        { x: window.innerWidth - 110, y: 80 },
        { x: 36, y: window.innerHeight - 80 },
        { x: window.innerWidth - 120, y: window.innerHeight - 90 },
      ];
      const p = startPositions[idx % startPositions.length];
      actor.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      actor.classList.add('is-visible');
    });

    const heroBlocks = Array.from(document.querySelectorAll('#hero [data-build-block]'));
    builtSections.add('hero');
    assembleBlocks(heroBlocks, { stepMs: 240, arriveMs: 280 }).then(() => {
      if (skipBtn) skipBtn.classList.add('is-hidden');
    });

    // Stage 2: Scroll-Triggered Section Building (fire once per section)
    const targetSections = document.querySelectorAll('section[id]:not(#hero)');
    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const sec = entry.target;
            const secId = sec.getAttribute('id');
            sectionObserver.unobserve(sec);
            if (builtSections.has(secId)) return;
            builtSections.add(secId);
            const blocks = Array.from(sec.querySelectorAll('[data-build-block]'));
            assembleBlocks(blocks, { stepMs: 210, arriveMs: 260 });
          });
        },
        { threshold: 0.18 }
      );
      targetSections.forEach((sec) => sectionObserver.observe(sec));
    } else {
      skipAllBuilds();
    }
  } else {
    skipAllBuilds();
  }

  // =========================================================================
  // 9. Dynamic GitHub Pinned Repositories Loader
  // =========================================================================
  const reposGrid = document.getElementById('pinned-repos-grid');
  const GITHUB_USERNAME = 'apathete-str';
  const LANGUAGE_COLORS = {
    'C': '#555555',
    'C++': '#f34b7d',
    'C#': '#178600',
    'CSS': '#563d7c',
    'Go': '#00ADD8',
    'HTML': '#e34c26',
    'Java': '#b07219',
    'JavaScript': '#f1e05a',
    'Python': '#3572A5',
    'Rust': '#dea584',
    'Shell': '#89e051',
    'TypeScript': '#3178c6',
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const createRepoCardElement = (repo, index) => {
    const card = document.createElement('article');
    const accentClasses = ['', 'repo-accent-yellow', '', 'repo-accent-cyan'];
    const accent = accentClasses[index % accentClasses.length];
    card.className = `retro-card repo-card ${accent}`.trim();
    card.setAttribute('data-build-block', 'projects');

    const indexLabel = String(index + 1).padStart(2, '0');
    const langHtml = repo.primaryLanguage
      ? `<span class="repo-lang-pill">
           <span class="lang-dot" style="background-color: ${escapeHtml(repo.primaryLanguage.color || '#30302d')};"></span>
           <span>${escapeHtml(repo.primaryLanguage.name)}</span>
         </span>`
      : '';

    const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [];
    const topicsHtml = topics
      .map((t) => `<span class="repo-topic-tag">#${escapeHtml(t)}</span>`)
      .join('');

    const descHtml = repo.description
      ? `<p class="repo-desc">${escapeHtml(repo.description)}</p>`
      : '';

    const demoBtnHtml = repo.homepageUrl
      ? `<a href="${escapeHtml(repo.homepageUrl)}" target="_blank" rel="noopener noreferrer" class="retro-btn btn-sm btn-yellow">
           <span>LIVE DEMO &#8599;</span>
         </a>`
      : '';

    card.innerHTML = `
      <div class="repo-card-top">
        <div class="repo-header-row">
          <span class="repo-index-badge">REPO // ${indexLabel}</span>
          <div class="repo-stats-row">
            <span class="repo-stat-pill" title="Stars">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              <span>${Number(repo.stargazerCount || 0)}</span>
            </span>
            <span class="repo-stat-pill" title="Forks">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9"/><path d="M12 12v3"/></svg>
              <span>${Number(repo.forkCount || 0)}</span>
            </span>
          </div>
        </div>

        <h3 class="repo-title">${escapeHtml(repo.name)}</h3>
        ${descHtml}

        ${(langHtml || topicsHtml) ? `<div class="repo-meta-row">${langHtml}${topicsHtml}</div>` : ''}
      </div>

      <div class="repo-actions">
        ${demoBtnHtml}
        <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer" class="retro-btn btn-sm btn-black">
          <span>VIEW CODE &#8599;</span>
        </a>
      </div>
    `;

    return card;
  };

  const fetchClientFallbackRepos = async () => {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=10`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) throw new Error(`GitHub REST ${res.status}`);
    const data = await res.json();
    return data
      .filter((r) => !r.fork && r.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase())
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description || null,
        url: r.html_url,
        homepageUrl: r.homepage && r.homepage.trim() ? r.homepage.trim() : null,
        stargazerCount: r.stargazers_count || 0,
        forkCount: r.forks_count || 0,
        primaryLanguage: r.language
          ? { name: r.language, color: LANGUAGE_COLORS[r.language] || '#30302d' }
          : null,
        topics: Array.isArray(r.topics) ? r.topics.slice(0, 4) : [],
      }));
  };

  const renderRepoError = () => {
    if (!reposGrid) return;
    reposGrid.innerHTML = `
      <div class="retro-card repo-error-card">
        <span class="repo-index-badge">OFFLINE // SYNC PAUSED</span>
        <h3 class="repo-title">UNABLE TO LOAD REPOSITORIES</h3>
        <p class="repo-desc">Could not reach GitHub right now. Check your connection or browse directly on GitHub.</p>
        <div class="repo-actions" style="border-top: none; justify-content: center;">
          <button type="button" class="retro-btn btn-sm btn-yellow" id="retry-repos-btn">RETRY &#8635;</button>
          <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" class="retro-btn btn-sm btn-black">OPEN GITHUB &#8599;</a>
        </div>
      </div>
    `;
    const retryBtn = document.getElementById('retry-repos-btn');
    if (retryBtn) retryBtn.addEventListener('click', loadPinnedRepos);
  };

  async function loadPinnedRepos() {
    if (!reposGrid) return;
    let repos = null;

    try {
      const apiRes = await fetch('/api/pinned-repos');
      if (apiRes.ok) {
        const contentType = apiRes.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await apiRes.json();
          if (Array.isArray(data.repos) && data.repos.length > 0) {
            repos = data.repos;
          }
        }
      }
    } catch {
      // Fallback to public GitHub REST API below
    }

    if (!repos) {
      try {
        repos = await fetchClientFallbackRepos();
      } catch {
        renderRepoError();
        return;
      }
    }

    reposGrid.innerHTML = '';
    const cards = repos.map((repo, idx) => {
      const card = createRepoCardElement(repo, idx);
      prepareBlock(card);
      bindCardTilt(card);
      reposGrid.appendChild(card);
      return card;
    });

    if (isSkipped || builtSections.has('projects')) {
      assembleBlocks(cards, { stepMs: 170, arriveMs: 220 });
    }
  }

  loadPinnedRepos();
});
