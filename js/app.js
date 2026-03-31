/* ============================================
   SHM Interactive Platform — Core Application
   ============================================ */

const SHMApp = (() => {
    // ----- Week Data -----
    const weeks = [
        { num: 1, icon: '📋', title: 'Introduction & Course Outline', summary: 'Overview of structural identification and health monitoring: motivation, scope, and roadmap of the course.' },
        { num: 2, icon: '🔩', title: 'Vibration Theory A — SDOF Systems', summary: 'Single degree-of-freedom dynamics: equation of motion, free/forced vibration, natural frequency, damping ratio, and frequency response.' },
        { num: 3, icon: '🏗️', title: 'Vibration Theory B — MDOF Systems', summary: 'Multi degree-of-freedom dynamics: mass/stiffness/damping matrices, eigenvalue problem, mode shapes, and modal superposition.' },
        { num: 4, icon: '📐', title: 'State-Space Representation', summary: 'First-order state-space formulation: conversion from second-order, state transition matrix, observability, and controllability.' },
        { num: 5, icon: '🔄', title: 'Transform Methods', summary: 'Laplace and Fourier transforms: transfer functions, poles/zeros, frequency response functions, and spectral representations.' },
        { num: 6, icon: '📊', title: 'Digital Signals & Systems', summary: 'Sampling theory, Nyquist criterion, aliasing, quantization, and discrete-time signal processing fundamentals.' },
        { num: 7, icon: '🔀', title: 'Continuous-to-Discrete Transformations', summary: 'Zero-order hold, Tustin (bilinear) method, Z-transform, and discrete state-space models.' },
        { num: 8, icon: '📈', title: 'Nonparametric Identification', summary: 'Transient analysis, correlation functions, spectral analysis, PSD estimation (Welch method), and frequency-domain identification.' },
        { num: 9, icon: '📉', title: 'Parametric Identification', summary: 'ARX/ARMAX models, least-squares estimation, maximum likelihood, prediction error methods, and model order selection.' },
        { num: 10, icon: '🧮', title: 'Subspace Identification A', summary: 'Hankel matrix construction, singular value decomposition, observability matrix recovery, and the ERA algorithm.' },
        { num: 11, icon: '🔬', title: 'Subspace Identification B', summary: 'N4SID, stochastic subspace identification (SSI), covariance-driven vs data-driven methods, and stabilization diagrams.' },
        { num: 12, icon: '👁️', title: 'State Observers', summary: 'Luenberger observer, Kalman filter derivation, state estimation for structural systems, and observer design criteria.' },
        { num: 13, icon: '🩺', title: 'Structural Health Monitoring', summary: 'Damage detection paradigm (Rytter levels), frequency-based methods, mode shape curvature, statistical pattern recognition, and sensor placement.' },
        { num: 14, icon: '🎓', title: 'Conclusion & Outlook', summary: 'Course summary, emerging trends: machine learning in SHM, digital twins, autonomous monitoring, and future challenges.' }
    ];

    let currentWeek = null;
    let currentTab = 'theory';

    // ----- Initialize -----
    function init() {
        buildNavigation();
        setupTabListeners();
        setupThemeToggle();
        setupSidebarToggle();

        // Check URL hash
        const hash = window.location.hash;
        if (hash && hash.startsWith('#week-')) {
            const w = parseInt(hash.replace('#week-', ''));
            if (w >= 1 && w <= 14) {
                navigate(w);
                return;
            }
        }
        if (hash === '#supp') {
            navigate('supp');
            return;
        }
    }

    // ----- Build Sidebar Navigation -----
    function buildNavigation() {
        const navList = document.getElementById('nav-list');
        navList.innerHTML = weeks.map(w => `
            <li>
                <a href="#" data-week="${w.num}" class="nav-link">
                    <span class="nav-week-num">${w.num}</span>
                    <span>${w.title}</span>
                </a>
            </li>
        `).join('');

        navList.addEventListener('click', (e) => {
            const link = e.target.closest('.nav-link');
            if (link) {
                e.preventDefault();
                const week = link.dataset.week;
                navigate(week === 'supp' ? 'supp' : parseInt(week));
            }
        });

        // Supplementary link
        document.querySelector('[data-week="supp"]').addEventListener('click', (e) => {
            e.preventDefault();
            navigate('supp');
        });
    }

    // ----- Navigate to Week -----
    function navigate(weekNum) {
        currentWeek = weekNum;
        currentTab = 'theory';

        // Update sidebar active state
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[data-week="${weekNum}"]`);
        if (activeLink) activeLink.classList.add('active');

        // Hide welcome, show content
        document.getElementById('welcome-screen').style.display = 'none';
        document.getElementById('week-content').style.display = 'block';

        // Update header
        if (weekNum === 'supp') {
            document.getElementById('week-badge').textContent = 'Supplementary';
            document.getElementById('week-title').textContent = 'Supplementary Materials';
            document.getElementById('week-summary').textContent = 'Additional mathematical background: probability theory, Welch method, Wold decomposition theorem.';
        } else {
            const week = weeks.find(w => w.num === weekNum);
            document.getElementById('week-badge').textContent = `Week ${week.num}`;
            document.getElementById('week-title').textContent = week.title;
            document.getElementById('week-summary').textContent = week.summary;
        }

        // Reset tabs
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.tab-btn[data-tab="theory"]').classList.add('active');
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        document.getElementById('panel-theory').classList.add('active');

        // Update navigation buttons
        updateNavButtons();

        // Load content
        loadContent(weekNum, 'theory');

        // Update URL hash
        window.location.hash = weekNum === 'supp' ? 'supp' : `week-${weekNum}`;

        // Scroll to top
        document.getElementById('main-content').scrollTop = 0;
        window.scrollTo(0, 0);

        // Close mobile sidebar
        document.getElementById('sidebar').classList.remove('mobile-open');
    }

    // ----- Load Content -----
    function loadContent(weekNum, tab) {
        const containerId = `${tab === 'theory' ? 'theory' : tab === 'visualization' ? 'viz' : 'problems'}-content`;
        const container = document.getElementById(containerId);

        if (tab === 'theory') {
            if (typeof SHMContent !== 'undefined') {
                container.innerHTML = SHMContent.getTheory(weekNum);
                renderMath(container);
            } else {
                container.innerHTML = '<div class="spinner"></div>';
            }
        } else if (tab === 'visualization') {
            if (typeof SHMViz !== 'undefined') {
                SHMViz.destroy(); // cleanup previous
                container.innerHTML = '';
                SHMViz.render(weekNum, container);
                renderMath(container);
            } else {
                container.innerHTML = '<p class="text-muted">Visualizations loading...</p>';
            }
        } else if (tab === 'problems') {
            if (typeof SHMProblems !== 'undefined') {
                SHMProblems.render(weekNum, container);
                renderMath(container);
            } else {
                container.innerHTML = '<p class="text-muted">Problems loading...</p>';
            }
        }
    }

    // ----- Render Math (KaTeX) -----
    function renderMath(element) {
        if (typeof renderMathInElement === 'function') {
            renderMathInElement(element, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false },
                    { left: '\\[', right: '\\]', display: true },
                    { left: '\\(', right: '\\)', display: false }
                ],
                throwOnError: false
            });
        } else {
            // Retry after a short delay (KaTeX might still be loading)
            setTimeout(() => {
                if (typeof renderMathInElement === 'function') {
                    renderMathInElement(element, {
                        delimiters: [
                            { left: '$$', right: '$$', display: true },
                            { left: '$', right: '$', display: false },
                            { left: '\\[', right: '\\]', display: true },
                            { left: '\\(', right: '\\)', display: false }
                        ],
                        throwOnError: false
                    });
                }
            }, 500);
        }
    }

    // ----- Tab Switching -----
    function setupTabListeners() {
        document.getElementById('tab-bar').addEventListener('click', (e) => {
            const btn = e.target.closest('.tab-btn');
            if (!btn) return;
            const tab = btn.dataset.tab;
            if (tab === currentTab) return;

            currentTab = tab;

            // Update active tab button
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update active panel
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            document.getElementById(`panel-${tab}`).classList.add('active');

            // Load content
            loadContent(currentWeek, tab);
        });
    }

    // ----- Theme Toggle -----
    function setupThemeToggle() {
        const btn = document.getElementById('theme-toggle');
        btn.addEventListener('click', () => {
            const html = document.documentElement;
            const isDark = html.getAttribute('data-theme') === 'dark';
            html.setAttribute('data-theme', isDark ? 'light' : 'dark');
            btn.textContent = isDark ? '☀' : '☽';
        });
    }

    // ----- Sidebar Toggle -----
    function setupSidebarToggle() {
        const btn = document.getElementById('sidebar-toggle');
        const sidebar = document.getElementById('sidebar');
        btn.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.toggle('mobile-open');
            } else {
                sidebar.classList.toggle('collapsed');
            }
        });
    }

    // ----- Navigation Buttons -----
    function updateNavButtons() {
        const prevBtn = document.getElementById('prev-week');
        const nextBtn = document.getElementById('next-week');

        if (currentWeek === 'supp') {
            prevBtn.style.display = 'inline-flex';
            prevBtn.onclick = () => navigate(14);
            nextBtn.style.display = 'none';
        } else {
            prevBtn.style.display = currentWeek > 1 ? 'inline-flex' : 'none';
            nextBtn.style.display = currentWeek < 14 ? 'inline-flex' : 'inline-flex';

            prevBtn.onclick = () => { if (currentWeek > 1) navigate(currentWeek - 1); };
            nextBtn.onclick = () => {
                if (currentWeek < 14) navigate(currentWeek + 1);
                else navigate('supp');
            };
            nextBtn.textContent = currentWeek === 14 ? 'Supplementary →' : 'Next Week →';
        }
    }

    function prevWeek() {
        if (currentWeek === 'supp') navigate(14);
        else if (currentWeek > 1) navigate(currentWeek - 1);
    }

    function nextWeek() {
        if (currentWeek === 'supp') return;
        if (currentWeek < 14) navigate(currentWeek + 1);
        else navigate('supp');
    }

    // ----- Public API -----
    return {
        init,
        navigate,
        prevWeek,
        nextWeek,
        renderMath,
        weeks,
        getCurrentWeek: () => currentWeek
    };
})();

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    SHMApp.init();
});
