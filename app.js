/**
 * BrightPath Home Tutors — Interactive Controller
 * Manages Mobile Drawer, Curriculum Filter Grid, Testimonials Carousel,
 * Accordion Expansion, Modal Dialog, and Free Demo Booking Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSmoothScrollCTAs();
  initCurriculumFilters();
  initTestimonialCarousel();
  initFaqAccordion();
  initDemoBookingForm();
  initCourseDetailModal();
});

/* ==========================================================================
   1. Mobile Navigation Drawer
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconBars = document.getElementById('mobile-icon-bars');
  const iconClose = document.getElementById('mobile-icon-close');

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', !isExpanded);
    mobileMenu.classList.toggle('hidden');
    iconBars.classList.toggle('hidden');
    iconClose.classList.toggle('hidden');
  });

  // Close mobile drawer on navigation click
  const mobileLinks = document.querySelectorAll('.mobile-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
      iconBars.classList.remove('hidden');
      iconClose.classList.add('hidden');
    });
  });
}

/* ==========================================================================
   2. Hero & Quick Jump CTA Smooth Scrolling (Focus Management)
   ========================================================================== */
function initSmoothScrollCTAs() {
  const heroPrimaryCTA = document.getElementById('hero-primary-cta');
  if (heroPrimaryCTA) {
    heroPrimaryCTA.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSection = document.getElementById('screen-admissions-booking');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        // Set focus to the first form field per Gherkin acceptance criteria
        setTimeout(() => {
          const firstInput = document.getElementById('parent-name');
          if (firstInput) firstInput.focus();
        }, 500);
      }
    });
  }
}

/* ==========================================================================
   3. Interactive Curriculum Filter & ARIA Tablist Management
   ========================================================================== */
function initCurriculumFilters() {
  const filterButtons = document.querySelectorAll('.curriculum-filter-btn');
  const cards = document.querySelectorAll('.curriculum-card');

  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');
      setActiveFilter(btn, filterButtons);
      filterCards(filterValue, cards);
    });

    // Keyboard Navigation across Filter Tablist (ArrowRight / ArrowLeft)
    btn.addEventListener('keydown', (e) => {
      let targetIndex = null;
      if (e.key === 'ArrowRight') {
        targetIndex = (index + 1) % filterButtons.length;
      } else if (e.key === 'ArrowLeft') {
        targetIndex = (index - 1 + filterButtons.length) % filterButtons.length;
      }

      if (targetIndex !== null) {
        e.preventDefault();
        filterButtons[targetIndex].focus();
        filterButtons[targetIndex].click();
      }
    });
  });
}

function setActiveFilter(activeBtn, allButtons) {
  allButtons.forEach(btn => {
    const isCurrent = btn === activeBtn;
    btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    if (isCurrent) {
      btn.classList.remove('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200');
      btn.classList.add('bg-blue-900', 'text-white', 'shadow');
    } else {
      btn.classList.remove('bg-blue-900', 'text-white', 'shadow');
      btn.classList.add('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200');
    }
  });
}

function filterCards(filterValue, cards) {
  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    if (filterValue === 'all' || cardCategory === filterValue) {
      card.classList.remove('hidden');
      card.style.opacity = '0';
      card.style.transform = 'translateY(8px)';
      setTimeout(() => {
        card.style.transition = 'all 0.3s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 30);
    } else {
      card.classList.add('hidden');
    }
  });
}

/* ==========================================================================
   4. Parent Testimonial Carousel
   ========================================================================== */
