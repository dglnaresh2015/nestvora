// Custom Cursor Implementation
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');
const interactiveElements = document.querySelectorAll('a, button, input, textarea, .service-card, .gallery-item');

if (cursor && cursorDot) {
  document.addEventListener('mousemove', (e) => {
    // Smooth follow for outer circle using GSAP
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.15,
      ease: "power2.out"
    });
    
    // Instant follow for inner dot
    gsap.set(cursorDot, {
      x: e.clientX,
      y: e.clientY
    });
  });

  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hover-state');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hover-state');
    });
  });
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Section Animations
const tl = gsap.timeline();

tl.from(".hero-content .title-lg", {
  y: 100,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out",
  delay: 0.2
})
.from(".hero-content p", {
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
}, "-=0.8")
.from(".hero-actions .btn", {
  y: 20,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out"
}, "-=0.6");

// Parallax Hero Image
gsap.to(".hero-bg img", {
  yPercent: 30,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  }
});

// Reveal Animations for Sections
const revealElements = document.querySelectorAll('.reveal-up');
revealElements.forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });
});

// Services Stagger Animation
gsap.from(".service-card", {
  scrollTrigger: {
    trigger: ".services-grid",
    start: "top 80%",
  },
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out",
  clearProps: "all"
});

// Gallery Parallax Effect
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach((item, index) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: ".showcase-gallery",
      start: "top 80%",
    },
    y: 100 + (index % 2 * 50), // Creates an uneven staggering effect
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
  });
});

// FormSubmit AJAX Submission
const contactForm = document.getElementById('ajax-contact-form');
const formThankYou = document.getElementById('form-thankyou');

if (contactForm && formThankYou) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;
    
    const formData = {
      name: document.getElementById('contact-name').value,
      email: document.getElementById('contact-email').value,
      phone: '+91 ' + document.getElementById('contact-phone').value,
      message: document.getElementById('contact-message').value,
      _captcha: "false",
      _cc: "dglnaresh2015@gmail.com"
    };
    
    fetch(contactForm.action, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(response => {
      if (response.ok) {
        contactForm.style.display = 'none';
        formThankYou.style.display = 'block';
      } else {
        submitBtn.innerHTML = 'Error. Try Again';
        submitBtn.disabled = false;
      }
    })
    .catch(error => {
      console.error('Error:', error);
      submitBtn.innerHTML = 'Error. Try Again';
      submitBtn.disabled = false;
    });
  });
}
