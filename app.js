/* ═══════════════════════════════════════════════
   ASK Professional Cleaning Master — JavaScript
═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL EFFECT ─────────────────── */
  const navHeader = document.getElementById('nav-header');
  const heroImg = document.querySelector('.hero-img');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navHeader.classList.add('scrolled');
    } else {
      navHeader.classList.remove('scrolled');
    }
  }, { passive: true });

  // Hero image subtle zoom-out on load
  setTimeout(() => heroImg && heroImg.classList.add('zoomed'), 200);

  /* ── 2. MOBILE MENU ─────────────────────────── */
  const burger = document.getElementById('nav-burger');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuOpen = false;

  burger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    burger.setAttribute('aria-expanded', menuOpen);
  });

  // Close on mobile link click
  document.querySelectorAll('.mob-link, .mob-cta').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
    });
  });

  /* ── 3. ACTIVE NAV LINK ON SCROLL ───────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => sectionObserver.observe(s));

  /* ── 4. SCROLL REVEAL ───────────────────────── */
  const reveals = document.querySelectorAll('.about-card, .service-item, .service-feature, .contact-item, .badge-item, .testimonial-quote-wrap, .testimonial-avatars');

  reveals.forEach((el, i) => {
    el.classList.add('reveal');
    if (i % 3 === 1) el.classList.add('reveal-delay-1');
    if (i % 3 === 2) el.classList.add('reveal-delay-2');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ── 5. SERVICE SWITCHER ────────────────────── */
  const serviceData = {
    window: {
      img: 'window_cleaning_service.jpg',
      alt: 'Window Cleaning Service',
      tag: 'Featured Service',
      title: 'Window Cleaning',
      desc: 'Our expert window cleaning team handles everything from residential panes to high-rise commercial glass. We use streak-free techniques and water-fed poles for a flawless finish — safely, efficiently, and on schedule.',
      stats: [
        { val: '8+', key: 'Team Size' },
        { val: '5 Yrs', key: 'Experience' },
        { val: 'B2B / B2C', key: 'Client Type' }
      ]
    },
    office: {
      img: 'window_cleaning_service.jpg',
      alt: 'Office Cleaning Service',
      tag: 'Commercial Grade',
      title: 'Office Cleaning',
      desc: 'We specialise in keeping corporate and commercial spaces immaculate. Our trained crews work around your schedule — early mornings, evenings, or weekends — so your business is never disrupted.',
      stats: [
        { val: '12+', key: 'Team Size' },
        { val: '5 Yrs', key: 'Experience' },
        { val: 'Corporate', key: 'Client Type' }
      ]
    },
    home: {
      img: 'home_cleaning_service.jpg',
      alt: 'Home Cleaning Service',
      tag: 'Residential',
      title: 'Home Cleaning',
      desc: 'From deep cleans to regular maintenance, our home cleaning service ensures your living spaces are always fresh, hygienic, and welcoming. We treat your home like our own.',
      stats: [
        { val: '6+', key: 'Team Size' },
        { val: '5 Yrs', key: 'Experience' },
        { val: 'Residential', key: 'Client Type' }
      ]
    },
    general: {
      img: 'hero_cleaning_crew.jpg',
      alt: 'General Cleaning Service',
      tag: 'All-Inclusive',
      title: 'General Cleaning',
      desc: 'A comprehensive top-to-bottom clean for any space. Ideal for post-construction clean-ups, end-of-tenancy cleans, event clean-ups, or whenever you need a thorough fresh start.',
      stats: [
        { val: '10+', key: 'Team Size' },
        { val: '5 Yrs', key: 'Experience' },
        { val: 'All Types', key: 'Client Type' }
      ]
    }
  };

  const serviceItems = document.querySelectorAll('.service-item');
  const serviceImg = document.getElementById('service-img');
  const serviceTag = document.getElementById('service-tag');
  const serviceTitle = document.getElementById('service-title');
  const serviceDesc = document.getElementById('service-desc');
  const serviceCta = document.getElementById('service-cta');

  function updateServiceCard(key) {
    const data = serviceData[key];
    if (!data) return;

    // Fade out
    const feature = document.getElementById('service-feature-card');
    feature.style.opacity = '0';
    feature.style.transform = 'translateY(8px)';

    setTimeout(() => {
      serviceImg.src = data.img;
      serviceImg.alt = data.alt;
      serviceTag.textContent = data.tag;
      serviceTitle.textContent = data.title;
      serviceDesc.textContent = data.desc;

      // Update stats
      const statVals = feature.querySelectorAll('.svc-stat-val');
      const statKeys = feature.querySelectorAll('.svc-stat-key');
      data.stats.forEach((s, i) => {
        if (statVals[i]) statVals[i].textContent = s.val;
        if (statKeys[i]) statKeys[i].textContent = s.key;
      });

      // Fade in
      feature.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      feature.style.opacity = '1';
      feature.style.transform = 'translateY(0)';
    }, 250);
  }

  serviceItems.forEach(item => {
    item.addEventListener('click', () => {
      serviceItems.forEach(s => s.classList.remove('active'));
      item.classList.add('active');
      updateServiceCard(item.dataset.service);
    });
  });

  /* ── 6. TESTIMONIALS CAROUSEL ───────────────── */
  const testimonials = [
    {
      quote: "ASK Professional Cleaning transformed our office completely. Their staff arrived on time, worked quietly and efficiently, and left the space looking absolutely spotless. I've never seen our windows so clean! They've become our trusted cleaning partner.",
      name: 'Mrs. Chiamaka Obi',
      role: 'CEO, Obi Enterprises · Uromi, Edo State'
    },
    {
      quote: "We hired ASK for our building's window cleaning and the results were phenomenal. The team was professional, safety-conscious, and incredibly thorough. Our tenants keep complimenting how bright the building looks now.",
      name: 'Alhaji Oladapo Musa',
      role: 'Property Manager · Uromi'
    },
    {
      quote: "I can't say enough good things about ASK! They cleaned my home from top to bottom before our family event and it was absolutely immaculate. Using eco-friendly products was a big plus for us with young children.",
      name: 'Ngozi Kalu',
      role: 'Homeowner · Uromi, Edo State'
    }
  ];

  const quoteEl = document.querySelector('.testimonial-quote');
  const authorName = document.querySelector('.author-info strong');
  const authorRole = document.querySelector('.author-info span');
  const dots = document.querySelectorAll('.t-dot');
  let currentTestimonial = 0;

  function showTestimonial(index) {
    const t = testimonials[index];
    const wrap = document.getElementById('testimonial-quote');

    wrap.style.opacity = '0';
    wrap.style.transform = 'translateY(10px)';

    setTimeout(() => {
      quoteEl.textContent = t.quote;
      authorName.textContent = t.name;
      authorRole.textContent = t.role;

      dots.forEach((d, i) => d.classList.toggle('active', i === index));

      wrap.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      wrap.style.opacity = '1';
      wrap.style.transform = 'translateY(0)';
    }, 300);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      currentTestimonial = i;
      showTestimonial(i);
    });
  });

  // Auto-rotate testimonials
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }, 6000);

  /* ── 7. CONTACT FORM ────────────────────────── */
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 1s linear infinite">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      </svg>
      Sending...
    `;
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.8';

    // Simulate send
    setTimeout(() => {
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        Message Sent! We'll be in touch.
      `;
      submitBtn.style.background = '#2ecc71';
      submitBtn.style.color = 'white';

      setTimeout(() => {
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.background = '';
        submitBtn.style.color = '';
      }, 3000);
    }, 1800);
  });

  /* ── 8. SMOOTH SCROLL HINT FADE ─────────────── */
  const scrollHint = document.getElementById('scroll-hint');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      scrollHint.style.opacity = '0';
      scrollHint.style.pointerEvents = 'none';
    }
  }, { passive: true });

  /* ── 9. RING ANIMATION ON SCROLL ────────────── */
  const ringProgress = document.querySelector('.ring-progress');
  if (ringProgress) {
    const ringObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          ringProgress.style.strokeDashoffset = '0';
          ringObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    ringObserver.observe(ringProgress);

    // Start hidden
    ringProgress.style.strokeDashoffset = '314';
    ringProgress.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.4,0,0.2,1) 0.3s';
  }

  /* ── 10. ADD CSS SPIN ANIMATION ─────────────── */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  console.log('✦ ASK Professional Cleaning Master — Website loaded');
});
