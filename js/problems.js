/* ============================================
   SHM Problems — Main Renderer & Registry
   ============================================ */
window.SHM_PROBLEMS = window.SHM_PROBLEMS || {};

const SHMProblems = (() => {
    function render(weekNum, container) {
        const generators = window.SHM_PROBLEMS[weekNum];
        if (!generators || generators.length === 0) {
            container.innerHTML = '<p class="text-muted">Problems for this topic are loading...</p>';
            return;
        }

        // Generate problems from templates
        const problems = generators.map((gen, i) => {
            try { return gen(i + 1); } catch(e) { return null; }
        }).filter(Boolean);

        const easy = problems.filter(p => p.difficulty === 'Easy');
        const medium = problems.filter(p => p.difficulty === 'Medium');
        const hard = problems.filter(p => p.difficulty === 'Hard');

        container.innerHTML = `
        <div class="problems-header">
            <h3>Practice Problems</h3>
            <p class="text-muted">${problems.length} problems — 
                <span style="color:#4ade80">${easy.length} Easy</span> · 
                <span style="color:#facc15">${medium.length} Medium</span> · 
                <span style="color:#f87171">${hard.length} Hard</span>
            </p>
            <div class="problem-filters">
                <button class="btn-filter active" data-filter="all">All</button>
                <button class="btn-filter" data-filter="Easy">Easy</button>
                <button class="btn-filter" data-filter="Medium">Medium</button>
                <button class="btn-filter" data-filter="Hard">Hard</button>
                <button class="btn-secondary btn-sm" id="regenerate-btn">🔄 New Numbers</button>
            </div>
        </div>
        <div class="problems-list" id="problems-list">
            ${problems.map(p => problemCard(p)).join('')}
        </div>`;

        // Filters
        container.querySelectorAll('.btn-filter').forEach(btn => {
            btn.addEventListener('click', () => {
                container.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const f = btn.dataset.filter;
                container.querySelectorAll('.problem-card').forEach(card => {
                    card.style.display = (f === 'all' || card.dataset.difficulty === f) ? '' : 'none';
                });
            });
        });

        // Regenerate
        container.querySelector('#regenerate-btn').addEventListener('click', () => {
            render(weekNum, container);
            if (typeof renderMathInElement === 'function') {
                setTimeout(() => renderMathInElement(container, {
                    delimiters: [
                        {left: '$$', right: '$$', display: true},
                        {left: '$', right: '$', display: false}
                    ], throwOnError: false
                }), 50);
            }
        });

        // Solution toggles
        container.querySelectorAll('.solution-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const sol = btn.nextElementSibling;
                const open = sol.style.display === 'block';
                sol.style.display = open ? 'none' : 'block';
                btn.textContent = open ? 'Show Solution' : 'Hide Solution';
                if (!open && typeof renderMathInElement === 'function') {
                    renderMathInElement(sol, {
                        delimiters: [
                            {left: '$$', right: '$$', display: true},
                            {left: '$', right: '$', display: false}
                        ], throwOnError: false
                    });
                }
            });
        });
    }

    function problemCard(p) {
        const diffColor = p.difficulty === 'Easy' ? '#4ade80' : p.difficulty === 'Medium' ? '#facc15' : '#f87171';
        return `
        <div class="problem-card" data-difficulty="${p.difficulty}">
            <div class="problem-header">
                <span class="problem-num">Problem ${p.id}</span>
                <span class="difficulty-badge" style="background:${diffColor}20;color:${diffColor};border:1px solid ${diffColor}40">${p.difficulty}</span>
            </div>
            <div class="problem-statement">${p.statement}</div>
            ${p.given ? `<div class="problem-given"><strong>Given:</strong> ${p.given}</div>` : ''}
            <div class="problem-compute"><strong>Find:</strong> ${p.compute}</div>
            <button class="solution-toggle btn-secondary btn-sm">Show Solution</button>
            <div class="problem-solution" style="display:none">
                <strong>Answer:</strong> ${p.answer}<br><br>
                <strong>Solution:</strong><br>${p.solution}
            </div>
        </div>`;
    }

    return { render };
})();
