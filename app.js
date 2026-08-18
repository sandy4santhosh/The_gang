/* ==========================================================================
   ENG // TRIO - GANG ENGINEERING PORTFOLIO APPLICATION LOGIC
   3-Person Toggle Switcher, Interactive Filters, Canvas Particles & Modals
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- DATA DICTIONARY FOR TEAM MEMBERS & MODES ---
  const MEMBER_DATA = {
    gang: {
      statusText: 'GANG MODE',
      accentColor: '#38bdf8',
      accentGlow: 'rgba(56, 189, 248, 0.35)',
      monoTag: '01 // ENGINEERING GANG SHOWCASE',
      title: 'WE WERE BORN AS ENGINEERS.',
      subtitle: `Driven by an unyielding <strong>hunger to achieve</strong>, innovate, and master complex systems. We build high-concurrency <strong>AI multi-agent frameworks</strong>, <strong>autonomous pipelines</strong>, and <strong>enterprise .NET Core platforms</strong> that solve high-stakes challenges.`,
      btnText: '<i class="fa-solid fa-layer-group"></i> Explore All Projects',
      filterTarget: 'all'
    },
    santhosh: {
      statusText: 'SANTHOSH B MODE',
      accentColor: '#06b6d4',
      accentGlow: 'rgba(6, 182, 212, 0.35)',
      monoTag: '01 // LEAD AI ENGINEER SPOTLIGHT',
      title: 'SANTHOSH B — LEAD AI ENGINEER',
      subtitle: `Architect of <strong>LangGraph Multi-Agent Systems</strong>, high-throughput <strong>vector search platforms (FAISS & Pinecone)</strong>, real-time WebSockets, and sub-millisecond biometric face recognition pipelines.`,
      btnText: '<i class="fa-solid fa-bolt"></i> View Santhosh\'s Systems',
      filterTarget: 'santhosh'
    },
    abinash: {
      statusText: 'ABINASH B MODE',
      accentColor: '#10b981',
      accentGlow: 'rgba(16, 185, 129, 0.35)',
      monoTag: '01 // FULL-STACK & AI/ML SPOTLIGHT',
      title: 'ABINASH BALARAMAN — AI & CLOUD',
      subtitle: `AWS Certified Cloud Practitioner & AI Engineer. Creator of <strong>DailyAI (Autonomous 253B Nemotron Ultra Newsroom)</strong>, SpeedFacts streaming engine, and serverless cloud architectures.`,
      btnText: '<i class="fa-solid fa-robot"></i> View Abinash\'s Systems',
      filterTarget: 'abinash'
    },
    vignesh: {
      statusText: 'VIGNESH KUMAR MODE',
      accentColor: '#f59e0b',
      accentGlow: 'rgba(245, 158, 11, 0.35)',
      monoTag: '01 // HEALTHCARE .NET DEV SPOTLIGHT',
      title: 'VIGNESH KUMAR M — HEALTHCARE .NET',
      subtitle: `Enterprise Full-Stack Developer with 3 years architecting <strong>EHR Platforms for 1,000+ concurrent users</strong>. Expert in <strong>ASP.NET to .NET Core MVC migration</strong>, HIPAA messaging, and Claude AI prompt engineering.`,
      btnText: '<i class="fa-solid fa-wrench"></i> View Vignesh\'s Systems',
      filterTarget: 'vignesh'
    }
  };

  // --- DOM ELEMENTS ---
  const toggleBtns = document.querySelectorAll('.toggle-btn');
  const brandStatus = document.getElementById('brandStatus');
  const heroMonoTag = document.getElementById('heroMonoTag');
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroPrimaryBtn = document.getElementById('heroPrimaryBtn');
  const ambientGlow = document.getElementById('ambientGlow');
  
  const avatarCards = document.querySelectorAll('.member-avatar-card');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  const resumeModal = document.getElementById('resumeModal');
  const modalTitle = document.getElementById('modalTitle');
  const resumeIframe = document.getElementById('resumeIframe');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const viewPdfBtns = document.querySelectorAll('.view-pdf-btn');
  const openGangResumeBtn = document.getElementById('openGangResumeBtn');

  let currentActiveTarget = 'gang';

  // --- 1. TOP 3-PERSON TOGGLE SWITCHER HANDLER ---
  function switchMemberMode(targetKey) {
    if (!MEMBER_DATA[targetKey]) return;
    currentActiveTarget = targetKey;
    const data = MEMBER_DATA[targetKey];

    // Update active button state in header toggle
    toggleBtns.forEach(btn => {
      if (btn.getAttribute('data-target') === targetKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update CSS active accent custom property
    document.documentElement.style.setProperty('--active-accent', data.accentColor);
    document.documentElement.style.setProperty('--active-accent-glow', data.accentGlow);

    // Fade animation on hero text content
    heroTitle.style.opacity = '0';
    heroSubtitle.style.opacity = '0';
    
    setTimeout(() => {
      brandStatus.textContent = data.statusText;
      heroMonoTag.textContent = data.monoTag;
      heroTitle.innerHTML = data.title;
      heroSubtitle.innerHTML = data.subtitle;
      heroPrimaryBtn.innerHTML = data.btnText;

      heroTitle.style.opacity = '1';
      heroSubtitle.style.opacity = '1';
    }, 150);

    // Update Avatar Cards Highlight
    avatarCards.forEach(card => {
      const member = card.getAttribute('data-member');
      if (targetKey === 'gang' || member === targetKey) {
        card.classList.add('active');
        card.style.opacity = '1';
      } else {
        card.classList.remove('active');
        card.style.opacity = '0.45';
      }
    });

    // Filter projects according to mode
    filterProjects(data.filterTarget);

    // Update filter pill UI
    filterBtns.forEach(btn => {
      if (btn.getAttribute('data-filter') === data.filterTarget) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Add Click Listeners to Header Toggle Buttons
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      switchMemberMode(target);
    });
  });

  // Add Click Listeners to Hero Avatar Cards
  avatarCards.forEach(card => {
    card.addEventListener('click', () => {
      const member = card.getAttribute('data-member');
      switchMemberMode(member);
    });
  });

  // --- 2. PROJECT FILTERING HANDLER ---
  function filterProjects(filterValue) {
    projectCards.forEach(card => {
      const owner = card.getAttribute('data-owner');
      const category = card.getAttribute('data-category') || '';

      if (filterValue === 'all') {
        card.style.display = 'flex';
        setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
      } else if (filterValue === owner || category.includes(filterValue)) {
        card.style.display = 'flex';
        setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px)';
        setTimeout(() => { card.style.display = 'none'; }, 200);
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProjects(filter);
    });
  });

  // --- 3. RESUME PDF MODAL PREVIEW ---
  viewPdfBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pdfFile = btn.getAttribute('data-pdf');
      const memberName = btn.getAttribute('data-name');
      
      modalTitle.textContent = `${memberName} — Resume PDF`;
      resumeIframe.src = encodeURI(pdfFile);
      resumeModal.classList.add('open');
    });
  });

  if (openGangResumeBtn) {
    openGangResumeBtn.addEventListener('click', () => {
      // Default to Santhosh resume or current selected member
      let pdfFile = 'Santhosh_B__CV 3.pdf';
      let name = 'Santhosh B';
      if (currentActiveTarget === 'abinash') {
        pdfFile = 'Abinash_Balaraman _Resume.pdf';
        name = 'Abinash Balaraman';
      } else if (currentActiveTarget === 'vignesh') {
        pdfFile = 'VigneshKumarMResume.pdf (2).pdf';
        name = 'Vignesh Kumar M';
      }
      modalTitle.textContent = `${name} — Resume PDF`;
      resumeIframe.src = encodeURI(pdfFile);
      resumeModal.classList.add('open');
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      resumeModal.classList.remove('open');
      resumeIframe.src = '';
    });
  }

  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        resumeModal.classList.remove('open');
        resumeIframe.src = '';
      }
    });
  }

  // --- 4. PARTICLE CANVAS ANIMATION ---
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 1.5 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        ctx.fill();
      }
    }

    // Initialize 60 particles
    for (let i = 0; i < 60; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }

});
