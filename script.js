// ===================== ADMIN AUTH SYSTEM =====================
const ADMIN_PASSWORD = 'padli2025';
const ADMIN_SESSION_KEY = 'padli_admin_session';

function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

function showAdminLoginModal(onSuccess) {
  // Buat modal login jika belum ada
  let existing = document.getElementById('admin-login-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'admin-login-modal';
  modal.style.cssText = `
    position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:99999;
    display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);
  `;
  modal.innerHTML = `
    <div style="background:linear-gradient(135deg,#1a1a2e,#16213e);border:1px solid rgba(239,68,68,0.3);
      border-radius:20px;padding:36px 32px;min-width:320px;max-width:400px;width:90%;
      box-shadow:0 0 40px rgba(239,68,68,0.15);text-align:center;">
      <div style="width:56px;height:56px;background:linear-gradient(135deg,#ef4444,#3b82f6);
        border-radius:14px;display:flex;align-items:center;justify-content:center;
        margin:0 auto 16px;font-size:24px;">🔐</div>
      <h3 style="color:#fff;font-size:20px;font-weight:700;margin-bottom:6px;">Admin Access</h3>
      <p style="color:rgba(255,255,255,0.5);font-size:13px;margin-bottom:24px;">Masukkan password untuk mengelola konten</p>
      <input id="admin-pass-input" type="password" placeholder="Password admin..."
        style="width:100%;padding:12px 16px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.15);
        border-radius:10px;color:#fff;font-size:15px;outline:none;box-sizing:border-box;margin-bottom:10px;"
      />
      <div id="admin-pass-error" style="color:#ef4444;font-size:12px;margin-bottom:10px;display:none;">
        ❌ Password salah, coba lagi!
      </div>
      <button id="admin-pass-submit" style="width:100%;padding:12px;background:linear-gradient(135deg,#ef4444,#3b82f6);
        border:none;border-radius:10px;color:#fff;font-size:15px;font-weight:600;cursor:pointer;margin-bottom:10px;">
        Masuk
      </button>
      <button id="admin-pass-cancel" style="width:100%;padding:10px;background:transparent;
        border:1px solid rgba(255,255,255,0.15);border-radius:10px;color:rgba(255,255,255,0.5);
        font-size:14px;cursor:pointer;">
        Batal
      </button>
    </div>
  `;
  document.body.appendChild(modal);

  const input = document.getElementById('admin-pass-input');
  const submitBtn = document.getElementById('admin-pass-submit');
  const cancelBtn = document.getElementById('admin-pass-cancel');
  const errorMsg  = document.getElementById('admin-pass-error');

  input.focus();

  function tryLogin() {
    if (input.value === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      modal.remove();
      if (onSuccess) onSuccess();
    } else {
      errorMsg.style.display = 'block';
      input.value = '';
      input.style.borderColor = '#ef4444';
      setTimeout(() => { input.style.borderColor = 'rgba(255,255,255,0.15)'; }, 1500);
    }
  }

  submitBtn.addEventListener('click', tryLogin);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') tryLogin(); });
  cancelBtn.addEventListener('click', () => modal.remove());
}

function requireAdmin(onSuccess) {
  if (isAdminLoggedIn()) {
    onSuccess();
  } else {
    showAdminLoginModal(onSuccess);
  }
}
// ===================== TYPEWRITER PROFESI =====================
const professions = ['UI/UX Designer', 'Video Editor', 'Graphic Designer'];
let profIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
  const typedEl = document.getElementById('typed-profession');
  if (!typedEl) return;
  const current = professions[profIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 110;
  if (!isDeleting && charIndex === current.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    profIndex = (profIndex + 1) % professions.length;
    speed = 400;
  }
  setTimeout(typeWriter, speed);
}

// ===================== CANVAS GEOMETRIS BACKGROUND =====================
function initGeoCanvas() {
  const canvas = document.getElementById('geo-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const colors = ['rgba(239,68,68,', 'rgba(59,130,246,', 'rgba(168,85,247,', 'rgba(239,68,68,'];
  const shapes = [];
  const count = 18;

  for (let i = 0; i < count; i++) {
    shapes.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 80 + 30,
      type: Math.floor(Math.random() * 3), // 0=triangle, 1=hex, 2=square
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.12 + 0.04,
      speed: { x: (Math.random() - 0.5) * 0.4, y: (Math.random() - 0.5) * 0.4 },
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.008,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
    });
  }

  function drawTriangle(ctx, x, y, size, rot) {
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const angle = rot + (i * Math.PI * 2) / 3;
      const px = x + size * Math.cos(angle);
      const py = y + size * Math.sin(angle);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawHex(ctx, x, y, size, rot) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = rot + (i * Math.PI * 2) / 6;
      const px = x + size * Math.cos(angle);
      const py = y + size * Math.sin(angle);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawSquare(ctx, x, y, size, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.rect(-size/2, -size/2, size, size);
    ctx.closePath();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    shapes.forEach(s => {
      s.x += s.speed.x;
      s.y += s.speed.y;
      s.rot += s.rotSpeed;
      s.pulse += s.pulseSpeed;

      // Bounce off edges
      if (s.x < -100) s.x = canvas.width + 100;
      if (s.x > canvas.width + 100) s.x = -100;
      if (s.y < -100) s.y = canvas.height + 100;
      if (s.y > canvas.height + 100) s.y = -100;

      const pulsingAlpha = s.alpha * (0.6 + 0.4 * Math.sin(s.pulse));
      const pulsingSize = s.size * (0.92 + 0.08 * Math.sin(s.pulse * 1.3));

      ctx.strokeStyle = s.color + (pulsingAlpha * 2.5) + ')';
      ctx.fillStyle   = s.color + pulsingAlpha + ')';
      ctx.lineWidth = 1.2;

      if      (s.type === 0) drawTriangle(ctx, s.x, s.y, pulsingSize, s.rot);
      else if (s.type === 1) drawHex(ctx, s.x, s.y, pulsingSize * 0.7, s.rot);
      else                   drawSquare(ctx, s.x, s.y, pulsingSize * 0.9, s.rot);

      ctx.fill();
      ctx.stroke();
    });

    // Garis koneksi antar shape yang berdekatan
    for (let i = 0; i < shapes.length; i++) {
      for (let j = i + 1; j < shapes.length; j++) {
        const dx = shapes[i].x - shapes[j].x;
        const dy = shapes[i].y - shapes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 220) {
          const alpha = (1 - dist/220) * 0.08;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(239,68,68,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(shapes[i].x, shapes[i].y);
          ctx.lineTo(shapes[j].x, shapes[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }
  animate();
}

// ===================== CUSTOM CURSOR =====================
function initCursor() {
  const outer = document.getElementById('cursor-outer');
  const dot   = document.getElementById('cursor-dot');
  const wrap  = document.getElementById('cursor-trail-wrap');
  if (!outer || !dot) return;

  let mouseX = 0, mouseY = 0;
  let outerX = 0, outerY = 0;
  const trailColors = ['#ef4444','#f87171','#3b82f6','#60a5fa','#a855f7','#c084fc'];
  let trailTimer = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';

    // Trail
    trailTimer++;
    if (trailTimer % 3 === 0) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      const size = Math.random() * 8 + 4;
      const color = trailColors[Math.floor(Math.random() * trailColors.length)];
      trail.style.cssText = `
        left:${mouseX}px; top:${mouseY}px;
        width:${size}px; height:${size}px;
        background:${color};
        box-shadow: 0 0 ${size*1.5}px ${color};
      `;
      wrap.appendChild(trail);
      setTimeout(() => trail.remove(), 600);
    }
  });

  // Smooth outer follow
  function animateOuter() {
    outerX += (mouseX - outerX) * 0.15;
    outerY += (mouseY - outerY) * 0.15;
    outer.style.left = outerX + 'px';
    outer.style.top  = outerY + 'px';
    requestAnimationFrame(animateOuter);
  }
  animateOuter();

  // Hover state
  document.querySelectorAll('a, button, .nav-link, .btn-primary, .btn-outline, .tab-btn, .tech-item, .project-card, .music-btn, .photo-container').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Click state
  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));
}

// ===================== AUDIO SYSTEM =====================
const bgMusic = document.getElementById('bg-music');
const welcomeAudio = document.getElementById('welcome-audio');
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');
let isMusicPlaying = false;

// Suara sambutan dari file MP3
function playWelcomeSpeech() {
  if (!welcomeAudio) return;
  welcomeAudio.volume = 1;
  welcomeAudio.play().catch(() => {});
}

// Fungsi play musik background
function playMusic() {
  if (!bgMusic) return;
  bgMusic.volume = 0.25;
  bgMusic.play().then(() => {
    isMusicPlaying = true;
    musicBtn.classList.add('playing');
    musicIcon.className = 'fas fa-pause music-icon';
  }).catch(() => {});
}

// Toggle musik
function toggleMusic() {
  playClickSound();
  if (isMusicPlaying) {
    bgMusic.pause();
    isMusicPlaying = false;
    musicBtn.classList.remove('playing');
    musicIcon.className = 'fas fa-play music-icon';
  } else {
    playMusic();
  }
}

// Efek suara klik (Web Audio API)
function playClickSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.15);
  } catch(e) {}
}

// Efek suara hover ringan
function playHoverSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.08);
  } catch(e) {}
}