const testimonialsData = [
  {
    parent: "Sarah Jenkins",
    role: "Parent of Grade 9 Student",
    metric: "Grade Jump: C+ to A-",
    subject: "AP Physics & Algebra II",
    quote: "BrightPath matched us with Dr. Chen within 24 hours. His step-by-step diagnostic methodology cleared months of algebra confusion. My daughter went into her final exam confident and earned her first A- in physics!"
  },
  {
    parent: "Devon Patel",
    role: "High School Senior",
    metric: "Score Increase: +240 SAT Points",
    subject: "SAT Mathematics Intensive",
    quote: "I was overwhelmed by crowded weekend coaching centers where asking foundational questions felt embarrassing. 1-on-1 tutoring allowed me to break down tricky geometry traps at my own pace."
  },
  {
    parent: "Eleanor Vance",
    role: "Parent of Grade 7 Student",
    metric: "Math Confidence Score: 9.8/10",
    subject: "Foundational Pre-Algebra",
    quote: "The in-home tutor was background-verified, punctual, and remarkably patient. The bi-weekly advisor reports kept our family aligned with school curriculum goals without friction."
  }
];

let currentTestimonialIndex = 0;

function initTestimonialCarousel() {
  const container = document.getElementById('testimonial-container');
  const prevBtn = document.getElementById('prev-testimonial-btn');
  const nextBtn = document.getElementById('next-testimonial-btn');
  const dotsContainer = document.getElementById('carousel-dots');

  if (!container || !prevBtn || !nextBtn) return;

  renderTestimonial(container, dotsContainer, currentTestimonialIndex);

  prevBtn.addEventListener('click', () => {
    currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonialsData.length) % testimonialsData.length;
    renderTestimonial(container, dotsContainer, currentTestimonialIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonialsData.length;
    renderTestimonial(container, dotsContainer, currentTestimonialIndex);
  });
}

function renderTestimonial(container, dotsContainer, index) {
  const item = testimonialsData[index];
  container.innerHTML = `
    <div class="transition-all duration-300 opacity-100 transform translate-x-0">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 mb-4">
        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
        ${item.metric}
      </div>
      <blockquote class="font-serif text-lg md:text-xl text-slate-800 italic leading-relaxed mb-4">
        “${item.quote}”
      </blockquote>
      <div>
        <strong class="block text-base font-bold text-slate-900">${item.parent}</strong>
        <span class="text-xs text-slate-500">${item.role} · Target Track: ${item.subject}</span>
      </div>
    </div>
  `;

  if (dotsContainer) {
    dotsContainer.innerHTML = testimonialsData.map((_, i) => `
      <button type="button" class="w-2.5 h-2.5 rounded-full transition-all ${i === index ? 'bg-blue-900 w-6' : 'bg-slate-300'}" aria-label="Go to testimonial ${i + 1}" onclick="jumpToTestimonial(${i})"></button>
    `).join('');
  }
}

window.jumpToTestimonial = function(index) {
  currentTestimonialIndex = index;
  const container = document.getElementById('testimonial-container');
  const dotsContainer = document.getElementById('carousel-dots');
  if (container) renderTestimonial(container, dotsContainer, currentTestimonialIndex);
};

/* ==========================================================================
   5. Accessible Single-Expansion FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const isCurrentlyExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Exclusive single expansion: collapse all other panels
      faqItems.forEach(otherItem => {
        const otherTrigger = otherItem.querySelector('.faq-trigger');
        const otherContent = otherItem.querySelector('.faq-content');
        if (otherTrigger && otherContent) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherContent.classList.add('hidden');
          otherItem.classList.remove('active');
        }
      });

      // Toggle targeted panel
      if (!isCurrentlyExpanded) {
        trigger.setAttribute('aria-expanded', 'true');
        content.classList.remove('hidden');
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   6. Free Demo Consultation Form Real-Time Validation & Lead Gen
   ========================================================================== */
