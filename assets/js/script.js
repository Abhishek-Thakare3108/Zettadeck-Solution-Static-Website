// Main interactions: hamburger toggle, fade-in on scroll, counters, animations
(function(){
  'use strict'

  // NAV TOGGLE
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if(toggle){
    toggle.addEventListener('click', ()=>{
      const isOpen = navLinks.classList.toggle('open');
      toggle.classList.toggle('open');
      document.body.classList.toggle('nav-open', isOpen);
    });
  }

  // Close mobile menu when link clicked
  document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click', ()=>{
    if(navLinks.classList.contains('open')){
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      document.body.classList.remove('nav-open');
    }
    setActivePage();
  }))

  // Set active page indicator
  function setActivePage(){
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link=>{
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if(href === currentPage || (currentPage === '' && href === 'index.html')) link.classList.add('active');
    });
  }
  setActivePage();

  // Sticky blur on scroll
  const header = document.querySelector('.nav-wrap');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 20) header.classList.add('scrolled'); else header.classList.remove('scrolled');
  });

  // Intersection Observer for fade-in and scroll animations
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('inview');
        if(entry.target.classList.contains('stat-number')) startCounter(entry.target);
        io.unobserve(entry.target);
      }
    })
  },{threshold:0.16});

  // Observe all elements with fade-in-up class and stat sections
  document.querySelectorAll('.fade-in-up, .strength-card, .service-card').forEach(el => {
    io.observe(el);
  });

  // Counter animation for stats
  function startCounter(el){
    if(el.innerText === '0' || el.classList.contains('counting')) return;
    el.classList.add('counting');
    const target = parseInt(el.innerText.replace(/\D/g, '')) || 0;
    const increment = Math.ceil(target / 30);
    let current = 0;
    const timer = setInterval(()=>{
      current += increment;
      if(current >= target){
        el.innerText = el.innerText.replace(/\d+/, target);
        clearInterval(timer);
        el.classList.remove('counting');
      } else {
        const prefix = el.innerText.replace(/\d+/, '');
        el.innerText = prefix.replace(/\d+/, current);
      }
    }, 30);
  }

  // Smooth scroll behavior (already set in CSS but adding JS support)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if(href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Service card expansion
  document.querySelectorAll('.learn-more').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.service-card');
      const expanded = card.querySelector('.service-expanded');
      const wasExpanded = expanded.classList.contains('expanded');

      // Close all other expanded cards
      document.querySelectorAll('.service-expanded.expanded').forEach(el => {
        if(el !== expanded) {
          el.classList.remove('expanded');
          el.closest('.service-card').querySelector('.learn-more').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current card
      if(wasExpanded) {
        expanded.classList.remove('expanded');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        expanded.classList.add('expanded');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

})();
