/* =========================================================
   PORTFOLIO ENGINE
   Everything on this page is rendered from content.json.
   Edit that file whenever you have an update — no code changes needed.
   ========================================================= */

const ICONS = {
  github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.71 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.8 1.19 1.83 1.19 3.09 0 4.44-2.7 5.42-5.27 5.7.42.36.78 1.07.78 2.17 0 1.56-.01 2.82-.01 3.2 0 .31.2.67.8.56A10.98 10.98 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z"/></svg>`,
  leetcode: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2.5 6.7 9.6a2.7 2.7 0 0 0 0 3.7l4.9 5.1a2.6 2.6 0 0 0 3.8 0l2.1-2.2a1.2 1.2 0 0 0-1.7-1.7l-2.1 2.2a.2.2 0 0 1-.3 0L8.5 11.4a.3.3 0 0 1 0-.4l6.8-7.1a1.2 1.2 0 1 0-1.8-1.6ZM10 15.2h9.3a1.2 1.2 0 1 0 0-2.4H10a1.2 1.2 0 1 0 0 2.4Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 5h20v14H2V5Zm2 2v.4l8 5.6 8-5.6V7H4Zm16 2.4-7.4 5.2a1 1 0 0 1-1.2 0L4 9.4V17h16V9.4Z"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg>`
};

let CONTENT = null;

async function loadContent(){
  const res = await fetch('content.json', { cache: 'no-store' });
  CONTENT = await res.json();
  render();
}

function render(){
  renderMeta();
  renderNavSocials();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderAchievements();
  renderCertifications();
  renderContact();
  renderFooter();
  initInteractions();
}

/* ---------- META / NAV ---------- */
function renderMeta(){
  document.title = `${CONTENT.meta.name} — Portfolio`;
  document.getElementById('nav-logo').textContent =
    CONTENT.meta.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
  document.getElementById('photo-initials').textContent =
    CONTENT.meta.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
  document.getElementById('about-photo').src = CONTENT.meta.profileImage;
}

function socialButton(kind, url){
  if(!url) return '';
  return `<a class="social-btn" href="${url}" target="_blank" rel="noopener" aria-label="${kind}">${ICONS[kind]}</a>`;
}

function renderNavSocials(){
  const s = CONTENT.meta.social;
  const html = socialButton('github', s.github) + socialButton('linkedin', s.linkedin) + socialButton('leetcode', s.leetcode);
  document.getElementById('nav-socials').innerHTML = html;
  document.getElementById('footer-socials').innerHTML = html;
}

/* ---------- HERO ---------- */
function renderHero(){
  const h = CONTENT.hero;
  document.getElementById('hero-eyebrow').textContent = h.eyebrow;
  document.getElementById('hero-headline').textContent = h.headline;
  document.getElementById('hero-subhead').textContent = h.subhead;

  const p = document.getElementById('hero-cta-primary');
  p.textContent = h.ctaPrimary.label;
  p.href = h.ctaPrimary.href;

  const s = document.getElementById('hero-cta-secondary');
  s.textContent = h.ctaSecondary.label;
  s.href = h.ctaSecondary.href;

  buildPipelineSVG(h.pipeline);
}