function initDemoBookingForm() {
  const form = document.getElementById('demo-booking-form');
  const formWrapper = document.getElementById('booking-form-wrapper');
  const successCard = document.getElementById('booking-success-card');
  const successMsg = document.getElementById('success-message-text');
  const bookAnotherBtn = document.getElementById('book-another-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const parentName = document.getElementById('parent-name');
    const phone = document.getElementById('parent-phone');
    const email = document.getElementById('parent-email');
    const grade = document.getElementById('student-grade');
    const subject = document.getElementById('target-subject');

    let isValid = true;

    // Validate Parent Name
    if (!parentName.value.trim() || parentName.value.trim().length < 2) {
      showFieldError('name-error', parentName);
      isValid = false;
    } else {
      clearFieldError('name-error', parentName);
    }

    // Validate Phone Number
    const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    if (!phoneRegex.test(phone.value.trim())) {
      showFieldError('phone-error', phone);
      isValid = false;
    } else {
      clearFieldError('phone-error', phone);
    }

    // Validate Email Address
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      showFieldError('email-error', email);
      isValid = false;
    } else {
      clearFieldError('email-error', email);
    }

    // Validate Grade
    if (!grade.value) {
      showFieldError('grade-error', grade);
      isValid = false;
    } else {
      clearFieldError('grade-error', grade);
    }

    // Validate Subject
    if (!subject.value) {
      showFieldError('subject-error', subject);
      isValid = false;
    } else {
      clearFieldError('subject-error', subject);
    }

    if (isValid) {
      // Format confirmation per Gherkin acceptance story
      const parentFirstName = parentName.value.trim().split(' ')[0];
      if (successMsg) {
        successMsg.textContent = `Thank you ${parentFirstName}! An academic advisor will call within 2 hours`;
      }
      formWrapper.classList.add('hidden');
      successCard.classList.remove('hidden');
      successCard.focus();
    }
  });

  if (bookAnotherBtn) {
    bookAnotherBtn.addEventListener('click', () => {
      form.reset();
      successCard.classList.add('hidden');
      formWrapper.classList.remove('hidden');
    });
  }
}

function showFieldError(errorId, inputElement) {
  const errorEl = document.getElementById(errorId);
  if (errorEl) errorEl.classList.remove('hidden');
  inputElement.classList.add('border-red-500', 'bg-red-50/20');
  inputElement.classList.remove('border-slate-300');
}

function clearFieldError(errorId, inputElement) {
  const errorEl = document.getElementById(errorId);
  if (errorEl) errorEl.classList.add('hidden');
  inputElement.classList.remove('border-red-500', 'bg-red-50/20');
  inputElement.classList.add('border-slate-300');
}

/* ==========================================================================
   7. Course Detail Modal & Enroll Preset Auto-fill
   ========================================================================== */
function initCourseDetailModal() {
  const modal = document.getElementById('course-detail-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const confirmBtn = document.getElementById('modal-confirm-enroll');
  const modalTitle = document.getElementById('modal-course-title');
  const modalDesc = document.getElementById('modal-course-desc');
  const presetButtons = document.querySelectorAll('.enroll-preset-btn');

  if (!modal) return;

  presetButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const subjectName = btn.getAttribute('data-subject') || 'Advanced Curriculum';
      
      // Direct auto-populate to target subject dropdown
      const targetSelect = document.getElementById('target-subject');
      if (targetSelect) {
        for (let i = 0; i < targetSelect.options.length; i++) {
          if (targetSelect.options[i].value.toLowerCase().includes(subjectName.toLowerCase().slice(0, 5))) {
            targetSelect.selectedIndex = i;
            break;
          }
        }
      }

      // Open modal snapshot
      if (modalTitle) modalTitle.textContent = subjectName;
      if (modalDesc) modalDesc.textContent = `Personalized 1-on-1 syllabus focusing on core conceptual rigor, milestone test prep, and homework diagnostics in ${subjectName}.`;
      
      modal.classList.remove('hidden');
      if (closeBtn) closeBtn.focus();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      const targetSection = document.getElementById('screen-admissions-booking');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const nameInput = document.getElementById('parent-name');
          if (nameInput) nameInput.focus();
        }, 500);
      }
    });
  }

  // Dismiss on background backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  // Dismiss on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      modal.classList.add('hidden');
    }
  });
}
