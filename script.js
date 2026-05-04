/* ============================================
   HERBIOVIA — Interactive Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Navbar Scroll Effect ───
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // ─── Mobile Navigation Toggle ───
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ─── Hero Particles ───
  const particleContainer = document.getElementById('heroParticles');
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = (Math.random() * 3 + 1.5) + 'px';
    particle.style.animationDuration = (Math.random() * 6 + 5) + 's';
    particle.style.animationDelay = (Math.random() * 8) + 's';
    particle.style.opacity = 0;
    particleContainer.appendChild(particle);
  }

  // ─── Animated Number Counter ───
  const statNumbers = document.querySelectorAll('.hero-stat-number[data-target]');
  let statsAnimated = false;

  function animateNumbers() {
    if (statsAnimated) return;

    const statsSection = document.querySelector('.hero-stats');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      statsAnimated = true;

      statNumbers.forEach(num => {
        const target = parseInt(num.getAttribute('data-target'));
        const duration = 2000;
        const startTime = performance.now();

        function updateNumber(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);

          num.textContent = current;

          if (progress < 1) {
            requestAnimationFrame(updateNumber);
          }
        }

        requestAnimationFrame(updateNumber);
      });
    }
  }

  window.addEventListener('scroll', animateNumbers, { passive: true });
  animateNumbers(); // Check on load

  // ─── Scroll Reveal (Intersection Observer) ───
  const revealElements = document.querySelectorAll(
    '.about-feature, .product-card, .benefit-card, .testimonial-card, ' +
    '.section-header, .about-content, .about-visual, .contact-info, ' +
    '.contact-form-wrapper'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  // Add staggered delays for grid items
  document.querySelectorAll('.products-grid .product-card').forEach((card, i) => {
    card.classList.add(`reveal-delay-${i + 1}`);
  });
  document.querySelectorAll('.benefits-grid .benefit-card').forEach((card, i) => {
    card.classList.add(`reveal-delay-${i + 1}`);
  });
  document.querySelectorAll('.testimonials-grid .testimonial-card').forEach((card, i) => {
    card.classList.add(`reveal-delay-${i + 1}`);
  });
  document.querySelectorAll('.about-features .about-feature').forEach((card, i) => {
    card.classList.add(`reveal-delay-${i + 1}`);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // ─── Smooth Scroll for Anchor Links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ─── Active Nav Link Highlight ───
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.querySelectorAll('a').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ─── Product Card Tilt Effect ───
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

      // Move glow with cursor
      const glow = card.querySelector('.product-card-glow');
      if (glow) {
        glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 230, 118, 0.08), transparent 60%)`;
        glow.style.opacity = '1';
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      const glow = card.querySelector('.product-card-glow');
      if (glow) {
        glow.style.opacity = '0';
      }
    });
  });

  // ─── Contact Form Handling ───
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById('contactSubmit');
    const originalText = submitBtn.textContent;

    // Loading state
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    // Simulate submission
    setTimeout(() => {
      const formWrapper = document.querySelector('.contact-form-wrapper');
      formWrapper.innerHTML = `
        <div class="form-success">
          <svg viewBox="0 0 64 64" width="64" height="64">
            <circle cx="32" cy="32" r="30" fill="none" stroke="#00e676" stroke-width="2" opacity="0.3"/>
            <circle cx="32" cy="32" r="30" fill="none" stroke="#00e676" stroke-width="2"
              stroke-dasharray="188.5" stroke-dashoffset="188.5"
              style="animation: checkCircle 0.6s 0.2s ease forwards;"/>
            <path d="M20 32 L28 40 L44 24" fill="none" stroke="#00e676" stroke-width="3"
              stroke-linecap="round" stroke-linejoin="round"
              stroke-dasharray="40" stroke-dashoffset="40"
              style="animation: checkMark 0.4s 0.7s ease forwards;"/>
          </svg>
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
        </div>
        <style>
          @keyframes checkCircle { to { stroke-dashoffset: 0; } }
          @keyframes checkMark { to { stroke-dashoffset: 0; } }
        </style>
      `;
    }, 1500);
  });

  // ─── Newsletter Form ───
  const newsletterForm = document.getElementById('newsletterForm');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    const btn = newsletterForm.querySelector('button');

    btn.textContent = '✓';
    btn.style.background = '#69f0ae';
    input.value = '';
    input.placeholder = 'Subscribed!';
    input.disabled = true;

    setTimeout(() => {
      btn.textContent = '→';
      btn.style.background = '';
      input.placeholder = 'Your email';
      input.disabled = false;
    }, 3000);
  });

  // ─── Parallax on Hero Visual ───
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const heroHeight = hero.offsetHeight;

    if (scrolled < heroHeight) {
      const leaves = document.querySelectorAll('.floating-leaf');
      const molecules = document.querySelectorAll('.floating-molecule');

      leaves.forEach((leaf, i) => {
        const speed = 0.15 + (i * 0.05);
        leaf.style.transform = `translateY(${scrolled * speed}px)`;
      });

      molecules.forEach((mol, i) => {
        const speed = 0.1 + (i * 0.03);
        mol.style.transform = `translateY(${scrolled * speed}px)`;
      });
    }
  }, { passive: true });

  // ─── Cursor Glow on Benefit Cards ───
  const benefitCards = document.querySelectorAll('.benefit-card');

  benefitCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 230, 118, 0.04), var(--clr-surface) 60%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

});