function buildPipelineSVG(stages){
  const svg = document.getElementById('pipeline-svg');
  const W = 640, H = 360;
  const n = stages.length;
  const cols = 2;
  const rows = Math.ceil(n / cols);
  const boxW = 240, boxH = 56;
  const marginX = 60, marginY = 40;
  const gapY = (H - marginY * 2 - boxH) / Math.max(rows - 1, 1);

  let positions = [];
  for(let i = 0; i < n; i++){
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = col === 0 ? marginX - 20 : W - marginX - boxW + 20;
    const y = marginY + row * gapY;
    positions.push({ x, y });
  }

  let defs = `<defs>
    <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>`;

  let lines = '';
  for(let i = 0; i < n - 1; i++){
    const a = positions[i], b = positions[i+1];
    const ax = a.x + boxW/2, ay = a.y + boxH/2;
    const bx = b.x + boxW/2, by = b.y + boxH/2;
    const midY = (ay + by) / 2;
    lines += `<path class="pipe-line" id="pipe-line-${i}" d="M${ax},${ay} C${ax},${midY} ${bx},${midY} ${bx},${by}"/>`;
  }

  let nodes = '';
  positions.forEach((pos, i) => {
    nodes += `
    <g class="pipe-node" id="pipe-node-${i}">
      <rect class="pipe-node-box" x="${pos.x}" y="${pos.y}" width="${boxW}" height="${boxH}" rx="10"/>
      <rect class="pipe-node-glow" x="${pos.x}" y="${pos.y}" width="${boxW}" height="${boxH}" rx="10" filter="url(#glow)"/>
      <text class="pipe-node-index" x="${pos.x + 16}" y="${pos.y + 20}">0${i+1}</text>
      <text class="pipe-node-label" x="${pos.x + 16}" y="${pos.y + 38}">${escapeHTML(stages[i])}</text>
    </g>`;
  });

  svg.innerHTML = defs + lines + nodes;

  animatePipeline(positions.length);
}

function animatePipeline(n){
  let i = 0;
  function step(){
    document.querySelectorAll('.pipe-node.active').forEach(el => el.classList.remove('active'));
    const node = document.getElementById(`pipe-node-${i % n}`);
    if(node){
      void node.offsetWidth; // restart animation
      node.classList.add('active');
    }
    animatePacket(i % n);
    i++;
    setTimeout(step, 1400);
  }
  step();
}

function animatePacket(index){
  const line = document.getElementById(`pipe-line-${index}`);
  if(!line) return;
  const len = line.getTotalLength();
  const packet = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  packet.setAttribute('r', 4);
  packet.classList.add('pipe-packet');
  line.parentElement.appendChild(packet);

  const duration = 900;
  const start = performance.now();
  function frame(now){
    const t = Math.min((now - start) / duration, 1);
    const point = line.getPointAtLength(t * len);
    packet.setAttribute('cx', point.x);
    packet.setAttribute('cy', point.y);
    if(t < 1) requestAnimationFrame(frame);
    else packet.remove();
  }
  requestAnimationFrame(frame);
}

/* ---------- ABOUT ---------- */
function renderAbout(){
  const a = CONTENT.about;
  document.getElementById('about-heading').textContent = a.heading;
  document.getElementById('about-paragraphs').innerHTML =
    a.paragraphs.map(p => `<p>${escapeHTML(p)}</p>`).join('');

  const eduWrap = document.getElementById('education-list');
  a.education.forEach(edu => {
    eduWrap.insertAdjacentHTML('beforeend', `
      <div class="edu-item">
        <div class="edu-degree">${escapeHTML(edu.degree)}</div>
        <div class="edu-meta">${escapeHTML(edu.institution)} · ${escapeHTML(edu.period)}</div>
        <div class="edu-meta">${escapeHTML(edu.detail)}</div>
      </div>`);
  });
}

/* ---------- SKILLS ---------- */
function renderSkills(){
  const s = CONTENT.skills;
  document.getElementById('skills-heading').textContent = s.heading;
  const grid = document.getElementById('skills-grid');
  grid.innerHTML = s.groups.map(g => `
    <div class="skill-group reveal-item">
      <div class="skill-group-label">${escapeHTML(g.label)}</div>
      <div class="skill-tags">
        ${g.items.map(item => `<span class="skill-tag">${escapeHTML(item)}</span>`).join('')}
      </div>
    </div>`).join('');
}