// Pasang event klik suara ke semua tombol & nav
function initClickSounds() {
  document.querySelectorAll('.btn-primary, .btn-outline, .nav-link, .tab-btn, .btn-send').forEach(el => {
    el.addEventListener('click', playClickSound);
    el.addEventListener('mouseenter', playHoverSound);
  });
}

// ===================== SPLASH SCREEN =====================
const splash = document.getElementById('splash-screen');
const mainContent = document.getElementById('main-content');

// Generate partikel neon
function generateParticles() {
  const container = document.getElementById('splash-particles');
  if (!container) return;
  const colors = ['#ef4444','#f87171','#3b82f6','#60a5fa','#a855f7','#c084fc'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;bottom:-10px;background:${color};box-shadow:0 0 ${size*2}px ${color};animation-duration:${Math.random()*8+6}s;animation-delay:${Math.random()*8}s;`;
    container.appendChild(p);
  }
}
generateParticles();

// Init canvas geometris & cursor langsung saat load
initGeoCanvas();
initCursor();

let _entered = false;
function enterSite() {
  if (_entered) return;
  _entered = true;
  // 1. Tampilkan konten SEGERA
  mainContent.classList.remove('hidden');
  mainContent.style.display = 'block';
  // 2. Sembunyikan splash
  splash.style.pointerEvents = 'none';
  splash.style.opacity = '0';
  setTimeout(() => {
    splash.style.display = 'none';
    splash.style.display = 'none';
    startCounters();
    initScrollAnimations();
    typeWriter();
    initClickSounds();
    initPhotoEffects();
    initSkillTags();
    initProjectDetailModal();
    initPortfolioAdmin();
    initPortfolioParticles();
    initContactParticles();
    initContactForm();
    initComments();
    initExperienceModal();
    // Musik & suara sambutan
    setTimeout(() => {
      playWelcomeSpeech();
      // Tunggu welcome audio selesai baru play musik
      if (welcomeAudio) {
        welcomeAudio.addEventListener('ended', () => playMusic(), { once: true });
        setTimeout(() => { if (!isMusicPlaying) playMusic(); }, 8000);
      } else {
        setTimeout(() => playMusic(), 2500);
      }
    }, 400);
  }, 800);
}

// Pasang event musik button
if (musicBtn) musicBtn.addEventListener('click', toggleMusic);

// Click to enter
splash.addEventListener('click', enterSite, { once: true });

// Scroll to enter
window.addEventListener('wheel', function onScroll(e) {
  enterSite();
  window.removeEventListener('wheel', onScroll);
}, { passive: true });

// Touch to enter (mobile)
splash.addEventListener('touchstart', enterSite, { once: true });


// ===================== PHOTO HOVER EFFECTS =====================
function initPhotoEffects() {
  const photoContainer = document.getElementById('photo-container');
  const trailContainer = document.getElementById('trail-container');
  const photoFrame = document.getElementById('photo-frame');
  if (!photoContainer || !trailContainer) return;

  const trailColors = ['#ef4444','#f87171','#3b82f6','#60a5fa','#a855f7','#c084fc'];

  // Mouse trail dalam foto
  photoContainer.addEventListener('mousemove', (e) => {
    const rect = photoContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const dot = document.createElement('div');
    dot.className = 'trail-dot';
    const size = Math.random() * 10 + 5;
    const color = trailColors[Math.floor(Math.random() * trailColors.length)];
    dot.style.cssText = `
      left: ${x - size/2}px;
      top:  ${y - size/2}px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size}px ${color};
    `;
    trailContainer.appendChild(dot);
    setTimeout(() => dot.remove(), 500);
  });

  // 3D tilt effect pada photo-frame
  photoFrame.addEventListener('mousemove', (e) => {
    const rect = photoFrame.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const tiltX = dy * -12;
    const tiltY = dx * 12;
    photoContainer.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.04)`;
    photoContainer.style.transition = 'transform 0.1s ease';
    photoContainer.style.animationPlayState = 'paused';
  });

  photoFrame.addEventListener('mouseleave', () => {
    photoContainer.style.transform = '';
    photoContainer.style.transition = 'transform 0.5s ease';
    photoContainer.style.animationPlayState = 'running';
  });
}

// ===================== NAVBAR =====================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
  updateActiveNav();
});

if (hamburger) hamburger.addEventListener('click', () => {
  if (navLinks) navLinks.classList.toggle('open');
  hamburger.innerHTML = navLinks && navLinks.classList.contains('open')
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Active nav based on scroll
function updateActiveNav() {
  const sections = ['home', 'about', 'portfolio', 'contact'];
  let current = 'home';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) {
      current = id;
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}


// ===================== PORTFOLIO TABS =====================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + target).classList.add('active');
    playClickSound();
    if (target === 'techstack') animateTechBars();
  });
});

// Tech bar animasi
function animateTechBars() {
  document.querySelectorAll('.tech-bar-fill').forEach(bar => {
    const target = getComputedStyle(bar).getPropertyValue('--target-width').trim()
                || bar.style.getPropertyValue('--target-width');
    if (target) setTimeout(() => { bar.style.width = target; }, 100);
  });
}

// ===================== PORTFOLIO ADMIN MODAL =====================
const PROJECTS_KEY = 'padli_projects';
const CERTS_KEY    = 'padli_certs';

function loadProjects() {
  try { return JSON.parse(localStorage.getItem(PROJECTS_KEY)) || []; } catch { return []; }
}
function loadCerts() {
  try { return JSON.parse(localStorage.getItem(CERTS_KEY)) || []; } catch { return []; }
}
function saveProjects(data) { try { localStorage.setItem(PROJECTS_KEY, JSON.stringify(data)); } catch {} }
function saveCerts(data)    { try { localStorage.setItem(CERTS_KEY, JSON.stringify(data)); } catch {} }

const bgColors = ['port-bg1','port-bg2','port-bg3','port-bg4','port-bg5','port-bg6'];
const bgIcons  = ['fa-pen-nib','fa-paint-brush','fa-image','fa-video','fa-film','fa-sun'];

function renderExtraProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.querySelectorAll('.project-card-extra').forEach(c => c.remove());
  const projects = loadProjects();
  const addBtn = document.getElementById('add-project-btn');
  projects.forEach((p, i) => {
    const bgClass = bgColors[i % bgColors.length];
    const iconClass = bgIcons[i % bgIcons.length];
    const card = document.createElement('div');
    card.className = 'project-card project-card-extra';
    card.innerHTML =
      '<div class="project-img ' + bgClass + '">' +
        '<i class="fas ' + iconClass + '"></i>' +
        '<div class="project-overlay"><span>' + (p.tag||'Project') + '</span></div>' +
      '</div>' +
      '<div class="project-info">' +
        '<div class="project-tag">' + (p.tag||'Custom') + '</div>' +
        '<h4>' + p.title + '</h4>' +
        '<p>' + p.desc + '</p>' +
        '<div class="project-links">' +
          '<a href="' + (p.link||'#') + '"><i class="fas fa-external-link-alt"></i> Live Demo</a>' +
          '<a href="#">Details →</a>' +
        '</div>' +
      '</div>';
    grid.insertBefore(card, addBtn);
  });
}

