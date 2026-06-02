const lines = [
  { text: '$ alejandro --info', cls: 'cmd' },
  { text: '' },
  { text: '  name:     Alejandro Castillo', cls: 'val' },
  { text: '  role:     Full Stack Developer', cls: 'val' },
  { text: '  focus:    data-driven web apps', cls: 'val' },
  { text: '  status:   open to opportunities ✓', cls: 'val' },
  { text: '' },
  { text: '$ skills --top', cls: 'cmd' },
  { text: '' },
  { text: '  [ React, Node.js, Python, SQL ]', cls: 'comment' },
  { text: '  [ Docker, AWS, TypeScript ]', cls: 'comment' },
  { text: '' },
  { text: '$ _', cls: 'cmd t-cursor' },
];

const body = document.getElementById('terminal-body');
let i = 0;

function typeLine() {
  if (i >= lines.length) return;
  const line = lines[i];
  const span = document.createElement('span');
  span.className = 't-line' + (line.cls ? ' ' + line.cls : '');
  span.textContent = line.text;
  body.appendChild(span);
  body.appendChild(document.createTextNode('\n'));
  i++;
  setTimeout(typeLine, i === 1 ? 0 : 80);
}

window.addEventListener('DOMContentLoaded', () => setTimeout(typeLine, 600));

// smooth active nav highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul li a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + e.target.id
          ? 'var(--green)'
          : 'var(--muted)';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// "No thanks" dodge button
const noBtn = document.getElementById('hire-no');
let isDodging = false;

document.querySelector('.hire-yes').addEventListener('click', () => {
  isDodging = false;
  noBtn.classList.remove('floating');
  noBtn.style.cssText = '';
});

noBtn.addEventListener('mouseenter', () => {
  if (isDodging) return;
  isDodging = true;

  const rect = noBtn.getBoundingClientRect();
  noBtn.style.width  = rect.width  + 'px';
  noBtn.style.height = rect.height + 'px';
  noBtn.style.left   = rect.left   + 'px';
  noBtn.style.top    = rect.top    + 'px';  // fixed positioning: viewport coords only
  noBtn.classList.add('floating');
});

document.addEventListener('mousemove', e => {
  if (!isDodging) return;

  const triggerRadius = 100;
  const fleeDist = 90;
  const pad = 10;

  const rect = noBtn.getBoundingClientRect();
  const btnCx = rect.left + rect.width  / 2;
  const btnCy = rect.top  + rect.height / 2;

  const dx   = e.clientX - btnCx;
  const dy   = e.clientY - btnCy;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist > triggerRadius) return;

  const angle = Math.atan2(dy, dx);
  let newLeft = parseFloat(noBtn.style.left) - Math.cos(angle) * fleeDist;
  let newTop  = parseFloat(noBtn.style.top)  - Math.sin(angle) * fleeDist;

  newLeft = Math.max(pad, Math.min(window.innerWidth  - rect.width  - pad, newLeft));
  newTop  = Math.max(pad, Math.min(window.innerHeight - rect.height - pad, newTop));

  noBtn.style.left = newLeft + 'px';
  noBtn.style.top  = newTop  + 'px';
});
