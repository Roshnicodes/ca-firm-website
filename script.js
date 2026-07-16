document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();
  document.getElementById('year').textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(item => observer.observe(item));

  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const heroPortrait = document.querySelector('.hero-portrait');
  let ticking = false;
  const updateScrollEffects = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header.classList.toggle('scrolled', y > 90);
    if (heroPortrait && window.innerWidth > 900 && y < window.innerHeight) {
      heroPortrait.style.backgroundPosition = `center calc(50% + ${y * 0.08}px)`;
    }
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateScrollEffects); ticking = true; }
  }, { passive: true });
  updateScrollEffects();

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix || '';
      const started = performance.now();
      const duration = 1400;
      const animate = now => {
        const progressValue = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progressValue, 3);
        element.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progressValue < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      counterObserver.unobserve(element);
    });
  }, { threshold: 0.7 });
  document.querySelectorAll('[data-count]').forEach(counter => counterObserver.observe(counter));

  const glow = document.querySelector('.cursor-glow');
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', event => {
      glow.style.transform = `translate(${event.clientX - 210}px, ${event.clientY - 210}px)`;
    }, { passive: true });
  }

  const modal = document.getElementById('login-modal');
  const phoneStep = document.getElementById('phone-step');
  const otpStep = document.getElementById('otp-step');
  const successStep = document.getElementById('success-step');
  const phone = document.getElementById('phone');
  const otp = document.getElementById('otp');
  const resetLogin = () => {
    phoneStep.hidden = false; otpStep.hidden = true; successStep.hidden = true;
    phone.value = ''; otp.value = '';
    document.getElementById('phone-error').textContent = '';
    document.getElementById('otp-error').textContent = '';
  };
  const openLogin = () => {
    resetLogin(); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; setTimeout(() => phone.focus(), 100);
  };
  const closeLogin = () => {
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-open-login]').forEach(button => button.addEventListener('click', openLogin));
  document.querySelector('[data-close-login]').addEventListener('click', closeLogin);
  modal.addEventListener('click', event => { if (event.target === modal) closeLogin(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLogin(); });
  phone.addEventListener('input', () => { phone.value = phone.value.replace(/\D/g, ''); });
  otp.addEventListener('input', () => { otp.value = otp.value.replace(/\D/g, ''); });
  phoneStep.addEventListener('submit', event => {
    event.preventDefault();
    if (!/^\d{10}$/.test(phone.value)) {
      document.getElementById('phone-error').textContent = 'Please enter a valid 10-digit mobile number.'; return;
    }
    document.getElementById('phone-error').textContent = '';
    document.getElementById('otp-message').textContent = `OTP sent to +91 ${phone.value.slice(0, 2)}XXXXXX${phone.value.slice(-2)}`;
    phoneStep.hidden = true; otpStep.hidden = false; otp.focus();
  });
  otpStep.addEventListener('submit', event => {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp.value)) {
      document.getElementById('otp-error').textContent = 'Please enter all 6 digits.'; return;
    }
    otpStep.hidden = true; successStep.hidden = false;
  });
  document.getElementById('change-number').addEventListener('click', () => {
    otpStep.hidden = true; phoneStep.hidden = false; otp.value = ''; phone.focus();
  });
});