function renderCerts() {
  const grid = document.getElementById('certs-grid');
  if (!grid) return;
  grid.innerHTML = '';
  let certs = loadCerts();

  // Pinned dulu
  const pinned = certs.filter(c => c.pinned);
  const unpinned = certs.filter(c => !c.pinned);
  certs = [...pinned, ...unpinned];

  if (certs.length === 0) {
    grid.innerHTML = '<div class="cert-card-img"><div class="cert-card-no-img"><i class="fas fa-award"></i><p>Belum ada sertifikat</p><small>Tambahkan via tombol di bawah</small></div></div>';
    return;
  }

  certs.forEach(function(c, i) {
    // Cari index asli (sebelum reorder)
    const allCerts = loadCerts();
    const realIdx = allCerts.findIndex(x => x.name === c.name && x.issuer === c.issuer && x.date === c.date);

    const card = document.createElement('div');
    card.className = 'cert-card-img';
    card.style.position = 'relative';

    // Pinned badge
    const pinnedBadge = c.pinned ? '<div class="cert-pinned-badge"><i class="fas fa-thumbtack"></i> Pinned</div>' : '';

    // Thumb area
    let thumbHtml = '';
    if (c.img) {
      const isImage = !c.fileType || c.fileType.startsWith('image');
      if (isImage) {
        thumbHtml =
          '<div class="cert-thumb-wrap" style="position:relative;cursor:zoom-in;" title="Klik untuk perbesar">' +
            '<img src="' + c.img + '" alt="' + c.name + '" style="width:100%;display:block;height:170px;object-fit:cover;"/>' +
            '<div class="pd-thumb-overlay"><i class="fas fa-search-plus"></i></div>' +
          '</div>';
      } else {
        const icon = getFileIcon(c.fileType, c.fileName || c.name);
        thumbHtml =
          '<div class="cert-file-thumb" title="Klik untuk buka" style="cursor:pointer;padding:28px;text-align:center;background:rgba(239,68,68,0.06);height:114px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;">' +
            '<i class="fas ' + icon + '" style="font-size:38px;color:rgba(239,68,68,0.6);"></i>' +
            '<span style="font-size:11px;color:rgba(255,255,255,0.4);word-break:break-all;">' + (c.fileName || c.name) + '</span>' +
            '<span style="font-size:11px;color:#ef4444;"><i class="fas fa-external-link-alt"></i> Klik untuk buka</span>' +
          '</div>';
      }
    } else {
      thumbHtml = '<div style="height:130px;display:flex;align-items:center;justify-content:center;background:rgba(239,68,68,0.05);"><i class="fas fa-award" style="font-size:48px;color:rgba(239,68,68,0.2);"></i></div>';
    }

    card.innerHTML =
      pinnedBadge +
      thumbHtml +
      '<div class="cert-card-info"><h5>' + c.name + '</h5><small>' + (c.issuer||'') + (c.date ? ' • ' + c.date : '') + '</small></div>' +
      '<div class="cert-card-actions">' +
        '<button class="cert-pin-btn' + (c.pinned ? ' pinned' : '') + '" data-idx="' + realIdx + '" title="Pin"><i class="fas fa-thumbtack"></i> ' + (c.pinned ? 'Unpin' : 'Pin') + '</button>' +
        '<button class="cert-edit-btn" data-idx="' + realIdx + '" title="Edit"><i class="fas fa-edit"></i> Edit</button>' +
        '<button class="cert-del-btn" data-idx="' + realIdx + '" title="Hapus"><i class="fas fa-trash"></i> Hapus</button>' +
      '</div>';

    // Event: klik thumb
    if (c.img) {
      const isImage = !c.fileType || c.fileType.startsWith('image');
      if (isImage) {
        const wrap = card.querySelector('.cert-thumb-wrap');
        if (wrap) wrap.addEventListener('click', function() { openCertLightbox(c.img, c.name, c.issuer, c.date); });
      } else {
        const fileThumb = card.querySelector('.cert-file-thumb');
        if (fileThumb) fileThumb.addEventListener('click', function() {
          const win = window.open();
          win.document.write('<html><head><title>' + c.name + '</title><style>body{margin:0;background:#111;}embed{width:100vw;height:100vh;border:none;}</style></head><body><embed src="' + c.img + '" width="100%" height="100%"/></body></html>');
        });
      }
    }

    // Event: Pin
    card.querySelector('.cert-pin-btn').addEventListener('click', function(e) {
      e.stopPropagation();
      const idx = parseInt(this.dataset.idx);
      const all = loadCerts();
      all[idx].pinned = !all[idx].pinned;
      saveCerts(all);
      renderCerts();
      playClickSound();
    });

    // Event: Edit
    card.querySelector('.cert-edit-btn').addEventListener('click', function(e) {
      e.stopPropagation();
      const idx = parseInt(this.dataset.idx);
      openEditCert(idx);
    });

    // Event: Hapus
    card.querySelector('.cert-del-btn').addEventListener('click', function(e) {
      e.stopPropagation();
      const idx = parseInt(this.dataset.idx);
      const all = loadCerts();
      if (confirm('Hapus sertifikat "' + all[idx].name + '"?')) {
        all.splice(idx, 1);
        saveCerts(all);
        renderCerts();
        playClickSound();
      }
    });

    grid.appendChild(card);
  });
}

