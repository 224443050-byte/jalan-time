document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navHeight = document.querySelector('.nav').offsetHeight;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });

    const links = document.querySelector('.nav__links');
    if (links.style.display === 'flex' && window.innerWidth <= 768) {
      links.style.display = 'none';
    }
  });
});

const sections = document.querySelectorAll('section[id], header[id], footer[id]');
const navLinks = document.querySelectorAll('.nav__links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const navHeight = document.querySelector('.nav').offsetHeight;
    if (window.scrollY >= sec.offsetTop - navHeight - 40) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(a => {
    a.classList.remove('nav__link--active');
    if (a.getAttribute('href') === `#${current}`) {
      a.classList.add('nav__link--active');
    }
  });
});

const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.style.boxShadow = '0 4px 30px rgba(26, 22, 18, 0.08)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const links = document.querySelector('.nav__links');
  const cta = document.querySelector('.nav__cta');
  if (links.style.display === 'flex') {
    links.style.display = 'none';
    if (cta) cta.style.display = 'none';
  } else {
    links.style.cssText = 'display:flex; flex-direction:column; position:absolute; top:100%; left:0; right:0; background: rgba(245,240,232,0.97); padding: 1.5rem 5%; gap:1.5rem; backdrop-filter:blur(12px); border-bottom: 1px solid rgba(139,111,71,0.15);';
    if (cta) cta.style.display = 'block';
  }
});

const revealEls = document.querySelectorAll('.dest-card, .story-card, .step, .stats__item, .how__visual');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = entry.target.style.transform.replace('translateY(30px)', 'translateY(0)');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity 0.6s ${i * 0.08}s ease, transform 0.6s ${i * 0.08}s ease`;
  revealObserver.observe(el);
});

const ctaBtn = document.querySelector('.cta-banner__form button');
const ctaInput = document.querySelector('.cta-banner__form input');

if (ctaBtn && ctaInput) {
  ctaBtn.addEventListener('click', () => {
    const email = ctaInput.value.trim();
    if (!email || !email.includes('@')) {
      ctaInput.style.borderColor = '#c96a3a';
      ctaInput.placeholder = 'Please enter a valid email';
      return;
    }
    ctaBtn.textContent = '✓ You\'re in!';
    ctaBtn.style.background = '#2d4a3e';
    ctaBtn.style.color = '#f5f0e8';
    ctaInput.value = '';
    ctaInput.placeholder = 'Enter your email...';
    ctaInput.style.borderColor = '';
    setTimeout(() => {
      ctaBtn.textContent = 'Get Started';
      ctaBtn.style.background = '';
      ctaBtn.style.color = '';
    }, 3000);
  });
}

window.addEventListener('mousemove', (e) => {
  const { innerWidth, innerHeight } = window;
  const x = (e.clientX / innerWidth - 0.5) * 30;
  const y = (e.clientY / innerHeight - 0.5) * 20;

  const c1 = document.querySelector('.hero__circle--1');
  const c2 = document.querySelector('.hero__circle--2');
  if (c1) c1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
  if (c2) c2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
});

console.log('🌍 Wanderlust loaded. Adventure awaits.');


const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const btn = item.querySelector(".faq-question");

  btn.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});