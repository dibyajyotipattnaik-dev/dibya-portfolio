/* ============================================
   DJ.ai — Portfolio Script
   Vanilla JavaScript — no dependencies
   ============================================ */

(function () {
  'use strict';

  /* ---------- Data ---------- */

  const SKILLS = [
    {
      title: 'AI / Machine Learning',
      desc: 'Core ML concepts, model architectures, and training pipelines.',
      badges: ['Supervised Learning', 'Unsupervised Learning', 'Deep Learning', 'CNNs', 'RNNs', 'Neural Networks', 'Scikit-learn', 'TensorFlow', 'Keras', 'PyTorch Basics'],
      icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 0-4 4v1a4 4 0 0 0-4 4v3a4 4 0 0 0 4 4v1a4 4 0 0 0 8 0v-1a4 4 0 0 0 4-4v-3a4 4 0 0 0-4-4V6a4 4 0 0 0-4-4z"/></svg>',
    },
    {
      title: 'Generative AI & Agents',
      desc: 'Large language models, autonomous agents, and retrieval systems.',
      badges: ['LLMs', 'Agentic AI', 'AI Agents', 'Agentic Workflows', 'Prompt Engineering', 'NLP', 'RAG', 'Embeddings'],
      icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    },
    {
      title: 'Computer Vision',
      desc: 'Real-time detection, classification, and image processing.',
      badges: ['OpenCV', 'YOLO', 'Object Detection', 'Image Classification', 'Image Preprocessing', 'Data Augmentation', 'Computer Vision'],
      icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    },
    {
      title: 'Languages & Core',
      desc: 'Programming languages and foundational web technologies.',
      badges: ['Python', 'SQL', 'C', 'HTML5', 'CSS3', 'JavaScript'],
      icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>',
    },
    {
      title: 'Backend & Development',
      desc: 'APIs, containerization, databases, and deployment.',
      badges: ['FastAPI', 'Docker', 'PostgreSQL', 'React.js', 'Git', 'GitHub', 'REST APIs'],
      icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/></svg>',
    },
    {
      title: 'Developer Tools',
      desc: 'Environments and tools for building and experimenting.',
      badges: ['VS Code', 'Google Colab', 'Jupyter Notebook', 'Git', 'GitHub'],
      icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    },
  ];

  const PROJECTS = [
    {
      num: '01',
      title: 'Smart CrowdShield',
      category: 'Deep Learning & Vision',
      desc: 'AI-based crowd monitoring system for real-time people detection, crowd density estimation, congestion analysis, and automated alerts from live video feeds.',
      tech: ['Python', 'YOLO', 'OpenCV', 'FastAPI', 'React.js', 'PostgreSQL', 'Docker'],
      github: 'https://github.com/dibyajyotipattnaik-dev',
      problem: 'Manual crowd monitoring is slow, error-prone, and does not scale across multiple camera feeds. Security teams need real-time density and congestion intelligence to prevent incidents.',
      solution: 'A real-time pipeline that ingests live video, runs YOLO-based people detection, estimates crowd density per zone, and pushes automated alerts through an analytics API to a React dashboard.',
      architecture: ['Camera / Input', 'Video Processing', 'YOLO Detection', 'Crowd Density Engine', 'Alert / Analytics API', 'React Dashboard', 'PostgreSQL'],
      features: ['Real-time people detection via YOLO', 'Crowd density estimation per zone', 'Congestion and anomaly alerts', 'REST API with FastAPI', 'React dashboard for monitoring', 'Dockerized for reproducible deployment'],
      improvements: ['Multi-camera fusion with tracking IDs', 'Edge deployment via TensorRT', 'Historical trend analytics and forecasting', 'Webhook integrations for alert routing'],
    },
    {
      num: '02',
      title: 'Bone Fracture Detection',
      category: 'Deep Learning & Vision',
      desc: 'CNN-powered image classification system designed to identify bone fractures from X-ray scans using preprocessing, augmentation, model training, and evaluation.',
      tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Scikit-learn', 'Tkinter'],
      github: 'https://github.com/dibyajyotipattnaik-dev',
      problem: 'Fracture identification from X-ray images relies on manual radiologist review, which can be time-consuming and subject to inter-observer variability.',
      solution: 'A CNN-based classifier trained on labeled X-ray data with preprocessing and augmentation to detect fractures, evaluated against standard metrics and exposed through a Tkinter desktop interface.',
      architecture: ['X-ray Image Input', 'Preprocessing & Augmentation', 'CNN Feature Extraction', 'Dense Classification', 'Fracture / No-Fracture Output', 'Tkinter UI'],
      features: ['CNN architecture in TensorFlow/Keras', 'Image preprocessing and data augmentation', 'Train/validation split with metrics', 'Binary classification of fracture presence', 'Desktop UI for inference', 'Evaluation with confusion matrix and ROC'],
      improvements: ['Multi-class fracture type classification', 'Grad-CAM explainability overlays', 'Web deployment via FastAPI', 'Larger annotated dataset and transfer learning'],
    },
    {
      num: '03',
      title: 'Face Detection Attendance System',
      category: 'Deep Learning & Vision',
      desc: 'Computer vision-based attendance system using facial recognition to automate identity detection and attendance logging.',
      tech: ['Python', 'OpenCV', 'Computer Vision'],
      github: 'https://github.com/dibyajyotipattnaik-dev',
      problem: 'Traditional attendance systems are manual, time-consuming, and prone to proxy attendance.',
      solution: 'A computer vision pipeline that detects faces from a live camera feed, matches identities against enrolled encodings, and logs attendance automatically.',
      architecture: ['Camera Feed', 'Face Detection (OpenCV)', 'Face Encoding', 'Identity Matching', 'Attendance Log'],
      features: ['Real-time face detection with OpenCV', 'Face encoding and identity matching', 'Automatic attendance logging', 'Enrollment workflow for new identities'],
      improvements: ['Anti-spoofing with liveness detection', 'Cloud-backed attendance database', 'Web dashboard for admins', 'Multi-face tracking in group frames'],
    },
    {
      num: '04',
      title: 'Heart Disease & Medical Risk Prediction',
      category: 'Machine Learning',
      desc: 'Supervised machine learning classification system that analyzes clinical parameters to estimate cardiac risk.',
      tech: ['Python', 'Scikit-learn', 'Logistic Regression', 'Pandas', 'Data Analysis'],
      github: 'https://github.com/dibyajyotipattnaik-dev',
      problem: 'Cardiac risk assessment from clinical parameters benefits from data-driven models that surface patterns a clinician might miss in routine screening.',
      solution: 'A supervised classification pipeline that cleans clinical data, trains a logistic regression model, and outputs an interpretable cardiac risk score.',
      architecture: ['Clinical Data Input', 'Data Cleaning (Pandas)', 'Feature Engineering', 'Logistic Regression', 'Risk Prediction Output'],
      features: ['Exploratory data analysis with Pandas', 'Feature scaling and selection', 'Logistic regression classifier', 'Model evaluation with accuracy and recall', 'Interpretable risk scoring'],
      improvements: ['Ensemble methods for higher accuracy', 'Feature importance visualization', 'Web interface for clinicians', 'Validation on larger datasets'],
    },
    {
      num: '05',
      title: 'WhatsApp Chat & Sentiment Analyzer',
      category: 'NLP',
      desc: 'NLP-based analytics system for extracting behavioral patterns, message statistics, sentiment trends, and chat dynamics from exported WhatsApp conversations.',
      tech: ['Python', 'NLP', 'Pandas', 'Data Visualization'],
      github: 'https://github.com/dibyajyotipattnaik-dev',
      problem: 'Exported WhatsApp chats contain rich behavioral signals, but raw text logs are hard to interpret without structured analytics.',
      solution: 'An NLP pipeline that parses exported chat logs, computes message statistics, runs sentiment analysis, and visualizes trends over time.',
      architecture: ['Chat Export (txt)', 'Parser & Data Cleaning', 'Statistics Engine', 'Sentiment Analysis (NLP)', 'Visualization Dashboard'],
      features: ['Chat log parsing into structured frames', 'Per-user message statistics', 'Sentiment trend over time', 'Activity heatmaps and timelines', 'Data visualization with Pandas'],
      improvements: ['Topic modeling with LDA/BERTopic', 'Real-time streaming analysis', 'Web dashboard for interactive exploration', 'Multi-language sentiment support'],
    },
    {
      num: '06',
      title: 'Employee Attrition Classifier',
      category: 'Machine Learning',
      desc: 'Machine learning classification system for analyzing employee characteristics and identifying potential organizational attrition risks.',
      tech: ['Python', 'Decision Trees', 'Scikit-learn', 'Pandas'],
      github: 'https://github.com/dibyajyotipattnaik-dev',
      problem: 'Unpredicted employee attrition is costly. HR teams need early signals from historical employee data to identify flight risk.',
      solution: 'A decision-tree-based classifier that analyzes employee attributes and predicts attrition risk with interpretable rules.',
      architecture: ['Employee Data Input', 'Feature Engineering', 'Decision Tree Model', 'Attrition Risk Output', 'Interpretation Report'],
      features: ['Feature engineering on HR data', 'Decision tree classification', 'Model evaluation with metrics', 'Interpretable decision rules', 'Pandas-based data analysis'],
      improvements: ['Random forest and gradient boosting', 'SHAP-based feature importance', 'Dashboard for HR teams', 'Retention recommendation engine'],
    },
  ];

  const TIMELINE = [
    {
      type: 'Education',
      title: 'B.Tech in Computer Science & Engineering',
      sub: 'Specialization: Artificial Intelligence — GIET, BPUT, Odisha',
      meta: 'CSE (AI)',
      desc: 'Undergraduate program focused on Artificial Intelligence, covering machine learning, deep learning, computer vision, and software engineering.',
    },
    {
      type: 'Achievement',
      title: '3rd Place — IoT Techfest',
      sub: 'GIET BBSR',
      meta: '2025',
      desc: 'Secured 3rd place in an IoT-focused technical competition.',
    },
    {
      type: 'Competition',
      title: 'Competitive Participant — Advaita',
      sub: 'IIIT Bhubaneswar',
      meta: '2026',
      desc: 'Competitive participation in a premier technical fest featuring engineering and AI challenges.',
    },
  ];

  /* ---------- DOM Elements ---------- */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const typingText = document.getElementById('typing-text');
  const canvas = document.getElementById('neural-canvas');
  const ctx = canvas.getContext('2d');
  const skillsGrid = document.getElementById('skills-grid');
  const projectsGrid = document.getElementById('projects-grid');
  const projectFilters = document.getElementById('project-filters');
  const timelineEl = document.getElementById('timeline');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('year');
  const barFill = document.getElementById('bar-fill');
  const barLabel = document.getElementById('bar-label');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Dynamic Year ---------- */
  yearEl.textContent = new Date().getFullYear();

  /* ---------- Render Skills ---------- */
  function renderSkills() {
    skillsGrid.innerHTML = SKILLS.map(function (skill) {
      const badges = skill.badges
        .map(function (b) {
          return '<span class="skill-badge">' + b + '</span>';
        })
        .join('');
      return (
        '<div class="skill-card reveal">' +
        '<div class="skill-card-header">' +
        '<div class="skill-icon">' + skill.icon + '</div>' +
        '<h3 class="skill-card-title">' + skill.title + '</h3>' +
        '</div>' +
        '<p class="skill-card-desc">' + skill.desc + '</p>' +
        '<div class="skill-badges">' + badges + '</div>' +
        '</div>'
      );
    }).join('');
  }

  /* ---------- Render Projects ---------- */
  function renderProjects(filter) {
    filter = filter || 'all';
    const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(function (p) {
      return p.category === filter;
    });

    projectsGrid.innerHTML = filtered
      .map(function (p) {
        const tech = p.tech
          .map(function (t) {
            return '<span class="tech-badge">' + t + '</span>';
          })
          .join('');
        return (
          '<article class="project-card reveal">' +
          '<div class="project-card-top">' +
          '<span class="project-number">' + p.num + '</span>' +
          '<span class="project-category">' + p.category + '</span>' +
          '</div>' +
          '<h3 class="project-title">' + p.title + '</h3>' +
          '<p class="project-desc">' + p.desc + '</p>' +
          '<div class="project-tech">' + tech + '</div>' +
          '<div class="project-footer">' +
          '<button class="arch-btn" data-project="' + p.num + '">View Architecture <span>→</span></button>' +
          '<a href="' + p.github + '" target="_blank" rel="noopener noreferrer" class="github-link" aria-label="GitHub repository for ' + p.title + '">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.4.5 0 5.9 0 12.5c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12.5C24 5.9 18.6.5 12 .5z"/></svg>' +
          '</a>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    // Re-observe newly rendered cards
    document.querySelectorAll('.project-card.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });

    // Wire arch buttons
    document.querySelectorAll('.arch-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const num = btn.getAttribute('data-project');
        openModal(num);
      });
    });
  }

  /* ---------- Render Timeline ---------- */
  function renderTimeline() {
    timelineEl.innerHTML = TIMELINE.map(function (item) {
      return (
        '<div class="timeline-item reveal">' +
        '<div class="timeline-node"></div>' +
        '<div class="timeline-card">' +
        '<div class="timeline-type">' + item.type + '</div>' +
        '<h3 class="timeline-title">' + item.title + '</h3>' +
        '<p class="timeline-sub">' + item.sub + '</p>' +
        '<p class="timeline-meta">' + item.meta + '</p>' +
        (item.desc ? '<p class="timeline-desc">' + item.desc + '</p>' : '') +
        '</div>' +
        '</div>'
      );
    }).join('');

    document.querySelectorAll('.timeline-item.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Project Filtering ---------- */
  projectFilters.addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    document.querySelectorAll('.filter-btn').forEach(function (b) {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    renderProjects(btn.getAttribute('data-filter'));
  });

  /* ---------- Project Modal ---------- */
  function openModal(num) {
    const project = PROJECTS.find(function (p) {
      return p.num === num;
    });
    if (!project) return;

    const archFlow = project.architecture
      .map(function (node, i) {
        const arrow = i < project.architecture.length - 1 ? '<span class="arch-arrow">↓</span>' : '';
        return '<div class="arch-node">' + node + '</div>' + arrow;
      })
      .join('');

    const tech = project.tech
      .map(function (t) {
        return '<span class="tech-badge">' + t + '</span>';
      })
      .join('');

    const features = project.features
      .map(function (f) {
        return '<li>' + f + '</li>';
      })
      .join('');

    const improvements = project.improvements
      .map(function (f) {
        return '<li>' + f + '</li>';
      })
      .join('');

    modalBody.innerHTML =
      '<div class="modal-category">' + project.category + '</div>' +
      '<h2 class="modal-title" id="modal-title">' + project.title + '</h2>' +
      '<div class="modal-section"><h3>Overview</h3><p>' + project.desc + '</p></div>' +
      '<div class="modal-section"><h3>Problem</h3><p>' + project.problem + '</p></div>' +
      '<div class="modal-section"><h3>Solution</h3><p>' + project.solution + '</p></div>' +
      '<div class="modal-section"><h3>Architecture</h3><div class="arch-flow">' + archFlow + '</div></div>' +
      '<div class="modal-section"><h3>Core Technologies</h3><div class="modal-tech">' + tech + '</div></div>' +
      '<div class="modal-section"><h3>Key Features</h3><ul class="modal-features">' + features + '</ul></div>' +
      '<div class="modal-section"><h3>Potential Improvements</h3><ul class="modal-features">' + improvements + '</ul></div>';

    modalOverlay.hidden = false;
    requestAnimationFrame(function () {
      modalOverlay.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () {
      modalOverlay.hidden = true;
      modalBody.innerHTML = '';
    }, 350);
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) closeModal();
  });

  /* ---------- Navbar Scroll ---------- */
  let lastScrollY = 0;
  function handleScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ---------- Back to Top ---------- */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Mobile Menu ---------- */
  function openMobileMenu() {
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function () {
    if (mobileMenu.classList.contains('open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  mobileMenu.addEventListener('click', function (e) {
    if (e.target === mobileMenu) closeMobileMenu();
  });

  /* ---------- Active Section Highlight ---------- */
  const sections = document.querySelectorAll('main section[id]');

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('data-section') === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(function (s) {
    sectionObserver.observe(s);
  });

  /* ---------- Scroll Reveal ---------- */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay || 0;
          setTimeout(function () {
            el.classList.add('visible');
          }, delay);
          revealObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );

  function observeReveals() {
    document.querySelectorAll('.reveal:not(.visible)').forEach(function (el, i) {
      // Stagger grid children
      if (el.classList.contains('skill-card') || el.classList.contains('project-card')) {
        el.dataset.delay = (i % 3) * 80;
      }
      revealObserver.observe(el);
    });
  }

  /* ---------- Typing Animation ---------- */
  const TYPING_PHRASES = [
    'AI/ML Engineer',
    'Deep Learning & Computer Vision',
    'Agentic AI & LLMs',
    'Machine Learning Developer',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (prefersReducedMotion) {
      typingText.textContent = TYPING_PHRASES[0];
      return;
    }

    const current = TYPING_PHRASES[phraseIndex];

    if (isDeleting) {
      charIndex--;
      typingText.textContent = current.substring(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 40);
    } else {
      charIndex++;
      typingText.textContent = current.substring(0, charIndex);
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeLoop, 2000);
        return;
      }
      setTimeout(typeLoop, 70);
    }
  }

  /* ---------- Neural Canvas ---------- */
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let animationId = null;
  let canvasW = 0;
  let canvasH = 0;

  function getParticleCount() {
    const area = window.innerWidth * window.innerHeight;
    if (window.innerWidth < 768) return 35;
    if (area < 800000) return 50;
    if (area < 1500000) return 70;
    return 90;
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = window.innerWidth;
    canvasH = window.innerHeight;
    canvas.width = canvasW * dpr;
    canvas.height = canvasH * dpr;
    canvas.style.width = canvasW + 'px';
    canvas.style.height = canvasH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    const count = getParticleCount();
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvasW,
        y: Math.random() * canvasH,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvasW, canvasH);
    const connectionDist = window.innerWidth < 768 ? 100 : 140;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Mouse interaction
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        p.x += (dx / dist) * force * 0.8;
        p.y += (dy / dist) * force * 0.8;
      }

      p.x += p.vx;
      p.y += p.vy;

      // Wrap edges
      if (p.x < 0) p.x = canvasW;
      if (p.x > canvasW) p.x = 0;
      if (p.y < 0) p.y = canvasH;
      if (p.y > canvasH) p.y = 0;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 242, 254, 0.5)';
      ctx.fill();

      // Draw connections
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const ldx = p.x - p2.x;
        const ldy = p.y - p2.y;
        const ldist = Math.sqrt(ldx * ldx + ldy * ldy);
        if (ldist < connectionDist) {
          const opacity = (1 - ldist / connectionDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = 'rgba(79, 172, 254, ' + opacity + ')';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animateCanvas() {
    drawParticles();
    animationId = requestAnimationFrame(animateCanvas);
  }

  function startCanvas() {
    if (prefersReducedMotion) return;
    if (animationId) cancelAnimationFrame(animationId);
    animateCanvas();
  }

  function stopCanvas() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  window.addEventListener('mousemove', function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', function () {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resizeCanvas();
      initParticles();
    }, 200);
  });

  // Pause when tab hidden
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      stopCanvas();
    } else {
      startCanvas();
    }
  });

  /* ---------- Hero Card Metrics Animation ---------- */
  function animateHeroCard() {
    if (prefersReducedMotion) {
      barFill.style.width = '92%';
      return;
    }

    setTimeout(function () {
      barFill.style.width = '92%';
    }, 800);

    // Subtle metric cycling
    const accuracyEl = document.querySelector('[data-metric="accuracy"]');
    if (!accuracyEl) return;

    const accuracies = ['94.8%', '95.2%', '93.7%', '94.1%'];
    let accIdx = 0;
    setInterval(function () {
      accIdx = (accIdx + 1) % accuracies.length;
      accuracyEl.style.color = 'var(--neon-cyan)';
      accuracyEl.textContent = accuracies[accIdx];
      setTimeout(function () {
        accuracyEl.style.color = '';
      }, 300);
    }, 3500);
  }

  /* ---------- Contact Form Validation ---------- */
  function validateField(field, errorEl, validator, msg) {
    const value = field.value.trim();
    const error = validator(value);
    if (error) {
      field.classList.add('invalid');
      errorEl.textContent = error;
      return false;
    }
    field.classList.remove('invalid');
    errorEl.textContent = '';
    return true;
  }

  const validators = {
    name: function (v) {
      if (!v) return 'Name is required';
      if (v.length < 2) return 'Name must be at least 2 characters';
      return null;
    },
    email: function (v) {
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email';
      return null;
    },
    message: function (v) {
      if (!v) return 'Message is required';
      if (v.length < 10) return 'Message must be at least 10 characters';
      return null;
    },
  };

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');

  nameInput.addEventListener('blur', function () {
    validateField(nameInput, nameError, validators.name);
  });
  emailInput.addEventListener('blur', function () {
    validateField(emailInput, emailError, validators.email);
  });
  messageInput.addEventListener('blur', function () {
    validateField(messageInput, messageError, validators.message);
  });

  // Clear error on input
  nameInput.addEventListener('input', function () {
    if (nameInput.classList.contains('invalid')) {
      validateField(nameInput, nameError, validators.name);
    }
  });
  emailInput.addEventListener('input', function () {
    if (emailInput.classList.contains('invalid')) {
      validateField(emailInput, emailError, validators.email);
    }
  });
  messageInput.addEventListener('input', function () {
    if (messageInput.classList.contains('invalid')) {
      validateField(messageInput, messageError, validators.message);
    }
  });

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const okName = validateField(nameInput, nameError, validators.name);
    const okEmail = validateField(emailInput, emailError, validators.email);
    const okMsg = validateField(messageInput, messageError, validators.message);

    if (okName && okEmail && okMsg) {
      showToast('Message ready to send!');

      // mailto fallback
      const subject = encodeURIComponent('Portfolio Contact from ' + nameInput.value.trim());
      const body = encodeURIComponent(
        'Name: ' + nameInput.value.trim() + '\nEmail: ' + emailInput.value.trim() + '\n\n' + messageInput.value.trim()
      );
      window.location.href = 'mailto:dibyajyotipattnaik16@gmail.com?subject=' + subject + '&body=' + body;

      contactForm.reset();
    }
  });

  /* ---------- Toast Notifications ---------- */
  let toastTimer;
  function showToast(message) {
    clearTimeout(toastTimer);
    toast.innerHTML = '<span class="toast-icon">✓</span> ' + message;
    toast.hidden = false;
    requestAnimationFrame(function () {
      toast.classList.add('show');
    });
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () {
        toast.hidden = true;
      }, 400);
    }, 3500);
  }

  /* ---------- Keyboard Navigation ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modalOverlay.classList.contains('open')) {
        closeModal();
      }
      if (mobileMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    }
  });

  /* ---------- Smooth Scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ---------- Init ---------- */
  function init() {
    renderSkills();
    renderProjects('all');
    renderTimeline();
    observeReveals();

    resizeCanvas();
    initParticles();
    startCanvas();

    typeLoop();
    animateHeroCard();
    handleScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
