/* ============================================
   SHM Interactive Visualizations Engine
   ============================================ */

const SHMViz = (() => {
    let charts = [];
    let animationFrames = [];
    let intervals = [];

    function destroy() {
        charts.forEach(c => { try { c.destroy(); } catch(e){} });
        charts = [];
        animationFrames.forEach(id => cancelAnimationFrame(id));
        animationFrames = [];
        intervals.forEach(id => clearInterval(id));
        intervals = [];
    }

    function newChart(ctx, config) {
        const c = new Chart(ctx, config);
        charts.push(c);
        return c;
    }

    function render(weekNum, container) {
        const fn = vizRenderers[weekNum];
        if (fn) {
            fn(container);
        } else {
            container.innerHTML = '<p class="text-muted">Visualization for this topic is under development.</p>';
        }
    }

    // =========== Chart defaults ===========
    const darkGrid = { color: 'rgba(255,255,255,0.07)' };
    const darkTick = { color: '#6b7094' };
    const defaultScales = (xLabel, yLabel) => ({
        x: { title: { display: true, text: xLabel, color: '#a0a4b8' }, grid: darkGrid, ticks: darkTick },
        y: { title: { display: true, text: yLabel, color: '#a0a4b8' }, grid: darkGrid, ticks: darkTick }
    });

    // =========== Helper: slider control ===========
    function sliderControl(id, label, min, max, step, value, unit) {
        return `
        <div class="control-group">
            <label>${label}</label>
            <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">
            <span class="value-display" id="${id}-val">${value} ${unit || ''}</span>
        </div>`;
    }

    function bindSlider(id, unit, callback) {
        const el = document.getElementById(id);
        const valEl = document.getElementById(id + '-val');
        if (!el) return;
        el.addEventListener('input', () => {
            const v = parseFloat(el.value);
            valEl.textContent = v + ' ' + (unit || '');
            callback(v);
        });
    }

    // =========== Generate time array ===========
    function linspace(a, b, n) {
        const arr = [];
        const step = (b - a) / (n - 1);
        for (let i = 0; i < n; i++) arr.push(a + i * step);
        return arr;
    }

    // =========================================
    //            VISUALIZATION RENDERERS
    // =========================================
    const vizRenderers = {};

    // ========== WEEK 1: Introduction ==========
    vizRenderers[1] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>SHM Pipeline Overview</h4>
            <p style="color:var(--text-secondary); margin-bottom:16px;">
                Structural Health Monitoring follows a systematic pipeline.
                Click each stage to learn more.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
                ${['Excitation','Sensors','Data Acquisition','Signal Processing','Feature Extraction','Statistical Decision'].map((s,i) => 
                    `<button class="btn-secondary btn-small shm-stage-btn" data-idx="${i}" style="flex:1;min-width:140px;">${i+1}. ${s}</button>`
                ).join('')}
            </div>
            <div id="stage-info" class="concept-card highlight" style="min-height:80px;">
                <h5>Click a Stage Above</h5>
                <p>Explore each step of the SHM pipeline.</p>
            </div>
        </div>
        <div class="viz-container">
            <h4>Rytter's Damage Identification Levels</h4>
            <div class="chart-container"><canvas id="rytter-chart"></canvas></div>
        </div>`;

        const stageInfo = [
            { title: 'Stage 1: Excitation', desc: 'The structure is excited by operational loads (ambient: wind, traffic, earthquakes) or controlled inputs (impact hammer, shaker). Ambient excitation is preferred in practice because it requires no artificial forcing.' },
            { title: 'Stage 2: Sensors', desc: 'Accelerometers, strain gauges, displacement transducers, GPS, fiber-optic sensors are deployed at key locations. Sensor placement is critical — it determines observability of target modes.' },
            { title: 'Stage 3: Data Acquisition', desc: 'Continuous or triggered recording of time histories. Key parameters: sampling rate (must satisfy Nyquist), resolution (ADC bits), synchronization across channels.' },
            { title: 'Stage 4: Signal Processing', desc: 'Raw data is filtered (anti-aliasing, band-pass), windowed, and transformed. Fourier analysis, Welch PSD estimation, and correlation analysis extract frequency-domain information.' },
            { title: 'Stage 5: Feature Extraction', desc: 'Damage-sensitive features are extracted: natural frequencies, damping ratios, mode shapes, flexibility matrices, strain energy distributions. These features must be sensitive to damage but insensitive to environmental variations.' },
            { title: 'Stage 6: Statistical Decision', desc: 'Statistical pattern recognition classifies the structure as healthy or damaged. Methods: control charts, hypothesis testing, novelty detection, Mahalanobis distance, machine learning classifiers.' }
        ];

        container.querySelectorAll('.shm-stage-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx);
                const info = stageInfo[idx];
                document.getElementById('stage-info').innerHTML = `<h5>${info.title}</h5><p>${info.desc}</p>`;
                container.querySelectorAll('.shm-stage-btn').forEach(b => b.classList.remove('active'));
                btn.style.background = 'var(--accent)';
                btn.style.color = '#fff';
                btn.style.borderColor = 'var(--accent)';
            });
        });

        // Rytter chart
        const ctx = document.getElementById('rytter-chart');
        newChart(ctx, {
            type: 'bar',
            data: {
                labels: ['Level 1: Detection', 'Level 2: Localization', 'Level 3: Quantification', 'Level 4: Prognosis'],
                datasets: [{
                    label: 'Difficulty & Data Requirement',
                    data: [2, 5, 8, 10],
                    backgroundColor: ['rgba(52,211,153,0.6)', 'rgba(79,143,247,0.6)', 'rgba(251,191,36,0.6)', 'rgba(248,113,113,0.6)'],
                    borderColor: ['#34d399', '#4f8ff7', '#fbbf24', '#f87171'],
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: darkGrid, ticks: darkTick },
                    y: { title: { display: true, text: 'Complexity', color: '#a0a4b8' }, grid: darkGrid, ticks: darkTick, max: 12 }
                }
            }
        });
    };

    // ========== WEEK 2: SDOF Vibrations ==========
    vizRenderers[2] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>SDOF Mass-Spring-Damper System</h4>
            <div class="viz-controls">
                ${sliderControl('sdof-m', 'Mass m (kg)', 0.5, 10, 0.5, 2, 'kg')}
                ${sliderControl('sdof-c', 'Damping c (Ns/m)', 0, 20, 0.5, 2, 'Ns/m')}
                ${sliderControl('sdof-k', 'Stiffness k (N/m)', 1, 200, 1, 50, 'N/m')}
                ${sliderControl('sdof-x0', 'Initial disp. x₀ (m)', 0, 2, 0.1, 1, 'm')}
            </div>
            <div class="anim-controls">
                <button class="anim-btn" id="sdof-play">&#9654;</button>
                <button class="anim-btn" id="sdof-reset">&#8634;</button>
                <span class="anim-time" id="sdof-info">ωₙ = — rad/s, ζ = —</span>
            </div>
            <div class="canvas-container" style="height:160px;">
                <canvas id="sdof-anim" width="800" height="160"></canvas>
            </div>
            <div class="chart-container tall"><canvas id="sdof-chart"></canvas></div>
        </div>
        <div class="viz-container">
            <h4>Frequency Response Function (FRF)</h4>
            <div class="viz-controls">
                ${sliderControl('frf-zeta', 'Damping Ratio ζ', 0.01, 1, 0.01, 0.05, '')}
            </div>
            <div class="chart-container tall"><canvas id="frf-chart"></canvas></div>
        </div>`;

        // --- SDOF Free Vibration ---
        let m = 2, c = 2, k = 50, x0 = 1;
        let playing = false;
        let t = 0;

        function sdofParams() {
            const wn = Math.sqrt(k / m);
            const zeta = c / (2 * Math.sqrt(k * m));
            const wd = wn * Math.sqrt(Math.max(0, 1 - zeta * zeta));
            return { wn, zeta, wd };
        }

        function sdofDisp(time) {
            const { wn, zeta, wd } = sdofParams();
            if (zeta >= 1) {
                // Overdamped
                const s1 = -wn * (zeta + Math.sqrt(zeta*zeta - 1));
                const s2 = -wn * (zeta - Math.sqrt(zeta*zeta - 1));
                const A = x0 * s2 / (s2 - s1);
                const B = -x0 * s1 / (s2 - s1);
                return A * Math.exp(s1 * time) + B * Math.exp(s2 * time);
            }
            return x0 * Math.exp(-zeta * wn * time) * (Math.cos(wd * time) + (zeta * wn / (wd || 1)) * Math.sin(wd * time));
        }

        // Generate chart data
        function updateSDOFChart() {
            const { wn, zeta, wd } = sdofParams();
            document.getElementById('sdof-info').textContent =
                `ωₙ = ${wn.toFixed(2)} rad/s, ζ = ${zeta.toFixed(3)}, fₙ = ${(wn/(2*Math.PI)).toFixed(2)} Hz`;

            const tArr = linspace(0, 10, 500);
            const xArr = tArr.map(ti => sdofDisp(ti));
            const envUpper = tArr.map(ti => x0 * Math.exp(-zeta * wn * ti));
            const envLower = tArr.map(ti => -x0 * Math.exp(-zeta * wn * ti));

            if (sdofChart) {
                sdofChart.data.labels = tArr.map(v => v.toFixed(2));
                sdofChart.data.datasets[0].data = xArr;
                sdofChart.data.datasets[1].data = envUpper;
                sdofChart.data.datasets[2].data = envLower;
                sdofChart.update('none');
            }
        }

        const sdofChart = newChart(document.getElementById('sdof-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: 'Displacement x(t)', data: [], borderColor: '#4f8ff7', borderWidth: 2, pointRadius: 0, tension: 0.1 },
                    { label: 'Envelope +', data: [], borderColor: '#f87171', borderWidth: 1, borderDash: [5,5], pointRadius: 0 },
                    { label: 'Envelope −', data: [], borderColor: '#f87171', borderWidth: 1, borderDash: [5,5], pointRadius: 0 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } } },
                scales: defaultScales('Time (s)', 'Displacement (m)')
            }
        });

        updateSDOFChart();

        // --- SDOF Animation ---
        const animCanvas = document.getElementById('sdof-anim');
        const actx = animCanvas.getContext('2d');

        function drawSDOFAnim() {
            const W = animCanvas.width, H = animCanvas.height;
            actx.clearRect(0, 0, W, H);

            const disp = sdofDisp(t);
            const wallX = 50;
            const eqX = 350;
            const massW = 60, massH = 50;
            const massX = eqX + disp * 100;

            // Wall
            actx.fillStyle = '#6b7094';
            actx.fillRect(wallX - 5, 30, 5, H - 60);
            for (let i = 0; i < 8; i++) {
                actx.beginPath();
                actx.moveTo(wallX - 5, 35 + i * 12);
                actx.lineTo(wallX - 18, 45 + i * 12);
                actx.strokeStyle = '#6b7094';
                actx.lineWidth = 1;
                actx.stroke();
            }

            // Spring (zigzag)
            const springStartX = wallX;
            const springEndX = massX - massW / 2;
            const springY = H / 2 - 10;
            const nCoils = 12;
            const segLen = (springEndX - springStartX) / nCoils;
            actx.beginPath();
            actx.moveTo(springStartX, springY);
            for (let i = 0; i < nCoils; i++) {
                const sx = springStartX + i * segLen;
                if (i % 2 === 0) actx.lineTo(sx + segLen, springY - 12);
                else actx.lineTo(sx + segLen, springY + 12);
            }
            actx.strokeStyle = '#34d399';
            actx.lineWidth = 2;
            actx.stroke();

            // Damper
            const dampY = H / 2 + 20;
            const dampStartX = wallX;
            const dampEndX = massX - massW / 2;
            const dampMid = (dampStartX + dampEndX) / 2;
            actx.beginPath();
            actx.moveTo(dampStartX, dampY);
            actx.lineTo(dampMid - 15, dampY);
            actx.strokeStyle = '#fbbf24';
            actx.lineWidth = 2;
            actx.stroke();
            // Piston
            actx.strokeRect(dampMid - 15, dampY - 8, 30, 16);
            actx.beginPath();
            actx.moveTo(dampMid + 5, dampY);
            actx.lineTo(dampEndX, dampY);
            actx.stroke();

            // Mass
            actx.fillStyle = '#4f8ff7';
            actx.fillRect(massX - massW / 2, H / 2 - massH / 2, massW, massH);
            actx.fillStyle = '#fff';
            actx.font = 'bold 14px sans-serif';
            actx.textAlign = 'center';
            actx.fillText('m', massX, H / 2 + 5);

            // Ground
            actx.strokeStyle = '#6b7094';
            actx.lineWidth = 1;
            actx.beginPath();
            actx.moveTo(wallX - 20, H - 25);
            actx.lineTo(W - 30, H - 25);
            actx.stroke();

            // Labels
            actx.fillStyle = '#a0a4b8';
            actx.font = '12px sans-serif';
            actx.textAlign = 'left';
            actx.fillText(`t = ${t.toFixed(2)} s`, W - 120, 25);
            actx.fillText(`x = ${disp.toFixed(3)} m`, W - 120, 45);

            // Arrow showing displacement direction
            if (Math.abs(disp) > 0.01) {
                const arrowY = H / 2 - massH / 2 - 15;
                actx.beginPath();
                actx.moveTo(eqX, arrowY);
                actx.lineTo(massX, arrowY);
                actx.strokeStyle = '#f87171';
                actx.lineWidth = 2;
                actx.stroke();
                const dir = disp > 0 ? 1 : -1;
                actx.beginPath();
                actx.moveTo(massX, arrowY);
                actx.lineTo(massX - dir * 8, arrowY - 5);
                actx.lineTo(massX - dir * 8, arrowY + 5);
                actx.fillStyle = '#f87171';
                actx.fill();
            }
        }

        drawSDOFAnim();

        // Play/pause
        let animId = null;
        function animLoop() {
            t += 0.03;
            if (t > 10) t = 0;
            drawSDOFAnim();
            animId = requestAnimationFrame(animLoop);
            animationFrames.push(animId);
        }

        document.getElementById('sdof-play').addEventListener('click', () => {
            playing = !playing;
            document.getElementById('sdof-play').innerHTML = playing ? '&#9646;&#9646;' : '&#9654;';
            if (playing) animLoop();
            else if (animId) cancelAnimationFrame(animId);
        });

        document.getElementById('sdof-reset').addEventListener('click', () => {
            t = 0;
            playing = false;
            document.getElementById('sdof-play').innerHTML = '&#9654;';
            if (animId) cancelAnimationFrame(animId);
            drawSDOFAnim();
        });

        // Slider bindings
        bindSlider('sdof-m', 'kg', v => { m = v; updateSDOFChart(); drawSDOFAnim(); });
        bindSlider('sdof-c', 'Ns/m', v => { c = v; updateSDOFChart(); drawSDOFAnim(); });
        bindSlider('sdof-k', 'N/m', v => { k = v; updateSDOFChart(); drawSDOFAnim(); });
        bindSlider('sdof-x0', 'm', v => { x0 = v; updateSDOFChart(); drawSDOFAnim(); });

        // --- FRF Plot ---
        let frfZeta = 0.05;

        function updateFRF() {
            const r = linspace(0, 3, 400);
            const mag = r.map(ri => {
                const denom = Math.sqrt(Math.pow(1 - ri*ri, 2) + Math.pow(2*frfZeta*ri, 2));
                return 1 / (denom || 0.001);
            });
            if (frfChart) {
                frfChart.data.labels = r.map(v => v.toFixed(2));
                frfChart.data.datasets[0].data = mag;
                frfChart.update('none');
            }
        }

        const frfChart = newChart(document.getElementById('frf-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: '|H(ω)/H_st|',
                    data: [],
                    borderColor: '#4f8ff7',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: { target: 'origin', above: 'rgba(79,143,247,0.1)' }
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } } },
                scales: defaultScales('Frequency Ratio r = ω/ωₙ', 'Dynamic Amplification Factor')
            }
        });

        updateFRF();
        bindSlider('frf-zeta', '', v => { frfZeta = v; updateFRF(); });
    };

    // ========== WEEK 3: MDOF Systems ==========
    vizRenderers[3] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>2-DOF Shear Building — Mode Shapes</h4>
            <div class="viz-controls">
                ${sliderControl('mdof-m1', 'Mass m₁ (kg)', 1, 20, 1, 10, 'kg')}
                ${sliderControl('mdof-m2', 'Mass m₂ (kg)', 1, 20, 1, 5, 'kg')}
                ${sliderControl('mdof-k1', 'Stiffness k₁ (N/m)', 10, 500, 10, 200, 'N/m')}
                ${sliderControl('mdof-k2', 'Stiffness k₂ (N/m)', 10, 500, 10, 100, 'N/m')}
            </div>
            <div class="anim-controls">
                <button class="anim-btn" id="mdof-play">&#9654;</button>
                <button class="anim-btn" id="mdof-reset">&#8634;</button>
                <div class="toggle-group" style="margin-left:12px;">
                    <button class="toggle-btn active" id="mdof-mode1">Mode 1</button>
                    <button class="toggle-btn" id="mdof-mode2">Mode 2</button>
                </div>
                <span class="anim-time" id="mdof-info">ω₁ = —, ω₂ = —</span>
            </div>
            <div class="viz-grid">
                <div>
                    <div class="canvas-container" style="height:300px;">
                        <canvas id="mdof-anim" width="400" height="300"></canvas>
                    </div>
                </div>
                <div>
                    <div class="chart-container tall"><canvas id="mdof-chart"></canvas></div>
                </div>
            </div>
        </div>`;

        let m1 = 10, m2 = 5, k1 = 200, k2 = 100;
        let showMode = 1;
        let mdofPlaying = false, mdofT = 0;

        function solve2DOF() {
            // [K - w^2 M] phi = 0
            // K = [k1+k2, -k2; -k2, k2], M = [m1,0;0,m2]
            const a = m1 * m2;
            const b = -(m2 * (k1 + k2) + m1 * k2);
            const cc = (k1 + k2) * k2 - k2 * k2;
            const disc = b * b - 4 * a * cc;
            const w2_1 = (-b - Math.sqrt(Math.max(0, disc))) / (2 * a);
            const w2_2 = (-b + Math.sqrt(Math.max(0, disc))) / (2 * a);
            const w1 = Math.sqrt(Math.max(0, w2_1));
            const w2 = Math.sqrt(Math.max(0, w2_2));

            // Mode shapes: phi2/phi1 = (k1+k2-w^2*m1) / k2
            const r1 = (k1 + k2 - w2_1 * m1) / k2;
            const r2 = (k1 + k2 - w2_2 * m1) / k2;

            // Normalize
            const n1 = Math.sqrt(1 + r1 * r1);
            const n2 = Math.sqrt(1 + r2 * r2);

            return {
                w1, w2,
                mode1: [1 / n1, r1 / n1],
                mode2: [1 / n2, r2 / n2]
            };
        }

        function updateMDOF() {
            const { w1, w2, mode1, mode2 } = solve2DOF();
            document.getElementById('mdof-info').textContent =
                `ω₁ = ${w1.toFixed(2)} rad/s (${(w1/2/Math.PI).toFixed(2)} Hz), ω₂ = ${w2.toFixed(2)} rad/s (${(w2/2/Math.PI).toFixed(2)} Hz)`;

            // Chart: mode shape bar
            if (mdofChart) {
                mdofChart.data.datasets[0].data = [0, mode1[0], mode1[1]];
                mdofChart.data.datasets[1].data = [0, mode2[0], mode2[1]];
                mdofChart.update('none');
            }
        }

        const mdofChart = newChart(document.getElementById('mdof-chart'), {
            type: 'line',
            data: {
                labels: ['Ground', 'Floor 1', 'Floor 2'],
                datasets: [
                    { label: 'Mode 1', data: [0, 0, 0], borderColor: '#4f8ff7', backgroundColor: 'rgba(79,143,247,0.2)', borderWidth: 3, pointRadius: 6, pointBackgroundColor: '#4f8ff7', fill: false },
                    { label: 'Mode 2', data: [0, 0, 0], borderColor: '#f87171', backgroundColor: 'rgba(248,113,113,0.2)', borderWidth: 3, pointRadius: 6, pointBackgroundColor: '#f87171', fill: false }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                indexAxis: 'y',
                animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Mode Shapes (normalized)', color: '#a0a4b8' } },
                scales: {
                    x: { title: { display: true, text: 'Amplitude', color: '#a0a4b8' }, grid: darkGrid, ticks: darkTick },
                    y: { grid: darkGrid, ticks: darkTick }
                }
            }
        });

        updateMDOF();

        // Animation
        const mCanvas = document.getElementById('mdof-anim');
        const mctx = mCanvas.getContext('2d');

        function drawMDOFAnim() {
            const W = mCanvas.width, H = mCanvas.height;
            mctx.clearRect(0, 0, W, H);

            const { w1, w2, mode1, mode2 } = solve2DOF();
            const mode = showMode === 1 ? mode1 : mode2;
            const w = showMode === 1 ? w1 : w2;
            const scale = 60;
            const d1 = mode[0] * Math.sin(w * mdofT) * scale;
            const d2 = mode[1] * Math.sin(w * mdofT) * scale;

            const baseY = H - 30;
            const f1Y = baseY - 100;
            const f2Y = baseY - 200;
            const cx = W / 2;

            // Ground
            mctx.fillStyle = '#6b7094';
            mctx.fillRect(cx - 100, baseY, 200, 5);

            // Columns floor 1
            mctx.strokeStyle = '#6b7094';
            mctx.lineWidth = 3;
            mctx.beginPath(); mctx.moveTo(cx - 40, baseY); mctx.lineTo(cx - 40 + d1, f1Y); mctx.stroke();
            mctx.beginPath(); mctx.moveTo(cx + 40, baseY); mctx.lineTo(cx + 40 + d1, f1Y); mctx.stroke();

            // Floor 1 slab
            mctx.fillStyle = '#4f8ff7';
            mctx.fillRect(cx - 55 + d1, f1Y - 5, 110, 10);
            mctx.fillStyle = '#fff';
            mctx.font = 'bold 12px sans-serif';
            mctx.textAlign = 'center';
            mctx.fillText('m₁', cx + d1, f1Y + 3);

            // Columns floor 2
            mctx.strokeStyle = '#6b7094';
            mctx.beginPath(); mctx.moveTo(cx - 40 + d1, f1Y - 5); mctx.lineTo(cx - 40 + d2, f2Y); mctx.stroke();
            mctx.beginPath(); mctx.moveTo(cx + 40 + d1, f1Y - 5); mctx.lineTo(cx + 40 + d2, f2Y); mctx.stroke();

            // Floor 2 slab
            mctx.fillStyle = '#f87171';
            mctx.fillRect(cx - 55 + d2, f2Y - 5, 110, 10);
            mctx.fillStyle = '#fff';
            mctx.fillText('m₂', cx + d2, f2Y + 3);

            // Mode indicator
            mctx.fillStyle = '#a0a4b8';
            mctx.font = '14px sans-serif';
            mctx.textAlign = 'left';
            mctx.fillText(`Mode ${showMode} | ω = ${w.toFixed(2)} rad/s`, 10, 25);
        }

        drawMDOFAnim();

        let mdofAnimId = null;
        function mdofLoop() {
            mdofT += 0.03;
            drawMDOFAnim();
            mdofAnimId = requestAnimationFrame(mdofLoop);
            animationFrames.push(mdofAnimId);
        }

        document.getElementById('mdof-play').addEventListener('click', () => {
            mdofPlaying = !mdofPlaying;
            document.getElementById('mdof-play').innerHTML = mdofPlaying ? '&#9646;&#9646;' : '&#9654;';
            if (mdofPlaying) mdofLoop();
            else if (mdofAnimId) cancelAnimationFrame(mdofAnimId);
        });

        document.getElementById('mdof-reset').addEventListener('click', () => {
            mdofT = 0; mdofPlaying = false;
            document.getElementById('mdof-play').innerHTML = '&#9654;';
            if (mdofAnimId) cancelAnimationFrame(mdofAnimId);
            drawMDOFAnim();
        });

        document.getElementById('mdof-mode1').addEventListener('click', () => {
            showMode = 1;
            document.getElementById('mdof-mode1').classList.add('active');
            document.getElementById('mdof-mode2').classList.remove('active');
            drawMDOFAnim();
        });
        document.getElementById('mdof-mode2').addEventListener('click', () => {
            showMode = 2;
            document.getElementById('mdof-mode2').classList.add('active');
            document.getElementById('mdof-mode1').classList.remove('active');
            drawMDOFAnim();
        });

        bindSlider('mdof-m1', 'kg', v => { m1 = v; updateMDOF(); drawMDOFAnim(); });
        bindSlider('mdof-m2', 'kg', v => { m2 = v; updateMDOF(); drawMDOFAnim(); });
        bindSlider('mdof-k1', 'N/m', v => { k1 = v; updateMDOF(); drawMDOFAnim(); });
        bindSlider('mdof-k2', 'N/m', v => { k2 = v; updateMDOF(); drawMDOFAnim(); });
    };

    // ========== WEEK 4: State-Space ==========
    vizRenderers[4] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>State-Space Trajectory (SDOF → 2D Phase Space)</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                State vector $\\mathbf{x} = [x, \\dot{x}]^T$. Watch the phase portrait evolve.
            </p>
            <div class="viz-controls">
                ${sliderControl('ss-wn', 'ωₙ (rad/s)', 1, 20, 0.5, 5, 'rad/s')}
                ${sliderControl('ss-zeta', 'ζ', 0.01, 1.5, 0.01, 0.1, '')}
                ${sliderControl('ss-x0', 'x₀', 0.1, 2, 0.1, 1, 'm')}
            </div>
            <div class="anim-controls">
                <button class="anim-btn" id="ss-play">&#9654;</button>
                <button class="anim-btn" id="ss-reset">&#8634;</button>
            </div>
            <div class="chart-container tall"><canvas id="ss-phase"></canvas></div>
        </div>
        <div class="viz-container">
            <h4>State Transition: Effect of System Matrix A</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                The eigenvalues of $\\mathbf{A}$ determine system behavior: stable (left half-plane), unstable (right), or oscillatory (imaginary part).
            </p>
            <div class="chart-container"><canvas id="ss-eigen"></canvas></div>
        </div>`;

        let wn = 5, zeta = 0.1, x0ss = 1;
        let ssT = 0, ssPlaying = false, ssAnimId = null;
        let trajectory = [];

        function ssState(time) {
            const wd = wn * Math.sqrt(Math.max(0, 1 - zeta * zeta));
            const exp = Math.exp(-zeta * wn * time);
            const x = x0ss * exp * (Math.cos(wd * time) + (zeta * wn / (wd || 1)) * Math.sin(wd * time));
            const v = -x0ss * wn * exp * ((zeta - zeta*zeta*wn/(wd||1)) * Math.cos(wd*time) + (wd + zeta*zeta*wn*wn/(wd||1)) / wn * Math.sin(wd*time));
            return { x, v };
        }

        const ssChart = newChart(document.getElementById('ss-phase'), {
            type: 'scatter',
            data: {
                datasets: [
                    { label: 'Trajectory', data: [], borderColor: '#4f8ff7', backgroundColor: 'rgba(79,143,247,0.3)', pointRadius: 1.5, showLine: true, tension: 0 },
                    { label: 'Current', data: [], pointRadius: 8, pointBackgroundColor: '#f87171', showLine: false }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } } },
                scales: defaultScales('Displacement x', 'Velocity ẋ')
            }
        });

        function updateSSPhase() {
            trajectory = [];
            for (let ti = 0; ti <= ssT; ti += 0.02) {
                const s = ssState(ti);
                trajectory.push({ x: s.x, y: s.v });
            }
            ssChart.data.datasets[0].data = trajectory;
            const cur = ssState(ssT);
            ssChart.data.datasets[1].data = [{ x: cur.x, y: cur.v }];
            ssChart.update('none');
        }

        function ssLoop() {
            ssT += 0.03;
            if (ssT > 12) ssT = 12;
            updateSSPhase();
            ssAnimId = requestAnimationFrame(ssLoop);
            animationFrames.push(ssAnimId);
        }

        document.getElementById('ss-play').addEventListener('click', () => {
            ssPlaying = !ssPlaying;
            document.getElementById('ss-play').innerHTML = ssPlaying ? '&#9646;&#9646;' : '&#9654;';
            if (ssPlaying) ssLoop();
            else if (ssAnimId) cancelAnimationFrame(ssAnimId);
        });

        document.getElementById('ss-reset').addEventListener('click', () => {
            ssT = 0; ssPlaying = false;
            document.getElementById('ss-play').innerHTML = '&#9654;';
            if (ssAnimId) cancelAnimationFrame(ssAnimId);
            trajectory = [];
            updateSSPhase();
        });

        bindSlider('ss-wn', 'rad/s', v => { wn = v; ssT = 0; trajectory = []; updateSSPhase(); });
        bindSlider('ss-zeta', '', v => { zeta = v; ssT = 0; trajectory = []; updateSSPhase(); });
        bindSlider('ss-x0', 'm', v => { x0ss = v; ssT = 0; trajectory = []; updateSSPhase(); });

        // Eigenvalue plot
        const zetaArr = linspace(0.01, 1.5, 60);
        const reals = zetaArr.map(z => -z * wn);
        const imags = zetaArr.map(z => z < 1 ? wn * Math.sqrt(1 - z*z) : 0);
        const imags_neg = imags.map(v => -v);

        newChart(document.getElementById('ss-eigen'), {
            type: 'scatter',
            data: {
                datasets: [
                    { label: 'λ upper', data: zetaArr.map((z, i) => ({ x: reals[i], y: imags[i] })), pointRadius: 3, pointBackgroundColor: '#4f8ff7', showLine: true, borderColor: '#4f8ff7', borderWidth: 1.5 },
                    { label: 'λ lower', data: zetaArr.map((z, i) => ({ x: reals[i], y: imags_neg[i] })), pointRadius: 3, pointBackgroundColor: '#34d399', showLine: true, borderColor: '#34d399', borderWidth: 1.5 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Eigenvalue Locus (varying ζ)', color: '#a0a4b8' } },
                scales: defaultScales('Real Part', 'Imaginary Part')
            }
        });
    };

    // ========== WEEK 5: Transform Methods ==========
    vizRenderers[5] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Time Signal → Fourier Transform</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Build a signal from sinusoidal components and see its Fourier spectrum.
            </p>
            <div class="viz-controls">
                ${sliderControl('ft-f1', 'Freq 1 (Hz)', 1, 50, 1, 5, 'Hz')}
                ${sliderControl('ft-a1', 'Amplitude 1', 0, 2, 0.1, 1, '')}
                ${sliderControl('ft-f2', 'Freq 2 (Hz)', 1, 50, 1, 15, 'Hz')}
                ${sliderControl('ft-a2', 'Amplitude 2', 0, 2, 0.1, 0.5, '')}
                ${sliderControl('ft-f3', 'Freq 3 (Hz)', 1, 50, 1, 30, 'Hz')}
                ${sliderControl('ft-a3', 'Amplitude 3', 0, 2, 0.1, 0.3, '')}
            </div>
            <div class="viz-grid">
                <div class="chart-container tall"><canvas id="ft-time"></canvas></div>
                <div class="chart-container tall"><canvas id="ft-freq"></canvas></div>
            </div>
        </div>
        <div class="viz-container">
            <h4>Pole-Zero Map (Transfer Function)</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Poles determine natural frequencies and damping. Zeros affect the gain at specific frequencies.
            </p>
            <div class="viz-controls">
                ${sliderControl('pz-wn', 'ωₙ (rad/s)', 1, 30, 1, 10, 'rad/s')}
                ${sliderControl('pz-zeta', 'ζ', 0.01, 1.5, 0.01, 0.2, '')}
            </div>
            <div class="chart-container tall"><canvas id="pz-chart"></canvas></div>
        </div>`;

        let f1 = 5, a1 = 1, f2 = 15, a2 = 0.5, f3 = 30, a3 = 0.3;

        function buildSignal() {
            const N = 512;
            const fs = 128;
            const dt = 1 / fs;
            const t = Array.from({ length: N }, (_, i) => i * dt);
            const signal = t.map(ti => a1*Math.sin(2*Math.PI*f1*ti) + a2*Math.sin(2*Math.PI*f2*ti) + a3*Math.sin(2*Math.PI*f3*ti));

            // Simple DFT magnitude (only positive freqs)
            const freqs = Array.from({ length: N / 2 }, (_, i) => i * fs / N);
            const mag = freqs.map((_, fi) => {
                let re = 0, im = 0;
                for (let n = 0; n < N; n++) {
                    re += signal[n] * Math.cos(2 * Math.PI * fi * n / N);
                    im -= signal[n] * Math.sin(2 * Math.PI * fi * n / N);
                }
                return 2 * Math.sqrt(re * re + im * im) / N;
            });

            return { t, signal, freqs, mag };
        }

        function updateFT() {
            const { t, signal, freqs, mag } = buildSignal();
            ftTimeChart.data.labels = t.map(v => v.toFixed(3));
            ftTimeChart.data.datasets[0].data = signal;
            ftTimeChart.update('none');

            ftFreqChart.data.labels = freqs.map(v => v.toFixed(1));
            ftFreqChart.data.datasets[0].data = mag;
            ftFreqChart.update('none');
        }

        const ftTimeChart = newChart(document.getElementById('ft-time'), {
            type: 'line',
            data: { labels: [], datasets: [{ label: 'x(t)', data: [], borderColor: '#4f8ff7', borderWidth: 1.5, pointRadius: 0 }] },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Time Domain', color: '#a0a4b8' } },
                scales: defaultScales('Time (s)', 'Amplitude')
            }
        });

        const ftFreqChart = newChart(document.getElementById('ft-freq'), {
            type: 'bar',
            data: { labels: [], datasets: [{ label: '|X(f)|', data: [], backgroundColor: 'rgba(79,143,247,0.6)', borderColor: '#4f8ff7', borderWidth: 1 }] },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Frequency Domain (DFT)', color: '#a0a4b8' } },
                scales: defaultScales('Frequency (Hz)', '|X(f)|')
            }
        });

        updateFT();
        bindSlider('ft-f1', 'Hz', v => { f1 = v; updateFT(); });
        bindSlider('ft-a1', '', v => { a1 = v; updateFT(); });
        bindSlider('ft-f2', 'Hz', v => { f2 = v; updateFT(); });
        bindSlider('ft-a2', '', v => { a2 = v; updateFT(); });
        bindSlider('ft-f3', 'Hz', v => { f3 = v; updateFT(); });
        bindSlider('ft-a3', '', v => { a3 = v; updateFT(); });

        // Pole-Zero
        let pzWn = 10, pzZ = 0.2;

        function updatePZ() {
            const re = -pzZ * pzWn;
            const im = pzWn * Math.sqrt(Math.max(0, 1 - pzZ * pzZ));
            pzChart.data.datasets[0].data = [{ x: re, y: im }, { x: re, y: -im }];
            pzChart.data.datasets[1].data = [{ x: 0, y: 0 }];
            pzChart.update('none');
        }

        const pzChart = newChart(document.getElementById('pz-chart'), {
            type: 'scatter',
            data: {
                datasets: [
                    { label: 'Poles (×)', data: [], pointRadius: 8, pointStyle: 'crossRot', pointBackgroundColor: '#f87171', pointBorderColor: '#f87171', pointBorderWidth: 2 },
                    { label: 'Zeros (○)', data: [], pointRadius: 8, pointStyle: 'circle', pointBackgroundColor: 'transparent', pointBorderColor: '#34d399', pointBorderWidth: 2 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Pole-Zero Map (s-plane)', color: '#a0a4b8' } },
                scales: defaultScales('Real', 'Imaginary')
            }
        });

        updatePZ();
        bindSlider('pz-wn', 'rad/s', v => { pzWn = v; updatePZ(); });
        bindSlider('pz-zeta', '', v => { pzZ = v; updatePZ(); });
    };

    // ========== WEEK 6: Digital Signals ==========
    vizRenderers[6] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Sampling & Aliasing Demonstration</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Sample a continuous sinusoid at different rates. When $f_s < 2f_{signal}$ (Nyquist violation), aliasing occurs.
            </p>
            <div class="viz-controls">
                ${sliderControl('samp-fsig', 'Signal Freq (Hz)', 1, 50, 1, 10, 'Hz')}
                ${sliderControl('samp-fs', 'Sample Rate (Hz)', 5, 200, 5, 50, 'Hz')}
            </div>
            <div id="alias-warning" class="concept-card warning" style="display:none;margin-bottom:16px;">
                <h5>Aliasing Detected!</h5>
                <p>The sampling rate is below the Nyquist rate (2 × f_signal). The sampled signal appears at a different (aliased) frequency.</p>
            </div>
            <div class="chart-container tall"><canvas id="samp-chart"></canvas></div>
        </div>
        <div class="viz-container">
            <h4>Quantization Effects</h4>
            <div class="viz-controls">
                ${sliderControl('quant-bits', 'ADC Bits', 2, 16, 1, 4, 'bits')}
            </div>
            <div class="chart-container tall"><canvas id="quant-chart"></canvas></div>
        </div>`;

        let fSig = 10, fs = 50;

        function updateSampling() {
            const nyquist = 2 * fSig;
            const aliased = fs < nyquist;
            document.getElementById('alias-warning').style.display = aliased ? 'block' : 'none';

            const tCont = linspace(0, 1, 1000);
            const contSig = tCont.map(t => Math.sin(2 * Math.PI * fSig * t));

            const nSamples = Math.floor(fs * 1);
            const tDisc = Array.from({ length: nSamples }, (_, i) => i / fs);
            const discSig = tDisc.map(t => Math.sin(2 * Math.PI * fSig * t));

            // Apparent alias frequency
            let fAlias = fSig;
            if (aliased) {
                fAlias = Math.abs(fSig - fs * Math.round(fSig / fs));
            }
            const aliasSig = tCont.map(t => Math.sin(2 * Math.PI * fAlias * t));

            sampChart.data.labels = tCont.map(v => v.toFixed(3));
            sampChart.data.datasets[0].data = contSig;
            sampChart.data.datasets[1].data = tCont.map((t, i) => {
                const idx = tDisc.findIndex(td => Math.abs(td - t) < 0.0005);
                return idx >= 0 ? discSig[idx] : null;
            });
            sampChart.data.datasets[2].data = aliased ? aliasSig : new Array(tCont.length).fill(null);
            sampChart.update('none');
        }

        const sampChart = newChart(document.getElementById('samp-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: `Continuous (${fSig} Hz)`, data: [], borderColor: '#4f8ff7', borderWidth: 1.5, pointRadius: 0 },
                    { label: 'Samples', data: [], borderColor: '#34d399', borderWidth: 0, pointRadius: 5, pointBackgroundColor: '#34d399', showLine: false, spanGaps: false },
                    { label: 'Aliased Signal', data: [], borderColor: '#f87171', borderWidth: 2, borderDash: [6, 4], pointRadius: 0 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } } },
                scales: defaultScales('Time (s)', 'Amplitude')
            }
        });

        updateSampling();
        bindSlider('samp-fsig', 'Hz', v => { fSig = v; updateSampling(); });
        bindSlider('samp-fs', 'Hz', v => { fs = v; updateSampling(); });

        // Quantization
        let bits = 4;
        function updateQuant() {
            const levels = Math.pow(2, bits);
            const tArr = linspace(0, 1, 500);
            const sig = tArr.map(t => Math.sin(2 * Math.PI * 3 * t));
            const quantized = sig.map(s => {
                const step = 2 / levels;
                return Math.round((s + 1) / step) * step - 1;
            });

            quantChart.data.labels = tArr.map(v => v.toFixed(3));
            quantChart.data.datasets[0].data = sig;
            quantChart.data.datasets[1].data = quantized;
            quantChart.options.plugins.title.text = `Quantization: ${bits} bits → ${levels} levels`;
            quantChart.update('none');
        }

        const quantChart = newChart(document.getElementById('quant-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: 'Original', data: [], borderColor: '#4f8ff7', borderWidth: 1.5, pointRadius: 0 },
                    { label: 'Quantized', data: [], borderColor: '#fbbf24', borderWidth: 2, pointRadius: 0, stepped: 'middle' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: '', color: '#a0a4b8' } },
                scales: defaultScales('Time (s)', 'Amplitude')
            }
        });

        updateQuant();
        bindSlider('quant-bits', 'bits', v => { bits = v; updateQuant(); });
    };

    // ========== WEEK 7: Continuous-to-Discrete ==========
    vizRenderers[7] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Zero-Order Hold (ZOH) vs Continuous</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Observe how ZOH reconstructs a continuous signal from discrete samples by holding each sample constant.
            </p>
            <div class="viz-controls">
                ${sliderControl('zoh-freq', 'Signal Freq (Hz)', 1, 20, 1, 5, 'Hz')}
                ${sliderControl('zoh-fs', 'Sample Rate (Hz)', 10, 100, 5, 25, 'Hz')}
            </div>
            <div class="chart-container tall"><canvas id="zoh-chart"></canvas></div>
        </div>
        <div class="viz-container">
            <h4>Z-Plane: Discrete Pole Mapping</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Continuous poles $s$ are mapped to discrete poles $z = e^{sT}$. The stability boundary moves from the imaginary axis to the unit circle.
            </p>
            <div class="viz-controls">
                ${sliderControl('zp-wn', 'ωₙ (rad/s)', 1, 30, 1, 10, 'rad/s')}
                ${sliderControl('zp-zeta', 'ζ', 0.01, 1.0, 0.01, 0.1, '')}
                ${sliderControl('zp-Ts', 'T_s (s)', 0.01, 0.5, 0.01, 0.05, 's')}
            </div>
            <div class="chart-container tall"><canvas id="zplane-chart"></canvas></div>
        </div>`;

        let zohFreq = 5, zohFs = 25;

        function updateZOH() {
            const tCont = linspace(0, 1, 1000);
            const contSig = tCont.map(t => Math.sin(2 * Math.PI * zohFreq * t));

            const N = Math.floor(zohFs);
            const dt = 1 / zohFs;
            const zohSig = tCont.map(tc => {
                const idx = Math.floor(tc / dt);
                const sampleT = idx * dt;
                return Math.sin(2 * Math.PI * zohFreq * sampleT);
            });

            zohChart.data.labels = tCont.map(v => v.toFixed(3));
            zohChart.data.datasets[0].data = contSig;
            zohChart.data.datasets[1].data = zohSig;
            zohChart.update('none');
        }

        const zohChart = newChart(document.getElementById('zoh-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: 'Continuous', data: [], borderColor: '#4f8ff7', borderWidth: 2, pointRadius: 0 },
                    { label: 'ZOH Reconstruction', data: [], borderColor: '#34d399', borderWidth: 2, pointRadius: 0, stepped: 'before' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } } },
                scales: defaultScales('Time (s)', 'Amplitude')
            }
        });

        updateZOH();
        bindSlider('zoh-freq', 'Hz', v => { zohFreq = v; updateZOH(); });
        bindSlider('zoh-fs', 'Hz', v => { zohFs = v; updateZOH(); });

        // Z-plane
        let zpWn = 10, zpZ = 0.1, zpTs = 0.05;

        function updateZPlane() {
            // Unit circle
            const circle = Array.from({ length: 101 }, (_, i) => {
                const angle = (i / 100) * 2 * Math.PI;
                return { x: Math.cos(angle), y: Math.sin(angle) };
            });

            // s-plane poles
            const re_s = -zpZ * zpWn;
            const im_s = zpWn * Math.sqrt(Math.max(0, 1 - zpZ * zpZ));

            // z = e^(s*T)
            const z_re = Math.exp(re_s * zpTs) * Math.cos(im_s * zpTs);
            const z_im = Math.exp(re_s * zpTs) * Math.sin(im_s * zpTs);

            zplaneChart.data.datasets[0].data = circle;
            zplaneChart.data.datasets[1].data = [{ x: z_re, y: z_im }, { x: z_re, y: -z_im }];
            zplaneChart.update('none');
        }

        const zplaneChart = newChart(document.getElementById('zplane-chart'), {
            type: 'scatter',
            data: {
                datasets: [
                    { label: 'Unit Circle', data: [], showLine: true, borderColor: 'rgba(255,255,255,0.2)', borderWidth: 1.5, pointRadius: 0 },
                    { label: 'Discrete Poles', data: [], pointRadius: 8, pointStyle: 'crossRot', pointBackgroundColor: '#f87171', pointBorderColor: '#f87171', pointBorderWidth: 3 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                aspectRatio: 1,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Z-Plane (unit circle = stability boundary)', color: '#a0a4b8' } },
                scales: {
                    x: { min: -1.5, max: 1.5, title: { display: true, text: 'Real(z)', color: '#a0a4b8' }, grid: darkGrid, ticks: darkTick },
                    y: { min: -1.5, max: 1.5, title: { display: true, text: 'Imag(z)', color: '#a0a4b8' }, grid: darkGrid, ticks: darkTick }
                }
            }
        });

        updateZPlane();
        bindSlider('zp-wn', 'rad/s', v => { zpWn = v; updateZPlane(); });
        bindSlider('zp-zeta', '', v => { zpZ = v; updateZPlane(); });
        bindSlider('zp-Ts', 's', v => { zpTs = v; updateZPlane(); });
    };

    // ========== WEEK 8: Nonparametric Identification ==========
    vizRenderers[8] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Impulse Response Identification</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Apply an impulse to an SDOF system and observe the free decay. The impulse response function (IRF) $h(t)$ characterizes the system completely.
            </p>
            <div class="viz-controls">
                ${sliderControl('irf-wn', 'ωₙ (rad/s)', 1, 30, 1, 10, 'rad/s')}
                ${sliderControl('irf-zeta', 'ζ', 0.01, 0.5, 0.01, 0.05, '')}
            </div>
            <div class="chart-container tall"><canvas id="irf-chart"></canvas></div>
        </div>
        <div class="viz-container">
            <h4>Power Spectral Density (Welch Method)</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Add noise to a multi-frequency signal and compute the PSD to recover the frequency content.
            </p>
            <div class="viz-controls">
                ${sliderControl('psd-noise', 'Noise Level', 0, 3, 0.1, 0.5, '')}
                ${sliderControl('psd-nfft', 'FFT Window Size', 64, 512, 64, 256, '')}
            </div>
            <div class="viz-grid">
                <div class="chart-container tall"><canvas id="psd-time"></canvas></div>
                <div class="chart-container tall"><canvas id="psd-freq"></canvas></div>
            </div>
        </div>`;

        // IRF
        let irfWn = 10, irfZ = 0.05;

        function updateIRF() {
            const wd = irfWn * Math.sqrt(1 - irfZ * irfZ);
            const tArr = linspace(0, 3, 500);
            const h = tArr.map(t => t >= 0 ? (1 / wd) * Math.exp(-irfZ * irfWn * t) * Math.sin(wd * t) : 0);

            irfChart.data.labels = tArr.map(v => v.toFixed(3));
            irfChart.data.datasets[0].data = h;
            irfChart.update('none');
        }

        const irfChart = newChart(document.getElementById('irf-chart'), {
            type: 'line',
            data: { labels: [], datasets: [{ label: 'h(t) — Impulse Response', data: [], borderColor: '#4f8ff7', borderWidth: 2, pointRadius: 0, fill: { target: 'origin', above: 'rgba(79,143,247,0.08)' } }] },
            options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { labels: { color: '#a0a4b8' } } }, scales: defaultScales('Time (s)', 'h(t)') }
        });

        updateIRF();
        bindSlider('irf-wn', 'rad/s', v => { irfWn = v; updateIRF(); });
        bindSlider('irf-zeta', '', v => { irfZ = v; updateIRF(); });

        // PSD / Welch
        let noiseLevel = 0.5, nfft = 256;

        function gaussRand() {
            let u = 0, v = 0;
            while (u === 0) u = Math.random();
            while (v === 0) v = Math.random();
            return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
        }

        function updatePSD() {
            const N = 2048;
            const fsamp = 256;
            const dt = 1 / fsamp;
            const t = Array.from({ length: N }, (_, i) => i * dt);
            const sig = t.map(ti => Math.sin(2*Math.PI*12*ti) + 0.7*Math.sin(2*Math.PI*30*ti) + 0.4*Math.sin(2*Math.PI*55*ti) + noiseLevel * gaussRand());

            // Welch PSD estimate
            const overlap = Math.floor(nfft / 2);
            const step = nfft - overlap;
            const nSegments = Math.floor((N - nfft) / step) + 1;
            const psd = new Array(Math.floor(nfft / 2) + 1).fill(0);
            const freqs = Array.from({ length: psd.length }, (_, i) => i * fsamp / nfft);

            for (let seg = 0; seg < nSegments; seg++) {
                const start = seg * step;
                const segment = sig.slice(start, start + nfft);
                // Hanning window
                const windowed = segment.map((v, i) => v * 0.5 * (1 - Math.cos(2 * Math.PI * i / (nfft - 1))));
                // DFT
                for (let fi = 0; fi < psd.length; fi++) {
                    let re = 0, im = 0;
                    for (let n = 0; n < nfft; n++) {
                        re += windowed[n] * Math.cos(2 * Math.PI * fi * n / nfft);
                        im -= windowed[n] * Math.sin(2 * Math.PI * fi * n / nfft);
                    }
                    psd[fi] += (re * re + im * im) / nfft;
                }
            }
            // Average and normalize
            for (let i = 0; i < psd.length; i++) psd[i] = 10 * Math.log10(psd[i] / nSegments + 1e-12);

            psdTimeChart.data.labels = t.slice(0, 500).map(v => v.toFixed(3));
            psdTimeChart.data.datasets[0].data = sig.slice(0, 500);
            psdTimeChart.update('none');

            psdFreqChart.data.labels = freqs.map(v => v.toFixed(1));
            psdFreqChart.data.datasets[0].data = psd;
            psdFreqChart.update('none');
        }

        const psdTimeChart = newChart(document.getElementById('psd-time'), {
            type: 'line',
            data: { labels: [], datasets: [{ label: 'Noisy Signal', data: [], borderColor: '#6b7094', borderWidth: 1, pointRadius: 0 }] },
            options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Time Domain (noisy)', color: '#a0a4b8' } }, scales: defaultScales('Time (s)', 'Amplitude') }
        });

        const psdFreqChart = newChart(document.getElementById('psd-freq'), {
            type: 'line',
            data: { labels: [], datasets: [{ label: 'PSD (Welch)', data: [], borderColor: '#34d399', borderWidth: 2, pointRadius: 0, fill: { target: 'origin', above: 'rgba(52,211,153,0.1)' } }] },
            options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Power Spectral Density', color: '#a0a4b8' } }, scales: defaultScales('Frequency (Hz)', 'PSD (dB)') }
        });

        updatePSD();
        bindSlider('psd-noise', '', v => { noiseLevel = v; updatePSD(); });
        bindSlider('psd-nfft', '', v => { nfft = parseInt(v); updatePSD(); });
    };

    // ========== WEEK 9: Parametric Identification ==========
    vizRenderers[9] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>ARX Model Fitting</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Fit an ARX model $y[k] = \\sum a_i y[k-i] + \\sum b_j u[k-j] + e[k]$ to data and observe how model order affects the fit quality.
            </p>
            <div class="viz-controls">
                ${sliderControl('arx-na', 'AR Order (na)', 1, 10, 1, 2, '')}
                ${sliderControl('arx-nb', 'Input Order (nb)', 1, 10, 1, 2, '')}
                ${sliderControl('arx-noise', 'Noise σ', 0, 1, 0.05, 0.1, '')}
            </div>
            <div class="chart-container tall"><canvas id="arx-chart"></canvas></div>
            <div id="arx-params" class="concept-card highlight" style="margin-top:12px;">
                <h5>Estimated Parameters</h5>
                <p id="arx-param-text" style="font-family:var(--font-mono);font-size:13px;">—</p>
            </div>
        </div>
        <div class="viz-container">
            <h4>Model Order Selection (AIC/BIC)</h4>
            <div class="chart-container tall"><canvas id="aic-chart"></canvas></div>
        </div>`;

        let na = 2, nb = 2, arxNoise = 0.1;

        function gaussR() {
            let u = 0, v = 0;
            while (u === 0) u = Math.random();
            while (v === 0) v = Math.random();
            return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
        }

        // True system: y[k] = 1.5*y[k-1] - 0.7*y[k-2] + 0.5*u[k-1] + 0.2*u[k-2] + e[k]
        function generateARXData() {
            const N = 300;
            const u = Array.from({ length: N }, () => gaussR());
            const y = new Array(N).fill(0);
            for (let k = 2; k < N; k++) {
                y[k] = 1.5 * y[k - 1] - 0.7 * y[k - 2] + 0.5 * u[k - 1] + 0.2 * u[k - 2] + arxNoise * gaussR();
            }
            return { u, y, N };
        }

        // Least squares ARX estimation
        function fitARX(u, y, N, nna, nnb) {
            const maxLag = Math.max(nna, nnb);
            const nRows = N - maxLag;
            // Build regression matrix
            const phi = [];
            const yVec = [];
            for (let k = maxLag; k < N; k++) {
                const row = [];
                for (let i = 1; i <= nna; i++) row.push(-y[k - i]);
                for (let j = 1; j <= nnb; j++) row.push(u[k - j]);
                phi.push(row);
                yVec.push(y[k]);
            }

            // theta = (Phi^T Phi)^-1 Phi^T y — simple normal equations
            const nCols = nna + nnb;
            const PtP = Array.from({ length: nCols }, () => new Array(nCols).fill(0));
            const PtY = new Array(nCols).fill(0);

            for (let i = 0; i < nRows; i++) {
                for (let a = 0; a < nCols; a++) {
                    PtY[a] += phi[i][a] * yVec[i];
                    for (let b = 0; b < nCols; b++) {
                        PtP[a][b] += phi[i][a] * phi[i][b];
                    }
                }
            }

            // Solve via Gaussian elimination
            const aug = PtP.map((row, i) => [...row, PtY[i]]);
            for (let col = 0; col < nCols; col++) {
                let maxRow = col;
                for (let row = col + 1; row < nCols; row++) {
                    if (Math.abs(aug[row][col]) > Math.abs(aug[maxRow][col])) maxRow = row;
                }
                [aug[col], aug[maxRow]] = [aug[maxRow], aug[col]];
                if (Math.abs(aug[col][col]) < 1e-12) continue;
                for (let row = col + 1; row < nCols; row++) {
                    const factor = aug[row][col] / aug[col][col];
                    for (let j = col; j <= nCols; j++) aug[row][j] -= factor * aug[col][j];
                }
            }
            const theta = new Array(nCols).fill(0);
            for (let i = nCols - 1; i >= 0; i--) {
                theta[i] = aug[i][nCols];
                for (let j = i + 1; j < nCols; j++) theta[i] -= aug[i][j] * theta[j];
                theta[i] /= (aug[i][i] || 1e-12);
            }

            // Predict
            const yPred = new Array(N).fill(0);
            for (let k = maxLag; k < N; k++) {
                let pred = 0;
                for (let i = 1; i <= nna; i++) pred -= theta[i - 1] * y[k - i];
                for (let j = 1; j <= nnb; j++) pred += theta[nna + j - 1] * u[k - j];
                yPred[k] = pred;
            }

            // Residual variance
            let sse = 0;
            for (let k = maxLag; k < N; k++) sse += Math.pow(y[k] - yPred[k], 2);
            const sigma2 = sse / nRows;

            return { theta, yPred, sigma2, nRows };
        }

        function updateARX() {
            const { u, y, N } = generateARXData();
            const { theta, yPred, sigma2, nRows } = fitARX(u, y, N, na, nb);

            const kArr = Array.from({ length: N }, (_, i) => i);
            arxChart.data.labels = kArr;
            arxChart.data.datasets[0].data = y;
            arxChart.data.datasets[1].data = yPred;
            arxChart.update('none');

            const aParams = theta.slice(0, na).map((v, i) => `a${i + 1} = ${(-v).toFixed(4)}`).join(', ');
            const bParams = theta.slice(na).map((v, i) => `b${i + 1} = ${v.toFixed(4)}`).join(', ');
            document.getElementById('arx-param-text').textContent = `${aParams} | ${bParams} | σ² = ${sigma2.toFixed(6)}`;

            // AIC/BIC for different orders
            const orders = Array.from({ length: 8 }, (_, i) => i + 1);
            const aicVals = [];
            const bicVals = [];
            for (const ord of orders) {
                const { sigma2: s2, nRows: nr } = fitARX(u, y, N, ord, ord);
                const np = 2 * ord;
                const aic = nr * Math.log(s2 + 1e-12) + 2 * np;
                const bic = nr * Math.log(s2 + 1e-12) + np * Math.log(nr);
                aicVals.push(aic);
                bicVals.push(bic);
            }

            aicChart.data.labels = orders;
            aicChart.data.datasets[0].data = aicVals;
            aicChart.data.datasets[1].data = bicVals;
            aicChart.update('none');
        }

        const arxChart = newChart(document.getElementById('arx-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: 'True Output y[k]', data: [], borderColor: '#4f8ff7', borderWidth: 1.5, pointRadius: 0 },
                    { label: 'ARX Prediction', data: [], borderColor: '#f87171', borderWidth: 2, borderDash: [4, 4], pointRadius: 0 }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { labels: { color: '#a0a4b8' } } }, scales: defaultScales('Sample k', 'y[k]') }
        });

        const aicChart = newChart(document.getElementById('aic-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: 'AIC', data: [], borderColor: '#4f8ff7', borderWidth: 2, pointRadius: 5, pointBackgroundColor: '#4f8ff7' },
                    { label: 'BIC', data: [], borderColor: '#fbbf24', borderWidth: 2, pointRadius: 5, pointBackgroundColor: '#fbbf24' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Model Order Selection (lower is better)', color: '#a0a4b8' } },
                scales: defaultScales('Model Order (na = nb)', 'Information Criterion')
            }
        });

        updateARX();
        bindSlider('arx-na', '', v => { na = parseInt(v); updateARX(); });
        bindSlider('arx-nb', '', v => { nb = parseInt(v); updateARX(); });
        bindSlider('arx-noise', '', v => { arxNoise = v; updateARX(); });
    };

    // ========== WEEK 10: Subspace ID A ==========
    vizRenderers[10] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Hankel Matrix & Singular Value Decomposition</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                The singular values of the Hankel matrix reveal the system order. A sharp drop indicates the true number of states.
            </p>
            <div class="viz-controls">
                ${sliderControl('svd-order', 'True System Order', 2, 8, 1, 4, '')}
                ${sliderControl('svd-noise', 'Noise Level', 0, 1, 0.05, 0.1, '')}
            </div>
            <div class="chart-container tall"><canvas id="svd-chart"></canvas></div>
        </div>
        <div class="viz-container">
            <h4>ERA: Eigensystem Realization Algorithm</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                ERA reconstructs the state-space model from impulse response (Markov parameter) data. The identified eigenvalues reveal system modes.
            </p>
            <div class="chart-container tall"><canvas id="era-chart"></canvas></div>
        </div>`;

        let sysOrder = 4, svdNoise = 0.1;

        function updateSVD() {
            // Simulate singular values: first `sysOrder` are significant, rest are noise
            const n = 15;
            const sv = Array.from({ length: n }, (_, i) => {
                if (i < sysOrder) return (sysOrder - i) * 10 + Math.random() * 2;
                return svdNoise * (5 - i * 0.3) * Math.max(0.1, Math.random());
            });
            sv.sort((a, b) => b - a);

            svdChart.data.labels = Array.from({ length: n }, (_, i) => i + 1);
            svdChart.data.datasets[0].data = sv;
            svdChart.data.datasets[0].backgroundColor = sv.map((_, i) =>
                i < sysOrder ? 'rgba(79,143,247,0.7)' : 'rgba(248,113,113,0.4)');
            svdChart.data.datasets[0].borderColor = sv.map((_, i) =>
                i < sysOrder ? '#4f8ff7' : '#f87171');
            svdChart.update('none');

            // ERA eigenvalue plot (simulated identified modes)
            const modes = [];
            for (let i = 0; i < sysOrder; i++) {
                const wn = (i + 1) * 8 + Math.random() * 2;
                const z = 0.02 + Math.random() * 0.05;
                modes.push({ x: -z * wn, y: wn * Math.sqrt(1 - z * z) });
                modes.push({ x: -z * wn, y: -wn * Math.sqrt(1 - z * z) });
            }

            eraChart.data.datasets[0].data = modes;
            eraChart.update('none');
        }

        const svdChart = newChart(document.getElementById('svd-chart'), {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Singular Values',
                    data: [],
                    backgroundColor: [],
                    borderColor: [],
                    borderWidth: 2,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: {
                    legend: { labels: { color: '#a0a4b8' } },
                    title: { display: true, text: 'Singular Values of Hankel Matrix (blue = significant)', color: '#a0a4b8' }
                },
                scales: defaultScales('Index', 'Singular Value')
            }
        });

        const eraChart = newChart(document.getElementById('era-chart'), {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Identified Eigenvalues',
                    data: [],
                    pointRadius: 8,
                    pointStyle: 'crossRot',
                    pointBackgroundColor: '#4f8ff7',
                    pointBorderColor: '#4f8ff7',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Identified Eigenvalues (s-plane)', color: '#a0a4b8' } },
                scales: defaultScales('Real Part', 'Imaginary Part')
            }
        });

        updateSVD();
        bindSlider('svd-order', '', v => { sysOrder = parseInt(v); updateSVD(); });
        bindSlider('svd-noise', '', v => { svdNoise = v; updateSVD(); });
    };

    // ========== WEEK 11: Subspace ID B ==========
    vizRenderers[11] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Stabilization Diagram</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                In SSI, we compute models at increasing orders and check which identified modes are <em>stable</em> 
                (consistent across orders). Stable poles indicate true structural modes.
            </p>
            <div class="viz-controls">
                ${sliderControl('stab-modes', 'True # Modes', 2, 6, 1, 3, '')}
                ${sliderControl('stab-maxord', 'Max Model Order', 10, 40, 2, 20, '')}
            </div>
            <div class="chart-container tall"><canvas id="stab-chart"></canvas></div>
        </div>
        <div class="viz-container">
            <h4>Covariance-Driven vs Data-Driven SSI</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Compare the two main flavors of stochastic subspace identification.
            </p>
            <div id="ssi-compare" class="comparison-grid">
                <div class="comparison-card">
                    <h5>Covariance-Driven (SSI-COV)</h5>
                    <ul style="color:var(--text-secondary);font-size:13px;list-style:disc;padding-left:18px;">
                        <li>First compute output covariance matrices $R_i = E[y_{k+i} y_k^T]$</li>
                        <li>Build block Toeplitz matrix from $R_i$</li>
                        <li>Apply SVD → observability matrix → (A, C)</li>
                        <li>More memory-efficient for long data</li>
                    </ul>
                </div>
                <div class="comparison-card">
                    <h5>Data-Driven (SSI-DATA / N4SID)</h5>
                    <ul style="color:var(--text-secondary);font-size:13px;list-style:disc;padding-left:18px;">
                        <li>Directly form block Hankel matrices from raw data</li>
                        <li>Oblique/orthogonal projection to isolate state sequence</li>
                        <li>SVD on projected data → system matrices</li>
                        <li>No explicit covariance computation</li>
                    </ul>
                </div>
            </div>
        </div>`;

        let nModes = 3, maxOrd = 20;

        function updateStab() {
            // True modes at fixed frequencies
            const trueFreqs = Array.from({ length: nModes }, (_, i) => 5 + i * 8);

            const datasets = [];
            // Stable poles
            const stable = [];
            const unstable = [];

            for (let order = 2; order <= maxOrd; order += 2) {
                for (const fTrue of trueFreqs) {
                    // Stable pole: consistent with small variation
                    stable.push({ x: fTrue + (Math.random() - 0.5) * 0.3, y: order });
                }
                // Spurious poles for each order
                const nSpurious = Math.floor(Math.random() * 3) + 1;
                for (let s = 0; s < nSpurious; s++) {
                    unstable.push({ x: Math.random() * 50, y: order });
                }
            }

            datasets.push({
                label: 'Stable Poles',
                data: stable,
                pointRadius: 5,
                pointStyle: 'circle',
                pointBackgroundColor: '#34d399',
                pointBorderColor: '#34d399',
                showLine: false
            });
            datasets.push({
                label: 'Unstable Poles',
                data: unstable,
                pointRadius: 4,
                pointStyle: 'crossRot',
                pointBackgroundColor: '#f87171',
                pointBorderColor: '#f87171',
                showLine: false
            });

            // True frequency lines
            for (const fr of trueFreqs) {
                datasets.push({
                    label: `f = ${fr} Hz`,
                    data: [{ x: fr, y: 0 }, { x: fr, y: maxOrd }],
                    showLine: true,
                    borderColor: 'rgba(79,143,247,0.3)',
                    borderWidth: 1,
                    borderDash: [4, 4],
                    pointRadius: 0
                });
            }

            stabChart.data.datasets = datasets;
            stabChart.options.scales.y.max = maxOrd + 2;
            stabChart.update('none');
        }

        const stabChart = newChart(document.getElementById('stab-chart'), {
            type: 'scatter',
            data: { datasets: [] },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8', filter: (item) => item.datasetIndex < 2 } }, title: { display: true, text: 'Stabilization Diagram', color: '#a0a4b8' } },
                scales: {
                    x: { min: 0, max: 55, title: { display: true, text: 'Frequency (Hz)', color: '#a0a4b8' }, grid: darkGrid, ticks: darkTick },
                    y: { min: 0, max: 22, title: { display: true, text: 'Model Order', color: '#a0a4b8' }, grid: darkGrid, ticks: darkTick }
                }
            }
        });

        updateStab();
        bindSlider('stab-modes', '', v => { nModes = parseInt(v); updateStab(); });
        bindSlider('stab-maxord', '', v => { maxOrd = parseInt(v); updateStab(); });
    };

    // ========== WEEK 12: State Observers ==========
    vizRenderers[12] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Kalman Filter: True State vs Estimated State</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                The Kalman filter optimally estimates the state of a noisy linear system. Watch the estimate converge to the true state.
            </p>
            <div class="viz-controls">
                ${sliderControl('kf-q', 'Process Noise Q', 0.01, 5, 0.01, 0.5, '')}
                ${sliderControl('kf-r', 'Measurement Noise R', 0.01, 5, 0.01, 1.0, '')}
                ${sliderControl('kf-wn', 'ωₙ (rad/s)', 1, 15, 1, 5, 'rad/s')}
                ${sliderControl('kf-zeta', 'ζ', 0.01, 0.5, 0.01, 0.05, '')}
            </div>
            <div class="anim-controls">
                <button class="btn-primary btn-small" id="kf-run">Run Kalman Filter</button>
            </div>
            <div class="viz-grid">
                <div class="chart-container tall"><canvas id="kf-disp"></canvas></div>
                <div class="chart-container tall"><canvas id="kf-vel"></canvas></div>
            </div>
        </div>
        <div class="viz-container">
            <h4>Observer Gain Effect</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                The Kalman gain $K$ balances trust in the model vs measurements. Higher Q/R ratio → trust measurements more.
            </p>
            <div class="chart-container"><canvas id="kf-gain"></canvas></div>
        </div>`;

        let kfQ = 0.5, kfR = 1.0, kfWn = 5, kfZ = 0.05;

        function gaussRnd() {
            let u = 0, v = 0;
            while (u === 0) u = Math.random();
            while (v === 0) v = Math.random();
            return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
        }

        function runKalman() {
            const dt = 0.02;
            const N = 500;
            const wd = kfWn * Math.sqrt(1 - kfZ * kfZ);

            // State-space: x = [disp, vel], dx = A*x + w
            const expTerm = Math.exp(-kfZ * kfWn * dt);
            const A = [
                [expTerm * (Math.cos(wd * dt) + kfZ * kfWn / wd * Math.sin(wd * dt)), expTerm * Math.sin(wd * dt) / wd],
                [-expTerm * kfWn * kfWn / wd * Math.sin(wd * dt), expTerm * (Math.cos(wd * dt) - kfZ * kfWn / wd * Math.sin(wd * dt))]
            ];
            const C = [[1, 0]]; // measure displacement only

            // True state trajectory
            const xTrue = [[1], [0]]; // initial state
            const xTrueHist = [[1, 0]];
            const yMeas = [];

            for (let k = 0; k < N; k++) {
                const xNew = [
                    A[0][0] * xTrue[0][0] + A[0][1] * xTrue[1][0] + Math.sqrt(kfQ) * gaussRnd() * dt,
                    A[1][0] * xTrue[0][0] + A[1][1] * xTrue[1][0] + Math.sqrt(kfQ) * gaussRnd() * dt
                ];
                xTrue[0][0] = xNew[0];
                xTrue[1][0] = xNew[1];
                xTrueHist.push([xNew[0], xNew[1]]);
                yMeas.push(xNew[0] + Math.sqrt(kfR) * gaussRnd());
            }

            // Kalman filter
            let xEst = [0, 0];
            let P = [[10, 0], [0, 10]];
            const Q = [[kfQ * dt, 0], [0, kfQ * dt]];
            const R = kfR;
            const xEstHist = [[0, 0]];
            const gainHist = [];

            for (let k = 0; k < N; k++) {
                // Predict
                const xPred = [
                    A[0][0] * xEst[0] + A[0][1] * xEst[1],
                    A[1][0] * xEst[0] + A[1][1] * xEst[1]
                ];
                const PPred = [
                    [A[0][0]*P[0][0]+A[0][1]*P[1][0], A[0][0]*P[0][1]+A[0][1]*P[1][1]],
                    [A[1][0]*P[0][0]+A[1][1]*P[1][0], A[1][0]*P[0][1]+A[1][1]*P[1][1]]
                ];
                // P_pred = A*P*A' + Q
                const AP = PPred;
                const PPredFull = [
                    [AP[0][0]*A[0][0]+AP[0][1]*A[0][1]+Q[0][0], AP[0][0]*A[1][0]+AP[0][1]*A[1][1]+Q[0][1]],
                    [AP[1][0]*A[0][0]+AP[1][1]*A[0][1]+Q[1][0], AP[1][0]*A[1][0]+AP[1][1]*A[1][1]+Q[1][1]]
                ];

                // Update
                const S = PPredFull[0][0] + R;
                const K = [PPredFull[0][0] / S, PPredFull[1][0] / S];
                const innov = yMeas[k] - xPred[0];

                xEst = [xPred[0] + K[0] * innov, xPred[1] + K[1] * innov];
                P = [
                    [(1 - K[0]) * PPredFull[0][0], (1 - K[0]) * PPredFull[0][1]],
                    [-K[1] * PPredFull[0][0] + PPredFull[1][0], -K[1] * PPredFull[0][1] + PPredFull[1][1]]
                ];

                xEstHist.push([...xEst]);
                gainHist.push(K[0]);
            }

            const tArr = Array.from({ length: N + 1 }, (_, i) => (i * dt).toFixed(3));

            kfDispChart.data.labels = tArr;
            kfDispChart.data.datasets[0].data = xTrueHist.map(s => s[0]);
            kfDispChart.data.datasets[1].data = xEstHist.map(s => s[0]);
            kfDispChart.data.datasets[2].data = [null, ...yMeas];
            kfDispChart.update('none');

            kfVelChart.data.labels = tArr;
            kfVelChart.data.datasets[0].data = xTrueHist.map(s => s[1]);
            kfVelChart.data.datasets[1].data = xEstHist.map(s => s[1]);
            kfVelChart.update('none');

            kfGainChart.data.labels = Array.from({ length: N }, (_, i) => i);
            kfGainChart.data.datasets[0].data = gainHist;
            kfGainChart.update('none');
        }

        const kfDispChart = newChart(document.getElementById('kf-disp'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: 'True Displacement', data: [], borderColor: '#4f8ff7', borderWidth: 2, pointRadius: 0 },
                    { label: 'Kalman Estimate', data: [], borderColor: '#34d399', borderWidth: 2, pointRadius: 0 },
                    { label: 'Measurements', data: [], borderColor: 'rgba(251,191,36,0.4)', borderWidth: 0, pointRadius: 1.5, pointBackgroundColor: 'rgba(251,191,36,0.4)', showLine: false }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Displacement', color: '#a0a4b8' } },
                scales: defaultScales('Time (s)', 'x(t)')
            }
        });

        const kfVelChart = newChart(document.getElementById('kf-vel'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: 'True Velocity', data: [], borderColor: '#4f8ff7', borderWidth: 2, pointRadius: 0 },
                    { label: 'Kalman Estimate', data: [], borderColor: '#f87171', borderWidth: 2, pointRadius: 0 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Velocity (unobserved!)', color: '#a0a4b8' } },
                scales: defaultScales('Time (s)', 'ẋ(t)')
            }
        });

        const kfGainChart = newChart(document.getElementById('kf-gain'), {
            type: 'line',
            data: { labels: [], datasets: [{ label: 'Kalman Gain K₁', data: [], borderColor: '#a78bfa', borderWidth: 2, pointRadius: 0, fill: { target: 'origin', above: 'rgba(167,139,250,0.1)' } }] },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Kalman Gain Convergence', color: '#a0a4b8' } },
                scales: defaultScales('Step k', 'K₁[k]')
            }
        });

        // Run initially
        runKalman();

        document.getElementById('kf-run').addEventListener('click', runKalman);
        bindSlider('kf-q', '', v => { kfQ = v; });
        bindSlider('kf-r', '', v => { kfR = v; });
        bindSlider('kf-wn', 'rad/s', v => { kfWn = v; });
        bindSlider('kf-zeta', '', v => { kfZ = v; });
    };

    // ========== WEEK 13: SHM ==========
    vizRenderers[13] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Damage Detection: Frequency Shift</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Damage (stiffness reduction) shifts natural frequencies downward. Monitor frequency changes to detect damage.
            </p>
            <div class="viz-controls">
                ${sliderControl('dmg-k', 'Healthy Stiffness k (N/m)', 50, 500, 10, 200, 'N/m')}
                ${sliderControl('dmg-pct', 'Damage (% stiffness reduction)', 0, 80, 5, 0, '%')}
                ${sliderControl('dmg-m', 'Mass m (kg)', 1, 20, 1, 5, 'kg')}
            </div>
            <div class="viz-grid">
                <div class="chart-container tall"><canvas id="dmg-frf"></canvas></div>
                <div class="chart-container tall"><canvas id="dmg-freq-track"></canvas></div>
            </div>
        </div>
        <div class="viz-container">
            <h4>Sensor Placement Demo (2-DOF Building)</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Toggle sensors on/off to see how observability of modes changes. A mode is unobservable if the sensor is at a node point.
            </p>
            <div class="viz-controls">
                <div class="control-group">
                    <label>Sensor at Floor 1</label>
                    <button class="toggle-btn active" id="sensor-f1">ON</button>
                </div>
                <div class="control-group">
                    <label>Sensor at Floor 2</label>
                    <button class="toggle-btn active" id="sensor-f2">ON</button>
                </div>
            </div>
            <div id="sensor-info" class="concept-card highlight">
                <h5>Observability</h5>
                <p id="sensor-obs-text">Both modes observable.</p>
            </div>
        </div>
        <div class="viz-container">
            <h4>Real-Time Monitoring Simulation</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Simulated live sensor data stream with damage event at t ≈ 15s.
            </p>
            <div class="anim-controls">
                <button class="anim-btn" id="mon-play">&#9654;</button>
                <button class="anim-btn" id="mon-reset">&#8634;</button>
                <span class="anim-time" id="mon-time">t = 0.0 s</span>
            </div>
            <div class="chart-container tall"><canvas id="mon-chart"></canvas></div>
            <div id="mon-alert" class="concept-card warning" style="display:none;">
                <h5>&#9888; Damage Alert!</h5>
                <p>Significant frequency shift detected — possible structural damage.</p>
            </div>
        </div>`;

        let dmgK = 200, dmgPct = 0, dmgM = 5;

        function updateDamage() {
            const kHealthy = dmgK;
            const kDamaged = dmgK * (1 - dmgPct / 100);
            const wnH = Math.sqrt(kHealthy / dmgM);
            const wnD = Math.sqrt(kDamaged / dmgM);

            const r = linspace(0, 3, 400);
            const zetaPlot = 0.03;
            const frfH = r.map(ri => {
                const ratio = ri * wnH / wnH; // = ri for healthy
                return 1 / Math.sqrt(Math.pow(1 - ri * ri, 2) + Math.pow(2 * zetaPlot * ri, 2));
            });
            const rD = r.map(ri => ri * wnH / (wnD || 1));
            const frfD = rD.map(ri => {
                return 1 / Math.sqrt(Math.pow(1 - ri * ri, 2) + Math.pow(2 * zetaPlot * ri, 2));
            });

            dmgFRFChart.data.labels = r.map(v => (v * wnH / (2 * Math.PI)).toFixed(1));
            dmgFRFChart.data.datasets[0].data = frfH;
            dmgFRFChart.data.datasets[1].data = frfD;
            dmgFRFChart.update('none');

            // Frequency tracking
            const pcts = linspace(0, 80, 20);
            const freqs = pcts.map(p => Math.sqrt(kHealthy * (1 - p / 100) / dmgM) / (2 * Math.PI));
            dmgTrackChart.data.labels = pcts.map(v => v.toFixed(0));
            dmgTrackChart.data.datasets[0].data = freqs;
            dmgTrackChart.update('none');
        }

        const dmgFRFChart = newChart(document.getElementById('dmg-frf'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    { label: 'Healthy', data: [], borderColor: '#34d399', borderWidth: 2, pointRadius: 0 },
                    { label: 'Damaged', data: [], borderColor: '#f87171', borderWidth: 2, borderDash: [6, 3], pointRadius: 0 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'FRF Comparison: Healthy vs Damaged', color: '#a0a4b8' } },
                scales: defaultScales('Frequency (Hz)', 'Amplification')
            }
        });

        const dmgTrackChart = newChart(document.getElementById('dmg-freq-track'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Natural Frequency',
                    data: [],
                    borderColor: '#4f8ff7',
                    borderWidth: 2,
                    pointRadius: 3,
                    pointBackgroundColor: '#4f8ff7',
                    fill: { target: 'origin', above: 'rgba(79,143,247,0.08)' }
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } }, title: { display: true, text: 'Frequency vs Damage Level', color: '#a0a4b8' } },
                scales: defaultScales('Stiffness Reduction (%)', 'fₙ (Hz)')
            }
        });

        updateDamage();
        bindSlider('dmg-k', 'N/m', v => { dmgK = v; updateDamage(); });
        bindSlider('dmg-pct', '%', v => { dmgPct = v; updateDamage(); });
        bindSlider('dmg-m', 'kg', v => { dmgM = v; updateDamage(); });

        // Sensor placement
        let s1 = true, s2 = true;
        const sf1 = document.getElementById('sensor-f1');
        const sf2 = document.getElementById('sensor-f2');

        function updateSensors() {
            const obsText = document.getElementById('sensor-obs-text');
            sf1.textContent = s1 ? 'ON' : 'OFF';
            sf1.classList.toggle('active', s1);
            sf2.textContent = s2 ? 'ON' : 'OFF';
            sf2.classList.toggle('active', s2);

            if (s1 && s2) obsText.textContent = 'Both modes are fully observable. Optimal configuration.';
            else if (s1) obsText.textContent = 'Mode 1 observable. Mode 2 may have reduced observability (depends on mode shape at floor 1).';
            else if (s2) obsText.textContent = 'Both modes partially observable from floor 2, but floor 1 motion is unmonitored.';
            else obsText.textContent = 'No sensors active — system is completely unobservable!';
        }

        sf1.addEventListener('click', () => { s1 = !s1; updateSensors(); });
        sf2.addEventListener('click', () => { s2 = !s2; updateSensors(); });

        // Real-time monitoring
        let monPlaying = false, monT = 0, monData = [], monAnimId = null;
        const damageTime = 15;
        const monFs = 50;
        const monWn = Math.sqrt(200 / 5);

        const monChart = newChart(document.getElementById('mon-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Sensor Response',
                    data: [],
                    borderColor: '#4f8ff7',
                    borderWidth: 1.5,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } } },
                scales: defaultScales('Time (s)', 'Acceleration')
            }
        });

        function monStep() {
            const dt = 1 / monFs;
            monT += dt;
            const damaged = monT > damageTime;
            const wn_now = damaged ? monWn * 0.85 : monWn;
            const zeta_now = damaged ? 0.08 : 0.03;
            const noise = (Math.random() - 0.5) * 0.3;
            const val = Math.exp(-zeta_now * wn_now * (monT % 2)) * Math.sin(wn_now * monT) * 0.5 + noise;

            monData.push(val);
            if (monData.length > 1500) monData.shift();

            monChart.data.labels = monData.map((_, i) => ((monT - monData.length / monFs) + i / monFs).toFixed(2));
            monChart.data.datasets[0].data = monData;
            monChart.data.datasets[0].borderColor = damaged ? '#f87171' : '#4f8ff7';
            monChart.update('none');

            document.getElementById('mon-time').textContent = `t = ${monT.toFixed(1)} s`;
            document.getElementById('mon-alert').style.display = damaged ? 'block' : 'none';

            if (monPlaying) {
                monAnimId = setTimeout(monStep, 20);
                intervals.push(monAnimId);
            }
        }

        document.getElementById('mon-play').addEventListener('click', () => {
            monPlaying = !monPlaying;
            document.getElementById('mon-play').innerHTML = monPlaying ? '&#9646;&#9646;' : '&#9654;';
            if (monPlaying) monStep();
        });

        document.getElementById('mon-reset').addEventListener('click', () => {
            monPlaying = false;
            monT = 0;
            monData = [];
            document.getElementById('mon-play').innerHTML = '&#9654;';
            document.getElementById('mon-alert').style.display = 'none';
            monChart.data.labels = [];
            monChart.data.datasets[0].data = [];
            monChart.update('none');
        });
    };

    // ========== WEEK 14: Conclusion ==========
    vizRenderers[14] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Course Summary: Methods Map</h4>
            <p style="color:var(--text-secondary);margin-bottom:16px;">
                Click each method category to review the key topics covered.
            </p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:20px;">
                ${[
                    { title: 'Vibration Theory', desc: 'SDOF/MDOF dynamics, natural frequencies, mode shapes, damping, FRFs', icon: '🔩' },
                    { title: 'State-Space', desc: 'First-order formulation, state transition, controllability, observability', icon: '📐' },
                    { title: 'Signal Processing', desc: 'Fourier/Laplace transforms, sampling, aliasing, Z-transform, ZOH', icon: '📊' },
                    { title: 'Nonparametric ID', desc: 'Impulse response, correlation, PSD, Welch method', icon: '📈' },
                    { title: 'Parametric ID', desc: 'ARX/ARMAX, least squares, AIC/BIC model selection', icon: '📉' },
                    { title: 'Subspace Methods', desc: 'ERA, N4SID, SSI-COV/DATA, stabilization diagrams', icon: '🧮' },
                    { title: 'State Observers', desc: 'Luenberger observer, Kalman filter, state estimation', icon: '👁️' },
                    { title: 'SHM', desc: 'Damage detection, localization, Rytter levels, sensor placement', icon: '🩺' }
                ].map(m => `
                    <div class="concept-card highlight" style="cursor:default;">
                        <h5>${m.icon} ${m.title}</h5>
                        <p style="font-size:13px;color:var(--text-secondary);">${m.desc}</p>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="viz-container">
            <h4>Emerging Trends in SHM</h4>
            <div class="chart-container"><canvas id="trends-chart"></canvas></div>
        </div>`;

        newChart(document.getElementById('trends-chart'), {
            type: 'radar',
            data: {
                labels: ['ML / Deep Learning', 'Digital Twins', 'IoT Sensors', 'Edge Computing', 'Physics-Informed NN', 'Drone Inspection'],
                datasets: [{
                    label: 'Research Activity (relative)',
                    data: [95, 88, 80, 72, 85, 65],
                    backgroundColor: 'rgba(79,143,247,0.2)',
                    borderColor: '#4f8ff7',
                    borderWidth: 2,
                    pointBackgroundColor: '#4f8ff7'
                }, {
                    label: 'Industry Adoption',
                    data: [55, 40, 70, 45, 25, 60],
                    backgroundColor: 'rgba(52,211,153,0.2)',
                    borderColor: '#34d399',
                    borderWidth: 2,
                    pointBackgroundColor: '#34d399'
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: {
                    r: { grid: { color: 'rgba(255,255,255,0.1)' }, pointLabels: { color: '#a0a4b8' }, ticks: { display: false }, suggestedMin: 0, suggestedMax: 100 }
                },
                plugins: { legend: { labels: { color: '#a0a4b8' } } }
            }
        });
    };

    // ========== SUPPLEMENTARY ==========
    vizRenderers['supp'] = (container) => {
        container.innerHTML = `
        <div class="viz-container">
            <h4>Probability Distributions</h4>
            <p style="color:var(--text-secondary);margin-bottom:12px;">
                Explore Gaussian distribution — the workhorse of SHM uncertainty quantification.
            </p>
            <div class="viz-controls">
                ${sliderControl('gauss-mu', 'Mean μ', -5, 5, 0.5, 0, '')}
                ${sliderControl('gauss-sigma', 'Std. Dev. σ', 0.1, 5, 0.1, 1, '')}
            </div>
            <div class="chart-container tall"><canvas id="gauss-chart"></canvas></div>
        </div>`;

        let mu = 0, sigma = 1;

        function updateGauss() {
            const x = linspace(-10, 10, 400);
            const pdf = x.map(xi => (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((xi - mu) / sigma, 2)));

            gaussChart.data.labels = x.map(v => v.toFixed(1));
            gaussChart.data.datasets[0].data = pdf;
            gaussChart.update('none');
        }

        const gaussChart = newChart(document.getElementById('gauss-chart'), {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'N(μ, σ²)',
                    data: [],
                    borderColor: '#4f8ff7',
                    borderWidth: 2,
                    pointRadius: 0,
                    fill: { target: 'origin', above: 'rgba(79,143,247,0.15)' }
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, animation: false,
                plugins: { legend: { labels: { color: '#a0a4b8' } } },
                scales: defaultScales('x', 'p(x)')
            }
        });

        updateGauss();
        bindSlider('gauss-mu', '', v => { mu = v; updateGauss(); });
        bindSlider('gauss-sigma', '', v => { sigma = v; updateGauss(); });
    };

    // =========== PUBLIC API ===========
    return { render, destroy };
})();
