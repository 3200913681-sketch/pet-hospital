/**
 * 爱心宠物医院 — Main JavaScript
 * Handles navigation, form validation, animations, and UI interactions
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // DOM ELEMENT REFERENCES
  // ==========================================
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollTopBtn = document.getElementById('scrollTop');
  const bookingForm = document.getElementById('bookingForm');
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModal');
  const revealElements = document.querySelectorAll('.reveal');

  // ==========================================
  // HEADER SCROLL EFFECT
  // ==========================================
  function updateHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll(); // initial check

  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  function openMenu() {
    hamburger.classList.add('active');
    nav.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    nav.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (nav.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('active')) {
        closeMenu();
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('active') &&
        !nav.contains(e.target) &&
        !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      closeMenu();
    }
  });

  // ==========================================
  // ACTIVE NAV LINK ON SCROLL (Intersection Observer)
  // ==========================================
  const sections = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    }
  );

  sections.forEach(section => sectionObserver.observe(section));

  // ==========================================
  // SCROLL-REVEAL ANIMATIONS
  // ==========================================
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // only animate once
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  // SCROLL-TO-TOP BUTTON
  // ==========================================
  function updateScrollTopBtn() {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', updateScrollTopBtn, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateScrollTopBtn(); // initial check

  // ==========================================
  // FORM VALIDATION
  // ==========================================
  function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (input) input.classList.add('error');
    if (error) {
      error.textContent = message;
      error.classList.add('visible');
    }
  }

  function clearError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    if (input) input.classList.remove('error');
    if (error) {
      error.textContent = '';
      error.classList.remove('visible');
    }
  }

  function clearAllErrors() {
    const errorFields = ['petName', 'petType', 'ownerName', 'phone', 'email', 'preferredDate', 'serviceType'];
    errorFields.forEach(field => {
      clearError(field, `${field}Error`);
    });
  }

  // Real-time validation on blur
  const petNameInput = document.getElementById('petName');
  const petTypeSelect = document.getElementById('petType');
  const ownerNameInput = document.getElementById('ownerName');
  const phoneInput = document.getElementById('phone');
  const emailInput = document.getElementById('email');
  const dateInput = document.getElementById('preferredDate');
  const serviceSelect = document.getElementById('serviceType');

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  petNameInput.addEventListener('blur', () => {
    if (!petNameInput.value.trim()) {
      showError('petName', 'petNameError', '请输入宠物名字');
    } else {
      clearError('petName', 'petNameError');
    }
  });

  petTypeSelect.addEventListener('change', () => {
    if (!petTypeSelect.value) {
      showError('petType', 'petTypeError', '请选择宠物类型');
    } else {
      clearError('petType', 'petTypeError');
    }
  });

  ownerNameInput.addEventListener('blur', () => {
    if (!ownerNameInput.value.trim()) {
      showError('ownerName', 'ownerNameError', '请输入您的姓名');
    } else {
      clearError('ownerName', 'ownerNameError');
    }
  });

  phoneInput.addEventListener('blur', () => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneInput.value.trim()) {
      showError('phone', 'phoneError', '请输入手机号码');
    } else if (!phoneRegex.test(phoneInput.value.trim())) {
      showError('phone', 'phoneError', '请输入有效的11位手机号码');
    } else {
      clearError('phone', 'phoneError');
    }
  });

  emailInput.addEventListener('blur', () => {
    if (emailInput.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        showError('email', 'emailError', '请输入有效的邮箱地址');
      } else {
        clearError('email', 'emailError');
      }
    } else {
      clearError('email', 'emailError'); // email is optional
    }
  });

  dateInput.addEventListener('change', () => {
    if (!dateInput.value) {
      showError('preferredDate', 'dateError', '请选择期望的就诊日期');
    } else {
      clearError('preferredDate', 'dateError');
    }
  });

  serviceSelect.addEventListener('change', () => {
    if (!serviceSelect.value) {
      showError('serviceType', 'serviceError', '请选择服务类型');
    } else {
      clearError('serviceType', 'serviceError');
    }
  });

  // ==========================================
  // FORM SUBMISSION
  // ==========================================
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearAllErrors();

    let isValid = true;

    // Validate pet name
    if (!petNameInput.value.trim()) {
      showError('petName', 'petNameError', '请输入宠物名字');
      isValid = false;
    }

    // Validate pet type
    if (!petTypeSelect.value) {
      showError('petType', 'petTypeError', '请选择宠物类型');
      isValid = false;
    }

    // Validate owner name
    if (!ownerNameInput.value.trim()) {
      showError('ownerName', 'ownerNameError', '请输入您的姓名');
      isValid = false;
    }

    // Validate phone
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneInput.value.trim()) {
      showError('phone', 'phoneError', '请输入手机号码');
      isValid = false;
    } else if (!phoneRegex.test(phoneInput.value.trim())) {
      showError('phone', 'phoneError', '请输入有效的11位手机号码');
      isValid = false;
    }

    // Validate email (optional, but validate format if provided)
    if (emailInput.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        showError('email', 'emailError', '请输入有效的邮箱地址');
        isValid = false;
      }
    }

    // Validate date
    if (!dateInput.value) {
      showError('preferredDate', 'dateError', '请选择期望的就诊日期');
      isValid = false;
    }

    // Validate service type
    if (!serviceSelect.value) {
      showError('serviceType', 'serviceError', '请选择服务类型');
      isValid = false;
    }

    if (!isValid) {
      // Scroll to the first error
      const firstError = document.querySelector('.form-error.visible');
      if (firstError) {
        firstError.closest('.form-group')?.querySelector('input, select, textarea')?.focus();
      }
      return;
    }

    // Collect form data
    const formData = {
      petName: petNameInput.value.trim(),
      petType: petTypeSelect.value,
      ownerName: ownerNameInput.value.trim(),
      phone: phoneInput.value.trim(),
      email: emailInput.value.trim() || '(未填写)',
      preferredDate: dateInput.value,
      serviceType: serviceSelect.value,
      message: document.getElementById('message').value.trim() || '(未填写)',
      submittedAt: new Date().toLocaleString('zh-CN')
    };

    // Log to console (since there's no backend)
    console.log('📋 预约提交数据:', formData);

    // Show success modal
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Reset form
    bookingForm.reset();
    clearAllErrors();
  });

  // ==========================================
  // SUCCESS MODAL
  // ==========================================
  function closeSuccessModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeModalBtn.addEventListener('click', closeSuccessModal);

  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      closeSuccessModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal.classList.contains('active')) {
      closeSuccessModal();
    }
  });

  // ==========================================
  // SMOOTH SCROLL FOR ALL ANCHOR LINKS
  // (handled by CSS scroll-behavior, but this adds offset for fixed header)
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return; // skip logo/home

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // INITIALIZATION LOG
  // ==========================================
  console.log('🐾 爱心宠物医院网站已就绪');
  console.log('💚 用心守护每一个毛孩子的健康');
});
