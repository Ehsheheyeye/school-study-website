document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}
menuButton?.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navigation?.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation?.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});

const launchDialog = document.querySelector('#launch-dialog');
document.querySelectorAll('[data-launch]').forEach(button => {
  button.addEventListener('click', () => {
    if (typeof launchDialog?.showModal === 'function') launchDialog.showModal();
    else window.location.href = 'contact.html';
  });
});
document.querySelector('[data-close-dialog]')?.addEventListener('click', () => launchDialog.close());
launchDialog?.addEventListener('click', event => {
  if (event.target !== launchDialog) return;
  const r = launchDialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) launchDialog.close();
});

const examples = {
  en: { subject: 'Mathematics · Sample question', question: 'Solve the equation: 2x + 6 = 14', answer: '<strong>Let’s work it out, one step at a time.</strong><p>Subtract 6 from both sides: 2x = 8.</p><p>Divide both sides by 2: <strong>x = 4.</strong></p>', show: 'Show the answer', hide: 'Hide the answer', note: 'Illustrative example. Always check answers with your textbook.' },
  mr: { subject: 'गणित · नमुना प्रश्न', question: 'समीकरण सोडवा: 2x + 6 = 14', answer: '<strong>चला, टप्प्याटप्प्याने सोडवूया.</strong><p>दोन्ही बाजूंमधून 6 वजा करा: 2x = 8.</p><p>दोन्ही बाजूंना 2 ने भागा: <strong>x = 4.</strong></p>', show: 'उत्तर पाहा', hide: 'उत्तर लपवा', note: 'हा नमुना आहे. उत्तरे नेहमी तुमच्या पाठ्यपुस्तकाशी पडताळा.' }
};
let sampleLanguage = 'en';
const sampleAnswer = document.querySelector('#sample-answer');
const answerButton = document.querySelector('#answer-button');
function renderExample() {
  const copy = examples[sampleLanguage];
  document.querySelector('#sample-subject').textContent = copy.subject;
  document.querySelector('#sample-question').textContent = copy.question;
  sampleAnswer.innerHTML = copy.answer;
  answerButton.textContent = sampleAnswer.hidden ? copy.show : copy.hide;
  document.querySelector('#sample-note').textContent = copy.note;
  document.querySelector('#sample-content').lang = sampleLanguage;
  document.querySelector('.study-bottom').lang = sampleLanguage;
}
document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => {
    sampleLanguage = button.dataset.language;
    document.querySelectorAll('[data-language]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    renderExample();
  });
});
answerButton?.addEventListener('click', () => {
  sampleAnswer.hidden = !sampleAnswer.hidden;
  answerButton.setAttribute('aria-expanded', String(!sampleAnswer.hidden));
  renderExample();
});
const classSelect = document.querySelector('#class-select');
classSelect?.addEventListener('change', () => {
  document.querySelectorAll('[data-class]').forEach(label => { label.textContent = `Class ${classSelect.value}`; });
  document.querySelector('#class-announcement').textContent = `Prices shown for Class ${classSelect.value}. Premium covers all subjects in this class.`;
});

const progress = document.querySelector('.reading-progress');
const backTop = document.querySelector('.back-top');
let scrollPending = false;
function updateScroll() {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = `${height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0}%`;
  if (backTop) backTop.hidden = window.scrollY < 550;
  scrollPending = false;
}
window.addEventListener('scroll', () => {
  if (!scrollPending) { window.requestAnimationFrame(updateScroll); scrollPending = true; }
}, { passive: true });
window.addEventListener('resize', updateScroll);
backTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  document.querySelector('.brand')?.focus({ preventScroll: true });
});
updateScroll();
if ('IntersectionObserver' in window) {
  const links = Array.from(document.querySelectorAll('.toc a'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          const current = link.hash === `#${entry.target.id}`;
          link.classList.toggle('active', current);
          if (current) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-110px 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('.legal-content section[id]').forEach(section => observer.observe(section));
}
