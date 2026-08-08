(function() {
      // Remove preloader immediately
      document.addEventListener('DOMContentLoaded', function() {
        const preloader = document.querySelector('.preloader');
        if (preloader) preloader.style.display = 'none';
      });
      window.addEventListener('load', function() {
        const preloader = document.querySelector('.preloader');
        if (preloader) preloader.style.display = 'none';
      });
      setTimeout(function() {
        const preloader = document.querySelector('.preloader');
        if (preloader) preloader.style.display = 'none';
      }, 100);

      // Custom Cursor
      const cursor = document.querySelector('.cursor');
      const follower = document.querySelector('.cursor-follower');
      if (cursor && follower) {
        document.addEventListener('mousemove', function(e) {
          cursor.style.left = e.clientX + 'px';
          cursor.style.top = e.clientY + 'px';
          setTimeout(function() {
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
          }, 80);
        });
      }

      // Smooth scroll
      document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          if (targetId === '#') return;
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      // Scrollspy
      const sections = document.querySelectorAll('section');
      const navLinks = document.querySelectorAll('.nav-link');
      window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(function(section) {
          const sectionTop = section.offsetTop - 150;
          if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
          }
        });
        navLinks.forEach(function(link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
          }
        });
      });

      // Mobile menu
      const hamburger = document.querySelector('.hamburger');
      const navMenu = document.querySelector('.nav-menu');
      if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
          hamburger.classList.toggle('active');
          navMenu.classList.toggle('active');
        });
        document.querySelectorAll('.nav-link').forEach(function(n) {
          n.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
          });
        });
      }

      // Scroll Reveal
      function revealOnScroll() {
        const reveals = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up, .reveal-text');
        reveals.forEach(function(el) {
          const windowHeight = window.innerHeight;
          const elementTop = el.getBoundingClientRect().top;
          if (elementTop < windowHeight - 100) {
            el.classList.add('active');
          }
        });
      }
      window.addEventListener('scroll', revealOnScroll);
      revealOnScroll();

      // Typing effect
      const typingElement = document.querySelector('.typing-text');
      if (typingElement) {
        const texts = [
          'Nepal\'s Best and Top Individual App Developer',
      'Flutter Developer',
      'React Developer',
      'AI App Builder',
      '32+ coding Champion',
      'Programming Champion',
      'Kirshi Sahayog AI Founder',
      'Free Fire Top Up Web Founder',
      'Ethical Hacker',
      'Python Learner',
      'AI Mastry',
      'Video Editor'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        function typeEffect() {
          const current = texts[textIndex];
          if (isDeleting) {
            typingElement.textContent = current.substring(0, charIndex - 1);
            charIndex--;
          } else {
            typingElement.textContent = current.substring(0, charIndex + 1);
            charIndex++;
          }
          if (!isDeleting && charIndex === current.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
          } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            setTimeout(typeEffect, 500);
          } else {
            setTimeout(typeEffect, isDeleting ? 40 : 80);
          }
        }
        typeEffect();
      }
    })();