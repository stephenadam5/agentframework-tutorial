/* TUTORIALS array is loaded from tutorials.js */

/* ============================================
   STATE MANAGEMENT (localStorage)
   ============================================ */
const STATE_KEY = 'agentfw-progress';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return { version: 1, tutorials: {} };
}

function saveProgress(state) {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function getTutorialProgress(tutorialId) {
  const state = loadProgress();
  const t = state.tutorials[tutorialId];
  const tutorial = TUTORIALS.find(x => x.id === tutorialId);
  const totalSteps = tutorial ? tutorial.steps.length : 1;
  if (!t) return { percent: 0, completedSteps: [], lastStep: 0 };
  return {
    percent: Math.round((t.completedSteps.length / totalSteps) * 100),
    completedSteps: t.completedSteps,
    lastStep: t.lastStep,
  };
}

function markStepRun(tutorialId, stepIndex) {
  const state = loadProgress();
  if (!state.tutorials[tutorialId]) {
    state.tutorials[tutorialId] = { completedSteps: [], lastStep: 0 };
  }
  const t = state.tutorials[tutorialId];
  if (!t.completedSteps.includes(stepIndex)) {
    t.completedSteps.push(stepIndex);
  }
  t.lastStep = stepIndex;
  saveProgress(state);
}

/* ============================================
   ROUTER (hash-based)
   ============================================ */
let currentView = 'hub';
let currentTutorial = null;
let currentStepIndex = 0;

function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

function handleRoute() {
  const hash = (window.location.hash || '#/').replace('#/', '');
  const parts = hash.split('/');

  if (parts[0] === 'tutorial' && parts[1]) {
    const tutorial = TUTORIALS.find(t => t.id === parts[1]);
    if (tutorial) {
      showTutorial(tutorial, parseInt(parts[2]) || 0);
      return;
    }
  }
  showHub();
}

/* ============================================
   HUB VIEW
   ============================================ */
function showHub() {
  currentView = 'hub';
  currentTutorial = null;
  document.getElementById('hubView').style.display = '';
  document.getElementById('tutorialView').style.display = 'none';
  renderHubNav();
  renderHub();

  window.scrollTo(0, 0);
  initRevealObserver();
}

function renderHubNav() {
  const center = document.getElementById('navCenter');
  const right = document.getElementById('navRight');
  center.innerHTML = '';
  right.innerHTML = '';
}

function renderHub() {
  const grids = {
    beginner: document.getElementById('gridBeginner'),
    intermediate: document.getElementById('gridIntermediate'),
    advanced: document.getElementById('gridAdvanced'),
  };
  Object.values(grids).forEach(g => { if (g) g.innerHTML = ''; });

  TUTORIALS.forEach(tutorial => {
    const grid = grids[tutorial.difficulty];
    if (!grid) return;
    grid.appendChild(createTutorialCard(tutorial));
  });
}

function createTutorialCard(tutorial) {
  const progress = getTutorialProgress(tutorial.id);
  const card = document.createElement('a');
  card.className = 'tutorial-card';
  card.href = '#/tutorial/' + tutorial.id;
  if (progress.percent === 100) card.classList.add('completed');
  else if (progress.percent > 0) card.classList.add('in-progress');

  card.innerHTML = `
    <div class="card-header">
      <span class="card-icon">${tutorial.icon}</span>
      <div class="card-meta">
        <span class="difficulty-badge ${tutorial.difficulty}">${tutorial.difficulty}</span>
        <span class="card-time">${tutorial.estimatedMinutes} min</span>
      </div>
    </div>
    <div class="card-number">${String(tutorial.number).padStart(2, '0')}</div>
    <h3 class="card-title">${tutorial.title}</h3>
    <p class="card-description">${tutorial.description}</p>
    <div class="card-tags">
      ${tutorial.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
    </div>
    <div class="card-progress-bar">
      <div class="card-progress-fill" style="width:${progress.percent}%"></div>
    </div>
    <div class="card-footer">
      <span class="card-progress-text">${
        progress.percent === 0 ? 'Not started' :
        progress.percent === 100 ? 'Completed' :
        progress.percent + '% complete'
      }</span>
      <span class="card-action">${
        progress.percent === 0 ? 'Start →' :
        progress.percent === 100 ? 'Review →' :
        'Continue →'
      }</span>
    </div>
  `;
  return card;
}

function renderOverallProgress() {
  const container = document.getElementById('hubOverallProgress');
  if (!container) return;
  const totalSteps = TUTORIALS.reduce((s, t) => s + t.steps.length, 0);
  const completedSteps = TUTORIALS.reduce((s, t) => {
    return s + getTutorialProgress(t.id).completedSteps.length;
  }, 0);
  const pct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
  const done = TUTORIALS.filter(t => getTutorialProgress(t.id).percent === 100).length;

  container.innerHTML = `
    <div class="overall-stats">
      <div class="overall-stat">
        <span class="overall-stat-number">${done}</span>
        <span class="overall-stat-label">of ${TUTORIALS.length} tutorials</span>
      </div>
      <div class="overall-stat">
        <span class="overall-stat-number">${completedSteps}</span>
        <span class="overall-stat-label">of ${totalSteps} steps run</span>
      </div>
    </div>
    <div class="overall-bar">
      <div class="overall-bar-fill" style="width:${pct}%"></div>
    </div>
  `;
}

/* ============================================
   TUTORIAL VIEW
   ============================================ */
function showTutorial(tutorial, scrollToStep) {
  currentView = 'tutorial';
  currentTutorial = tutorial;
  currentStepIndex = scrollToStep || 0;

  document.getElementById('hubView').style.display = 'none';
  document.getElementById('tutorialView').style.display = '';

  renderTutorialNav(tutorial);
  renderTutorialHero(tutorial);
  renderTutorialSteps(tutorial);
  renderTutorialConclusion(tutorial);

  requestAnimationFrame(() => {
    if (scrollToStep > 0) {
      const el = document.getElementById('tstep-' + scrollToStep);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
    initRevealObserver();
    initTutorialScroll(tutorial);
  });
}

function renderTutorialNav(tutorial) {
  const center = document.getElementById('navCenter');
  const right = document.getElementById('navRight');

  center.innerHTML = `
    <div class="nav-breadcrumb">
      <a href="#/" class="nav-back-hub">← All Tutorials</a>
      <span class="nav-sep">/</span>
      <span class="nav-tutorial-name breadcrumb-title">${tutorial.title}</span>
    </div>
    <div class="nav-steps nav-step-tabs" id="navSteps">
      ${tutorial.steps.map((s, i) => `
        <a href="#/tutorial/${tutorial.id}/${i}" class="nav-step${i === 0 ? ' active' : ''}" data-step="${i}">
          Step ${i + 1}
        </a>
      `).join('')}
    </div>
  `;

  right.innerHTML = `
    <a href="#/" class="btn btn-secondary btn-sm">Hub</a>
  `;
}

function renderTutorialHero(tutorial) {
  const hero = document.getElementById('tutorialHero');
  const progress = getTutorialProgress(tutorial.id);

  hero.innerHTML = `
    <div class="tutorial-hero-inner">
      <div class="tutorial-hero-top">
        <div class="tutorial-hero-icon">${tutorial.icon}</div>
        <div class="tutorial-hero-text">
          <h1>${tutorial.title}</h1>
          <p>${tutorial.subtitle}</p>
          <div class="tutorial-hero-meta">
            <span class="difficulty-badge ${tutorial.difficulty}">${tutorial.difficulty}</span>
            <span class="meta-tag">${tutorial.estimatedMinutes} min</span>
            <span class="meta-tag">${tutorial.steps.length} steps</span>
          </div>
        </div>
      </div>
      <div class="tutorial-roadmap" id="tutorialRoadmap">
        ${tutorial.steps.map((s, i) => `
          <div class="roadmap-node${progress.completedSteps.includes(i) ? ' completed' : (i === 0 ? ' active' : '')}">
            <span>${i + 1}</span><label>${s.title}</label>
          </div>
          ${i < tutorial.steps.length - 1 ? `<div class="roadmap-line${progress.completedSteps.includes(i) ? ' completed' : ''}"></div>` : ''}
        `).join('')}
      </div>
    </div>
  `;
}

function renderTutorialSteps(tutorial) {
  const container = document.getElementById('tutorialSteps');
  container.innerHTML = '';

  tutorial.steps.forEach((step, i) => {
    const section = document.createElement('section');
    section.id = 'tstep-' + i;
    section.className = 'step-section' + (i % 2 === 1 ? ' alt' : '');

    const isFirst = i === 0;
    const isLast = i === tutorial.steps.length - 1;
    const terminalId = 'terminal-' + tutorial.id + '-' + i;

    section.innerHTML = `
      <div class="container">
        <div class="step-header reveal">
          <div class="step-badge">Step ${i + 1} of ${tutorial.steps.length}</div>
          <h2>${step.title}</h2>
          <p class="step-subtitle">${step.subtitle}</p>
        </div>
        <div class="tutorial-content reveal">
          <div class="explanation">
            ${step.explanationHtml}
            ${step.calloutsHtml || ''}
          </div>
          <div class="code-and-output">
            <div class="code-block">
              <div class="code-header">
                <span class="code-file">${step.codeFilename}</span>
                <button class="code-run-btn" onclick="runStep('${tutorial.id}',${i})">
                  <span class="play-icon">▶</span> Run
                </button>
              </div>
              <pre><code>${step.codeHtml}</code></pre>
            </div>
            <div class="terminal" id="${terminalId}">
              <div class="terminal-header">
                <div class="terminal-dots"><span></span><span></span><span></span></div>
                <span class="terminal-title">Output</span>
              </div>
              <div class="terminal-body">
                <div class="terminal-placeholder">Click <strong>▶ Run</strong> to execute</div>
              </div>
            </div>
          </div>
          ${step.annotationsHtml || ''}
        </div>
      </div>
    `;
    container.appendChild(section);
  });
}

function renderTutorialConclusion(tutorial) {
  const section = document.getElementById('tutorialConclusion');
  section.style.display = '';

  const nextTutorial = TUTORIALS.find(t => t.number === tutorial.number + 1);
  const progress = getTutorialProgress(tutorial.id);

  section.innerHTML = `
    <div class="container">
      <div class="conclusion-content reveal">
        <h2 class="gradient-text">Tutorial Complete!</h2>
        <p>You've learned <strong>${tutorial.title}</strong> — covering ${tutorial.tags.join(', ')}.</p>
        <div class="recap-grid">
          ${tutorial.steps.map((s, i) => `
            <div class="recap-item${progress.completedSteps.includes(i) ? ' done' : ''}">
              <span>${progress.completedSteps.includes(i) ? '✓' : '○'}</span> ${s.title}
            </div>
          `).join('')}
        </div>
        ${nextTutorial ? `
          <h3>Up Next</h3>
          <a href="#/tutorial/${nextTutorial.id}" class="next-tutorial-card">
            <span class="card-icon">${nextTutorial.icon}</span>
            <div>
              <strong>${nextTutorial.title}</strong>
              <span>${nextTutorial.subtitle}</span>
            </div>
            <span class="card-action">→</span>
          </a>
        ` : `
          <h3>You've completed all tutorials!</h3>
          <div style="margin-top:24px">
            <a href="#/" class="btn btn-primary">Back to Hub</a>
          </div>
        `}
      </div>
    </div>
  `;
}

/* ============================================
   TUTORIAL SCROLL TRACKING
   ============================================ */
function initTutorialScroll(tutorial) {
  const progressBar = document.getElementById('readingProgress');

  window.addEventListener('scroll', function tutorialScrollHandler() {
    if (currentView !== 'tutorial') {
      window.removeEventListener('scroll', tutorialScrollHandler);
      return;
    }

    // Progress bar
    if (progressBar) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (docH > 0 ? Math.min((window.scrollY / docH) * 100, 100) : 0) + '%';
    }

    // Active step
    const scrollPos = window.scrollY + 200;
    let activeIdx = 0;
    tutorial.steps.forEach((_, i) => {
      const el = document.getElementById('tstep-' + i);
      if (el && el.offsetTop <= scrollPos) activeIdx = i;
    });

    document.querySelectorAll('#navSteps .nav-step').forEach((link, i) => {
      link.classList.toggle('active', i === activeIdx);
    });

    // Update roadmap
    const progress = getTutorialProgress(tutorial.id);
    document.querySelectorAll('#tutorialRoadmap .roadmap-node').forEach((node, i) => {
      node.classList.remove('active', 'completed');
      if (progress.completedSteps.includes(i)) node.classList.add('completed');
      else if (i === activeIdx) node.classList.add('active');
    });
  });
}

/* ============================================
   TERMINAL SIMULATION
   ============================================ */
let runningStep = null;

async function runStep(tutorialId, stepIndex) {
  if (runningStep) return;
  runningStep = tutorialId + '-' + stepIndex;

  const tutorial = TUTORIALS.find(t => t.id === tutorialId);
  const step = tutorial?.steps[stepIndex];
  if (!step?.output) { runningStep = null; return; }

  const terminalId = 'terminal-' + tutorialId + '-' + stepIndex;
  const terminal = document.getElementById(terminalId);
  if (!terminal) { runningStep = null; return; }

  const body = terminal.querySelector('.terminal-body');
  const btn = terminal.closest('.code-and-output')?.querySelector('.code-run-btn');

  if (btn) {
    btn.classList.add('running');
    btn.innerHTML = '<span class="play-icon">⟳</span> Running...';
  }

  body.innerHTML = '';
  let currentLine = null;

  for (const item of step.output) {
    await sleep(item.delay || 150);

    if (item.append && currentLine) {
      const span = document.createElement('span');
      span.textContent = item.text;
      if (item.cls) span.className = item.cls;
      currentLine.appendChild(span);
    } else {
      const line = document.createElement('div');
      line.className = 'terminal-line';
      if (item.cls) {
        const span = document.createElement('span');
        span.className = item.cls;
        span.textContent = item.text;
        line.appendChild(span);
      } else {
        line.textContent = item.text;
      }
      body.appendChild(line);
      currentLine = item.noBreak ? line : null;
    }
    body.scrollTop = body.scrollHeight;
  }

  await sleep(200);
  const cursor = document.createElement('div');
  cursor.className = 'terminal-line';
  cursor.innerHTML = '<span class="terminal-cursor"></span>';
  body.appendChild(cursor);
  body.scrollTop = body.scrollHeight;

  if (btn) {
    btn.classList.remove('running');
    btn.innerHTML = '<span class="play-icon">▶</span> Run';
  }

  // Mark progress
  markStepRun(tutorialId, stepIndex);

  // Update roadmap + conclusion
  if (currentTutorial?.id === tutorialId) {
    renderTutorialHero(currentTutorial);
    renderTutorialConclusion(currentTutorial);
  }

  runningStep = null;
}

/* ============================================
   PARTICLES
   ============================================ */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['#6366f1', '#ec4899', '#06b6d4', '#10b981'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDelay = Math.random() * 6 + 's';
    p.style.animationDuration = (4 + Math.random() * 4) + 's';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = (2 + Math.random() * 4) + 'px';
    p.style.height = p.style.width;
    container.appendChild(p);
  }
}

/* ============================================
   SCROLL REVEAL
   ============================================ */
let revealObserver = null;

function initRevealObserver() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.remove('visible');
    revealObserver.observe(el);
  });
}

/* ============================================
   NAVBAR SCROLL
   ============================================ */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

/* ============================================
   UTILITY
   ============================================ */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ============================================
   INIT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initNavbarScroll();
  initRouter();
});