// Edit sertifikat
let editingCertIdx = null;
function openEditCert(idx) {
  editingCertIdx = idx;
  const certs = loadCerts();
  const c = certs[idx];
  const modal = document.getElementById('modal-cert');
  if (!modal) return;
  document.getElementById('new-cert-name').value   = c.name   || '';
  document.getElementById('new-cert-issuer').value = c.issuer || '';
  // Format date back to YYYY-MM-DD for input
  if (c.rawDate) {
    document.getElementById('new-cert-date').value = c.rawDate;
  }
  modal.classList.add('open');
  const saveBtn = document.getElementById('save-cert-btn');
  if (saveBtn) { saveBtn.innerHTML = '<i class="fas fa-save"></i> Update Sertifikat'; }
  playClickSound();
}
function initPortfolioAdmin() {
  renderExtraProjects();
  renderCerts();

  const addProjectBtn  = document.getElementById('add-project-btn');
  const modalProject   = document.getElementById('modal-project');
  const closeProject   = document.getElementById('modal-close-project');
  const saveProjectBtn = document.getElementById('save-project-btn');

  if (addProjectBtn) addProjectBtn.addEventListener('click', () => { requireAdmin(() => { modalProject.classList.add('open'); playClickSound(); }); });
  if (closeProject)  closeProject.addEventListener('click',  () => { modalProject.classList.remove('open'); });
  if (modalProject)  modalProject.addEventListener('click',  (e) => { if (e.target === modalProject) modalProject.classList.remove('open'); });

  if (saveProjectBtn) saveProjectBtn.addEventListener('click', () => {
    const title = document.getElementById('new-project-title').value.trim();
    const tag   = document.getElementById('new-project-tag').value.trim();
    const desc  = document.getElementById('new-project-desc').value.trim();
    const link  = document.getElementById('new-project-link').value.trim();
    if (!title || !desc) return;
    const projects = loadProjects();
    projects.push({ title, tag, desc, link });
    saveProjects(projects);
    renderExtraProjects();
    syncStatsFromData();
    ['new-project-title','new-project-tag','new-project-desc','new-project-link'].forEach(id => { document.getElementById(id).value = ''; });
    saveProjectBtn.innerHTML = '<i class="fas fa-check"></i> Tersimpan!';
    saveProjectBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => { saveProjectBtn.innerHTML = '<i class="fas fa-save"></i> Simpan Project'; saveProjectBtn.style.background = ''; modalProject.classList.remove('open'); }, 1200);
    playClickSound();
  });

  const addCertBtn  = document.getElementById('add-cert-btn');
  const modalCert   = document.getElementById('modal-cert');
  const closeCert   = document.getElementById('modal-close-cert');
  const saveCertBtn = document.getElementById('save-cert-btn');

  if (addCertBtn) addCertBtn.addEventListener('click', () => { requireAdmin(() => { modalCert.classList.add('open'); playClickSound(); }); });
  if (closeCert)  closeCert.addEventListener('click',  () => { modalCert.classList.remove('open'); });
  if (modalCert)  modalCert.addEventListener('click',  (e) => { if (e.target === modalCert) modalCert.classList.remove('open'); });

  // Upload file sertifikat (semua jenis)
  var certImgData = null;
  var certFileType = null;
  var certFileName = null;
  var certUploadArea = document.getElementById('cert-upload-area');
  var certImgInput   = document.getElementById('cert-img-input');
  var certPreview    = document.getElementById('cert-img-preview');
  var certPreviewImg = document.getElementById('cert-preview-img');
  var certRemoveImg  = document.getElementById('cert-remove-img');

  function readCertImg(file) {
    certFileType = file.type;
    certFileName = file.name;
    var reader = new FileReader();
    reader.onload = function(e) {
      certImgData = e.target.result;
      if (file.type.startsWith('image')) {
        if (certPreviewImg) { certPreviewImg.src = certImgData; certPreviewImg.style.display = 'block'; }
      } else {
        if (certPreviewImg) certPreviewImg.style.display = 'none';
        var badge = document.getElementById('cert-file-badge');
        if (!badge) {
          badge = document.createElement('div');
          badge.id = 'cert-file-badge';
          badge.style.cssText = 'padding:12px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:10px;color:#f87171;font-size:13px;text-align:center;margin-bottom:8px;';
          certPreview.insertBefore(badge, certPreview.firstChild);
        }
        var icon = getFileIcon(file.type, file.name);
        badge.innerHTML = '<i class="fas ' + icon + '" style="font-size:24px;display:block;margin-bottom:6px;"></i>' + file.name;
      }
      if (certPreview)    certPreview.style.display = 'block';
      if (certUploadArea) certUploadArea.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
  function resetCertImg() {
    certImgData = null; certFileType = null; certFileName = null;
    if (certPreview)    certPreview.style.display = 'none';
    if (certUploadArea) certUploadArea.style.display = 'block';
    if (certImgInput)   certImgInput.value = '';
    if (certPreviewImg) certPreviewImg.style.display = 'block';
    var badge = document.getElementById('cert-file-badge');
    if (badge) badge.remove();

  }
  if (certUploadArea) certUploadArea.addEventListener('click', function() { if (certImgInput) certImgInput.click(); });
  if (certImgInput)   certImgInput.addEventListener('change', function(e) { if (e.target.files[0]) readCertImg(e.target.files[0]); });
  if (certRemoveImg)  certRemoveImg.addEventListener('click', resetCertImg);

  if (saveCertBtn) saveCertBtn.addEventListener('click', () => {
    const name   = document.getElementById('new-cert-name').value.trim();
    const issuer = document.getElementById('new-cert-issuer').value.trim();
    const dateRaw = document.getElementById('new-cert-date').value.trim();
    const date = dateRaw ? new Date(dateRaw).toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' }) : '';
    if (!name) return;
    const certs = loadCerts();
    const newCertData = { name, issuer, date, rawDate: dateRaw, img: certImgData, fileType: certFileType, fileName: certFileName };

    if (editingCertIdx !== null) {
      // Pertahankan pinned status dan img lama jika tidak diubah
      const old = certs[editingCertIdx];
      newCertData.pinned = old.pinned || false;
      if (!certImgData) { newCertData.img = old.img; newCertData.fileType = old.fileType; newCertData.fileName = old.fileName; }
      certs[editingCertIdx] = newCertData;
      editingCertIdx = null;
    } else {
      certs.push(newCertData);
    }

    saveCerts(certs);
    renderCerts();
    syncStatsFromData();
    ['new-cert-name','new-cert-issuer','new-cert-date'].forEach(id => { document.getElementById(id).value = ''; });
    resetCertImg();
    saveCertBtn.innerHTML = '<i class="fas fa-check"></i> Tersimpan!';
    saveCertBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => {
      saveCertBtn.innerHTML = '<i class="fas fa-save"></i> Simpan Sertifikat';
      saveCertBtn.style.background = '';
      modalCert.classList.remove('open');
    }, 1200);
    playClickSound();
  });

  // Reset editingCertIdx saat modal ditutup
  if (closeCert) closeCert.addEventListener('click', () => {
    editingCertIdx = null;
    if (saveCertBtn) saveCertBtn.innerHTML = '<i class="fas fa-save"></i> Simpan Sertifikat';
  });
}


// ===================== COUNTER ANIMATION =====================
function animateCounter(el, target) {
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

// Hitung total project dari semua kategori
function countAllProjects() {
  const cats = ['uiux','graphic','photo','capcut','filmora','lightroom'];
  let total = 0;
  cats.forEach(cat => {
    try {
      const items = JSON.parse(localStorage.getItem('padli_project_details_' + cat)) || [];
      total += items.length;
    } catch {}
  });
  // Tambah juga extra projects dari admin
  try {
    const extra = JSON.parse(localStorage.getItem('padli_projects')) || [];
    total += extra.length;
  } catch {}
  return total;
}

function syncStatsFromData() {
  const projectCount = countAllProjects();
  const certCount    = loadCerts().length;
  const expCount     = loadExperiences().length;

  const elP = document.getElementById('stat-projects');
  const elC = document.getElementById('stat-certs');
  const elY = document.getElementById('stat-years');

  if (elP) animateCounter(elP, projectCount);
  if (elC) animateCounter(elC, certCount);
  if (elY) animateCounter(elY, expCount);

  // Update sub text years
  const sub = document.getElementById('stat-years-sub');
  if (sub) {
    sub.textContent = expCount > 0
      ? expCount + ' pengalaman tercatat'
      : 'Klik untuk tambah pengalaman';
  }
}

function startCounters() {
  syncStatsFromData();
}

// ===================== ADMIN PANEL STATS =====================
const STATS_KEY = 'padli_portfolio_stats';

function loadStats() {
  try {
    const saved = localStorage.getItem(STATS_KEY);
    return saved ? JSON.parse(saved) : { projects: 5, certs: 3, years: 1 };
  } catch { return { projects: 5, certs: 3, years: 1 }; }
}

function saveStats(stats) {
  try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch {}
}




// ===================== SCROLL ANIMATIONS =====================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Elements to animate
  const animItems = document.querySelectorAll(
    '.project-card, .cert-card, .tech-item, .stat-card, .about-content, .contact-form-box, .comments-box'
  );

  animItems.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(el);
  });
}


// ===================== COMMENTS =====================
// ===================== COMMENTS =====================
function initComments() {
  // Wave title — split per huruf seperti "Padli Saputra"
  const waveEl = document.getElementById('cmnt-wave-title');
  if (waveEl) {
    const text = waveEl.textContent;
    waveEl.innerHTML = '';
    text.split('').forEach((ch, i) => {
      const span = document.createElement('span');
      if (ch === ' ') {
        span.className = 'cmnt-wave-char space';
      } else {
        span.className = 'cmnt-wave-char';
        span.textContent = ch;
        span.style.animationDelay = `${i * 0.07}s, ${i * 0.15}s`;
      }
      waveEl.appendChild(span);
    });
  }

  // Partikel background
  const container = document.getElementById('comment-particles');
  if (container) {
    const colors = ['#ef4444','#f87171','#a855f7','#c084fc','#3b82f6','#60a5fa'];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('div');
      const size = Math.random() * 6 + 3;
      const color = colors[Math.floor(Math.random() * colors.length)];
      p.style.cssText = 'position:absolute;border-radius:50%;width:'+size+'px;height:'+size+'px;background:'+color+';left:'+(Math.random()*100)+'%;bottom:-20px;animation:port-float-anim '+(Math.random()*12+8)+'s -'+(Math.random()*10)+'s linear infinite;box-shadow:0 0 '+(size*2)+'px '+color+';opacity:0.18;';
      container.appendChild(p);
    }
  }

  // Glow effect on input focus
  document.querySelectorAll('.cmnt-input').forEach(inp => {
    inp.addEventListener('focus', () => { inp.style.borderColor='rgba(239,68,68,0.7)'; inp.style.boxShadow='0 0 20px rgba(239,68,68,0.15)'; });
    inp.addEventListener('blur',  () => { inp.style.borderColor=''; inp.style.boxShadow=''; });
  });

  // Bind post button
  const postBtn = document.getElementById('post-btn');
  if (postBtn) postBtn.addEventListener('click', postComment);
}

