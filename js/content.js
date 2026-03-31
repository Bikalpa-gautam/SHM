/* ============================================
   SHM Content — All 14 Weeks Theory
   ============================================ */

const SHMContent = (() => {

    function getTheory(weekNum) {
        const content = theoryData[weekNum] || theoryData['supp'];
        return content || '<p class="text-muted">Content coming soon.</p>';
    }

    // =============================================
    // THEORY DATA
    // =============================================
    const theoryData = {};

    // ========== WEEK 1 ==========
    theoryData[1] = `
<h3>1. What is Structural Identification?</h3>

<p><span class="key-term">Structural identification</span> is the process of building or refining a mathematical model of a structural system based on measured data — typically vibration responses. It connects the abstract world of differential equations to the real behavior of bridges, buildings, wind turbines, dams, and other engineered structures.</p>

<div class="concept-card highlight">
<h5>Core Idea</h5>
<p>We observe what the structure <em>does</em> (outputs: accelerations, displacements, strains) under known or unknown excitation (inputs: wind, traffic, earthquakes), and from this data we <em>identify</em> the system's dynamic properties — natural frequencies, damping ratios, mode shapes, and stiffness/mass distributions.</p>
</div>

<h4>1.1 Motivation</h4>
<p>Why do we need structural identification?</p>
<ul>
    <li><strong>Model updating:</strong> FEM models contain idealization errors. Measured data corrects them.</li>
    <li><strong>Damage detection:</strong> Changes in identified parameters (frequencies, mode shapes) indicate damage.</li>
    <li><strong>Performance assessment:</strong> Verify that a structure performs as designed under real loads.</li>
    <li><strong>Life-cycle management:</strong> Optimize maintenance schedules using continuous monitoring data.</li>
    <li><strong>Safety:</strong> Detect degradation before failure — especially for aging infrastructure.</li>
</ul>

<h4>1.2 What is Structural Health Monitoring (SHM)?</h4>
<p><span class="key-term">SHM</span> extends structural identification to <em>continuous, automated</em> monitoring. The concept:</p>

<ol>
    <li><strong>Sensor deployment</strong> — accelerometers, strain gauges, displacement transducers, GPS, fiber optics</li>
    <li><strong>Data acquisition</strong> — continuous or triggered recording</li>
    <li><strong>Feature extraction</strong> — signal processing to extract damage-sensitive features</li>
    <li><strong>Statistical decision-making</strong> — detect anomalies indicating damage</li>
</ol>

<div class="concept-card warning">
<h5>Rytter's Damage Identification Hierarchy (1993)</h5>
<ul>
    <li><strong>Level 1:</strong> Detection — Is there damage?</li>
    <li><strong>Level 2:</strong> Localization — Where is the damage?</li>
    <li><strong>Level 3:</strong> Quantification — How severe is the damage?</li>
    <li><strong>Level 4:</strong> Prognosis — What is the remaining useful life?</li>
</ul>
</div>

<h3>2. Course Roadmap</h3>

<h4>2.1 Foundations (Weeks 2–7)</h4>
<p>We build the mathematical machinery needed for identification:</p>
<ul>
    <li><strong>Vibration theory</strong> (SDOF & MDOF) — the physical models we want to identify</li>
    <li><strong>State-space representation</strong> — the modern framework for system description</li>
    <li><strong>Transform methods</strong> — Laplace and Fourier tools for frequency-domain analysis</li>
    <li><strong>Digital signal processing</strong> — sampling, aliasing, discrete-time systems</li>
</ul>

<h4>2.2 Identification Methods (Weeks 8–11)</h4>
<p>We learn the actual identification algorithms:</p>
<ul>
    <li><strong>Nonparametric</strong> — impulse response, correlation analysis, spectral analysis</li>
    <li><strong>Parametric</strong> — ARX, ARMAX, prediction error methods</li>
    <li><strong>Subspace methods</strong> — ERA, N4SID, SSI — the workhorses of modal identification</li>
</ul>

<h4>2.3 Applications (Weeks 12–14)</h4>
<ul>
    <li><strong>State observers</strong> — Kalman filter for state estimation</li>
    <li><strong>SHM</strong> — damage detection, localization, and monitoring strategies</li>
    <li><strong>Outlook</strong> — machine learning, digital twins, future trends</li>
</ul>

<h3>3. Mathematical Prerequisites</h3>
<p>This course requires comfort with:</p>
<ul>
    <li>Linear algebra (eigenvalues, SVD, matrix decompositions)</li>
    <li>Ordinary differential equations</li>
    <li>Probability and statistics (random variables, covariance, hypothesis testing)</li>
    <li>Complex analysis (Laplace/Fourier transforms)</li>
    <li>Numerical methods (least squares, optimization)</li>
</ul>

<div class="concept-card success">
<h5>Key Notation Convention</h5>
<p>Throughout this course we use the following notation consistently:</p>
<ul>
    <li>$\\mathbf{M}, \\mathbf{C}, \\mathbf{K}$ — mass, damping, stiffness matrices</li>
    <li>$\\mathbf{x}(t)$ — state vector; $\\mathbf{y}(t)$ — output vector; $\\mathbf{u}(t)$ — input vector</li>
    <li>$\\mathbf{A}, \\mathbf{B}, \\mathbf{C}, \\mathbf{D}$ — state-space system matrices</li>
    <li>$\\omega_n$ — natural frequency (rad/s); $f_n$ — natural frequency (Hz); $\\zeta$ — damping ratio</li>
    <li>$H(s)$ — transfer function (continuous); $H(z)$ — transfer function (discrete)</li>
    <li>$\\Phi_{xx}(\\omega)$ — power spectral density of signal $x$</li>
</ul>
</div>

<h3>4. Real-World Applications</h3>

<div class="comparison-grid">
<div class="comparison-card">
<h5>Bridges</h5>
<p>Continuous monitoring of long-span bridges (suspension, cable-stayed) using accelerometers and GPS. Natural frequency tracking detects stiffness loss from fatigue or scour.</p>
</div>
<div class="comparison-card">
<h5>Buildings</h5>
<p>Ambient vibration testing of high-rise buildings. Story stiffness estimation. Post-earthquake rapid assessment using permanent sensor networks.</p>
</div>
<div class="comparison-card">
<h5>Wind Turbines</h5>
<p>Tower and blade monitoring. Rotor speed tracking. Damage detection in blades using strain-based methods and operational modal analysis.</p>
</div>
<div class="comparison-card">
<h5>Historical Structures</h5>
<p>Non-destructive assessment of masonry buildings, monuments, and heritage structures. Minimal instrumentation constraints.</p>
</div>
</div>
`;

    // ========== WEEK 2 ==========
    theoryData[2] = `
<h3>1. The Single Degree-of-Freedom (SDOF) System</h3>

<p>The <span class="key-term">SDOF system</span> is the fundamental building block of structural dynamics. Every real structure's dynamic response can be decomposed into a superposition of SDOF responses through modal analysis.</p>

<h4>1.1 Equation of Motion</h4>
<p>Consider a mass $m$ connected to a fixed support through a spring (stiffness $k$) and a viscous damper (damping coefficient $c$). Applying Newton's second law:</p>

<div class="equation-block">
$$m\\ddot{x}(t) + c\\dot{x}(t) + kx(t) = f(t)$$
<span class="equation-label">(2.1)</span>
</div>

<p>where $x(t)$ is the displacement from static equilibrium, $\\dot{x} = dx/dt$ is velocity, $\\ddot{x} = d^2x/dt^2$ is acceleration, and $f(t)$ is the external force.</p>

<div class="concept-card highlight">
<h5>Physical Interpretation of Each Term</h5>
<ul>
    <li>$m\\ddot{x}$ — <strong>Inertia force:</strong> resistance to acceleration (proportional to mass)</li>
    <li>$c\\dot{x}$ — <strong>Damping force:</strong> energy dissipation (proportional to velocity)</li>
    <li>$kx$ — <strong>Restoring force:</strong> elastic spring back to equilibrium (proportional to displacement)</li>
    <li>$f(t)$ — <strong>External force:</strong> wind, earthquake, traffic, impact</li>
</ul>
</div>

<h4>1.2 Key Parameters</h4>

<p>We define the fundamental dynamic properties:</p>

<div class="equation-block">
$$\\omega_n = \\sqrt{\\frac{k}{m}} \\quad \\text{(natural frequency, rad/s)}$$
</div>

<div class="equation-block">
$$f_n = \\frac{\\omega_n}{2\\pi} \\quad \\text{(natural frequency, Hz)}$$
</div>

<div class="equation-block">
$$\\zeta = \\frac{c}{2\\sqrt{mk}} = \\frac{c}{2m\\omega_n} \\quad \\text{(damping ratio, dimensionless)}$$
</div>

<div class="equation-block">
$$\\omega_d = \\omega_n\\sqrt{1-\\zeta^2} \\quad \\text{(damped natural frequency)}$$
</div>

<p>The equation of motion can be rewritten in <em>standard form</em>:</p>

<div class="equation-block">
$$\\ddot{x} + 2\\zeta\\omega_n\\dot{x} + \\omega_n^2 x = \\frac{f(t)}{m}$$
<span class="equation-label">(2.2)</span>
</div>

<h3>2. Free Vibration ($f(t) = 0$)</h3>

<h4>2.1 General Solution</h4>
<p>The homogeneous equation is:</p>
$$\\ddot{x} + 2\\zeta\\omega_n\\dot{x} + \\omega_n^2 x = 0$$

<p>Assuming $x(t) = Ae^{st}$, we get the <strong>characteristic equation</strong>:</p>

<div class="equation-block">
$$s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = 0$$
</div>

<p>The roots are:</p>

<div class="equation-block">
$$s_{1,2} = -\\zeta\\omega_n \\pm \\omega_n\\sqrt{\\zeta^2 - 1}$$
</div>

<div class="derivation">
<h5>Three Cases by Damping Ratio</h5>

<div class="step">
<span class="step-label">Case 1: Underdamped ($\\zeta < 1$) — Most structural systems</span>
$$x(t) = e^{-\\zeta\\omega_n t}\\left(A\\cos\\omega_d t + B\\sin\\omega_d t\\right)$$
where $\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}$ is the damped frequency.
With initial conditions $x(0) = x_0$, $\\dot{x}(0) = v_0$:
$$x(t) = e^{-\\zeta\\omega_n t}\\left(x_0\\cos\\omega_d t + \\frac{v_0 + \\zeta\\omega_n x_0}{\\omega_d}\\sin\\omega_d t\\right)$$
</div>

<div class="step">
<span class="step-label">Case 2: Critically Damped ($\\zeta = 1$)</span>
$$x(t) = (x_0 + (v_0 + \\omega_n x_0)t)e^{-\\omega_n t}$$
Fastest return to equilibrium without oscillation.
</div>

<div class="step">
<span class="step-label">Case 3: Overdamped ($\\zeta > 1$)</span>
$$x(t) = C_1 e^{s_1 t} + C_2 e^{s_2 t}$$
where $s_{1,2} = -\\zeta\\omega_n \\pm \\omega_n\\sqrt{\\zeta^2 - 1}$ are real and negative.
</div>
</div>

<div class="concept-card warning">
<h5>Engineering Insight</h5>
<p>Real civil structures typically have damping ratios $\\zeta \\in [0.005, 0.05]$ (0.5%–5%). Steel structures: ~1–2%. Concrete: ~2–5%. Cable-stayed bridges: ~0.3–1%. This means structural vibrations are <strong>always underdamped</strong>.</p>
</div>

<h4>2.2 Logarithmic Decrement</h4>
<p>The <span class="key-term">logarithmic decrement</span> $\\delta$ measures damping from free decay:</p>

<div class="equation-block">
$$\\delta = \\ln\\frac{x(t)}{x(t+T_d)} = \\frac{2\\pi\\zeta}{\\sqrt{1-\\zeta^2}}$$
</div>

<p>For small damping ($\\zeta \\ll 1$): $\\delta \\approx 2\\pi\\zeta$, giving:</p>

<div class="equation-block">
$$\\zeta \\approx \\frac{\\delta}{2\\pi}$$
</div>

<p>Over $n$ cycles:</p>
$$\\delta = \\frac{1}{n}\\ln\\frac{x_0}{x_n}$$

<h3>3. Forced Vibration</h3>

<h4>3.1 Harmonic Excitation</h4>
<p>For $f(t) = F_0 \\sin(\\Omega t)$, the steady-state response is:</p>

<div class="equation-block">
$$x_{ss}(t) = X\\sin(\\Omega t - \\phi)$$
</div>

<p>where the amplitude and phase are:</p>

<div class="equation-block">
$$X = \\frac{F_0/k}{\\sqrt{(1 - r^2)^2 + (2\\zeta r)^2}}, \\quad r = \\frac{\\Omega}{\\omega_n}$$
<span class="equation-label">(2.3)</span>
</div>

<div class="equation-block">
$$\\phi = \\arctan\\frac{2\\zeta r}{1 - r^2}$$
<span class="equation-label">(2.4)</span>
</div>

<h4>3.2 Dynamic Amplification Factor</h4>
<p>The <span class="key-term">DAF</span> (or magnification factor) is:</p>

<div class="equation-block">
$$D(r) = \\frac{X}{F_0/k} = \\frac{1}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}$$
</div>

<div class="concept-card highlight">
<h5>Resonance</h5>
<p>When $r \\to 1$ ($\\Omega \\to \\omega_n$), the DAF peaks. The maximum occurs at $r = \\sqrt{1 - 2\\zeta^2}$ with peak value $D_{\\max} = \\frac{1}{2\\zeta\\sqrt{1-\\zeta^2}} \\approx \\frac{1}{2\\zeta}$ for small $\\zeta$.</p>
<p>At resonance, the response amplitude is approximately $1/(2\\zeta)$ times the static deflection. For $\\zeta = 0.02$, this is a factor of 25 — dramatic amplification!</p>
</div>

<h4>3.3 Frequency Response Function (FRF)</h4>
<p>The <span class="key-term">FRF</span> is the fundamental quantity in frequency-domain identification. For the SDOF system:</p>

<div class="equation-block">
$$H(\\omega) = \\frac{1}{k - m\\omega^2 + ic\\omega} = \\frac{1/k}{1 - r^2 + 2i\\zeta r}$$
<span class="equation-label">(2.5)</span>
</div>

<p>The magnitude $|H(\\omega)|$ gives the DAF; the phase $\\angle H(\\omega)$ gives the phase lag.</p>

<h4>3.4 Impulse Response</h4>
<p>The response to a unit impulse $f(t) = \\delta(t)$ (Dirac delta) is:</p>

<div class="equation-block">
$$h(t) = \\frac{1}{m\\omega_d}e^{-\\zeta\\omega_n t}\\sin(\\omega_d t), \\quad t \\geq 0$$
<span class="equation-label">(2.6)</span>
</div>

<p>The impulse response $h(t)$ completely characterizes a linear time-invariant (LTI) system. The response to any arbitrary input is the <strong>convolution integral</strong>:</p>

<div class="equation-block">
$$x(t) = \\int_0^t h(t-\\tau)f(\\tau)\\,d\\tau = h(t) * f(t)$$
<span class="equation-label">(2.7)</span>
</div>

<h3>4. Energy Concepts</h3>

<p>Kinetic energy: $T = \\frac{1}{2}m\\dot{x}^2$. &nbsp; Potential energy: $V = \\frac{1}{2}kx^2$.</p>

<p>Energy dissipated per cycle (viscous damping):</p>

<div class="equation-block">
$$\\Delta E = \\pi c \\Omega X^2 = 2\\pi\\zeta \\frac{\\Omega}{\\omega_n}kX^2$$
</div>

<p>The <span class="key-term">half-power bandwidth</span> method estimates damping from the FRF: the two frequencies $\\omega_1, \\omega_2$ where $|H|$ drops to $|H_{\\max}|/\\sqrt{2}$ satisfy:</p>

<div class="equation-block">
$$\\zeta \\approx \\frac{\\omega_2 - \\omega_1}{2\\omega_n} = \\frac{\\Delta\\omega}{2\\omega_n}$$
</div>
`;

    // ========== WEEK 3 ==========
    theoryData[3] = `
<h3>1. Multi Degree-of-Freedom (MDOF) Systems</h3>

<p>Real structures have infinitely many DOFs (continuous systems) but are discretized into MDOF models via finite elements or lumped-mass idealizations. An $n$-DOF system has $n$ natural frequencies, $n$ mode shapes, and $n$ damping ratios.</p>

<h4>1.1 Equations of Motion</h4>
<p>For an $n$-DOF system, the matrix equation of motion is:</p>

<div class="equation-block">
$$\\mathbf{M}\\ddot{\\mathbf{x}}(t) + \\mathbf{C}\\dot{\\mathbf{x}}(t) + \\mathbf{K}\\mathbf{x}(t) = \\mathbf{f}(t)$$
<span class="equation-label">(3.1)</span>
</div>

<p>where:</p>
<ul>
    <li>$\\mathbf{M} \\in \\mathbb{R}^{n \\times n}$ — mass matrix (symmetric, positive definite)</li>
    <li>$\\mathbf{C} \\in \\mathbb{R}^{n \\times n}$ — damping matrix (symmetric, positive semi-definite)</li>
    <li>$\\mathbf{K} \\in \\mathbb{R}^{n \\times n}$ — stiffness matrix (symmetric, positive semi-definite)</li>
    <li>$\\mathbf{x}(t) \\in \\mathbb{R}^n$ — displacement vector</li>
    <li>$\\mathbf{f}(t) \\in \\mathbb{R}^n$ — external force vector</li>
</ul>

<h4>1.2 Assembly of System Matrices</h4>
<p>For a shear building (lumped masses, rigid floors):</p>

<div class="equation-block">
$$\\mathbf{M} = \\text{diag}(m_1, m_2, \\ldots, m_n)$$
</div>

<div class="equation-block">
$$\\mathbf{K} = \\begin{bmatrix} k_1+k_2 & -k_2 & & \\\\ -k_2 & k_2+k_3 & -k_3 & \\\\ & \\ddots & \\ddots & \\ddots \\\\ & & -k_n & k_n \\end{bmatrix}$$
</div>

<h3>2. The Eigenvalue Problem</h3>

<h4>2.1 Undamped Free Vibration</h4>
<p>Setting $\\mathbf{C} = \\mathbf{0}$ and $\\mathbf{f} = \\mathbf{0}$:</p>

$$\\mathbf{M}\\ddot{\\mathbf{x}} + \\mathbf{K}\\mathbf{x} = \\mathbf{0}$$

<p>Assuming harmonic motion $\\mathbf{x}(t) = \\boldsymbol{\\phi}e^{i\\omega t}$:</p>

<div class="equation-block">
$$(\\mathbf{K} - \\omega^2\\mathbf{M})\\boldsymbol{\\phi} = \\mathbf{0}$$
<span class="equation-label">(3.2)</span>
</div>

<p>This is the <span class="key-term">generalized eigenvalue problem</span>. Non-trivial solutions exist when:</p>

<div class="equation-block">
$$\\det(\\mathbf{K} - \\omega^2\\mathbf{M}) = 0$$
</div>

<p>yielding $n$ eigenvalues $\\omega_1^2 \\leq \\omega_2^2 \\leq \\cdots \\leq \\omega_n^2$ (squared natural frequencies) and corresponding eigenvectors $\\boldsymbol{\\phi}_1, \\boldsymbol{\\phi}_2, \\ldots, \\boldsymbol{\\phi}_n$ (mode shapes).</p>

<h4>2.2 Modal Matrix and Orthogonality</h4>
<p>Collect mode shapes into the <span class="key-term">modal matrix</span>:</p>

<div class="equation-block">
$$\\boldsymbol{\\Phi} = [\\boldsymbol{\\phi}_1 \\; \\boldsymbol{\\phi}_2 \\; \\cdots \\; \\boldsymbol{\\phi}_n]$$
</div>

<p>Mode shapes satisfy <strong>orthogonality conditions</strong>:</p>

<div class="equation-block">
$$\\boldsymbol{\\phi}_i^T \\mathbf{M} \\boldsymbol{\\phi}_j = 0, \\quad \\boldsymbol{\\phi}_i^T \\mathbf{K} \\boldsymbol{\\phi}_j = 0 \\quad \\text{for } i \\neq j$$
</div>

<p>If mass-normalized ($\\boldsymbol{\\phi}_i^T\\mathbf{M}\\boldsymbol{\\phi}_i = 1$):</p>

<div class="equation-block">
$$\\boldsymbol{\\Phi}^T\\mathbf{M}\\boldsymbol{\\Phi} = \\mathbf{I}, \\quad \\boldsymbol{\\Phi}^T\\mathbf{K}\\boldsymbol{\\Phi} = \\boldsymbol{\\Lambda} = \\text{diag}(\\omega_1^2, \\ldots, \\omega_n^2)$$
<span class="equation-label">(3.3)</span>
</div>

<h3>3. Modal Superposition</h3>

<h4>3.1 Modal Transformation</h4>
<p>Transform to <span class="key-term">modal coordinates</span> $\\mathbf{q}(t)$ via:</p>

<div class="equation-block">
$$\\mathbf{x}(t) = \\boldsymbol{\\Phi}\\mathbf{q}(t)$$
<span class="equation-label">(3.4)</span>
</div>

<p>Substituting into the EOM and premultiplying by $\\boldsymbol{\\Phi}^T$:</p>

<div class="equation-block">
$$\\ddot{\\mathbf{q}} + \\boldsymbol{\\Phi}^T\\mathbf{C}\\boldsymbol{\\Phi}\\dot{\\mathbf{q}} + \\boldsymbol{\\Lambda}\\mathbf{q} = \\boldsymbol{\\Phi}^T\\mathbf{f}(t)$$
</div>

<h4>3.2 Proportional (Rayleigh) Damping</h4>
<p>If $\\mathbf{C} = \\alpha\\mathbf{M} + \\beta\\mathbf{K}$ (Rayleigh damping), then $\\boldsymbol{\\Phi}^T\\mathbf{C}\\boldsymbol{\\Phi}$ is diagonal:</p>

<div class="equation-block">
$$\\boldsymbol{\\Phi}^T\\mathbf{C}\\boldsymbol{\\Phi} = \\text{diag}(2\\zeta_1\\omega_1, \\ldots, 2\\zeta_n\\omega_n)$$
</div>

<p>with modal damping ratios $\\zeta_i = \\frac{\\alpha}{2\\omega_i} + \\frac{\\beta\\omega_i}{2}$.</p>

<p>The coupled MDOF problem then <strong>decouples</strong> into $n$ independent SDOF equations:</p>

<div class="equation-block">
$$\\ddot{q}_i + 2\\zeta_i\\omega_i\\dot{q}_i + \\omega_i^2 q_i = \\boldsymbol{\\phi}_i^T\\mathbf{f}(t), \\quad i = 1,\\ldots,n$$
<span class="equation-label">(3.5)</span>
</div>

<div class="concept-card success">
<h5>The Power of Modal Decomposition</h5>
<p>An $n$-DOF coupled system is transformed into $n$ independent SDOF systems. Each can be solved independently, and the physical response is reconstructed via $\\mathbf{x} = \\sum_{i=1}^n \\boldsymbol{\\phi}_i q_i(t)$. This is the foundation of experimental modal analysis.</p>
</div>

<h3>4. MDOF Frequency Response</h3>

<p>The receptance FRF matrix is:</p>

<div class="equation-block">
$$\\mathbf{H}(\\omega) = \\sum_{i=1}^{n} \\frac{\\boldsymbol{\\phi}_i \\boldsymbol{\\phi}_i^T}{\\omega_i^2 - \\omega^2 + 2i\\zeta_i\\omega_i\\omega}$$
<span class="equation-label">(3.6)</span>
</div>

<p>Each element $H_{jk}(\\omega)$ represents the response at DOF $j$ due to unit harmonic force at DOF $k$. Near resonance with mode $i$, the $i$-th term dominates — this is the principle behind <strong>peak-picking</strong> for modal identification.</p>

<h3>5. Interpreting Mode Shapes</h3>

<div class="concept-card highlight">
<h5>Physical Meaning</h5>
<ul>
    <li><strong>Mode 1</strong> (fundamental): all masses move in phase, largest amplitudes at top — first sway mode</li>
    <li><strong>Mode 2</strong>: one sign change (node point) — second sway mode</li>
    <li><strong>Mode $i$</strong>: $(i-1)$ node points — higher-frequency, more complex deformation patterns</li>
    <li>Lower modes carry most of the energy for typical broadband excitation</li>
</ul>
</div>
`;

    // ========== WEEK 4 ==========
    theoryData[4] = `
<h3>1. From Second-Order to First-Order</h3>

<p>The second-order MDOF equation $\\mathbf{M}\\ddot{\\mathbf{x}} + \\mathbf{C}\\dot{\\mathbf{x}} + \\mathbf{K}\\mathbf{x} = \\mathbf{B}_2\\mathbf{u}$ is a system of $n$ coupled second-order ODEs. The <span class="key-term">state-space representation</span> converts this to $2n$ coupled first-order ODEs — a form amenable to modern control and identification theory.</p>

<h4>1.1 State Vector Definition</h4>
<p>Define the state vector by stacking displacements and velocities:</p>

<div class="equation-block">
$$\\mathbf{z}(t) = \\begin{bmatrix} \\mathbf{x}(t) \\\\ \\dot{\\mathbf{x}}(t) \\end{bmatrix} \\in \\mathbb{R}^{2n}$$
</div>

<h4>1.2 Continuous-Time State-Space Form</h4>

<div class="equation-block">
$$\\dot{\\mathbf{z}}(t) = \\mathbf{A}_c\\mathbf{z}(t) + \\mathbf{B}_c\\mathbf{u}(t)$$
$$\\mathbf{y}(t) = \\mathbf{C}_c\\mathbf{z}(t) + \\mathbf{D}_c\\mathbf{u}(t)$$
<span class="equation-label">(4.1)</span>
</div>

<p>where the system matrices are:</p>

<div class="equation-block">
$$\\mathbf{A}_c = \\begin{bmatrix} \\mathbf{0} & \\mathbf{I} \\\\ -\\mathbf{M}^{-1}\\mathbf{K} & -\\mathbf{M}^{-1}\\mathbf{C} \\end{bmatrix}, \\quad \\mathbf{B}_c = \\begin{bmatrix} \\mathbf{0} \\\\ \\mathbf{M}^{-1}\\mathbf{B}_2 \\end{bmatrix}$$
</div>

<div class="equation-block">
$$\\mathbf{C}_c = \\begin{bmatrix} \\mathbf{C}_d & \\mathbf{0} \\\\ \\mathbf{0} & \\mathbf{C}_v \\\\ -\\mathbf{C}_a\\mathbf{M}^{-1}\\mathbf{K} & -\\mathbf{C}_a\\mathbf{M}^{-1}\\mathbf{C} \\end{bmatrix}$$
</div>

<p>where $\\mathbf{C}_d$, $\\mathbf{C}_v$, $\\mathbf{C}_a$ are selection matrices for displacement, velocity, and acceleration sensors, respectively.</p>

<h3>2. Solution of the State Equation</h3>

<h4>2.1 Matrix Exponential</h4>
<p>The homogeneous solution $\\dot{\\mathbf{z}} = \\mathbf{A}_c\\mathbf{z}$ has solution:</p>

<div class="equation-block">
$$\\mathbf{z}(t) = e^{\\mathbf{A}_c t}\\mathbf{z}(0)$$
</div>

<p>where the <span class="key-term">matrix exponential</span> (state transition matrix) is:</p>

<div class="equation-block">
$$e^{\\mathbf{A}_c t} = \\sum_{k=0}^{\\infty} \\frac{(\\mathbf{A}_c t)^k}{k!} = \\mathbf{I} + \\mathbf{A}_c t + \\frac{(\\mathbf{A}_c t)^2}{2!} + \\cdots$$
</div>

<h4>2.2 Complete Solution (Variation of Parameters)</h4>
<p>With input $\\mathbf{u}(t)$:</p>

<div class="equation-block">
$$\\mathbf{z}(t) = e^{\\mathbf{A}_c t}\\mathbf{z}(0) + \\int_0^t e^{\\mathbf{A}_c(t-\\tau)}\\mathbf{B}_c\\mathbf{u}(\\tau)\\,d\\tau$$
<span class="equation-label">(4.2)</span>
</div>

<h3>3. Eigenstructure of $\\mathbf{A}_c$</h3>

<p>The eigenvalues of $\\mathbf{A}_c$ are the $2n$ system poles. For an underdamped system, they come in complex conjugate pairs:</p>

<div class="equation-block">
$$\\lambda_i, \\bar{\\lambda}_i = -\\zeta_i\\omega_{n,i} \\pm j\\omega_{d,i}$$
</div>

<p>From the poles we extract:</p>
<div class="equation-block">
$$\\omega_{n,i} = |\\lambda_i|, \\quad \\zeta_i = -\\frac{\\text{Re}(\\lambda_i)}{|\\lambda_i|}, \\quad \\omega_{d,i} = |\\text{Im}(\\lambda_i)|$$
<span class="equation-label">(4.3)</span>
</div>

<div class="concept-card highlight">
<h5>Stability Criterion</h5>
<p>The system is <strong>asymptotically stable</strong> if and only if all eigenvalues of $\\mathbf{A}_c$ have strictly negative real parts: $\\text{Re}(\\lambda_i) < 0 \\; \\forall i$. In the complex plane, all poles must lie in the <strong>left half-plane (LHP)</strong>.</p>
</div>

<h3>4. Observability and Controllability</h3>

<h4>4.1 Controllability</h4>
<p>The system is <span class="key-term">controllable</span> if the controllability matrix has full rank $2n$:</p>

<div class="equation-block">
$$\\mathcal{C} = \\begin{bmatrix} \\mathbf{B}_c & \\mathbf{A}_c\\mathbf{B}_c & \\mathbf{A}_c^2\\mathbf{B}_c & \\cdots & \\mathbf{A}_c^{2n-1}\\mathbf{B}_c \\end{bmatrix}$$
</div>

$$\\text{rank}(\\mathcal{C}) = 2n \\iff \\text{controllable}$$

<h4>4.2 Observability</h4>
<p>The system is <span class="key-term">observable</span> if the observability matrix has full rank:</p>

<div class="equation-block">
$$\\mathcal{O} = \\begin{bmatrix} \\mathbf{C}_c \\\\ \\mathbf{C}_c\\mathbf{A}_c \\\\ \\vdots \\\\ \\mathbf{C}_c\\mathbf{A}_c^{2n-1} \\end{bmatrix}$$
</div>

$$\\text{rank}(\\mathcal{O}) = 2n \\iff \\text{observable}$$

<div class="concept-card warning">
<h5>SHM Relevance</h5>
<p>In SHM, observability is critical: can we recover all dynamic states from sensor measurements? This determines minimum sensor requirements. If a mode is unobservable at a sensor location (e.g., sensor at a node point of that mode shape), that mode cannot be identified from that sensor data.</p>
</div>

<h3>5. Transfer Function from State-Space</h3>

<p>The transfer function matrix is obtained as:</p>

<div class="equation-block">
$$\\mathbf{H}(s) = \\mathbf{C}_c(s\\mathbf{I} - \\mathbf{A}_c)^{-1}\\mathbf{B}_c + \\mathbf{D}_c$$
<span class="equation-label">(4.4)</span>
</div>

<p>This connects the state-space representation to the frequency-domain description.</p>
`;

    // ========== WEEK 5 ==========
    theoryData[5] = `
<h3>1. The Laplace Transform</h3>

<p>The <span class="key-term">Laplace transform</span> converts a time-domain function into a complex-frequency domain function, transforming differential equations into algebraic equations.</p>

<h4>1.1 Definition</h4>

<div class="equation-block">
$$\\mathcal{L}\\{f(t)\\} = F(s) = \\int_0^{\\infty} f(t)e^{-st}\\,dt, \\quad s = \\sigma + j\\omega$$
<span class="equation-label">(5.1)</span>
</div>

<h4>1.2 Key Properties</h4>
<table class="data-table">
<tr><th>Property</th><th>Time Domain</th><th>$s$-Domain</th></tr>
<tr><td>Linearity</td><td>$af(t)+bg(t)$</td><td>$aF(s)+bG(s)$</td></tr>
<tr><td>Differentiation</td><td>$\\dot{f}(t)$</td><td>$sF(s)-f(0)$</td></tr>
<tr><td>2nd Derivative</td><td>$\\ddot{f}(t)$</td><td>$s^2F(s)-sf(0)-\\dot{f}(0)$</td></tr>
<tr><td>Convolution</td><td>$f*g$</td><td>$F(s)\\cdot G(s)$</td></tr>
<tr><td>Time shift</td><td>$f(t-a)u(t-a)$</td><td>$e^{-as}F(s)$</td></tr>
</table>

<h4>1.3 Transfer Function</h4>
<p>Applying Laplace transform to the SDOF equation (zero initial conditions):</p>

<div class="equation-block">
$$H(s) = \\frac{X(s)}{F(s)} = \\frac{1}{ms^2 + cs + k} = \\frac{1/m}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}$$
<span class="equation-label">(5.2)</span>
</div>

<div class="concept-card highlight">
<h5>Poles of the Transfer Function</h5>
<p>The poles of $H(s)$ are the roots of the characteristic equation $s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = 0$:</p>
$$s_{1,2} = -\\zeta\\omega_n \\pm j\\omega_d$$
<p>Poles in the <strong>left half-plane</strong> → stable system. The real part gives decay rate; imaginary part gives oscillation frequency.</p>
</div>

<h3>2. The Fourier Transform</h3>

<h4>2.1 Definition</h4>
<p>The <span class="key-term">Fourier transform</span> is the Laplace transform evaluated on the imaginary axis ($s = j\\omega$):</p>

<div class="equation-block">
$$\\mathcal{F}\\{f(t)\\} = F(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-j\\omega t}\\,dt$$
<span class="equation-label">(5.3)</span>
</div>

<p>Inverse:</p>

<div class="equation-block">
$$f(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} F(\\omega)e^{j\\omega t}\\,d\\omega$$
</div>

<h4>2.2 The FRF via Fourier Transform</h4>
<p>For an LTI system with input $u(t)$ and output $y(t)$:</p>

<div class="equation-block">
$$Y(\\omega) = H(\\omega) \\cdot U(\\omega)$$
</div>

<p>Hence:</p>
<div class="equation-block">
$$H(\\omega) = H(s)\\big|_{s=j\\omega} = \\frac{Y(\\omega)}{U(\\omega)}$$
<span class="equation-label">(5.4)</span>
</div>

<h4>2.3 Parseval's Theorem</h4>
<p>Energy is preserved between domains:</p>

<div class="equation-block">
$$\\int_{-\\infty}^{\\infty} |f(t)|^2\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |F(\\omega)|^2\\,d\\omega$$
</div>

<h3>3. Spectral Relationships</h3>

<h4>3.1 Input-Output Spectral Relationship</h4>
<p>For a linear system with input PSD $\\Phi_{uu}(\\omega)$ and output PSD $\\Phi_{yy}(\\omega)$:</p>

<div class="equation-block">
$$\\Phi_{yy}(\\omega) = |H(\\omega)|^2 \\Phi_{uu}(\\omega)$$
<span class="equation-label">(5.5)</span>
</div>

<p>And the cross-spectral density:</p>
$$\\Phi_{yu}(\\omega) = H(\\omega)\\Phi_{uu}(\\omega)$$

<h4>3.2 Frequency Response Estimation</h4>
<p>From measured input-output data:</p>

<div class="equation-block">
$$H_1(\\omega) = \\frac{\\Phi_{yu}(\\omega)}{\\Phi_{uu}(\\omega)}, \\quad H_2(\\omega) = \\frac{\\Phi_{yy}(\\omega)}{\\Phi_{uy}(\\omega)}$$
</div>

<p>$H_1$ is unbiased when noise is on the output; $H_2$ when noise is on the input. The <span class="key-term">coherence function</span> measures the linear relationship:</p>

<div class="equation-block">
$$\\gamma^2(\\omega) = \\frac{|\\Phi_{yu}(\\omega)|^2}{\\Phi_{yy}(\\omega)\\Phi_{uu}(\\omega)} \\in [0,1]$$
<span class="equation-label">(5.6)</span>
</div>

<p>$\\gamma^2 = 1$ means perfect linear relationship; $\\gamma^2 < 1$ indicates noise, nonlinearity, or unmeasured inputs.</p>
`;

    // ========== WEEK 6 ==========
    theoryData[6] = `
<h3>1. Sampling of Continuous Signals</h3>

<p>Real measurements are discrete: continuous signals are sampled at intervals $T_s$ (sampling period), producing a discrete sequence. Understanding sampling is fundamental to avoiding errors in identification.</p>

<h4>1.1 Ideal Sampling</h4>
<p>The sampled signal $x[n] = x(nT_s)$ is obtained by multiplying the continuous signal with a Dirac comb:</p>

<div class="equation-block">
$$x_s(t) = x(t) \\cdot \\sum_{n=-\\infty}^{\\infty} \\delta(t - nT_s)$$
</div>

<h4>1.2 Sampling Theorem (Shannon-Nyquist)</h4>

<div class="concept-card highlight">
<h5>Nyquist-Shannon Sampling Theorem</h5>
<p>A bandlimited signal with maximum frequency $f_{\\max}$ can be perfectly reconstructed from its samples if and only if the sampling rate satisfies:</p>
$$f_s > 2f_{\\max}$$
<p>The <span class="key-term">Nyquist frequency</span> is $f_{Ny} = f_s/2$. Frequency content above $f_{Ny}$ causes <strong>aliasing</strong>.</p>
</div>

<h4>1.3 Aliasing</h4>
<p>When $f_s < 2f_{\\max}$, high-frequency components are <em>folded back</em> into the range $[0, f_{Ny}]$, corrupting the measured spectrum. An analog anti-aliasing filter (low-pass) must be applied <strong>before</strong> sampling.</p>

<p>A frequency $f$ above Nyquist appears at the alias frequency:</p>
<div class="equation-block">
$$f_{\\text{alias}} = |f - kf_s|, \\quad k = \\text{nearest integer to } f/f_s$$
</div>

<h3>2. Discrete-Time Signals</h3>

<h4>2.1 Discrete Fourier Transform (DFT)</h4>
<p>For $N$ samples $x[0], x[1], \\ldots, x[N-1]$:</p>

<div class="equation-block">
$$X[k] = \\sum_{n=0}^{N-1} x[n]\\, e^{-j2\\pi kn/N}, \\quad k = 0, 1, \\ldots, N-1$$
<span class="equation-label">(6.1)</span>
</div>

<p>The DFT maps $N$ time samples to $N$ frequency bins. Frequency resolution:</p>
<div class="equation-block">
$$\\Delta f = \\frac{f_s}{N} = \\frac{1}{NT_s} = \\frac{1}{T_{\\text{record}}}$$
</div>

<div class="concept-card warning">
<h5>Key DFT Relationships</h5>
<ul>
    <li>Frequency resolution improves with longer records (more samples at same $f_s$)</li>
    <li>Maximum frequency = $f_{Ny} = f_s/2$ (bin $k = N/2$)</li>
    <li>DFT is periodic: $X[k] = X[k+N]$</li>
    <li>FFT (Fast Fourier Transform) computes DFT in $O(N\\log N)$ operations</li>
</ul>
</div>

<h4>2.2 Windowing</h4>
<p>Finite-length signals cause <span class="key-term">spectral leakage</span>. Windows taper the signal edges to reduce leakage:</p>
<ul>
    <li><strong>Rectangular:</strong> $w[n] = 1$ — maximum leakage, best resolution</li>
    <li><strong>Hanning:</strong> $w[n] = 0.5(1 - \\cos(2\\pi n/N))$ — good compromise</li>
    <li><strong>Hamming:</strong> $w[n] = 0.54 - 0.46\\cos(2\\pi n/N)$ — reduced side lobes</li>
    <li><strong>Flat-top:</strong> best amplitude accuracy for calibration</li>
</ul>

<h3>3. Quantization</h3>
<p>A/D converters represent continuous amplitudes with finite precision. An $N_b$-bit converter has $2^{N_b}$ quantization levels. The quantization error is approximately uniformly distributed with variance:</p>

<div class="equation-block">
$$\\sigma_q^2 = \\frac{\\Delta^2}{12}, \\quad \\Delta = \\frac{x_{\\max} - x_{\\min}}{2^{N_b}}$$
</div>

<p>The signal-to-quantization-noise ratio (SQNR): $\\text{SQNR} \\approx 6.02 N_b + 1.76$ dB.</p>
`;

    // ========== WEEK 7 ==========
    theoryData[7] = `
<h3>1. Discretization of Continuous Systems</h3>

<p>Structural systems are continuous (described by ODEs), but identification works with discrete data. We need exact or approximate methods to convert continuous state-space models to discrete ones.</p>

<h4>1.1 Exact Discretization (Zero-Order Hold)</h4>
<p>Assuming the input is held constant over each sampling interval ($\\mathbf{u}(t) = \\mathbf{u}[k]$ for $kT_s \\leq t < (k+1)T_s$):</p>

<div class="equation-block">
$$\\mathbf{z}[k+1] = \\mathbf{A}_d\\mathbf{z}[k] + \\mathbf{B}_d\\mathbf{u}[k]$$
$$\\mathbf{y}[k] = \\mathbf{C}_d\\mathbf{z}[k] + \\mathbf{D}_d\\mathbf{u}[k]$$
<span class="equation-label">(7.1)</span>
</div>

<p>where:</p>
<div class="equation-block">
$$\\mathbf{A}_d = e^{\\mathbf{A}_c T_s}, \\quad \\mathbf{B}_d = \\left(\\int_0^{T_s}e^{\\mathbf{A}_c\\tau}d\\tau\\right)\\mathbf{B}_c = \\mathbf{A}_c^{-1}(\\mathbf{A}_d - \\mathbf{I})\\mathbf{B}_c$$
<span class="equation-label">(7.2)</span>
</div>

<div class="concept-card highlight">
<h5>Eigenvalue Mapping: $s$-plane to $z$-plane</h5>
<p>Continuous poles $\\lambda_i$ map to discrete poles $\\mu_i$ via:</p>
$$\\mu_i = e^{\\lambda_i T_s}$$
<p>A stable continuous pole ($\\text{Re}(\\lambda_i) < 0$) maps to a discrete pole <strong>inside the unit circle</strong> ($|\\mu_i| < 1$).</p>
<p>From discrete poles, we recover natural frequencies and damping:</p>
$$\\omega_{n,i} = \\frac{|\\ln\\mu_i|}{T_s}, \\quad \\zeta_i = -\\frac{\\text{Re}(\\ln\\mu_i)}{|\\ln\\mu_i|}$$
</div>

<h3>2. The Z-Transform</h3>

<h4>2.1 Definition</h4>
<div class="equation-block">
$$X(z) = \\mathcal{Z}\\{x[n]\\} = \\sum_{n=0}^{\\infty} x[n]z^{-n}$$
<span class="equation-label">(7.3)</span>
</div>

<p>The Z-transform is to discrete systems what the Laplace transform is to continuous systems.</p>

<h4>2.2 Key Properties</h4>
<table class="data-table">
<tr><th>Property</th><th>Sequence</th><th>$Z$-transform</th></tr>
<tr><td>Time shift</td><td>$x[n-1]$</td><td>$z^{-1}X(z)$</td></tr>
<tr><td>Convolution</td><td>$x*h$</td><td>$X(z)H(z)$</td></tr>
<tr><td>Linearity</td><td>$ax[n]+by[n]$</td><td>$aX(z)+bY(z)$</td></tr>
</table>

<h4>2.3 Discrete Transfer Function</h4>
<div class="equation-block">
$$H(z) = \\mathbf{C}_d(z\\mathbf{I}-\\mathbf{A}_d)^{-1}\\mathbf{B}_d + \\mathbf{D}_d$$
<span class="equation-label">(7.4)</span>
</div>

<h3>3. Bilinear (Tustin) Transform</h3>

<p>The <span class="key-term">Tustin approximation</span> maps $s \\to z$ via:</p>

<div class="equation-block">
$$s = \\frac{2}{T_s}\\frac{z-1}{z+1}$$
<span class="equation-label">(7.5)</span>
</div>

<p>This maps the LHP to the interior of the unit circle, preserving stability. However, it introduces <strong>frequency warping</strong>: a continuous frequency $\\omega_c$ maps to discrete frequency $\\omega_d = \\frac{2}{T_s}\\tan\\left(\\frac{\\omega_c T_s}{2}\\right)$.</p>

<div class="concept-card warning">
<h5>ZOH vs Tustin</h5>
<ul>
    <li>ZOH: exact for piecewise-constant inputs, standard for structural systems with DAQ</li>
    <li>Tustin: no frequency warping compensation needed for low frequencies ($\\omega T_s \\ll 1$), preserves marginal stability</li>
</ul>
</div>
`;

    // ========== WEEK 8 ==========
    theoryData[8] = `
<h3>1. Overview of Nonparametric Identification</h3>

<p><span class="key-term">Nonparametric identification</span> characterizes a system without assuming a specific model structure. Instead, we estimate quantities like impulse response, correlation functions, and spectral densities directly from data.</p>

<div class="concept-card highlight">
<h5>Nonparametric vs Parametric</h5>
<ul>
    <li><strong>Nonparametric:</strong> No model assumed. Estimate $h(t)$, $R_{xy}(\\tau)$, $\\Phi_{xy}(\\omega)$ directly. Useful for initial exploration.</li>
    <li><strong>Parametric:</strong> Assume model structure (ARX, state-space). Estimate model parameters. Better for modal identification.</li>
</ul>
</div>

<h3>2. Transient Analysis</h3>

<h4>2.1 Impulse Response Estimation</h4>
<p>For a linear system $y(t) = h(t)*u(t)$, if the input is an impulse $u(t) \\approx \\delta(t)$, then $y(t) \\approx h(t)$. In practice:</p>
<ul>
    <li><strong>Impact hammer test:</strong> Apply a short-duration force pulse (approximates impulse)</li>
    <li><strong>Step release test:</strong> Release from displaced position → free decay response</li>
</ul>

<h4>2.2 Step Response</h4>
<p>The step response $g(t)$ is related to the impulse response by: $g(t) = \\int_0^t h(\\tau)d\\tau$, or equivalently $h(t) = \\dot{g}(t)$.</p>

<h3>3. Correlation Analysis</h3>

<h4>3.1 Auto-Correlation Function</h4>
<p>The <span class="key-term">auto-correlation function</span> of a stationary random process $x(t)$:</p>

<div class="equation-block">
$$R_{xx}(\\tau) = E[x(t)x(t+\\tau)] = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_0^T x(t)x(t+\\tau)\\,dt$$
<span class="equation-label">(8.1)</span>
</div>

<h4>3.2 Cross-Correlation Function</h4>
<div class="equation-block">
$$R_{xy}(\\tau) = E[x(t)y(t+\\tau)]$$
<span class="equation-label">(8.2)</span>
</div>

<h4>3.3 Fundamental Input-Output Relationship</h4>
<p>For a linear system with input $u$ and output $y$:</p>

<div class="equation-block">
$$R_{yu}(\\tau) = h(\\tau) * R_{uu}(\\tau)$$
<span class="equation-label">(8.3)</span>
</div>

<p>If the input is white noise ($R_{uu}(\\tau) = \\sigma^2\\delta(\\tau)$):</p>

<div class="equation-block">
$$R_{yu}(\\tau) = \\sigma^2 h(\\tau)$$
</div>

<div class="concept-card success">
<h5>Key Insight</h5>
<p>The cross-correlation between input and output, under white noise input, is proportional to the impulse response! This is the basis of <strong>output-only modal identification</strong> under ambient excitation.</p>
</div>

<h3>4. Spectral Analysis</h3>

<h4>4.1 Power Spectral Density (PSD)</h4>
<p>The PSD is the Fourier transform of the autocorrelation function (<span class="key-term">Wiener-Khinchin theorem</span>):</p>

<div class="equation-block">
$$\\Phi_{xx}(\\omega) = \\int_{-\\infty}^{\\infty} R_{xx}(\\tau)e^{-j\\omega\\tau}\\,d\\tau$$
<span class="equation-label">(8.4)</span>
</div>

<h4>4.2 Welch's Method</h4>
<p>The <span class="key-term">Welch method</span> estimates the PSD by:</p>
<ol>
    <li>Divide the signal into overlapping segments (typically 50-67% overlap)</li>
    <li>Apply a window to each segment</li>
    <li>Compute the DFT of each windowed segment</li>
    <li>Compute the periodogram: $\\hat{\\Phi}_i(\\omega) = \\frac{1}{f_s N}|X_i(\\omega)|^2$</li>
    <li>Average over all segments: $\\hat{\\Phi}(\\omega) = \\frac{1}{K}\\sum_{i=1}^K \\hat{\\Phi}_i(\\omega)$</li>
</ol>

<div class="equation-block">
$$\\hat{\\Phi}_{xx}(\\omega) = \\frac{1}{K}\\sum_{i=1}^{K} \\frac{1}{f_s N}|X_i(\\omega)|^2$$
<span class="equation-label">(8.5)</span>
</div>

<div class="concept-card warning">
<h5>Bias-Variance Trade-off</h5>
<p>More segments → lower variance (smoother PSD) but lower frequency resolution ($\\Delta f = f_s / N_{segment}$). Fewer segments → better resolution but noisier estimate. The art of spectral analysis is balancing this trade-off.</p>
</div>

<h4>4.3 Cross-Spectral Density</h4>
<div class="equation-block">
$$\\Phi_{xy}(\\omega) = \\int_{-\\infty}^{\\infty} R_{xy}(\\tau)e^{-j\\omega\\tau}\\,d\\tau$$
</div>

<h4>4.4 FRF Estimation from Spectra</h4>
<p>The $H_1$ estimator (noise on output):</p>
<div class="equation-block">
$$\\hat{H}_1(\\omega) = \\frac{\\hat{\\Phi}_{yu}(\\omega)}{\\hat{\\Phi}_{uu}(\\omega)}$$
</div>

<h3>5. Output-Only (Operational) Modal Analysis</h3>

<p>When the input is unknown (ambient vibration), assuming broadband excitation ($\\Phi_{uu} \\approx$ const):</p>
<div class="equation-block">
$$\\Phi_{yy}(\\omega) \\approx |H(\\omega)|^2 \\cdot \\text{const}$$
</div>

<p>Peaks in the output PSD correspond to natural frequencies. This is the principle behind <strong>peak picking</strong> and <strong>frequency domain decomposition (FDD)</strong>.</p>
`;

    // ========== WEEK 9 ==========
    theoryData[9] = `
<h3>1. Parametric System Identification</h3>

<p>In <span class="key-term">parametric identification</span>, we assume a model structure with unknown parameters and estimate those parameters from input-output data to best fit the observations.</p>

<h4>1.1 Why Parametric?</h4>
<ul>
    <li>More compact representation than nonparametric (finite number of parameters)</li>
    <li>Better suited for modal parameter extraction</li>
    <li>Can handle noise models explicitly</li>
    <li>Enables prediction and simulation</li>
</ul>

<h3>2. Linear Regression Models</h3>

<h4>2.1 ARX Model</h4>
<p>The <span class="key-term">ARX model</span> (AutoRegressive with eXogenous input):</p>

<div class="equation-block">
$$y[k] + a_1 y[k-1] + \\cdots + a_{n_a}y[k-n_a] = b_1 u[k-1] + \\cdots + b_{n_b}u[k-n_b] + e[k]$$
<span class="equation-label">(9.1)</span>
</div>

<p>Using the backward shift operator $q^{-1}$: $A(q)y[k] = B(q)u[k] + e[k]$</p>

<p>where $A(q) = 1 + a_1 q^{-1} + \\cdots + a_{n_a}q^{-n_a}$ and $B(q) = b_1 q^{-1} + \\cdots + b_{n_b}q^{-n_b}$.</p>

<h4>2.2 Linear Regression Form</h4>
<p>The ARX model can be written as:</p>

<div class="equation-block">
$$y[k] = \\boldsymbol{\\varphi}^T[k]\\boldsymbol{\\theta} + e[k]$$
<span class="equation-label">(9.2)</span>
</div>

<p>where the <em>regression vector</em> and <em>parameter vector</em> are:</p>
<div class="equation-block">
$$\\boldsymbol{\\varphi}[k] = \\begin{bmatrix} -y[k-1] \\\\ \\vdots \\\\ -y[k-n_a] \\\\ u[k-1] \\\\ \\vdots \\\\ u[k-n_b] \\end{bmatrix}, \\quad \\boldsymbol{\\theta} = \\begin{bmatrix} a_1 \\\\ \\vdots \\\\ a_{n_a} \\\\ b_1 \\\\ \\vdots \\\\ b_{n_b} \\end{bmatrix}$$
</div>

<h4>2.3 Least Squares Estimation</h4>
<p>Collecting $N$ data points: $\\mathbf{Y} = \\boldsymbol{\\Phi}\\boldsymbol{\\theta} + \\mathbf{E}$, where $\\boldsymbol{\\Phi} = [\\boldsymbol{\\varphi}[1] \\; \\cdots \\; \\boldsymbol{\\varphi}[N]]^T$.</p>

<p>The <span class="key-term">ordinary least squares</span> (OLS) estimate minimizes $\\|\\mathbf{Y} - \\boldsymbol{\\Phi}\\boldsymbol{\\theta}\\|^2$:</p>

<div class="equation-block">
$$\\hat{\\boldsymbol{\\theta}}_{LS} = (\\boldsymbol{\\Phi}^T\\boldsymbol{\\Phi})^{-1}\\boldsymbol{\\Phi}^T\\mathbf{Y}$$
<span class="equation-label">(9.3)</span>
</div>

<div class="concept-card warning">
<h5>Bias in ARX</h5>
<p>ARX assumes the noise $e[k]$ enters through the same dynamics as the input (equation error). If the actual noise model differs, the ARX estimate is <strong>biased</strong>. This motivates more general model structures.</p>
</div>

<h3>3. General Model Structures</h3>

<h4>3.1 ARMAX Model</h4>

<div class="equation-block">
$$A(q)y[k] = B(q)u[k] + C(q)e[k]$$
<span class="equation-label">(9.4)</span>
</div>

<p>where $C(q) = 1 + c_1 q^{-1} + \\cdots + c_{n_c}q^{-n_c}$ models the noise dynamics.</p>

<h4>3.2 Output Error (OE) Model</h4>
<div class="equation-block">
$$y[k] = \\frac{B(q)}{F(q)}u[k] + e[k]$$
</div>

<h4>3.3 Box-Jenkins (BJ) Model</h4>
<div class="equation-block">
$$y[k] = \\frac{B(q)}{F(q)}u[k] + \\frac{C(q)}{D(q)}e[k]$$
</div>

<h3>4. Prediction Error Method (PEM)</h3>

<p>The general approach: define the one-step-ahead prediction $\\hat{y}[k|\\boldsymbol{\\theta}]$ and minimize the prediction error:</p>

<div class="equation-block">
$$\\hat{\\boldsymbol{\\theta}} = \\arg\\min_\\theta \\sum_{k=1}^N (y[k] - \\hat{y}[k|\\boldsymbol{\\theta}])^2$$
<span class="equation-label">(9.5)</span>
</div>

<p>For ARX, this reduces to OLS (linear problem). For ARMAX, OE, BJ, the optimization is nonlinear — iterative methods (Gauss-Newton, Levenberg-Marquardt) are required.</p>

<h3>5. Model Order Selection</h3>

<div class="concept-card highlight">
<h5>Information Criteria</h5>
<p>Balance fit quality against model complexity:</p>
<ul>
    <li><strong>AIC</strong> (Akaike): $\\text{AIC} = N\\ln(\\hat{\\sigma}^2) + 2p$</li>
    <li><strong>BIC</strong> (Bayesian): $\\text{BIC} = N\\ln(\\hat{\\sigma}^2) + p\\ln(N)$</li>
</ul>
<p>where $p$ is the number of parameters and $\\hat{\\sigma}^2$ is the residual variance. BIC penalizes complexity more heavily and tends to select more parsimonious models.</p>
</div>

<h4>5.1 From ARX to Modal Parameters</h4>
<p>The identified AR polynomial $A(z) = 1 + a_1 z^{-1} + \\cdots + a_{n_a}z^{-n_a}$ has roots $z_i$ (discrete poles). Convert to continuous poles: $\\lambda_i = \\frac{\\ln(z_i)}{T_s}$. Then extract:</p>

<div class="equation-block">
$$\\omega_{n,i} = |\\lambda_i|, \\quad \\zeta_i = -\\frac{\\text{Re}(\\lambda_i)}{|\\lambda_i|}$$
</div>
`;

    // ========== WEEK 10 ==========
    theoryData[10] = `
<h3>1. Introduction to Subspace Identification</h3>

<p><span class="key-term">Subspace identification</span> methods directly estimate state-space models from input-output data, bypassing the need to specify model order or solve nonlinear optimization. They are the workhorse of modern modal identification.</p>

<h4>1.1 Why Subspace Methods?</h4>
<ul>
    <li>Directly identify state-space matrices $(\\mathbf{A}, \\mathbf{B}, \\mathbf{C}, \\mathbf{D})$</li>
    <li>Naturally handle MIMO systems (multiple inputs, multiple outputs)</li>
    <li>System order determined by SVD truncation — numerically robust</li>
    <li>No iterative optimization — single-pass algorithms</li>
</ul>

<h3>2. The Hankel Matrix</h3>

<h4>2.1 Markov Parameters</h4>
<p>The discrete impulse response sequence (Markov parameters) of a state-space system:</p>

<div class="equation-block">
$$h[k] = \\begin{cases} \\mathbf{D} & k = 0 \\\\ \\mathbf{C}\\mathbf{A}^{k-1}\\mathbf{B} & k \\geq 1 \\end{cases}$$
<span class="equation-label">(10.1)</span>
</div>

<h4>2.2 Hankel Matrix Construction</h4>
<p>Stack Markov parameters into the <span class="key-term">Hankel matrix</span>:</p>

<div class="equation-block">
$$\\mathbf{H} = \\begin{bmatrix} h[1] & h[2] & \\cdots & h[j] \\\\ h[2] & h[3] & \\cdots & h[j+1] \\\\ \\vdots & & \\ddots & \\vdots \\\\ h[i] & h[i+1] & \\cdots & h[i+j-1] \\end{bmatrix}$$
<span class="equation-label">(10.2)</span>
</div>

<h4>2.3 Fundamental Factorization</h4>
<p>The Hankel matrix factors as:</p>

<div class="equation-block">
$$\\mathbf{H} = \\mathcal{O}_i \\cdot \\mathcal{C}_j$$
<span class="equation-label">(10.3)</span>
</div>

<p>where $\\mathcal{O}_i$ is the extended observability matrix and $\\mathcal{C}_j$ is the extended controllability matrix:</p>

<div class="equation-block">
$$\\mathcal{O}_i = \\begin{bmatrix} \\mathbf{C} \\\\ \\mathbf{CA} \\\\ \\vdots \\\\ \\mathbf{CA}^{i-1} \\end{bmatrix}, \\quad \\mathcal{C}_j = \\begin{bmatrix} \\mathbf{B} & \\mathbf{AB} & \\cdots & \\mathbf{A}^{j-1}\\mathbf{B} \\end{bmatrix}$$
</div>

<div class="concept-card highlight">
<h5>Key Insight</h5>
<p>$\\text{rank}(\\mathbf{H}) = n$ (system order). The SVD of the Hankel matrix reveals the system order and provides the observability and controllability matrices!</p>
</div>

<h3>3. Eigensystem Realization Algorithm (ERA)</h3>

<h4>3.1 Algorithm Steps</h4>
<ol>
    <li><strong>Construct</strong> Hankel matrix $\\mathbf{H}$ from measured Markov parameters $h[k]$</li>
    <li><strong>Compute SVD:</strong> $\\mathbf{H} = \\mathbf{U}\\boldsymbol{\\Sigma}\\mathbf{V}^T$</li>
    <li><strong>Determine order</strong> $n$: inspect singular values — look for a gap between significant and near-zero values</li>
    <li><strong>Truncate:</strong> $\\mathbf{U}_n = \\mathbf{U}(:,1:n)$, $\\boldsymbol{\\Sigma}_n = \\boldsymbol{\\Sigma}(1:n,1:n)$, $\\mathbf{V}_n = \\mathbf{V}(:,1:n)$</li>
    <li><strong>Extract system matrices:</strong></li>
</ol>

<div class="equation-block">
$$\\mathcal{O}_i = \\mathbf{U}_n\\boldsymbol{\\Sigma}_n^{1/2}, \\quad \\mathcal{C}_j = \\boldsymbol{\\Sigma}_n^{1/2}\\mathbf{V}_n^T$$
<span class="equation-label">(10.4)</span>
</div>

<div class="equation-block">
$$\\hat{\\mathbf{C}} = \\mathcal{O}_i(1:l,:), \\quad \\hat{\\mathbf{B}} = \\mathcal{C}_j(:,1:m)$$
</div>

<div class="equation-block">
$$\\hat{\\mathbf{A}} = \\boldsymbol{\\Sigma}_n^{-1/2}\\mathbf{U}_n^T \\mathbf{H}^{(1)} \\mathbf{V}_n\\boldsymbol{\\Sigma}_n^{-1/2}$$
</div>

<p>where $\\mathbf{H}^{(1)}$ is the shifted Hankel matrix (Markov parameters shifted by 1).</p>

<h4>3.2 Modal Parameter Extraction</h4>
<p>From the identified $\\hat{\\mathbf{A}}_d$, compute eigenvalues $\\mu_i$ and eigenvectors $\\boldsymbol{\\psi}_i$:</p>

<div class="equation-block">
$$\\omega_{n,i} = \\frac{|\\ln\\mu_i|}{T_s}, \\quad \\zeta_i = -\\frac{\\text{Re}(\\ln\\mu_i)}{|\\ln\\mu_i|}$$
</div>

<p>Mode shapes at sensor locations: $\\boldsymbol{\\phi}_i = \\hat{\\mathbf{C}}\\boldsymbol{\\psi}_i$.</p>

<div class="concept-card success">
<h5>Strengths of ERA</h5>
<ul>
    <li>Non-iterative: SVD-based, numerically robust</li>
    <li>System order selection by singular value inspection</li>
    <li>Directly handles MIMO data</li>
    <li>Foundation for more advanced subspace methods (N4SID, SSI)</li>
</ul>
</div>
`;

    // ========== WEEK 11 ==========
    theoryData[11] = `
<h3>1. Data-Driven Subspace Identification</h3>

<p>While ERA requires impulse response data (or cross-correlations), <span class="key-term">data-driven subspace methods</span> work directly with input-output time histories — no preprocessing of Markov parameters needed.</p>

<h3>2. N4SID Algorithm</h3>

<h4>2.1 Data Matrices</h4>
<p>Construct block Hankel matrices from input $u[k]$ and output $y[k]$ data:</p>

<div class="equation-block">
$$\\mathbf{U}_{0|2i-1} = \\begin{bmatrix} u[0] & u[1] & \\cdots & u[j-1] \\\\ u[1] & u[2] & \\cdots & u[j] \\\\ \\vdots & & & \\vdots \\\\ u[2i-1] & u[2i] & \\cdots & u[2i+j-2] \\end{bmatrix}$$
</div>

<p>Split into "past" and "future":</p>
$$\\mathbf{U}_p = \\mathbf{U}_{0|i-1}, \\quad \\mathbf{U}_f = \\mathbf{U}_{i|2i-1}$$
<p>Similarly for $\\mathbf{Y}_p, \\mathbf{Y}_f$.</p>

<h4>2.2 Oblique Projection</h4>
<p>The key step in N4SID is the <span class="key-term">oblique projection</span>:</p>

<div class="equation-block">
$$\\mathcal{O}_i \\mathbf{X}_f = \\mathbf{Y}_f /_{\\mathbf{U}_f} \\mathbf{W}_p$$
<span class="equation-label">(11.1)</span>
</div>

<p>where $\\mathbf{W}_p = \\begin{bmatrix} \\mathbf{U}_p \\\\ \\mathbf{Y}_p \\end{bmatrix}$ contains past data. This projection removes the effect of future inputs, isolating the state sequence.</p>

<h4>2.3 System Matrices Recovery</h4>
<p>Apply SVD to the projected data to estimate the observability matrix and state sequence, then recover $(\\mathbf{A}, \\mathbf{B}, \\mathbf{C}, \\mathbf{D})$ via least squares.</p>

<h3>3. Stochastic Subspace Identification (SSI)</h3>

<h4>3.1 Output-Only Identification</h4>
<p>When only outputs are available (ambient vibration), we use <span class="key-term">SSI</span>. The key assumption: the unmeasured input is broadband (white noise).</p>

<h4>3.2 Covariance-Driven SSI (SSI-COV)</h4>
<ol>
    <li><strong>Estimate</strong> output covariance matrices: $\\hat{\\mathbf{R}}_i = \\frac{1}{N}\\sum_{k=0}^{N-1} \\mathbf{y}[k+i]\\mathbf{y}[k]^T$</li>
    <li><strong>Build</strong> block Toeplitz matrix:
$$\\mathbf{T}_{1|i} = \\begin{bmatrix} \\hat{\\mathbf{R}}_1 & \\hat{\\mathbf{R}}_2 & \\cdots & \\hat{\\mathbf{R}}_j \\\\ \\hat{\\mathbf{R}}_2 & \\hat{\\mathbf{R}}_3 & \\cdots & \\hat{\\mathbf{R}}_{j+1} \\\\ \\vdots & & & \\vdots \\\\ \\hat{\\mathbf{R}}_i & \\hat{\\mathbf{R}}_{i+1} & \\cdots & \\hat{\\mathbf{R}}_{i+j-1} \\end{bmatrix}$$</li>
    <li><strong>SVD:</strong> $\\mathbf{T}_{1|i} = \\mathbf{U}\\boldsymbol{\\Sigma}\\mathbf{V}^T$</li>
    <li><strong>Extract</strong> observability matrix: $\\hat{\\mathcal{O}} = \\mathbf{U}_n\\boldsymbol{\\Sigma}_n^{1/2}$</li>
    <li><strong>Recover</strong> $\\hat{\\mathbf{A}}$ and $\\hat{\\mathbf{C}}$ from $\\hat{\\mathcal{O}}$</li>
</ol>

<h3>4. Stabilization Diagrams</h3>

<div class="concept-card highlight">
<h5>Stabilization Diagram</h5>
<p>Because the true system order $n$ is unknown, we compute models for a range of orders $n = 1, 2, \\ldots, n_{\\max}$. A <strong>stabilization diagram</strong> plots identified poles vs. model order:</p>
<ul>
    <li><strong>Stable pole:</strong> frequency, damping, and mode shape change less than tolerance when order increases</li>
    <li><strong>Unstable pole:</strong> appears/disappears or shifts significantly — likely a computational (spurious) pole</li>
    <li>Physical modes form <strong>vertical alignments</strong> of stable poles across orders</li>
</ul>
</div>

<h3>5. Comparison of Methods</h3>

<table class="data-table">
<tr><th>Method</th><th>Input Required?</th><th>Data Type</th><th>Key Feature</th></tr>
<tr><td>ERA</td><td>Yes (impulse)</td><td>Markov parameters</td><td>Classical, simple</td></tr>
<tr><td>N4SID</td><td>Yes</td><td>I/O time histories</td><td>Deterministic subspace</td></tr>
<tr><td>SSI-COV</td><td>No</td><td>Output only</td><td>Covariance-driven</td></tr>
<tr><td>SSI-DATA</td><td>No</td><td>Output only</td><td>Data-driven, QR + SVD</td></tr>
</table>
`;

    // ========== WEEK 12 ==========
    theoryData[12] = `
<h3>1. The State Estimation Problem</h3>

<p>In SHM, we often cannot measure all states (displacements, velocities) directly. <span class="key-term">State observers</span> estimate the full state vector from limited sensor measurements.</p>

<h4>1.1 Problem Statement</h4>
<p>Given the discrete-time system:</p>
<div class="equation-block">
$$\\mathbf{z}[k+1] = \\mathbf{A}\\mathbf{z}[k] + \\mathbf{B}\\mathbf{u}[k] + \\mathbf{w}[k]$$
$$\\mathbf{y}[k] = \\mathbf{C}\\mathbf{z}[k] + \\mathbf{v}[k]$$
<span class="equation-label">(12.1)</span>
</div>

<p>where $\\mathbf{w}[k] \\sim \\mathcal{N}(\\mathbf{0}, \\mathbf{Q})$ is process noise and $\\mathbf{v}[k] \\sim \\mathcal{N}(\\mathbf{0}, \\mathbf{R})$ is measurement noise. Goal: estimate $\\mathbf{z}[k]$ from $\\{\\mathbf{y}[0], \\ldots, \\mathbf{y}[k]\\}$.</p>

<h3>2. Deterministic Observer (Luenberger)</h3>

<h4>2.1 Observer Structure</h4>
<div class="equation-block">
$$\\hat{\\mathbf{z}}[k+1] = \\mathbf{A}\\hat{\\mathbf{z}}[k] + \\mathbf{B}\\mathbf{u}[k] + \\mathbf{L}(\\mathbf{y}[k] - \\mathbf{C}\\hat{\\mathbf{z}}[k])$$
<span class="equation-label">(12.2)</span>
</div>

<p>where $\\mathbf{L}$ is the <span class="key-term">observer gain matrix</span>. The estimation error $\\mathbf{e}[k] = \\mathbf{z}[k] - \\hat{\\mathbf{z}}[k]$ evolves as:</p>

<div class="equation-block">
$$\\mathbf{e}[k+1] = (\\mathbf{A} - \\mathbf{LC})\\mathbf{e}[k]$$
</div>

<p>The error converges to zero if all eigenvalues of $(\\mathbf{A} - \\mathbf{LC})$ are inside the unit circle. Choose $\\mathbf{L}$ to place these eigenvalues (pole placement).</p>

<div class="concept-card highlight">
<h5>Observability Requirement</h5>
<p>The observer can be designed if and only if the pair $(\\mathbf{A}, \\mathbf{C})$ is <strong>observable</strong> — the observability matrix $\\mathcal{O} = [\\mathbf{C}; \\mathbf{CA}; \\ldots; \\mathbf{CA}^{n-1}]$ must have full rank.</p>
</div>

<h3>3. Kalman Filter</h3>

<h4>3.1 Optimal Stochastic Observer</h4>
<p>The <span class="key-term">Kalman filter</span> is the optimal (minimum variance) linear estimator for systems with Gaussian noise. It consists of two steps per time step:</p>

<div class="derivation">
<h5>Kalman Filter Algorithm</h5>

<div class="step">
<span class="step-label">Prediction Step (Time Update)</span>
$$\\hat{\\mathbf{z}}[k|k-1] = \\mathbf{A}\\hat{\\mathbf{z}}[k-1|k-1] + \\mathbf{B}\\mathbf{u}[k-1]$$
$$\\mathbf{P}[k|k-1] = \\mathbf{A}\\mathbf{P}[k-1|k-1]\\mathbf{A}^T + \\mathbf{Q}$$
</div>

<div class="step">
<span class="step-label">Update Step (Measurement Update)</span>
$$\\mathbf{K}[k] = \\mathbf{P}[k|k-1]\\mathbf{C}^T(\\mathbf{C}\\mathbf{P}[k|k-1]\\mathbf{C}^T + \\mathbf{R})^{-1}$$
$$\\hat{\\mathbf{z}}[k|k] = \\hat{\\mathbf{z}}[k|k-1] + \\mathbf{K}[k](\\mathbf{y}[k] - \\mathbf{C}\\hat{\\mathbf{z}}[k|k-1])$$
$$\\mathbf{P}[k|k] = (\\mathbf{I} - \\mathbf{K}[k]\\mathbf{C})\\mathbf{P}[k|k-1]$$
</div>
</div>

<p>where $\\mathbf{P}$ is the error covariance matrix and $\\mathbf{K}$ is the <span class="key-term">Kalman gain</span>.</p>

<h4>3.2 Intuition for the Kalman Gain</h4>

<div class="concept-card success">
<h5>Interpretation</h5>
<ul>
    <li>$\\mathbf{K}$ balances trust between <strong>prediction</strong> (model) and <strong>measurement</strong> (sensor)</li>
    <li>High $\\mathbf{Q}$ (noisy model) → large $\\mathbf{K}$ → trust measurements more</li>
    <li>High $\\mathbf{R}$ (noisy sensors) → small $\\mathbf{K}$ → trust model prediction more</li>
    <li>The innovation $\\mathbf{y}[k] - \\mathbf{C}\\hat{\\mathbf{z}}[k|k-1]$ is the "surprise" — what the measurement tells us beyond what the model predicted</li>
</ul>
</div>

<h4>3.3 Steady-State Kalman Filter</h4>
<p>For time-invariant systems, $\\mathbf{P}$ and $\\mathbf{K}$ converge to steady-state values. The steady-state $\\mathbf{P}$ satisfies the <strong>discrete algebraic Riccati equation (DARE)</strong>:</p>

<div class="equation-block">
$$\\mathbf{P} = \\mathbf{A}\\mathbf{P}\\mathbf{A}^T - \\mathbf{A}\\mathbf{P}\\mathbf{C}^T(\\mathbf{C}\\mathbf{P}\\mathbf{C}^T+\\mathbf{R})^{-1}\\mathbf{C}\\mathbf{P}\\mathbf{A}^T + \\mathbf{Q}$$
<span class="equation-label">(12.3)</span>
</div>

<h3>4. Application to Structural Systems</h3>

<p>In SHM, the Kalman filter enables:</p>
<ul>
    <li><strong>State estimation:</strong> Recover displacements and velocities from accelerometer data</li>
    <li><strong>Input estimation:</strong> Estimate unknown forces (wind, traffic) from structural response</li>
    <li><strong>Virtual sensing:</strong> Estimate response at unmeasured locations</li>
    <li><strong>Damage detection:</strong> Monitor innovation sequence for statistical anomalies</li>
</ul>
`;

    // ========== WEEK 13 ==========
    theoryData[13] = `
<h3>1. Structural Health Monitoring — Framework</h3>

<p><span class="key-term">Structural Health Monitoring (SHM)</span> is the process of implementing a damage detection and characterization strategy for engineering structures. It involves:</p>

<ol>
    <li><strong>Operational evaluation:</strong> What damage is expected? What are the operating conditions?</li>
    <li><strong>Data acquisition:</strong> Sensor selection, placement, and data management</li>
    <li><strong>Feature extraction:</strong> Identify damage-sensitive properties from raw data</li>
    <li><strong>Statistical modeling:</strong> Distinguish damage from normal variability</li>
</ol>

<h3>2. Vibration-Based Damage Detection</h3>

<h4>2.1 The Fundamental Premise</h4>

<div class="concept-card highlight">
<h5>Core Principle</h5>
<p>Damage alters the stiffness (and sometimes mass or damping) distribution of a structure, which in turn changes its dynamic properties — natural frequencies, damping ratios, and mode shapes. By monitoring these properties, we can detect and potentially locate damage.</p>
</div>

<h4>2.2 Frequency-Based Methods</h4>
<p>Natural frequency shifts indicate global stiffness changes:</p>

<div class="equation-block">
$$\\frac{\\Delta\\omega_i}{\\omega_i} \\approx \\frac{1}{2}\\frac{\\Delta k_{\\text{eff},i}}{k_{\\text{eff},i}}$$
</div>

<p>Limitations: frequency shifts are global indicators — they detect damage existence but have poor localization capability. Also sensitive to environmental effects (temperature).</p>

<h4>2.3 Mode Shape-Based Methods</h4>
<p>Mode shapes provide spatial information. The <span class="key-term">Modal Assurance Criterion (MAC)</span> quantifies shape similarity:</p>

<div class="equation-block">
$$\\text{MAC}(\\boldsymbol{\\phi}_A, \\boldsymbol{\\phi}_B) = \\frac{|\\boldsymbol{\\phi}_A^T \\boldsymbol{\\phi}_B|^2}{(\\boldsymbol{\\phi}_A^T\\boldsymbol{\\phi}_A)(\\boldsymbol{\\phi}_B^T\\boldsymbol{\\phi}_B)}$$
<span class="equation-label">(13.1)</span>
</div>

<p>MAC = 1 → identical shapes; MAC = 0 → orthogonal shapes.</p>

<h4>2.4 Mode Shape Curvature</h4>
<p>Damage is better localized using mode shape curvature (second derivative):</p>

<div class="equation-block">
$$\\kappa_i(x) = \\frac{d^2\\phi_i}{dx^2} \\approx \\frac{\\phi_i(x+h) - 2\\phi_i(x) + \\phi_i(x-h)}{h^2}$$
<span class="equation-label">(13.2)</span>
</div>

<p>Changes in curvature between damaged and undamaged states localize the damage region. This is related to the bending moment distribution: $M(x) = EI(x)\\kappa(x)$. A reduction in $EI$ (damage) produces a curvature spike.</p>

<h4>2.5 Flexibility-Based Methods</h4>
<p>The flexibility matrix is the inverse of the stiffness matrix and can be estimated from modal data:</p>

<div class="equation-block">
$$\\mathbf{F} = \\mathbf{K}^{-1} \\approx \\sum_{i=1}^{m}\\frac{\\boldsymbol{\\phi}_i\\boldsymbol{\\phi}_i^T}{\\omega_i^2}$$
<span class="equation-label">(13.3)</span>
</div>

<p>Changes in flexibility: $\\Delta\\mathbf{F} = \\mathbf{F}_{\\text{damaged}} - \\mathbf{F}_{\\text{undamaged}}$. Columns of $\\Delta\\mathbf{F}$ indicate the location of stiffness loss.</p>

<h3>3. Statistical Pattern Recognition</h3>

<h4>3.1 Feature Normalization</h4>
<p>Environmental effects (temperature, humidity, traffic) cause natural frequency variations of 5–10%, comparable to damage effects. <strong>Data normalization</strong> removes environmental confounding.</p>

<h4>3.2 Control Charts</h4>
<p>Monitor a damage feature $z_i$ over time. Under normal conditions, $z_i \\sim \\mathcal{N}(\\mu_0, \\sigma_0^2)$. A control chart flags damage when:</p>

<div class="equation-block">
$$|z_i - \\mu_0| > \\alpha \\cdot \\sigma_0$$
</div>

<p>where $\\alpha$ depends on desired confidence level (e.g., $\\alpha = 3$ for 99.7% confidence).</p>

<h4>3.3 Novelty Detection</h4>
<p>Multivariate extension: compute Mahalanobis distance from baseline distribution:</p>
<div class="equation-block">
$$D_M = \\sqrt{(\\mathbf{z} - \\boldsymbol{\\mu}_0)^T\\boldsymbol{\\Sigma}_0^{-1}(\\mathbf{z} - \\boldsymbol{\\mu}_0)}$$
<span class="equation-label">(13.4)</span>
</div>

<h3>4. Sensor Placement</h3>

<div class="concept-card warning">
<h5>Optimal Sensor Placement</h5>
<p>Key criteria for sensor placement:</p>
<ul>
    <li><strong>Modal observability:</strong> Maximize information about target modes (Fisher information matrix)</li>
    <li><strong>Effective independence (EFI):</strong> Ensure sensors at linearly independent mode shape locations</li>
    <li><strong>Kinetic energy:</strong> Place sensors where modes have maximum kinetic energy</li>
    <li><strong>Practical constraints:</strong> Accessibility, wiring, power, environmental protection</li>
</ul>
</div>

<h3>5. Real-Time Monitoring</h3>
<p>A complete SHM system operates continuously:</p>
<ol>
    <li>Data acquisition at high sampling rates (100–1000 Hz for vibrations)</li>
    <li>Automated modal identification (e.g., automated SSI)</li>
    <li>Feature tracking with environmental normalization</li>
    <li>Statistical testing against baseline</li>
    <li>Alert generation when anomalies persist</li>
</ol>
`;

    // ========== WEEK 14 ==========
    theoryData[14] = `
<h3>1. Course Summary</h3>

<p>This course covered the complete pipeline from structural dynamics theory to operational structural health monitoring:</p>

<div class="comparison-grid">
<div class="comparison-card">
<h5>Foundations</h5>
<ul>
    <li>SDOF/MDOF vibration theory</li>
    <li>State-space representation</li>
    <li>Laplace & Fourier transforms</li>
    <li>Digital signal processing</li>
</ul>
</div>
<div class="comparison-card">
<h5>Identification</h5>
<ul>
    <li>Nonparametric: correlation, spectral analysis</li>
    <li>Parametric: ARX, ARMAX, PEM</li>
    <li>Subspace: ERA, N4SID, SSI</li>
    <li>State observers: Kalman filter</li>
</ul>
</div>
</div>

<h3>2. Emerging Trends</h3>

<h4>2.1 Machine Learning in SHM</h4>
<ul>
    <li><strong>Deep learning</strong> for automatic feature extraction from raw vibration data</li>
    <li><strong>Transfer learning</strong> — train on one structure, apply to similar structures</li>
    <li><strong>Physics-informed neural networks (PINNs)</strong> — embed physical laws into ML models</li>
    <li><strong>Generative models</strong> for data augmentation (limited damage data)</li>
</ul>

<h4>2.2 Digital Twins</h4>
<p>A <span class="key-term">digital twin</span> is a continuously updated numerical model that mirrors the real structure. Sensor data drives model updating in real-time, enabling predictive maintenance and prognosis.</p>

<h4>2.3 Population-Based SHM</h4>
<p>Learn from fleets of similar structures (bridges, wind turbines). Share information across the population to improve damage detection even with limited data per individual structure.</p>

<h4>2.4 Autonomous Monitoring</h4>
<ul>
    <li>Self-powered sensors (energy harvesting)</li>
    <li>Wireless sensor networks</li>
    <li>Edge computing for on-sensor processing</li>
    <li>Drone-based visual inspection + vibration testing</li>
</ul>

<h3>3. Open Challenges</h3>

<div class="concept-card warning">
<h5>Unsolved Problems</h5>
<ul>
    <li><strong>Environmental variability:</strong> Robustly separating damage from temperature/load effects</li>
    <li><strong>Damage prognosis:</strong> Predicting remaining useful life (Level 4 of Rytter)</li>
    <li><strong>Nonlinear systems:</strong> Most identification methods assume linearity</li>
    <li><strong>Data quality:</strong> Sensor faults, missing data, noise contamination</li>
    <li><strong>Decision-making:</strong> Translating SHM results into actionable maintenance decisions</li>
</ul>
</div>

<h3>4. Final Remarks</h3>
<p>Structural identification and health monitoring sit at the intersection of structural engineering, signal processing, control theory, and statistics. The field is rapidly evolving with advances in sensing technology, computation, and machine learning. The fundamental mathematical tools covered in this course — vibration theory, state-space models, spectral analysis, subspace methods — remain the bedrock of all these developments.</p>
`;

    // ========== SUPPLEMENTARY ==========
    theoryData['supp'] = `
<h3>1. Probability and Random Variables Review</h3>

<h4>1.1 Random Variables and Distributions</h4>
<p>A <span class="key-term">random variable</span> $X$ maps outcomes of a random experiment to real numbers. Key quantities:</p>

<div class="equation-block">
$$\\mu_X = E[X] = \\int_{-\\infty}^{\\infty} x f_X(x)\\,dx$$
</div>

<div class="equation-block">
$$\\sigma_X^2 = \\text{Var}(X) = E[(X-\\mu_X)^2] = E[X^2] - \\mu_X^2$$
</div>

<h4>1.2 Gaussian (Normal) Distribution</h4>
<div class="equation-block">
$$f_X(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$$
</div>

<h4>1.3 Covariance and Correlation</h4>
<div class="equation-block">
$$\\text{Cov}(X,Y) = E[(X-\\mu_X)(Y-\\mu_Y)], \\quad \\rho_{XY} = \\frac{\\text{Cov}(X,Y)}{\\sigma_X\\sigma_Y}$$
</div>

<h3>2. Welch Method — Detailed Derivation</h3>

<h4>2.1 The Problem with the Periodogram</h4>
<p>The raw periodogram $\\hat{\\Phi}(\\omega) = \\frac{1}{N}|X(\\omega)|^2$ is an <strong>inconsistent estimator</strong> of the PSD: its variance does not decrease with more data. The Welch method fixes this.</p>

<h4>2.2 Algorithm</h4>
<ol>
    <li>Divide $N$ total samples into $K$ segments of length $L$, with overlap $D$:
    $$K = \\frac{N-D}{L-D}$$</li>
    <li>Apply window $w[n]$ to each segment $x_i[n]$:
    $$x_i^w[n] = w[n] \\cdot x_i[n]$$</li>
    <li>Compute modified periodogram of each segment:
    $$\\hat{\\Phi}_i(\\omega) = \\frac{1}{LU}|\\text{DFT}(x_i^w)|^2, \\quad U = \\frac{1}{L}\\sum_{n=0}^{L-1}|w[n]|^2$$</li>
    <li>Average:
    $$\\hat{\\Phi}_{\\text{Welch}}(\\omega) = \\frac{1}{K}\\sum_{i=1}^K \\hat{\\Phi}_i(\\omega)$$</li>
</ol>

<div class="concept-card highlight">
<h5>Variance Reduction</h5>
<p>The variance of the Welch estimate is approximately $1/K$ times the variance of a single periodogram (for non-overlapping segments). With 50% overlap and Hanning window, the effective number of averages is about $K_{\\text{eff}} \\approx 11K/18$.</p>
</div>

<h3>3. Wold Decomposition Theorem</h3>

<p>The <span class="key-term">Wold decomposition theorem</span> states that any covariance-stationary process $x[n]$ with zero mean can be uniquely decomposed as:</p>

<div class="equation-block">
$$x[n] = \\sum_{k=0}^{\\infty} b_k e[n-k] + s[n]$$
</div>

<p>where:</p>
<ul>
    <li>$\\sum b_k e[n-k]$ is a <strong>purely non-deterministic</strong> (regular) component — an infinite MA process driven by white noise $e[n]$</li>
    <li>$s[n]$ is a <strong>deterministic</strong> component (predictable with zero error from its past)</li>
    <li>The two components are uncorrelated</li>
</ul>

<p>In practice, for structural vibration signals under ambient excitation, $s[n] = 0$ and the process is purely stochastic. The Wold decomposition justifies the use of ARMA-type models for structural response data.</p>

<div class="concept-card success">
<h5>SHM Relevance</h5>
<p>The Wold theorem guarantees that any stationary structural response can be modeled as a linear filter driven by white noise. This is the theoretical foundation for output-only identification methods (SSI, FDD) which assume white noise excitation.</p>
</div>
`;

    return { getTheory };
})();