/* ---------- PROJECTS ---------- */
function renderProjects(){
  const p = CONTENT.projects;
  document.getElementById('projects-heading').textContent = p.heading;
  const list = document.getElementById('projects-list');
  list.innerHTML = p.items.map((proj, i) => `
    <div class="project-card reveal-item">
      <div class="project-top">
        <div>
          <span class="project-index">Project 0${i+1}</span>
          <h3 class="project-title">${escapeHTML(proj.title)}</h3>
          ${proj.period ? `<span class="project-period">${escapeHTML(proj.period)}</span>` : ''}
        </div>
        <div class="project-links">
          ${proj.github ? `<a class="project-link" href="${proj.github}" target="_blank" rel="noopener">GitHub →</a>` : ''}
          ${proj.demo ? `<a class="project-link" href="${proj.demo}" target="_blank" rel="noopener">Live Demo →</a>` : ''}
        </div>
      </div>
      <p class="project-desc">${escapeHTML(proj.description)}</p>
      <div class="project-tags">
        ${proj.tags.map(t => `<span class="skill-tag">${escapeHTML(t)}</span>`).join('')}
      </div>
      <ul class="project-highlights">
        ${proj.highlights.map(h => `<li>${escapeHTML(h)}</li>`).join('')}
      </ul>
    </div>`).join('');
}

/* ---------- ACHIEVEMENTS ---------- */
function renderAchievements(){
  const a = CONTENT.achievements;
  document.getElementById('achievements-heading').textContent = a.heading;
  const list = document.getElementById('achievements-list');
  list.innerHTML = a.items.map((text, i) => `
    <div class="achievement-item reveal-item">
      <span class="achievement-index">0${i+1}</span>
      <span class="achievement-text">${escapeHTML(text)}</span>
    </div>`).join('');
}

/* ---------- CERTIFICATIONS ---------- */
function renderCertifications(){
  const c = CONTENT.certifications;
  document.getElementById('certifications-heading').textContent = c.heading;
  const grid = document.getElementById('certifications-grid');
  grid.innerHTML = c.items.map(cert => `
    <div class="cert-card reveal-item">
      <div class="cert-title">${escapeHTML(cert.title)}</div>
      <div class="cert-issuer">${escapeHTML(cert.issuer)}</div>
      <div class="cert-detail">${escapeHTML(cert.detail)}</div>
      ${cert.file ? `<a class="project-link" style="margin-top:14px;display:inline-block" href="${cert.file}" target="_blank" rel="noopener">View Certificate →</a>` : ''}
    </div>`).join('');
}

/* ---------- CONTACT ---------- */
function renderContact(){
  const c = CONTENT.contact;
  document.getElementById('contact-heading').textContent = c.heading;
  document.getElementById('contact-subhead').textContent = c.subhead;

  const direct = document.getElementById('contact-direct-list');
  let rows = '';
  if(CONTENT.meta.email) rows += `<div class="contact-direct-item"><span>Email</span><span>${escapeHTML(CONTENT.meta.email)}</span></div>`;
  if(CONTENT.meta.phone) rows += `<div class="contact-direct-item"><span>Phone</span><span>${escapeHTML(CONTENT.meta.phone)}</span></div>`;
  if(CONTENT.meta.location) rows += `<div class="contact-direct-item"><span>Location</span><span>${escapeHTML(CONTENT.meta.location)}</span></div>`;
  direct.innerHTML = rows;

  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value;
    const email = document.getElementById('cf-email').value;
    const message = document.getElementById('cf-message').value;
    const to = CONTENT.meta.email || '';
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

/* ---------- FOOTER ---------- */
function renderFooter(){
  document.getElementById('footer-name').textContent = `© ${new Date().getFullYear()} ${CONTENT.meta.name}`;
}

/* ---------- INTERACTIONS (nav scroll-spy, mobile toggle, reveal) ---------- */
function initInteractions(){
  // mobile nav toggle
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  // reveal on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));

  // scroll-spy nav
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
        if(active) active.classList.add('active');
      }
    });
  }, { threshold: 0.5 });
  sections.forEach(s => spy.observe(s));
}

/* ---------- UTIL ---------- */
function escapeHTML(str){
  if(!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

loadContent();
