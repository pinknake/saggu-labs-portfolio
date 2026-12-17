/**
 * Saggu Labs — Main Portfolio Interactions
 * Pure vanilla JavaScript for static GitHub Pages hosting.
 */
(function () {
  'use strict';

  const data = window.SAGGU_LABS_DATA || { githubProfile: 'https://github.com/pinknake', projects: [] };
  const projects = Array.isArray(data.projects) ? data.projects : [];

  const state = {
    activeFilter: 'all',
    lastFocusedElement: null
  };

  /* ------------------------------------------------------------------------
     DOM Helpers
     ------------------------------------------------------------------------ */
  function el(tag, className, textContent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof textContent === 'string') node.textContent = textContent;
    return node;
  }

  function createExternalLink(href, label, className) {
    const anchor = el('a', className, label);
    anchor.href = href;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
  }

  /* ------------------------------------------------------------------------
     Render Featured Projects Grid
     ------------------------------------------------------------------------ */
  function getFilteredProjects() {
    if (state.activeFilter === 'all') return projects;
    return projects.filter((project) => project.categories.includes(state.activeFilter));
  }

  function renderProjectCard(project) {
    const article = el('article', 'glass-card project-card');
    article.setAttribute('data-project-id', project.id);

    // Media frame with resilient fallback
    const media = el('div', 'project-media');
    const fallback = el('div', 'project-media-fallback', project.title);
    media.appendChild(fallback);

    if (project.image) {
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.imageAlt || project.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('load', () => {
        fallback.hidden = true;
      });
      img.addEventListener('error', () => {
        img.remove();
      });
      media.appendChild(img);
    }

    const body = el('div', 'project-body');

    // Clean unboxed metadata row
    const meta = el('div', 'project-meta');
    meta.appendChild(el('span', '', project.platformLabel));
    const sep = el('span', 'meta-sep', '·');
    sep.setAttribute('aria-hidden', 'true');
    meta.appendChild(sep);
    meta.appendChild(el('span', '', project.kindLabel));

    const title = el('h3', 'project-title', project.title);
    const desc = el('p', 'project-desc', project.summary);
    const stack = el('div', 'project-stack', project.stack);

    const actions = el('div', 'project-actions');

    if (project.liveUrl) {
      actions.appendChild(
        createExternalLink(project.liveUrl, project.liveLabel || 'Open Project', 'link-action link-action--primary')
      );
    }

    if (project.sourceUrl) {
      actions.appendChild(
        createExternalLink(project.sourceUrl, project.sourceLabel || 'Source Code', 'link-action')
      );
    }

    const detailsBtn = el('button', 'link-action link-action--muted', 'Details');
    detailsBtn.type = 'button';
    detailsBtn.addEventListener('click', () => openProjectModal(project, detailsBtn));
    actions.appendChild(detailsBtn);

    if (!project.liveUrl && !project.sourceUrl && project.availabilityNote) {
      actions.appendChild(el('span', 'project-note', project.availabilityNote));
    }

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(stack);
    body.appendChild(actions);

    article.appendChild(media);
    article.appendChild(body);
    return article;
  }

  function renderProjectsGrid() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.textContent = '';
    const filtered = getFilteredProjects();

    if (filtered.length === 0) {
      const empty = el('p', 'section-lead', 'No projects match the selected filter.');
      grid.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    filtered.forEach((project) => {
      fragment.appendChild(renderProjectCard(project));
    });
    grid.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     Render Apps & Websites Directory
     ------------------------------------------------------------------------ */
  function renderDirectoryList(containerId, items, platformFilter) {
    const list = document.getElementById(containerId);
    if (!list) return;

    list.textContent = '';
    const matching = items.filter((item) => item.categories.includes(platformFilter));
    const fragment = document.createDocumentFragment();

    matching.forEach((item) => {
      const li = el('li', 'directory-item');

      const top = el('div', 'directory-item-top');
      top.appendChild(el('span', 'directory-item-name', item.title));
      top.appendChild(el('span', 'directory-item-kind', item.kindLabel));

      const summary = el('p', 'directory-item-summary', item.subtitle);
      const links = el('div', 'directory-item-links');

      if (platformFilter === 'web' && item.liveUrl) {
        links.appendChild(createExternalLink(item.liveUrl, item.liveLabel || 'Launch Web App', 'inline-link'));
      }
      if (item.sourceUrl) {
        links.appendChild(createExternalLink(item.sourceUrl, 'GitHub Repository', 'inline-link'));
      }
      if (platformFilter === 'android' && !item.liveUrl && !item.sourceUrl && item.availabilityNote) {
        links.appendChild(el('span', 'project-note', item.availabilityNote));
      }

      const overviewBtn = el('button', 'inline-link inline-link-btn', 'View Overview');
      overviewBtn.type = 'button';
      overviewBtn.addEventListener('click', () => openProjectModal(item, overviewBtn));
      links.appendChild(overviewBtn);

      li.appendChild(top);
      li.appendChild(summary);
      li.appendChild(links);
      fragment.appendChild(li);
    });

    list.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     Project Filter Controls
     ------------------------------------------------------------------------ */
  function initFilters() {
    const buttons = document.querySelectorAll('[data-filter]');
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const nextFilter = button.getAttribute('data-filter') || 'all';
        state.activeFilter = nextFilter;

        buttons.forEach((btn) => {
          const isActive = btn.getAttribute('data-filter') === nextFilter;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });

        renderProjectsGrid();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Project Detail Modal
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalImg = document.getElementById('modal-image');
  const modalMeta = document.getElementById('modal-meta');
  const modalDesc = document.getElementById('modal-description');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalActions = document.getElementById('modal-actions');
  const modalCloseBtn = document.getElementById('modal-close');

  function openProjectModal(project, triggerEl) {
    if (!modalBackdrop) return;
    state.lastFocusedElement = triggerEl || document.activeElement;

    modalTitle.textContent = project.title;
    modalDesc.textContent = project.summary;

    if (modalImg) {
      if (project.image) {
        modalImg.src = project.image;
        modalImg.alt = project.imageAlt || project.title;
        modalImg.hidden = false;
      } else {
        modalImg.hidden = true;
      }
    }

    if (modalMeta) {
      modalMeta.textContent = `${project.platformLabel} · ${project.kindLabel} · ${project.stack}`;
    }

    if (modalHighlights) {
      modalHighlights.textContent = '';
      (project.highlights || []).forEach((point) => {
        modalHighlights.appendChild(el('li', '', point));
      });
    }

    if (modalActions) {
      modalActions.textContent = '';
      if (project.liveUrl) {
        modalActions.appendChild(
          createExternalLink(project.liveUrl, project.liveLabel || 'Open Project', 'btn btn-primary btn-sm')
        );
      }
      if (project.sourceUrl) {
        modalActions.appendChild(
          createExternalLink(project.sourceUrl, project.sourceLabel || 'Source Code', 'btn btn-secondary btn-sm')
        );
      }
      if (!project.liveUrl && !project.sourceUrl && project.availabilityNote) {
        modalActions.appendChild(el('span', 'project-note', project.availabilityNote));
      }
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  function initModal() {
    if (!modalBackdrop) return;
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeProjectModal);
    }
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) closeProjectModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeProjectModal();
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const siteHeader = document.querySelector('.site-header');

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = true;
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  function initMobileMenu() {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      const nextExpanded = !isExpanded;
      mobileMenu.hidden = !nextExpanded;
      menuToggle.classList.toggle('is-open', nextExpanded);
      menuToggle.setAttribute('aria-expanded', String(nextExpanded));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (event) => {
      if (
        !mobileMenu.hidden &&
        siteHeader &&
        !siteHeader.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960) {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Spy & Reveal Animations
     ------------------------------------------------------------------------ */
  function initObservers() {
    const revealNodes = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealNodes.forEach((node) => revealObserver.observe(node));

      const navLinks = document.querySelectorAll('.nav-desktop .nav-link, .mobile-nav-link');
      const sections = document.querySelectorAll('main section[id]');
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((section) => spyObserver.observe(section));
    } else {
      revealNodes.forEach((node) => node.classList.add('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     Contact Inquiry Brief Builder (Static / Zero-Backend)
     ------------------------------------------------------------------------ */
  function initContactBriefBuilder() {
    const form = document.getElementById('inquiry-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('visitor-name');
      const topicInput = document.getElementById('inquiry-topic');
      const messageInput = document.getElementById('inquiry-message');

      const name = (nameInput?.value || '').trim();
      const topic = topicInput?.value || 'General Inquiry';
      const message = (messageInput?.value || '').trim();

      if (!name || !message) {
        feedback.textContent = 'Please enter your name and message to prepare the inquiry brief.';
        return;
      }

      const formatted = [
        `Saggu Labs Inquiry — ${topic}`,
        `From: ${name}`,
        '',
        message
      ].join('\n');

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(formatted);
        } else {
          const temp = document.createElement('textarea');
          temp.value = formatted;
          temp.setAttribute('readonly', '');
          temp.style.position = 'absolute';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        feedback.textContent = 'Inquiry brief copied to clipboard. You can paste it into a GitHub issue or discussion.';
      } catch (_err) {
        feedback.textContent = 'Unable to access clipboard automatically—please copy your message manually.';
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    renderProjectsGrid();
    renderDirectoryList('web-apps-list', projects, 'web');
    renderDirectoryList('android-apps-list', projects, 'android');
    initFilters();
    initModal();
    initMobileMenu();
    initObservers();
    initContactBriefBuilder();
  });
})();