function postComment() {
  const nameInput    = document.getElementById('comment-name');
  const msgInput     = document.getElementById('comment-msg');
  const commentsList = document.getElementById('comments-list');
  const countEl      = document.getElementById('comment-count');
  const emptyEl      = document.getElementById('cmnt-empty');
  const statusEl     = document.getElementById('cmnt-send-status');
  const postBtn      = document.getElementById('post-btn');

  const name = nameInput.value.trim();
  const msg  = msgInput.value.trim();

  if (!name || !msg) {
    if (statusEl) { statusEl.textContent = '⚠ Nama dan pesan tidak boleh kosong!'; statusEl.className = 'cmnt-send-status error'; }
    setTimeout(() => { if(statusEl){ statusEl.textContent=''; statusEl.className='cmnt-send-status'; } }, 3000);
    return;
  }

  // Sembunyikan empty state
  if (emptyEl) emptyEl.style.display = 'none';

  // Buat item komentar baru
  const newComment = document.createElement('div');
  newComment.className = 'comment-item';
  newComment.style.opacity = '0';
  newComment.style.transform = 'translateY(14px)';
  newComment.style.transition = 'all 0.4s ease';

  const colors   = ['#a855f7','#ef4444','#3b82f6','#22c55e','#f59e0b','#ec4899'];
  const color    = colors[Math.floor(Math.random() * colors.length)];
  const initials = name.charAt(0).toUpperCase();

  newComment.innerHTML =
    '<div class="comment-avatar" style="background:linear-gradient(135deg,'+color+','+color+'88);">'+initials+'</div>' +
    '<div class="comment-text">' +
      '<strong>'+escapeHtml(name)+'</strong>' +
      '<p>'+escapeHtml(msg)+'</p>' +
    '</div>';

  commentsList.appendChild(newComment);
  setTimeout(() => { newComment.style.opacity='1'; newComment.style.transform='translateY(0)'; }, 10);

  // Fix NaN — hitung dari DOM langsung
  if (countEl) countEl.textContent = commentsList.querySelectorAll('.comment-item').length;

  // Feedback tombol
  const btnContent = postBtn ? postBtn.querySelector('.cmnt-btn-content') : null;
  if (btnContent) {
    btnContent.innerHTML = '<i class="fas fa-check"></i><span>Terkirim!</span>';
    postBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => {
      btnContent.innerHTML = '<i class="fas fa-paper-plane"></i><span>Kirim Komentar</span>';
      postBtn.style.background = '';
    }, 2000);
  }

  if (statusEl) {
    statusEl.textContent = '✓ Komentar berhasil dikirim!';
    statusEl.className = 'cmnt-send-status success';
    setTimeout(() => { statusEl.textContent=''; statusEl.className='cmnt-send-status'; }, 3000);
  }

  nameInput.value = '';
  msgInput.value  = '';
  newComment.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  if (typeof playClickSound === 'function') playClickSound();
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}


