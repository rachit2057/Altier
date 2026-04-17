/* ============================================================
   SLDS 2 Brand Builder — main.js
   Companion to index.html
   ============================================================ */

/* ── Hamburger / mobile menu ──────────────────────────────── */
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu   = document.getElementById('mobile-menu');
let menuOpen = false;

hamburgerBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
});

document.querySelectorAll('.mobile-menu-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
  });
});

window.addEventListener('scroll', () => {
  if (menuOpen) {
    menuOpen = false;
    mobileMenu.classList.remove('open');
  }
}, { passive: true });

/* ── Style chips (multi-select toggle) ───────────────────── */
document.querySelectorAll('.style-chip').forEach(chip => {
  chip.addEventListener('click', () => chip.classList.toggle('selected'));
});

/* ── Suggestion chips → fill refine input ────────────────── */
document.querySelectorAll('.suggest-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const input = document.getElementById('refine-input');
    input.value = chip.textContent.trim();
    input.focus();
  });
});

/* ── Chat / AI refinement ─────────────────────────────────── */
const sendBtn     = document.getElementById('send-btn');
const refineInput = document.getElementById('refine-input');
const chatHistory = document.getElementById('chat-history');

const aiReplies = [
  "Done — border radius tightened to 1px, section spacing scaled up 20%. How does that feel?",
  "Updated toward warmer earth tones. Terracotta is now more prominent in the CTA area.",
  "Gallery section added after the hero — 2-column asymmetric layout, no overflow.",
  "Header condensed to 48px with reduced padding. Logotype sits flush to the registration grid.",
  "Palette darkened. Primary surface shifted to #1A1714 — still reads clearly against the vellum.",
];
let replyIdx = 0;

/**
 * Appends a chat bubble to #chat-history.
 * @param {string}  text   - Message content
 * @param {boolean} isUser - true → right-aligned user bubble, false → AI bubble
 */
function addMsg(text, isUser) {
  const d = document.createElement('div');
  d.className = 'flex gap-3 ' + (isUser ? 'justify-end' : 'justify-start');

  d.innerHTML = isUser
    ? `<div class="bg-on-background text-white text-xs px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-xs">${text}</div>`
    : `<div class="w-7 h-7 rounded-full bg-primary shrink-0 flex items-center justify-center mt-0.5">
         <span class="material-symbols-outlined text-white text-xs">auto_awesome</span>
       </div>
       <div class="bg-surface-container-lowest border border-outline-variant/20 text-xs px-4 py-2.5 rounded-2xl rounded-tl-sm max-w-xs text-on-secondary-container">
         ${text}
       </div>`;

  chatHistory.appendChild(d);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

/** Reads the input, sends a user message, then fakes an AI reply after 850 ms. */
function sendMessage() {
  const text = refineInput.value.trim();
  if (!text) return;

  addMsg(text, true);
  refineInput.value = '';

  setTimeout(() => {
    addMsg(aiReplies[replyIdx++ % aiReplies.length], false);
  }, 850);
}

sendBtn.addEventListener('click', sendMessage);
refineInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});

/* ── Section scroll tracker (progress dots + bottom nav) ─── */
const sectionIds   = ['section-1', 'section-2', 'section-3', 'section-4'];
const progressDots = document.querySelectorAll('.progress-dot');
const navBtns      = document.querySelectorAll('.nav-btn');

/**
 * Marks the dot and nav button at position `idx` as active;
 * clears all others.
 * @param {number} idx - Zero-based section index
 */
function setActive(idx) {
  progressDots.forEach((d, i) => d.classList.toggle('active', i === idx));
  navBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
}

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const i = sectionIds.indexOf(e.target.id);
      if (i !== -1) setActive(i);
    }
  });
}, { threshold: 0.45 });

sectionIds.forEach(id => {
  const el = document.getElementById(id);
  if (el) obs.observe(el);
});

/* ── Analyse button: smooth-scroll to section 2 ─────────── */
document.getElementById('analyze-btn').addEventListener('click', e => {
  e.preventDefault();
  document.getElementById('section-2').scrollIntoView({ behavior: 'smooth' });
});
