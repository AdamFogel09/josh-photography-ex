/* =========================================================
   Josh Ezra Photography — behavior
   Three small, independent features:
   1. Color-reveal transition (IntersectionObserver)
   2. Contact form submit handling (no backend yet — placeholder)
   3. GSAP ScrollTrigger fade-ins for the philosophy / review copy
   ========================================================= */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Footer copyright year, kept current without a yearly manual edit */
const footerYear = document.getElementById('footer-year');
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   0. Navbar reveal
   Hidden while the hero is in view so it doesn't compete with the
   opening shot; slides in once the hero has fully scrolled out, and
   slides away again if the visitor scrolls back up to the top.
--------------------------------------------------------- */
const navbar = document.querySelector('.navbar');
const heroSection = document.getElementById('hero');

if (navbar && heroSection) {
  const navbarObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        navbar.classList.toggle('is-visible', !entry.isIntersecting);
      });
    },
    { threshold: 0 }
  );

  navbarObserver.observe(heroSection);
}

/* ---------------------------------------------------------
   1. Color-reveal transition
   The umbrella-kiss photo loads desaturated (see .reveal__img
   in styles.css). Once ~50% of the section has scrolled into
   view, we add "is-revealed" to its parent <section>, which
   triggers the grayscale -> color CSS transition.
   If the user prefers reduced motion, skip straight to full
   color with no transition.
--------------------------------------------------------- */
const revealSection = document.getElementById('reveal');

if (revealSection) {
  if (prefersReducedMotion) {
    revealSection.classList.add('is-revealed');
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealSection.classList.add('is-revealed');
            revealObserver.unobserve(revealSection); // only needs to happen once
          }
        });
      },
      { threshold: 0.5 }
    );

    revealObserver.observe(revealSection);
  }
}

/* ---------------------------------------------------------
   2. Contact form
   There is no backend wired up yet. For now this just gives
   the visitor feedback that their message was "sent" and
   resets the form. Replace this block with a real fetch()
   call (or a form service like Formspree) once one exists.
--------------------------------------------------------- */
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'תודה! קיבלנו את הפנייה ונחזור אליכם בהקדם.';
    contactForm.reset();
  });
}

/* ---------------------------------------------------------
   3. Restrained GSAP fade-ins
   Only the philosophy copy and the review quote get a soft
   fade/rise on scroll — everything else stays still so the
   color-reveal above remains the one signature moment.
--------------------------------------------------------- */
if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.philosophy__inner, .review__inner').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
      },
    });
  });
}