// ===================== SKILL TAG → PORTFOLIO FILTER =====================
function initSkillTags() {
  document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.style.cursor = 'pointer';
    tag.addEventListener('click', () => {
      const skill = tag.dataset.skill;
      playClickSound();

      // 1. Aktifkan tab "Projects"
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      const projectsTab = document.querySelector('.tab-btn[data-tab="projects"]');
      const projectsContent = document.getElementById('tab-projects');
      if (projectsTab) projectsTab.classList.add('active');
      if (projectsContent) projectsContent.classList.add('active');

      // 2. Scroll ke section portfolio
      const portfolioSection = document.getElementById('portfolio');
      if (portfolioSection) {
        portfolioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // 3. Highlight card yang cocok, redup yang lain
      setTimeout(() => {
        const allCards = document.querySelectorAll('#projects-grid .project-card');
        allCards.forEach(card => {
          const cardTag = card.querySelector('.project-tag');
          const match = cardTag && cardTag.textContent.trim().toLowerCase() === skill.toLowerCase();

          if (match) {
            card.style.transition = 'all 0.4s ease';
            card.style.transform = 'scale(1.04)';
            card.style.boxShadow = '0 0 32px rgba(239,68,68,0.6), 0 0 60px rgba(59,130,246,0.3)';
            card.style.border = '1.5px solid rgba(239,68,68,0.7)';
            card.style.opacity = '1';
            // Scroll tepat ke card tersebut
            setTimeout(() => {
              card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 400);
          } else {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '0.3';
            card.style.transform = 'scale(0.97)';
            card.style.boxShadow = 'none';
            card.style.border = '';
          }
        });

        // 4. Reset highlight setelah 3 detik
        setTimeout(() => {
          allCards.forEach(card => {
            card.style.opacity = '';
            card.style.transform = '';
            card.style.boxShadow = '';
            card.style.border = '';
          });
        }, 3000);
      }, 600);
    });

    // Hover effect
    tag.addEventListener('mouseenter', () => {
      tag.style.transform = 'translateY(-3px) scale(1.08)';
      tag.style.boxShadow = '0 6px 20px rgba(239,68,68,0.4)';
      playHoverSound();
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.transform = '';
      tag.style.boxShadow = '';
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===================== PORTFOLIO PARTICLES =====================
function initPortfolioParticles() {
  const section = document.getElementById('portfolio');
  if (!section) return;

  // Buat container partikel
  let container = document.getElementById('portfolio-particles');
  if (!container) {
    container = document.createElement('div');
    container.id = 'portfolio-particles';
    section.insertBefore(container, section.firstChild);
  }

  const colors = ['#ef4444','#f87171','#3b82f6','#60a5fa','#a855f7','#fca5a5','#93c5fd'];
  const count = 18;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'port-particle';
    const size = Math.random() * 8 + 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 12 + 8;
    const delay = Math.random() * 10;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${color};
      left:${left}%;
      bottom:-20px;
      animation-duration:${duration}s;
      animation-delay:-${delay}s;
      box-shadow: 0 0 ${size*2}px ${color};
    `;
    container.appendChild(p);
  }
}

// ===================== CONTACT PARTICLES =====================
function initContactParticles() {
  var container = document.getElementById('contact-particles');
  if (!container) return;
  var colors = ['#ef4444','#f87171','#3b82f6','#60a5fa','#a855f7','#fca5a5'];
  for (var i = 0; i < 15; i++) {
    var p = document.createElement('div');
    var size = Math.random() * 7 + 3;
    var color = colors[Math.floor(Math.random() * colors.length)];
    var left = Math.random() * 100;
    var dur = Math.random() * 12 + 8;
    var delay = Math.random() * 10;
    p.style.cssText = 'position:absolute;border-radius:50%;width:' + size + 'px;height:' + size + 'px;background:' + color + ';left:' + left + '%;bottom:-20px;animation:port-float-anim ' + dur + 's ' + (-delay) + 's linear infinite;box-shadow:0 0 ' + (size*2) + 'px ' + color + ';opacity:0.15;';
    container.appendChild(p);
  }
}

// ===================== CONTACT FORM =====================
function initContactForm() {
  var sendBtn = document.getElementById('ct-send-btn');
  var status  = document.getElementById('ct-send-status');
  if (!sendBtn) return;

  sendBtn.addEventListener('click', function() {
    var name    = (document.getElementById('ct-name')    || {}).value || '';
    var email   = (document.getElementById('ct-email')   || {}).value || '';
    var message = (document.getElementById('ct-message') || {}).value || '';

    if (!name.trim() || !email.trim() || !message.trim()) {
      status.textContent = '⚠ Mohon isi semua field terlebih dahulu!';
      status.className = 'ct-send-status error';
      setTimeout(function(){ status.textContent=''; status.className='ct-send-status'; }, 3000);
      return;
    }

    // Animasi loading
    var content = sendBtn.querySelector('.ct-btn-content');
    content.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Mengirim...</span>';
    sendBtn.style.opacity = '0.8';
    sendBtn.disabled = true;

    setTimeout(function() {
      content.innerHTML = '<i class="fas fa-check"></i><span>Pesan Terkirim!</span>';
      sendBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
      status.textContent = '✓ Terima kasih! Saya akan membalas secepatnya.';
      status.className = 'ct-send-status success';
      playClickSound();

      // Reset setelah 3 detik
      setTimeout(function() {
        content.innerHTML = '<i class="fas fa-paper-plane"></i><span>Send Message</span>';
        sendBtn.style.background = '';
        sendBtn.style.opacity = '';
        sendBtn.disabled = false;
        status.textContent = '';
        status.className = 'ct-send-status';
        document.getElementById('ct-name').value    = '';
        document.getElementById('ct-email').value   = '';
        document.getElementById('ct-message').value = '';
      }, 3000);
    }, 1500);
  });

  // Efek focus glow pada input
  document.querySelectorAll('.ct-input').forEach(function(inp) {
    inp.addEventListener('focus', function() {
      this.parentElement.style.filter = 'drop-shadow(0 0 8px rgba(239,68,68,0.3))';
    });
    inp.addEventListener('blur', function() {
      this.parentElement.style.filter = '';
    });
  });
}

// ===================== PROJECT DETAIL MODAL =====================
const PD_STORAGE_KEY = 'padli_project_details';

const pdCategories = {
  uiux:      { title: 'UI/UX Design Project',        subtitle: 'Figma • UI/UX Design',        icon: 'fa-pen-nib',     desc: 'Kumpulan project desain UI/UX menggunakan Figma — wireframing, prototyping, dan design system yang intuitif.' },
  graphic:   { title: 'Creative Graphic Design',     subtitle: 'Canva • Graphic Design',       icon: 'fa-paint-brush', desc: 'Koleksi desain grafis kreatif seperti poster, banner, flyer, dan infografis yang dibuat dengan Canva.' },
  photo:     { title: 'Photo Manipulation & Editing', subtitle: 'Photoshop • Photo Editing',   icon: 'fa-image',       desc: 'Project editing dan manipulasi foto profesional menggunakan Adobe Photoshop.' },
  capcut:    { title: 'Short Video Production',       subtitle: 'CapCut • Video Editing',      icon: 'fa-video',       desc: 'Konten video pendek yang engaging untuk media sosial, dibuat menggunakan CapCut.' },
  filmora:   { title: 'Cinematic Video Editing',      subtitle: 'Filmora • Film Editing',      icon: 'fa-film',        desc: 'Video sinematik berkualitas tinggi yang diedit menggunakan Filmora.' },
  lightroom: { title: 'Photo Color Grading',          subtitle: 'Lightroom • Photo Grading',   icon: 'fa-sun',         desc: 'Project color grading dan editing foto menggunakan Adobe Lightroom.' },
};

function loadPdProjects(category) {
  try { return JSON.parse(localStorage.getItem(PD_STORAGE_KEY + '_' + category)) || []; } catch { return []; }
}
function savePdProjects(category, data) {
  try { localStorage.setItem(PD_STORAGE_KEY + '_' + category, JSON.stringify(data)); } catch {}
}

let currentPdCategory = null;
let pdImgData = null;

function openProjectDetail(category) {
  currentPdCategory = category;
  const info = pdCategories[category];
  if (!info) return;

  document.getElementById('pd-title').textContent    = info.title;
  document.getElementById('pd-subtitle').textContent = info.subtitle;
  document.getElementById('pd-desc').textContent     = info.desc;
  document.getElementById('pd-icon').innerHTML       = '<i class="fas ' + info.icon + '"></i>';

  renderPdGrid(category);
  document.getElementById('project-detail-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
  playClickSound();
}

function getFileIcon(fileType, fileName) {
  if (!fileType && !fileName) return 'fa-file';
  const ext = (fileName || '').split('.').pop().toLowerCase();
  const type = (fileType || '').toLowerCase();
  if (type.startsWith('image')) return 'fa-image';
  if (type.startsWith('video')) return 'fa-film';
  if (type === 'application/pdf' || ext === 'pdf') return 'fa-file-pdf';
  if (['doc','docx'].includes(ext)) return 'fa-file-word';
  if (['xls','xlsx'].includes(ext)) return 'fa-file-excel';
  if (['ppt','pptx'].includes(ext)) return 'fa-file-powerpoint';
  if (['zip','rar','7z'].includes(ext)) return 'fa-file-archive';
  return 'fa-file-alt';
}

function renderPdGrid(category) {
  const grid    = document.getElementById('pd-grid');
  const empty   = document.getElementById('pd-empty');
  const projects = loadPdProjects(category);
  grid.innerHTML = '';

  if (projects.length === 0) {
    empty.style.display = 'block';
    grid.style.display  = 'none';
  } else {
    empty.style.display = 'none';
    grid.style.display  = 'grid';
    projects.forEach((p, i) => {
      const item = document.createElement('div');
      item.className = 'pd-item';

      // Thumb area — sama persis seperti cert card
      let thumbHtml;
      if (p.img && p.fileType && p.fileType.startsWith('image')) {
        thumbHtml =
          '<div class="pd-item-thumb-wrap" style="position:relative;cursor:zoom-in;" title="Klik untuk perbesar">' +
            '<img src="' + p.img + '" class="pd-item-thumb" data-index="' + i + '" alt="' + p.title + '"/>' +
            '<div class="pd-thumb-overlay" data-index="' + i + '"><i class="fas fa-search-plus"></i></div>' +
          '</div>';
      } else if (p.img) {
        const icon = getFileIcon(p.fileType, p.fileName);
        thumbHtml =
          '<div class="pd-item-thumb-placeholder pd-file-placeholder pd-file-clickable" data-index="' + i + '" title="Klik untuk buka" style="cursor:pointer;">' +
            '<i class="fas ' + icon + '"></i>' +
            '<span class="pd-file-name">' + (p.fileName || 'File') + '</span>' +
            '<span class="pd-open-hint"><i class="fas fa-external-link-alt"></i> Klik untuk buka</span>' +
          '</div>';
      } else {
        thumbHtml = '<div class="pd-item-thumb-placeholder"><i class="fas ' + pdCategories[category].icon + '"></i></div>';
      }

      const linkHtml = p.link
        ? '<a href="' + p.link + '" class="pd-item-link" target="_blank" onclick="event.stopPropagation()"><i class="fas fa-external-link-alt"></i> Lihat Project</a>'
        : '';

      item.innerHTML =
        thumbHtml +
        '<div class="pd-item-info">' +
          '<h5>' + p.title + '</h5>' +
          '<p>' + (p.desc || '') + '</p>' +
          linkHtml +
        '</div>' +
        '<div class="cert-card-actions">' +
          '<button class="pd-edit-btn" data-index="' + i + '"><i class="fas fa-edit"></i> Edit</button>' +
          '<button class="pd-delete-btn" data-index="' + i + '"><i class="fas fa-trash"></i> Hapus</button>' +
        '</div>';

      grid.appendChild(item);
    });

    // Lightbox gambar — sama seperti sertifikat
    grid.querySelectorAll('.pd-item-thumb-wrap').forEach(el => {
      el.addEventListener('click', (e) => {
        const img = el.querySelector('img');
        const idx = img ? parseInt(img.dataset.index) : -1;
        const p = projects[idx];
        if (p && p.img) openProjectLightbox(p, category);
      });
      el.querySelector('.pd-thumb-overlay') && el.querySelector('.pd-thumb-overlay').addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(el.querySelector('.pd-thumb-overlay').dataset.index);
        const p = projects[idx];
        if (p && p.img) openProjectLightbox(p, category);
      });
    });

    // File non-gambar
    grid.querySelectorAll('.pd-file-clickable').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(el.dataset.index);
        const p = projects[idx];
        if (!p || !p.img) return;
        if (p.fileType && p.fileType.startsWith('video')) {
          openVideoLightbox(p.img, p.title, p.fileType);
        } else {
          const win = window.open();
          win.document.write('<html><head><title>' + (p.title||'File') + '</title><style>body{margin:0;background:#111;}embed{width:100vw;height:100vh;border:none;}</style></head><body><embed src="' + p.img + '" width="100%" height="100%"/></body></html>');
        }
      });
    });

    // Edit
    grid.querySelectorAll('.pd-edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.index);
        openEditProject(category, idx);
      });
    });

    // Hapus
    grid.querySelectorAll('.pd-delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.index);
        if (confirm('Hapus project "' + projects[idx].title + '"?')) {
          const updated = loadPdProjects(category);
          updated.splice(idx, 1);
          savePdProjects(category, updated);
          renderPdGrid(category);
          playClickSound();
        }
      });
    });
  }
}

// ===================== LIGHTBOX =====================
// Lightbox project — sama persis seperti sertifikat
function openProjectLightbox(p, category) {
  let lb = document.getElementById('project-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'project-lightbox';
    lb.style.cssText = 'display:none;position:fixed;inset:0;z-index:999999;align-items:center;justify-content:flex-start;flex-direction:column;justify-content:center;';
    lb.innerHTML =
      '<div class="lb-backdrop"></div>' +
      '<div class="lb-box" style="max-width:92vw;display:flex;flex-direction:column;align-items:center;">' +
        '<button class="lb-close"><i class="fas fa-times"></i></button>' +
        '<img id="proj-lb-img" style="max-width:88vw;max-height:72vh;object-fit:contain;border-radius:14px;box-shadow:0 0 60px rgba(239,68,68,0.2);display:block;"/>' +
        '<div style="text-align:center;margin-top:16px;padding:0 20px;">' +
          '<p id="proj-lb-title" style="color:#fff;font-weight:700;font-size:18px;margin:0 0 6px;"></p>' +
          '<p id="proj-lb-desc" style="color:rgba(255,255,255,0.5);font-size:13px;margin:0 0 8px;line-height:1.6;max-width:600px;"></p>' +
          '<a id="proj-lb-link" href="#" target="_blank" style="display:none;color:#ef4444;font-size:12px;font-weight:600;text-decoration:none;"><i class="fas fa-external-link-alt"></i> Lihat Project</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(lb);
    lb.querySelector('.lb-backdrop').addEventListener('click', () => { lb.style.display = 'none'; });
    lb.querySelector('.lb-close').addEventListener('click', () => { lb.style.display = 'none'; });
  }
  document.getElementById('proj-lb-img').src = p.img;
  document.getElementById('proj-lb-title').textContent = p.title || '';
  document.getElementById('proj-lb-desc').textContent = p.desc || '';
  const linkEl = document.getElementById('proj-lb-link');
  if (p.link) { linkEl.href = p.link; linkEl.style.display = 'inline-flex'; }
  else { linkEl.style.display = 'none'; }
  lb.style.display = 'flex';
}

function openLightbox(src, title) {
  let lb = document.getElementById('pd-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'pd-lightbox';
    lb.innerHTML = '<div class="lb-backdrop"></div><div class="lb-box"><button class="lb-close"><i class="fas fa-times"></i></button><img class="lb-img" src=""/><p class="lb-title"></p></div>';
    document.body.appendChild(lb);
    lb.querySelector('.lb-backdrop').addEventListener('click', closeLightbox);
    lb.querySelector('.lb-close').addEventListener('click', closeLightbox);
  }
  // Reset - pastikan hanya gambar yang tampil
  lb.querySelector('.lb-img').style.display = 'block';
  lb.querySelector('.lb-img').src = src;
  lb.querySelector('.lb-title').textContent = title || '';
  // Hapus video jika ada
  const oldVideo = lb.querySelector('video');
  if (oldVideo) oldVideo.remove();
  lb.classList.add('open');
}

function openVideoLightbox(src, title, fileType) {
  let lb = document.getElementById('pd-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'pd-lightbox';
    lb.innerHTML = '<div class="lb-backdrop"></div><div class="lb-box"><button class="lb-close"><i class="fas fa-times"></i></button><img class="lb-img" src=""/><p class="lb-title"></p></div>';
    document.body.appendChild(lb);
    lb.querySelector('.lb-backdrop').addEventListener('click', closeLightbox);
    lb.querySelector('.lb-close').addEventListener('click', closeLightbox);
  }
  lb.querySelector('.lb-img').style.display = 'none';
  const oldVideo = lb.querySelector('video');
  if (oldVideo) oldVideo.remove();
  const video = document.createElement('video');
  video.src = src;
  video.controls = true;
  video.autoplay = true;
  video.style.cssText = 'max-width:90vw;max-height:80vh;border-radius:14px;box-shadow:0 0 60px rgba(239,68,68,0.2);';
  lb.querySelector('.lb-box').insertBefore(video, lb.querySelector('.lb-title'));
  lb.querySelector('.lb-title').textContent = title || '';
  lb.classList.add('open');
}

// Lightbox untuk sertifikat
function openCertLightbox(src, name, issuer, date) {
  let lb = document.getElementById('cert-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'cert-lightbox';
    lb.style.cssText = 'display:none;position:fixed;inset:0;z-index:999999;align-items:center;justify-content:center;';
    lb.innerHTML =
      '<div class="lb-backdrop"></div>' +
      '<div class="lb-box" style="max-width:92vw;">' +
        '<button class="lb-close"><i class="fas fa-times"></i></button>' +
        '<img id="cert-lb-img" style="max-width:88vw;max-height:78vh;object-fit:contain;border-radius:14px;box-shadow:0 0 60px rgba(239,68,68,0.2);display:block;"/>' +
        '<div style="text-align:center;margin-top:14px;">' +
          '<p id="cert-lb-name" style="color:#fff;font-weight:700;font-size:16px;margin:0 0 4px;"></p>' +
          '<p id="cert-lb-info" style="color:rgba(239,68,68,0.8);font-size:13px;margin:0;"></p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(lb);
    lb.querySelector('.lb-backdrop').addEventListener('click', () => { lb.style.display = 'none'; });
    lb.querySelector('.lb-close').addEventListener('click', () => { lb.style.display = 'none'; });
  }
  document.getElementById('cert-lb-img').src = src;
  document.getElementById('cert-lb-name').textContent = name || '';
  document.getElementById('cert-lb-info').textContent = [issuer, date].filter(Boolean).join(' • ');
  lb.style.display = 'flex';
}

function closeLightbox() {
  const lb = document.getElementById('pd-lightbox');
  if (lb) {
    lb.classList.remove('open');
    const video = lb.querySelector('video');
    if (video) { video.pause(); video.src = ''; }
  }
}

// ===================== EDIT PROJECT =====================
let editingIndex = null;
function openEditProject(category, idx) {
  editingIndex = idx;
  const projects = loadPdProjects(category);
  const p = projects[idx];
  document.getElementById('pd-new-title').value = p.title || '';
  document.getElementById('pd-new-desc').value  = p.desc  || '';
  document.getElementById('pd-new-link').value  = p.link  || '';
  pdImgData = p.img || null;
  if (pdImgData && p.fileType && p.fileType.startsWith('image')) {
    document.getElementById('pd-preview-img').src = pdImgData;
    document.getElementById('pd-img-preview').style.display = 'block';
    document.getElementById('pd-upload-area').style.display = 'none';
  }
  const saveBtn = document.getElementById('pd-save-btn');
  saveBtn.innerHTML = '<i class="fas fa-save"></i> Update Project';
  document.getElementById('pd-add-modal').classList.add('open');
  playClickSound();
}

function initProjectDetailModal() {
  // Klik project card → buka modal
  document.querySelectorAll('.project-card[data-category]').forEach(card => {
    card.addEventListener('click', () => {
      openProjectDetail(card.dataset.category);
    });
  });

  // Tutup modal
  document.getElementById('pd-close').addEventListener('click', closePdModal);
  document.getElementById('project-detail-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('project-detail-modal')) closePdModal();
  });

  // Buka form tambah project
  document.getElementById('pd-add-btn').addEventListener('click', () => {
    requireAdmin(() => { document.getElementById('pd-add-modal').classList.add('open'); playClickSound(); });
  });

  // Tutup form tambah
  document.getElementById('pd-add-close').addEventListener('click', () => {
    document.getElementById('pd-add-modal').classList.remove('open');
  });
  document.getElementById('pd-add-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('pd-add-modal'))
      document.getElementById('pd-add-modal').classList.remove('open');
  });

  // Upload file (semua jenis)
  let pdFileType = null;
  let pdFileName = null;

  document.getElementById('pd-upload-area').addEventListener('click', () => {
    document.getElementById('pd-img-input').click();
  });
  document.getElementById('pd-img-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    pdFileType = file.type;
    pdFileName = file.name;
    const reader = new FileReader();
    reader.onload = (ev) => {
      pdImgData = ev.target.result;
      const preview = document.getElementById('pd-img-preview');
      const previewImg = document.getElementById('pd-preview-img');
      const uploadArea = document.getElementById('pd-upload-area');
      if (file.type.startsWith('image')) {
        previewImg.src = pdImgData;
        previewImg.style.display = 'block';
      } else {
        previewImg.style.display = 'none';
        let badge = document.getElementById('pd-file-badge');
        if (!badge) {
          badge = document.createElement('div');
          badge.id = 'pd-file-badge';
          badge.style.cssText = 'padding:12px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:10px;color:#f87171;font-size:13px;text-align:center;';
          preview.insertBefore(badge, preview.firstChild);
        }
        const icon = getFileIcon(file.type, file.name);
        badge.innerHTML = '<i class="fas ' + icon + '" style="font-size:24px;display:block;margin-bottom:6px;"></i>' + file.name;
      }
      preview.style.display = 'block';
      uploadArea.style.display = 'none';
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('pd-remove-img').addEventListener('click', () => {
    pdImgData = null; pdFileType = null; pdFileName = null;
    document.getElementById('pd-img-preview').style.display = 'none';
    document.getElementById('pd-upload-area').style.display = 'block';
    document.getElementById('pd-img-input').value = '';
    const badge = document.getElementById('pd-file-badge');
    if (badge) badge.remove();
    document.getElementById('pd-preview-img').style.display = 'block';
  });

  // Simpan / Update project
  document.getElementById('pd-save-btn').addEventListener('click', () => {
    const title = document.getElementById('pd-new-title').value.trim();
    const desc  = document.getElementById('pd-new-desc').value.trim();
    const link  = document.getElementById('pd-new-link').value.trim();
    if (!title) { alert('Judul project wajib diisi!'); return; }

    const projects = loadPdProjects(currentPdCategory);
    const newData = { title, desc, link, img: pdImgData, fileType: pdFileType, fileName: pdFileName };

    if (editingIndex !== null) {
      projects[editingIndex] = newData;
      editingIndex = null;
    } else {
      projects.push(newData);
    }
    savePdProjects(currentPdCategory, projects);

    // Reset form
    document.getElementById('pd-new-title').value = '';
    document.getElementById('pd-new-desc').value  = '';
    document.getElementById('pd-new-link').value  = '';
    pdImgData = null; pdFileType = null; pdFileName = null;
    document.getElementById('pd-img-preview').style.display = 'none';
    document.getElementById('pd-upload-area').style.display = 'block';
    document.getElementById('pd-img-input').value = '';
    const badge = document.getElementById('pd-file-badge');
    if (badge) badge.remove();
    document.getElementById('pd-preview-img').style.display = 'block';

    const btn = document.getElementById('pd-save-btn');
    btn.innerHTML = '<i class="fas fa-check"></i> Tersimpan!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-save"></i> Simpan Project';
      btn.style.background = '';
      document.getElementById('pd-add-modal').classList.remove('open');
      renderPdGrid(currentPdCategory);
    }, 1200);
    playClickSound();
  });

  // Reset editingIndex saat modal ditutup
  document.getElementById('pd-add-close').addEventListener('click', () => {
    editingIndex = null;
    document.getElementById('pd-save-btn').innerHTML = '<i class="fas fa-save"></i> Simpan Project';
  });
}

function closePdModal() {
  document.getElementById('project-detail-modal').classList.remove('open');
  document.getElementById('pd-add-modal').classList.remove('open');
  document.body.style.overflow = '';
  playClickSound();
}

// ===================== EXPERIENCE / YEARS OF EXPERIENCE =====================
const EXP_KEY = 'padli_experiences';

function loadExperiences() {
  try { return JSON.parse(localStorage.getItem(EXP_KEY)) || []; } catch { return []; }
}
function saveExperiences(data) {
  try { localStorage.setItem(EXP_KEY, JSON.stringify(data)); } catch {}
}

function renderExpList() {
  const list  = document.getElementById('exp-list');
  const empty = document.getElementById('exp-empty');
  if (!list) return;
  const exps = loadExperiences();
  list.innerHTML = '';

  if (exps.length === 0) {
    if (empty) empty.style.display = 'flex';
    return;
  }
  if (empty) empty.style.display = 'none';

  exps.forEach((e, i) => {
    const endText = e.end ? e.end : 'Sekarang';
    const duration = e.end ? (parseInt(e.end) - parseInt(e.start)) + ' thn' : 'Berlanjut';
    const item = document.createElement('div');
    item.className = 'exp-item';
    item.innerHTML =
      '<div class="exp-item-left">' +
        '<div class="exp-dot"></div>' +
        '<div class="exp-line"></div>' +
      '</div>' +
      '<div class="exp-item-body">' +
        '<div class="exp-item-header">' +
          '<div>' +
            '<h5 class="exp-position">' + e.position + '</h5>' +
            '<p class="exp-company"><i class="fas fa-building"></i> ' + e.company + '</p>' +
          '</div>' +
          '<div class="exp-item-right">' +
            '<span class="exp-year">' + e.start + ' – ' + endText + '</span>' +
            '<span class="exp-duration">' + duration + '</span>' +
          '</div>' +
        '</div>' +
        (e.desc ? '<p class="exp-desc">' + e.desc + '</p>' : '') +
        '<div class="exp-actions">' +
          '<button class="pd-delete-btn exp-del-btn" data-idx="' + i + '"><i class="fas fa-trash"></i> Hapus</button>' +
        '</div>' +
      '</div>';
    list.appendChild(item);
  });

  list.querySelectorAll('.exp-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx);
      if (confirm('Hapus pengalaman ini?')) {
        const all = loadExperiences();
        all.splice(idx, 1);
        saveExperiences(all);
        renderExpList();
        syncStatsFromData();
        playClickSound();
      }
    });
  });
}

function initExperienceModal() {
  const card    = document.getElementById('stat-years-card');
  const modal   = document.getElementById('exp-modal');
  const closeBtn = document.getElementById('exp-modal-close');
  const saveBtn  = document.getElementById('exp-save-btn');
  if (!card || !modal) return;

  card.addEventListener('click', () => {
    requireAdmin(() => {
      renderExpList();
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      playClickSound();
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }
  });

  saveBtn.addEventListener('click', () => {
    const position = document.getElementById('exp-position').value.trim();
    const company  = document.getElementById('exp-company').value.trim();
    const start    = document.getElementById('exp-start').value.trim();
    const end      = document.getElementById('exp-end').value.trim();
    const desc     = document.getElementById('exp-desc').value.trim();

    if (!position || !company || !start) {
      alert('Posisi, perusahaan, dan tahun mulai wajib diisi!');
      return;
    }

    const exps = loadExperiences();
    exps.push({ position, company, start, end, desc });
    saveExperiences(exps);
    renderExpList();
    syncStatsFromData();

    // Reset form
    ['exp-position','exp-company','exp-start','exp-end','exp-desc'].forEach(id => {
      document.getElementById(id).value = '';
    });

    saveBtn.innerHTML = '<i class="fas fa-check"></i> Tersimpan!';
    saveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => {
      saveBtn.innerHTML = '<i class="fas fa-plus"></i> Tambah Pengalaman';
      saveBtn.style.background = '';
    }, 1500);
    playClickSound();
  });
}