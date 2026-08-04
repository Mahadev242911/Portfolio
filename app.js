document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // Web3Forms Configuration
    // ✅ TO ACTIVATE EMAIL DELIVERY:
    //    1. Go to: https://web3forms.com
    //    2. Enter: gunarajeswari2411@gmail.com
    //    3. Check your inbox → click "Confirm Email"
    //    4. Copy your Access Key from the email
    //    5. Paste it below replacing YOUR_ACCESS_KEY
    // ==========================================
    const WEB3FORMS_KEY = 'YOUR_ACCESS_KEY';
    const OWNER_EMAIL = 'gunarajeswari2411@gmail.com';
    const formReady = WEB3FORMS_KEY !== 'YOUR_ACCESS_KEY';

    async function sendViaWeb3Forms(payload) {
        const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...payload })
        });
        return res.json();
    }

    // ==========================================
    // IntersectionObserver Scroll Reveal Engine
    // ==========================================
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight) {
            el.classList.add('hidden-below');
        } else {
            el.querySelectorAll('.meter-fill').forEach(fill => {
                const w = fill.getAttribute('data-width');
                if (w) fill.style.width = w;
            });
        }
    });

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('hidden-below');
                entry.target.classList.add('appeared');
                entry.target.querySelectorAll('.meter-fill').forEach(fill => {
                    const w = fill.getAttribute('data-width');
                    if (w) fill.style.width = w;
                });
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(el => scrollObserver.observe(el));

    // ==========================================
    // Interactive Particle Canvas Background
    // ==========================================
    const pCanvas = document.getElementById('particle-canvas');
    if (pCanvas) {
        const pCtx = pCanvas.getContext('2d');
        let pWidth = (pCanvas.width = window.innerWidth);
        let pHeight = (pCanvas.height = window.innerHeight);
        let particles = [];
        const particleCount = Math.min(Math.floor(pWidth / 20), 60);

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * pWidth,
                y: Math.random() * pHeight,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
        window.addEventListener('resize', () => {
            pWidth = pCanvas.width = window.innerWidth;
            pHeight = pCanvas.height = window.innerHeight;
        });
        function animateParticles() {
            pCtx.clearRect(0, 0, pWidth, pHeight);
            const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
            const nodeColor = 'rgba(99, 102, 241, ';
            const lineColor = isDark ? 'rgba(6, 182, 212, ' : 'rgba(99, 102, 241, ';
            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > pWidth) p.vx *= -1;
                if (p.y < 0 || p.y > pHeight) p.vy *= -1;
                pCtx.fillStyle = nodeColor + (isDark ? '0.6)' : '0.4)');
                pCtx.beginPath(); pCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); pCtx.fill();
                for (let j = i + 1; j < particles.length; j++) {
                    let p2 = particles[j];
                    let dx = p.x - p2.x, dy = p.y - p2.y;
                    let dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 130) {
                        let alpha = (1 - dist / 130) * (isDark ? 0.15 : 0.08);
                        pCtx.strokeStyle = lineColor + alpha + ')';
                        pCtx.lineWidth = 1;
                        pCtx.beginPath(); pCtx.moveTo(p.x, p.y); pCtx.lineTo(p2.x, p2.y); pCtx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }


    // ==========================================
    // Mobile Navigation
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            icon.className = navMenu.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-bars';
            });
        });
    }

    // ==========================================
    // FIX 2: Project Category Filter System
    // ==========================================
    const filterChips = document.querySelectorAll('.filter-chip');
    const projectCards = document.querySelectorAll('.project-card');

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const filterVal = chip.getAttribute('data-filter');
            projectCards.forEach(card => {
                const catAttr = card.getAttribute('data-category') || '';
                const cats = catAttr.split(' ');
                const show = filterVal === 'all' || cats.includes(filterVal);
                card.style.display = show ? 'flex' : 'none';
                card.style.flexDirection = show ? 'column' : '';
                card.style.opacity = show ? '1' : '0';
            });
        });
    });

    // ==========================================
    // FIX 2: Detailed Project Modal
    // ==========================================
    const projectsData = [
        {
            title: "Autonomous Water Surface Cleaning Robot",
            badge: "🏆 Best Project Award Winner — AI & Robotics",
            overview: "An AI-powered autonomous robotic system designed to detect, track, and collect floating waste from water bodies using real-time computer vision and IoT technologies.\n\nThis project addresses the growing problem of water pollution caused by floating plastic bottles, wrappers, and organic debris. The robot uses a YOLO-based object detection model to identify waste in real time through a camera mounted on the robot. Once waste is detected, the robot automatically calculates the optimal path, navigates toward the target, and collects it using a conveyor-based collection mechanism with minimal human intervention.\n\nThe system is powered by a Raspberry Pi, which processes camera input, controls robot movement, and integrates environmental sensors to monitor pH, turbidity, and temperature.",
            features: [
                "🤖 AI-powered real-time waste detection using YOLO",
                "🎯 Autonomous target tracking and navigation",
                "♻️ Automatic floating waste collection via conveyor mechanism",
                "📷 Computer vision-based object detection (OpenCV)",
                "🛥️ Raspberry Pi controlled robotic system",
                "🌊 IoT-based water quality monitoring (pH, Turbidity & Temperature)",
                "⚡ Real-time interactive simulation with dynamic debris spawning",
                "📊 Live robot status and debris collection statistics"
            ],
            tech: ["YOLO", "Python", "OpenCV", "Raspberry Pi", "IoT Sensors", "Embedded Systems", "Computer Vision"],
            impact: ""
        },
        {
            title: "NEXI5 Enterprise Java Full-Stack Suite",
            badge: "Charani Infotech Internship Project — Java Enterprise",
            overview: "An industry-grade HRM portal managing employee attendance, role-based security logs, recruitment pipelines, and HR analytics — built at Charani Infotech Pvt Ltd.",
            features: [
                "Modular, responsive UI views following clean SDLC guidelines.",
                "Google Firestore cloud pipelines with secure multi-role access rules.",
                "Optimized backend API routines reducing administrative log delays during peak activity.",
                "Recruitment candidate pipeline management with automated analytics dashboards."
            ],
            tech: ["Java", "Firestore DB", "JavaScript", "HTML5/CSS3", "Role-Based Access Control"],
            impact: "Streamlined HR administrative workflow and secure attendance auditing across departments."
        },
        {
            title: "Value Invest Zone Financial Web Portal",
            badge: "Full-Stack FinTech Web Application",
            overview: "A modern, responsive financial analytical portal with real-time stock metrics, interactive charts, and investment calculator tools.",
            features: [
                "Modular React.js client with optimized state management.",
                "Node.js backend handling live market feeds and calculation endpoints.",
                "Fully responsive CSS with accessible component hierarchies.",
                "Interactive investment calculators with instant ROI visualizer graphs."
            ],
            tech: ["React.js", "Node.js", "Express", "HTML5/CSS3", "REST APIs"],
            impact: "Delivered load times under 1.2s with smooth cross-device accessibility."
        },
        {
            title: "Portfolio & System UI Architecture in Figma",
            badge: "UI/UX Prototyping & Design System",
            overview: "A comprehensive UI/UX prototyping initiative establishing visual hierarchy, design tokens, and responsive wireframe blueprints from mobile to desktop.",
            features: [
                "Figma AutoLayout components for scalable cards, modals, and navigation.",
                "Accessible color system with glassmorphic dark mode standards.",
                "Interactive high-fidelity wireframes detailing key user flows and transitions.",
                "Complete design token system for consistent styling across all components."
            ],
            tech: ["Figma", "UI/UX Design", "Wireframing", "Design Tokens", "Design System"],
            impact: "Established the architectural UI blueprint used for high-impact responsive portfolio deployments."
        }
    ];

    const projectModal = document.getElementById('project-modal');
    const modalProjectTitle = document.getElementById('modal-project-title');
    const modalProjectContent = document.getElementById('modal-project-content');

    document.querySelectorAll('.view-project-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.getAttribute('data-project'));
            const proj = projectsData[index];
            if (!proj || !projectModal) return;

            modalProjectTitle.textContent = proj.title;
            modalProjectContent.innerHTML = `
                <div style="padding:0.5rem 0">
                    <div style="display:inline-block;padding:0.35rem 1rem;background:rgba(99,102,241,0.15);border:1px solid rgba(99,102,241,0.4);border-radius:9999px;font-size:0.8rem;font-weight:700;color:#6366f1;margin-bottom:1.2rem;">${proj.badge}</div>
                    <p style="font-size:1rem;line-height:1.7;margin-bottom:1.5rem;color:#94a3b8;">${proj.overview.split('\n\n').map(p => `<span style="display:block;margin-bottom:0.8rem;">${p}</span>`).join('')}</p>

                    <h4 style="color:#06b6d4;font-size:1rem;margin-bottom:0.8rem;font-family:'Outfit',sans-serif;">✦ Key Highlights</h4>
                    <ul style="padding-left:1.4rem;margin-bottom:1.5rem;list-style:disc;">
                        ${proj.features.map(f => `<li style="margin-bottom:0.6rem;color:#cbd5e1;font-size:0.95rem;">${f}</li>`).join('')}
                    </ul>

                    <h4 style="color:#06b6d4;font-size:1rem;margin-bottom:0.8rem;font-family:'Outfit',sans-serif;">⚙ Technologies Used</h4>
                    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.5rem;">
                        ${proj.tech.map(t => `<span style="padding:0.3rem 0.8rem;background:rgba(30,41,59,0.8);border:1px solid rgba(255,255,255,0.08);border-radius:8px;font-size:0.82rem;font-weight:600;color:#cbd5e1;">${t}</span>`).join('')}
                    </div>

                    <div style="padding:1rem 1.2rem;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.3);border-radius:12px;">
                        <strong style="color:#10b981;">📊 Measured Impact: </strong>
                        <span style="color:#f8fafc;">${proj.impact}</span>
                    </div>
                </div>
            `;
            projectModal.classList.add('active');
        });
    });

    [document.getElementById('close-project-modal'), document.getElementById('close-project-modal-btn')].forEach(btn => {
        if (btn) btn.addEventListener('click', () => projectModal.classList.remove('active'));
    });
    if (projectModal) {
        projectModal.addEventListener('click', e => { if (e.target === projectModal) projectModal.classList.remove('active'); });
    }

    // ==========================================
    // FIX 1: Resume Download + Email Notification
    // ==========================================
    function triggerResumeDownload() {
        // Open printable resume in new tab
        const resumeWin = window.open('', '_blank');
        resumeWin.document.write(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Resume - K. Guna Rajeswari</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Outfit:wght@700;800&display=swap');
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:'Inter',sans-serif;color:#1e293b;background:#fff;padding:2.5rem;max-width:800px;margin:auto;font-size:14px;line-height:1.6}
  .resume-header{text-align:center;border-bottom:3px solid #6366f1;padding-bottom:1.2rem;margin-bottom:1.5rem}
  .resume-header h1{font-family:'Outfit',sans-serif;font-size:2rem;font-weight:800;color:#0f172a}
  .resume-header .degree{font-size:1rem;color:#6366f1;font-weight:700;margin:0.3rem 0}
  .resume-header .contact{font-size:0.88rem;color:#64748b}
  .section-title{font-family:'Outfit',sans-serif;font-size:1.1rem;font-weight:800;color:#6366f1;border-bottom:1px solid #e2e8f0;padding-bottom:0.4rem;margin:1.5rem 0 0.8rem}
  .item{margin-bottom:1rem}
  .item-header{display:flex;justify-content:space-between;align-items:flex-start}
  .item-title{font-weight:700;color:#0f172a;font-size:0.98rem}
  .item-sub{color:#6366f1;font-size:0.88rem;font-weight:600}
  .item-date{color:#94a3b8;font-size:0.82rem;white-space:nowrap}
  .item-desc{color:#475569;font-size:0.88rem;margin-top:0.3rem}
  ul{padding-left:1.2rem;margin-top:0.4rem}
  ul li{margin-bottom:0.3rem;color:#475569;font-size:0.88rem}
  .skills-grid{display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.5rem}
  .skill-tag{padding:0.2rem 0.7rem;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:6px;font-size:0.82rem;font-weight:600;color:#334155}
  .cert-row{display:flex;justify-content:space-between;padding:0.4rem 0;border-bottom:1px solid #f1f5f9}
  .print-btn{position:fixed;top:1rem;right:1rem;padding:0.6rem 1.2rem;background:linear-gradient(135deg,#6366f1,#06b6d4);color:#fff;border:none;border-radius:8px;font-family:'Outfit',sans-serif;font-weight:700;font-size:0.95rem;cursor:pointer}
  @media print{.print-btn{display:none}}
</style>
</head>
<body>
<button class="print-btn" onclick="window.print()">⬇ Save as PDF</button>

<div class="resume-header">
  <h1>K. GUNA RAJESWARI</h1>
  <div class="degree">B.Tech CSE — IoT, Cyber Security &amp; Blockchain Technology</div>
  <div class="contact">+91 8618820252 &nbsp;|&nbsp; rajeswariguna8@gmail.com &nbsp;|&nbsp; Machilipatnam, Andhra Pradesh, India &nbsp;|&nbsp; CGPA: 8.02 / 10.0</div>
</div>

<div class="section-title">EDUCATION</div>
<div class="item">
  <div class="item-header">
    <div>
      <div class="item-title">PSCMR College of Engineering &amp; Technology (JNTU Kakinada)</div>
      <div class="item-sub">B.Tech in Computer Science &amp; Engineering (IoT, Cyber Security &amp; Blockchain)</div>
    </div>
    <div class="item-date">2022 – 2026 | CGPA: 8.02</div>
  </div>
</div>

<div class="section-title">WORK EXPERIENCE</div>
<div class="item">
  <div class="item-header">
    <div>
      <div class="item-title">Java Full Stack Intern</div>
      <div class="item-sub">Charani Infotech Pvt Ltd — Hyderabad (Onsite)</div>
    </div>
    <div class="item-date">Jan 2026 – Apr 2026</div>
  </div>
  <ul>
    <li>Built NEXI5 HRM portal — employee attendance, role-based access, recruitment pipeline &amp; HR analytics.</li>
    <li>Configured Google Firestore cloud pipelines with secure multi-role data access rules.</li>
    <li>Optimized backend API routines, reducing administrative log delays during peak activity.</li>
  </ul>
</div>
<div class="item">
  <div class="item-header">
    <div>
      <div class="item-title">Full Stack Development Intern</div>
      <div class="item-sub">RudraFusion Pvt Ltd — Vijayawada (Remote)</div>
    </div>
    <div class="item-date">Jun 2025 – Dec 2025</div>
  </div>
  <ul>
    <li>Built Value Invest Zone financial analytics portal using React.js and Node.js.</li>
    <li>Streamlined web payload size, boosting layout rendering rates by 25%.</li>
    <li>Translated Figma wireframes to pixel-perfect, responsive code across all breakpoints.</li>
  </ul>
</div>

<div class="section-title">PROJECTS</div>
<div class="item">
  <div class="item-header">
    <div>
      <div class="item-title">Autonomous Water Surface Cleaning Robot</div>
      <div class="item-sub">🏆 Best Project Award — AI Vision + Robotics + Embedded Systems</div>
    </div>
  </div>
  <div class="item-desc">Final-year capstone project using computer vision to detect, track, and autonomously collect floating aquatic debris. Embedded microcontrollers handle propulsion and intake sweepers.</div>
  <div style="margin-top:0.4rem;"><span class="skill-tag">Python</span><span class="skill-tag">OpenCV</span><span class="skill-tag">IoT Sensors</span><span class="skill-tag">Pathfinding</span><span class="skill-tag">Microcontrollers</span></div>
</div>
<div class="item">
  <div class="item-header">
    <div>
      <div class="item-title">NEXI5 Enterprise Java HRM Portal</div>
      <div class="item-sub">Charani Infotech — Java Enterprise + Firestore</div>
    </div>
  </div>
  <div class="item-desc">Industry-grade enterprise HR portal with attendance tracking, role-based access logs, recruitment pipelines, and automated HR analytics dashboards.</div>
</div>

<div class="section-title">TECHNICAL SKILLS</div>
<div class="skills-grid">
  <span class="skill-tag">Python</span><span class="skill-tag">Java</span><span class="skill-tag">JavaScript (ES6+)</span>
  <span class="skill-tag">HTML5 / CSS3</span><span class="skill-tag">React.js</span><span class="skill-tag">Node.js</span>
  <span class="skill-tag">SQL / MySQL</span><span class="skill-tag">Firebase Firestore</span><span class="skill-tag">Git / GitHub</span>
  <span class="skill-tag">Cybersecurity Principles</span><span class="skill-tag">Blockchain Technology</span>
  <span class="skill-tag">IoT / Embedded Systems</span><span class="skill-tag">Computer Vision</span><span class="skill-tag">Figma</span>
</div>

<div class="section-title">CERTIFICATIONS &amp; AWARDS</div>
<div class="cert-row"><span>HackerRank — Python Programming (Basic)</span><span style="color:#6366f1;font-weight:600;">Certified</span></div>
<div class="cert-row"><span>CodeTantra — Python Programming Specialist (ID: 0428)</span><span style="color:#6366f1;font-weight:600;">Certified</span></div>
<div class="cert-row"><span>Infosys Springboard — Pragati Cohort 5</span><span style="color:#6366f1;font-weight:600;">Completed</span></div>
<div class="cert-row"><span>Supraja Technologies Hackathon — Best Student Award</span><span style="color:#10b981;font-weight:700;">🏆 Winner</span></div>

</body>
</html>`);
        resumeWin.document.close();

        // Send email notification to gunarajeswari2411@gmail.com
        if (formReady) {
            sendViaWeb3Forms({
                subject: '🔔 Someone Downloaded Your Resume!',
                message: `Resume downloaded at: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}\nPage: ${window.location.href}`
            }).catch(err => console.log('Resume notify error:', err));
        }
    }

    // Wire up all resume buttons
    ['open-resume-btn', 'hero-resume-btn'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', triggerResumeDownload);
    });

    // Resume modal close buttons (keep modal working too)
    const resumeModal = document.getElementById('resume-modal');
    ['close-resume-modal', 'close-resume-modal-btn'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', () => resumeModal && resumeModal.classList.remove('active'));
    });
    if (resumeModal) {
        resumeModal.addEventListener('click', e => { if (e.target === resumeModal) resumeModal.classList.remove('active'); });
    }

    // ==========================================
    // FIX 3: AI Water Sweeper Simulator Canvas
    // Click on canvas = spawn debris at that position
    // ==========================================
    const aiCanvas = document.getElementById('ai-sim-canvas');
    if (aiCanvas) {
        const aiCtx = aiCanvas.getContext('2d');
        const trashCountEl = document.getElementById('trash-count');
        const botStatusEl = document.getElementById('bot-status');
        const spawnBtn = document.getElementById('spawn-debris-btn');
        const resetBtn = document.getElementById('reset-sim-btn');

        let cleanBot = { x: 50, y: 50, speed: 2.2, angle: 0 };
        let debrisTargets = [];
        let scoreTrash = 0;

        function resizeAiCanvas() {
            if (!aiCanvas.parentNode) return;
            const parent = aiCanvas.parentNode;
            aiCanvas.width = parent.clientWidth || 700;
            aiCanvas.height = parent.clientHeight || 280;
        }
        resizeAiCanvas();
        window.addEventListener('resize', resizeAiCanvas);

        function addDebrisAt(x, y) {
            debrisTargets.push({
                x: x || Math.random() * (aiCanvas.width - 80) + 40,
                y: y || Math.random() * (aiCanvas.height - 80) + 40,
                r: Math.random() * 4 + 5,
                type: Math.random() > 0.5 ? 'PET_Bottle' : 'Plastic_Waste',
                confidence: (Math.random() * 10 + 88).toFixed(1)
            });
        }

        // Spawn initial debris
        for (let i = 0; i < 5; i++) addDebrisAt();

        // ✅ FIX: Click on canvas to spawn debris at exact click position
        aiCanvas.addEventListener('click', (e) => {
            const rect = aiCanvas.getBoundingClientRect();
            const scaleX = aiCanvas.width / rect.width;
            const scaleY = aiCanvas.height / rect.height;
            const x = (e.clientX - rect.left) * scaleX;
            const y = (e.clientY - rect.top) * scaleY;
            addDebrisAt(x, y);
        });
        aiCanvas.style.cursor = 'crosshair';

        // Spawn debris button → adds random debris
        if (spawnBtn) spawnBtn.addEventListener('click', () => addDebrisAt());

        // Reset button
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                scoreTrash = 0;
                debrisTargets = [];
                cleanBot = { x: 50, y: 50, speed: 2.2, angle: 0 };
                for (let i = 0; i < 5; i++) addDebrisAt();
                if (trashCountEl) trashCountEl.textContent = '0';
                if (botStatusEl) botStatusEl.textContent = 'ACQUIRING';
            });
        }

        function updateAiSim() {
            if (debrisTargets.length > 0) {
                let closestIndex = 0, minDist = Infinity;
                debrisTargets.forEach((t, i) => {
                    const dx = t.x - cleanBot.x, dy = t.y - cleanBot.y;
                    const d = Math.sqrt(dx * dx + dy * dy);
                    if (d < minDist) { minDist = d; closestIndex = i; }
                });

                const target = debrisTargets[closestIndex];
                const dx = target.x - cleanBot.x, dy = target.y - cleanBot.y;
                cleanBot.angle = Math.atan2(dy, dx);

                if (minDist > 10) {
                    cleanBot.x += Math.cos(cleanBot.angle) * cleanBot.speed;
                    cleanBot.y += Math.sin(cleanBot.angle) * cleanBot.speed;
                    if (botStatusEl) botStatusEl.textContent = 'LOCKED ON';
                } else {
                    debrisTargets.splice(closestIndex, 1);
                    scoreTrash++;
                    if (trashCountEl) trashCountEl.textContent = scoreTrash;
                }
            } else {
                if (botStatusEl) botStatusEl.textContent = 'SEEKING — Click canvas to add debris';
            }
        }

        function drawAiSim() {
            const w = aiCanvas.width || 700;
            const h = aiCanvas.height || 280;
            aiCtx.clearRect(0, 0, w, h);

            // Grid lines
            aiCtx.strokeStyle = 'rgba(6,182,212,0.10)';
            aiCtx.lineWidth = 1;
            for (let x = 0; x < w; x += 30) { aiCtx.beginPath(); aiCtx.moveTo(x, 0); aiCtx.lineTo(x, h); aiCtx.stroke(); }
            for (let y = 0; y < h; y += 30) { aiCtx.beginPath(); aiCtx.moveTo(0, y); aiCtx.lineTo(w, y); aiCtx.stroke(); }

            // Hint text if no debris
            if (debrisTargets.length === 0) {
                aiCtx.fillStyle = 'rgba(6,182,212,0.35)';
                aiCtx.font = '14px JetBrains Mono, monospace';
                aiCtx.textAlign = 'center';
                aiCtx.fillText('👆 Click anywhere here to spawn debris', w / 2, h / 2);
                aiCtx.textAlign = 'left';
            }

            // Draw debris
            debrisTargets.forEach(target => {
                const size = target.r * 2.2;
                // CV bounding box
                aiCtx.strokeStyle = '#06b6d4';
                aiCtx.lineWidth = 1;
                aiCtx.strokeRect(target.x - size, target.y - size, size * 2, size * 2);
                // Debris dot
                aiCtx.fillStyle = '#f43f5e';
                aiCtx.beginPath(); aiCtx.arc(target.x, target.y, target.r, 0, Math.PI * 2); aiCtx.fill();
                // Label
                aiCtx.fillStyle = '#06b6d4';
                aiCtx.font = '9px JetBrains Mono, monospace';
                aiCtx.fillText(`${target.type} [${target.confidence}%]`, target.x - size, target.y - size - 4);
            });

            // Draw robot
            aiCtx.save();
            aiCtx.translate(cleanBot.x, cleanBot.y);
            aiCtx.rotate(cleanBot.angle);
            // Vision cone
            aiCtx.fillStyle = 'rgba(16,185,129,0.18)';
            aiCtx.beginPath(); aiCtx.moveTo(0, 0); aiCtx.arc(0, 0, 70, -0.35, 0.35); aiCtx.closePath(); aiCtx.fill();
            // Robot body
            aiCtx.fillStyle = '#6366f1';
            aiCtx.beginPath();
            if (aiCtx.roundRect) { aiCtx.roundRect(-12, -8, 24, 16, 4); } else { aiCtx.rect(-12, -8, 24, 16); }
            aiCtx.fill();
            // Front LED
            aiCtx.fillStyle = '#06b6d4';
            aiCtx.beginPath(); aiCtx.arc(10, 0, 3.5, 0, Math.PI * 2); aiCtx.fill();
            aiCtx.restore();
        }

        function aiSimLoop() { updateAiSim(); drawAiSim(); requestAnimationFrame(aiSimLoop); }
        aiSimLoop();
    }
    // ==========================================
    // Contact Form Submit Logic
    // ==========================================
    const form = document.getElementById('contact-form');
    if (form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const formFeedback = document.getElementById('form-feedback');

        const subjectSelect = document.getElementById('contact-subject');
        const otherSubjectGroup = document.getElementById('other-subject-group');
        const otherSubjectInput = document.getElementById('other-subject');

        if (subjectSelect && otherSubjectGroup && otherSubjectInput) {
            subjectSelect.addEventListener('change', (e) => {
                if (e.target.value === 'Other') {
                    otherSubjectGroup.style.display = 'block';
                    otherSubjectInput.required = true;
                } else {
                    otherSubjectGroup.style.display = 'none';
                    otherSubjectInput.required = false;
                    otherSubjectInput.value = '';
                }
            });
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            // Fallback just in case the hidden input is missing
            if (!formData.has("access_key")) {
                formData.append("access_key", "43eab6cc-daee-4179-beeb-dce147fa5d45");
            }

            const originalText = submitBtn.innerHTML;

            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;
            if (formFeedback) {
                formFeedback.style.display = 'block';
                formFeedback.style.color = 'var(--accent-cyan)';
                formFeedback.textContent = '⏳ Sending your message...';
            }

            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData
                });

                const data = await response.json();

                if (response.ok) {
                    if (formFeedback) {
                        formFeedback.style.color = 'var(--accent-emerald)';
                        formFeedback.textContent = "✅ Success! Your message has been sent.";
                    }
                    form.reset();
                    if (otherSubjectGroup) {
                        otherSubjectGroup.style.display = 'none';
                        if (otherSubjectInput) otherSubjectInput.required = false;
                    }
                } else {
                    if (formFeedback) {
                        formFeedback.style.color = '#f43f5e';
                        formFeedback.textContent = "❌ Error: " + data.message;
                    }
                }

            } catch (error) {
                if (formFeedback) {
                    formFeedback.style.color = '#f43f5e';
                    formFeedback.textContent = "❌ Something went wrong. Please try again.";
                }
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                setTimeout(() => { if (formFeedback) formFeedback.style.display = 'none'; }, 6000);
            }
        });
    }

});
