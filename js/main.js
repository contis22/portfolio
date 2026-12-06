/* ==========================================================================
   CUTFRAME — Portfolio JavaScript
   Minimal, functional interactions. No unnecessary animation.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- PROJECT DATA ----------
     Replace video URLs and thumbnails with your actual content.
     Supported video formats: direct video URLs, YouTube embeds, etc.
  */
  const projects = [
    {
      id: 1,
      title: 'Gaming Highlights Reel',
      category: 'Gaming Highlights',
      description: 'Fast-paced highlight clips pulled from competitive gameplay footage. Edited for energy, timing, and retention.',
      duration: '0:58',
      // Replace with your video URL or YouTube embed URL:
      videoUrl: '',
      // Replace with your thumbnail image path:
      thumbnailUrl: ''
    },
    {
      id: 2,
      title: 'Streamer Reaction Clips',
      category: 'Streamer Reactions',
      description: 'Capturing peak reaction moments from livestreams. Tight cuts with dynamic captions.',
      duration: '0:34',
      videoUrl: '',
      thumbnailUrl: ''
    },
    {
      id: 3,
      title: 'Funny Moments Compilation',
      category: 'Funny Moments',
      description: 'Comedy-focused edits with punchy timing, sound effects, and clean caption work.',
      duration: '0:42',
      videoUrl: '',
      thumbnailUrl: ''
    },
    {
      id: 4,
      title: 'Commentary Short',
      category: 'Commentary Clips',
      description: 'Narrative-driven commentary clips edited for structure, flow, and audience retention.',
      duration: '1:12',
      videoUrl: '',
      thumbnailUrl: ''
    },
    {
      id: 5,
      title: 'Storytelling Edit',
      category: 'Storytelling Edits',
      description: 'Longer-form storytelling from stream footage. Scene selection, pacing, and emotional beats crafted for maximum engagement.',
      duration: '1:00',
      videoUrl: '',
      thumbnailUrl: ''
    }
  ];

  /* ---------- DOM REFERENCES ---------- */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');
  const modal = document.getElementById('video-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalDescription = document.getElementById('modal-description');
  const modalVideo = document.getElementById('modal-video');
  const projectCards = document.querySelectorAll('.project');

  /* ---------- MOBILE MENU ---------- */
  function toggleMenu() {
    const isOpen = mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open');
    menuToggle.classList.toggle('active');
    document.body.classList.toggle('menu-open');

    if (!isOpen) {
      menuToggle.setAttribute('aria-expanded', 'true');
    } else {
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }

  menuToggle.addEventListener('click', toggleMenu);

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (mobileMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  /* ---------- HEADER SCROLL STATE ---------- */
  let lastScroll = 0;

  window.addEventListener('scroll', function () {
    const currentScroll = window.scrollY;

    if (currentScroll > 80) {
      header.style.borderBottomColor = 'var(--border)';
    } else {
      header.style.borderBottomColor = 'var(--border)';
    }

    lastScroll = currentScroll;
  }, { passive: true });

  /* ---------- VIDEO MODAL ---------- */
  function openModal(projectId) {
    const project = projects.find(function (p) { return p.id === projectId; });
    if (!project) return;

    modalTitle.textContent = project.title;
    modalCategory.textContent = project.category;
    modalDescription.textContent = project.description;

    // Clear previous content
    modalVideo.innerHTML = '';

    if (project.videoUrl) {
      // Check if it's a YouTube URL
      if (project.videoUrl.includes('youtube.com') || project.videoUrl.includes('youtu.be')) {
        var videoId = extractYouTubeId(project.videoUrl);
        if (videoId) {
          var iframe = document.createElement('iframe');
          iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1';
          iframe.setAttribute('frameborder', '0');
          iframe.setAttribute('allow', 'autoplay; encrypted-media');
          iframe.setAttribute('allowfullscreen', '');
          modalVideo.appendChild(iframe);
        }
      } else {
        // Direct video file
        var video = document.createElement('video');
        video.src = project.videoUrl;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        modalVideo.appendChild(video);
      }
    } else {
      // Placeholder
      var placeholder = document.createElement('div');
      placeholder.className = 'modal__video-placeholder';
      placeholder.innerHTML = '<p>Video placeholder</p><p style="margin-top:8px;color:var(--text-muted);">Add your video URL to the projects array in js/main.js</p>';
      modalVideo.appendChild(placeholder);
    }

    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Stop video playback
    setTimeout(function () {
      modalVideo.innerHTML = '';
    }, 250);
  }

  function extractYouTubeId(url) {
    var match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  }

  // Bind click events to project cards
  projectCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var projectId = parseInt(card.getAttribute('data-project'), 10);
      openModal(projectId);
    });

    // Keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var projectId = parseInt(card.getAttribute('data-project'), 10);
        openModal(projectId);
      }
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });

  /* ---------- SMOOTH SCROLL FOR NAV LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var headerHeight = header.offsetHeight;
        var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---------- LOAD THUMBNAIL IMAGES ---------- */
  // When you add thumbnailUrl to the projects array, this function
  // will automatically load them into the project cards.
  function loadThumbnails() {
    projectCards.forEach(function (card) {
      var projectId = parseInt(card.getAttribute('data-project'), 10);
      var project = projects.find(function (p) { return p.id === projectId; });

      if (project && project.thumbnailUrl) {
        var thumbnail = card.querySelector('.project__thumbnail');
        var placeholder = card.querySelector('.project__placeholder');

        var img = document.createElement('img');
        img.src = project.thumbnailUrl;
        img.alt = project.title;
        img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;';
        img.loading = 'lazy';

        img.onload = function () {
          if (placeholder) {
            placeholder.style.display = 'none';
          }
          thumbnail.insertBefore(img, thumbnail.firstChild);
        };
      }
    });
  }

  loadThumbnails();

})();
