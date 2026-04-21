// script.js - EduSync Student Dashboard — Premium Chart Edition

document.addEventListener('DOMContentLoaded', () => {

    // -------------------- NAVIGATION --------------------
    const navLinks = document.querySelectorAll('[data-nav]');
    const panels = {
        dashboard: document.getElementById('dashboardPanel'),
        academic: document.getElementById('academicPanel'),
        attendance: document.getElementById('attendancePanel'),
        assignments: document.getElementById('assignmentsPanel'),
        internships: document.getElementById('internshipsPanel'),
        performance: document.getElementById('performancePanel'),
        messages: document.getElementById('messagesPanel'),
        payments: document.getElementById('paymentsPanel'),
        settings: document.getElementById('settingsPanel')
    };

    function switchPanel(panelId) {
        Object.values(panels).forEach(panel => {
            if (panel) panel.classList.remove('active-panel');
        });
        if (panels[panelId]) {
            panels[panelId].classList.add('active-panel');
        } else {
            panels.dashboard.classList.add('active-panel');
        }
        navLinks.forEach(link => {
            const parentLi = link.closest('li');
            if (parentLi) {
                parentLi.classList.toggle('active', link.getAttribute('data-nav') === panelId);
            }
        });
        updateHeaderTitle(panelId);
        if (panelId === 'performance') setTimeout(() => initPerformanceCharts(), 150);
        if (panelId === 'attendance') setTimeout(() => initAttendanceChart(), 200);
    }

    function updateHeaderTitle(panelId) {
        const titleMap = {
            dashboard: { title: 'Student Dashboard', subtitle: 'Overview of your academic journey & opportunities' },
            academic: { title: 'Academic Management', subtitle: 'Attendance, grades, and course progress' },
            attendance: { title: 'Attendance Tracker', subtitle: 'Record attendance & calculate percentage with visual analytics' },
            assignments: { title: 'Assignments & Quizzes', subtitle: 'Submit assignments / take quizzes' },
            internships: { title: 'Internships', subtitle: 'Browse & apply, matching logic, post opportunities' },
            performance: { title: 'AI Performance Analysis', subtitle: 'High-resolution analytics & predictive insights' },
            messages: { title: 'Supervisor Intervention', subtitle: 'Chat and early warning support' },
            payments: { title: 'Payments & Fees', subtitle: 'Manage your tuition and dues' },
            settings: { title: 'Account Settings', subtitle: 'Profile, privacy, and preferences' }
        };
        const data = titleMap[panelId] || titleMap.dashboard;
        document.getElementById('pageTitle').innerText = data.title;
        document.getElementById('pageSubtitle').innerText = data.subtitle;
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPanel = link.getAttribute('data-nav');
            if (targetPanel && panels[targetPanel]) switchPanel(targetPanel);
        });
    });

    document.querySelectorAll('.view-link').forEach(viewLink => {
        viewLink.addEventListener('click', (e) => {
            e.preventDefault();
            const target = viewLink.getAttribute('data-nav');
            if (target && panels[target]) switchPanel(target);
        });
    });

    // ==================== CHART THEME ====================
    // Utility: create a vertical linear gradient for canvas
    function makeGradient(ctx, canvas, colorTop, colorBottom) {
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.offsetHeight || 300);
        grad.addColorStop(0, colorTop);
        grad.addColorStop(1, colorBottom);
        return grad;
    }

    // Shared plugin: draw a subtle grid-dot background on chart area
    const dotGridPlugin = {
        id: 'dotGrid',
        beforeDraw(chart) {
            const { ctx, chartArea } = chart;
            if (!chartArea) return;
            ctx.save();
            ctx.fillStyle = 'rgba(255,255,255,0.03)';
            const spacing = 20;
            for (let x = chartArea.left; x < chartArea.right; x += spacing) {
                for (let y = chartArea.top; y < chartArea.bottom; y += spacing) {
                    ctx.beginPath();
                    ctx.arc(x, y, 1.2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.restore();
        }
    };

    // Shared plugin: glow line effect for line charts
    const glowLinePlugin = {
        id: 'glowLine',
        afterDatasetsDraw(chart) {
            const { ctx } = chart;
            chart.data.datasets.forEach((dataset, i) => {
                if (dataset.type === 'line' || chart.config.type === 'line') {
                    const meta = chart.getDatasetMeta(i);
                    if (!meta.hidden && meta.type === 'line') {
                        ctx.save();
                        ctx.shadowBlur = 18;
                        ctx.shadowColor = dataset.borderColor || '#3b82f6';
                        meta.dataset.draw(ctx);
                        ctx.restore();
                    }
                }
            });
        }
    };

    // Shared dark card defaults
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'DM Sans', 'Inter', sans-serif";

    // ==================== PERFORMANCE CHARTS ====================
    function initPerformanceCharts() {

        // ---------- Chart 1: Grade Distribution — Animated Doughnut ----------
        const gradeCanvas = document.getElementById('gradeDistributionChart');
        if (gradeCanvas) {
            if (gradeCanvas._chartInst) gradeCanvas._chartInst.destroy();

            // Inject dark wrapper styling
            styleChartCard(gradeCanvas);

            const ctx = gradeCanvas.getContext('2d');

            // Custom center-text plugin
            const centerTextPlugin = {
                id: 'centerText',
                afterDraw(chart) {
                    const { ctx: c, chartArea: { top, bottom, left, right } } = chart;
                    const cx = (left + right) / 2;
                    const cy = (top + bottom) / 2;
                    c.save();
                    c.textAlign = 'center';
                    c.textBaseline = 'middle';
                    c.font = 'bold 28px DM Sans, Inter, sans-serif';
                    c.fillStyle = '#f1f5f9';
                    c.fillText('3.68', cx, cy - 10);
                    c.font = '600 11px DM Sans, Inter, sans-serif';
                    c.fillStyle = '#64748b';
                    c.fillText('CGPA', cx, cy + 14);
                    c.restore();
                }
            };

            gradeCanvas._chartInst = new Chart(ctx, {
                type: 'doughnut',
                plugins: [centerTextPlugin],
                data: {
                    labels: ['A Grade', 'B Grade', 'C Grade', 'Below C'],
                    datasets: [{
                        data: [45, 35, 15, 5],
                        backgroundColor: ['#3b82f6', '#06b6d4', '#8b5cf6', '#f43f5e'],
                        hoverBackgroundColor: ['#60a5fa', '#22d3ee', '#a78bfa', '#fb7185'],
                        borderWidth: 0,
                        hoverOffset: 18,
                        cutout: '72%',
                        borderRadius: 6,
                        spacing: 4,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 18,
                                usePointStyle: true,
                                pointStyle: 'circle',
                                boxWidth: 8,
                                boxHeight: 8,
                                font: { size: 12, weight: '600' },
                                color: '#94a3b8',
                                generateLabels(chart) {
                                    const ds = chart.data.datasets[0];
                                    return chart.data.labels.map((label, i) => ({
                                        text: `${label}  ${ds.data[i]}%`,
                                        fillStyle: ds.backgroundColor[i],
                                        strokeStyle: 'transparent',
                                        pointStyle: 'circle',
                                        index: i
                                    }));
                                }
                            }
                        },
                        tooltip: {
                            backgroundColor: '#0f172a',
                            borderColor: 'rgba(148,163,184,0.15)',
                            borderWidth: 1,
                            padding: 14,
                            cornerRadius: 12,
                            titleColor: '#f1f5f9',
                            bodyColor: '#94a3b8',
                            callbacks: {
                                label: ctx => `  ${ctx.label}: ${ctx.raw}% of grades`
                            }
                        }
                    },
                    animation: { animateRotate: true, animateScale: true, duration: 1400, easing: 'easeOutQuart' }
                }
            });
        }

        // ---------- Chart 2: Attendance Trend — Glowing Line Chart ----------
        const trendCanvas = document.getElementById('attendanceTrendChart');
        if (trendCanvas) {
            if (trendCanvas._chartInst) trendCanvas._chartInst.destroy();
            styleChartCard(trendCanvas);

            const ctx = trendCanvas.getContext('2d');
            const h = trendCanvas.parentElement.offsetHeight || 300;

            const blueGrad = ctx.createLinearGradient(0, 0, 0, h);
            blueGrad.addColorStop(0, 'rgba(59,130,246,0.45)');
            blueGrad.addColorStop(0.6, 'rgba(59,130,246,0.08)');
            blueGrad.addColorStop(1, 'rgba(59,130,246,0)');

            const tealGrad = ctx.createLinearGradient(0, 0, 0, h);
            tealGrad.addColorStop(0, 'rgba(6,182,212,0.25)');
            tealGrad.addColorStop(1, 'rgba(6,182,212,0)');

            // Danger-zone annotation plugin (below 75%)
            const dangerZonePlugin = {
                id: 'dangerZone',
                beforeDraw(chart) {
                    const { ctx: c, chartArea, scales } = chart;
                    if (!chartArea) return;
                    const yPos = scales.y.getPixelForValue(75);
                    c.save();
                    c.fillStyle = 'rgba(244, 63, 94, 0.07)';
                    c.fillRect(chartArea.left, yPos, chartArea.right - chartArea.left, chartArea.bottom - yPos);
                    c.strokeStyle = 'rgba(244,63,94,0.5)';
                    c.lineWidth = 1.5;
                    c.setLineDash([6, 4]);
                    c.beginPath();
                    c.moveTo(chartArea.left, yPos);
                    c.lineTo(chartArea.right, yPos);
                    c.stroke();
                    c.setLineDash([]);
                    c.font = '600 11px DM Sans, Inter, sans-serif';
                    c.fillStyle = 'rgba(251,113,133,0.9)';
                    c.fillText('Min. 75%', chartArea.left + 8, yPos - 6);
                    c.restore();
                }
            };

            trendCanvas._chartInst = new Chart(ctx, {
                type: 'line',
                plugins: [dotGridPlugin, dangerZonePlugin, glowLinePlugin],
                data: {
                    labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6', 'Wk 7', 'Wk 8'],
                    datasets: [
                        {
                            label: 'Your Attendance',
                            data: [92, 88, 85, 82, 78, 75, 72, 68],
                            borderColor: '#3b82f6',
                            backgroundColor: blueGrad,
                            borderWidth: 3,
                            tension: 0.45,
                            fill: true,
                            pointBackgroundColor: ctx => {
                                const v = [92,88,85,82,78,75,72,68][ctx.dataIndex];
                                return v < 75 ? '#f43f5e' : '#3b82f6';
                            },
                            pointBorderColor: '#1e293b',
                            pointRadius: 6,
                            pointHoverRadius: 10,
                            pointBorderWidth: 2.5,
                        },
                        {
                            label: 'Class Average',
                            data: [88, 87, 86, 85, 84, 83, 82, 81],
                            borderColor: '#06b6d4',
                            backgroundColor: tealGrad,
                            borderWidth: 2.5,
                            borderDash: [7, 5],
                            tension: 0.45,
                            fill: false,
                            pointBackgroundColor: '#06b6d4',
                            pointBorderColor: '#1e293b',
                            pointRadius: 4,
                            pointHoverRadius: 8,
                            pointBorderWidth: 2,
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    interaction: { intersect: false, mode: 'index' },
                    plugins: {
                        legend: {
                            position: 'top',
                            align: 'end',
                            labels: {
                                usePointStyle: true,
                                pointStyle: 'circle',
                                boxWidth: 8,
                                padding: 20,
                                font: { size: 12, weight: '600' },
                                color: '#94a3b8'
                            }
                        },
                        tooltip: {
                            backgroundColor: '#0f172a',
                            borderColor: 'rgba(148,163,184,0.15)',
                            borderWidth: 1,
                            padding: 14,
                            cornerRadius: 12,
                            titleColor: '#f1f5f9',
                            bodyColor: '#94a3b8',
                            callbacks: {
                                label: ctx => `  ${ctx.dataset.label}: ${ctx.raw}%`,
                                afterBody: (items) => {
                                    const val = items[0]?.raw;
                                    if (val !== undefined) {
                                        return val < 75
                                            ? ['', '  ⚠️ Below minimum threshold']
                                            : ['', `  ✅ ${(val - 75).toFixed(0)}% above minimum`];
                                    }
                                    return [];
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            min: 55, max: 100,
                            grid: { color: 'rgba(148,163,184,0.08)', drawBorder: false },
                            border: { display: false },
                            ticks: { stepSize: 10, callback: v => v + '%', color: '#475569', font: { size: 11 } },
                            title: { display: true, text: 'Attendance %', color: '#64748b', font: { size: 12, weight: '600' } }
                        },
                        x: {
                            grid: { display: false },
                            border: { display: false },
                            ticks: { color: '#475569', font: { size: 11 } },
                            title: { display: true, text: 'Academic Week', color: '#64748b', font: { size: 12, weight: '600' } }
                        }
                    },
                    animation: { duration: 1600, easing: 'easeInOutCubic' }
                }
            });
        }

        // ---------- Chart 3: GPA Progression — Rounded Bar Chart with Glow ----------
        const gpaCanvas = document.getElementById('gpaTrendChart');
        if (gpaCanvas) {
            if (gpaCanvas._chartInst) gpaCanvas._chartInst.destroy();
            styleChartCard(gpaCanvas);

            const ctx = gpaCanvas.getContext('2d');

            // Custom bar glow plugin
            const barGlowPlugin = {
                id: 'barGlow',
                afterDatasetsDraw(chart) {
                    const { ctx: c } = chart;
                    chart.data.datasets.forEach((ds, i) => {
                        const meta = chart.getDatasetMeta(i);
                        meta.data.forEach(bar => {
                            if (!bar || bar.base === bar.y) return;
                            c.save();
                            c.shadowBlur = 20;
                            c.shadowColor = ds.hoverBackgroundColor || ds.backgroundColor;
                            bar.draw(c);
                            c.restore();
                        });
                    });
                }
            };

            gpaCanvas._chartInst = new Chart(ctx, {
                type: 'bar',
                plugins: [dotGridPlugin, barGlowPlugin],
                data: {
                    labels: ['Sem 1\nFrosh Fall', 'Sem 2\nFrosh Spring', 'Sem 3\nSoph Fall', 'Sem 4\nCurrent', 'AI Predict\nNext Sem'],
                    datasets: [
                        {
                            label: 'Actual GPA',
                            data: [3.2, 3.4, 3.5, 3.68, null],
                            backgroundColor: '#3b82f6',
                            hoverBackgroundColor: '#60a5fa',
                            borderRadius: 10,
                            borderSkipped: false,
                            barPercentage: 0.55,
                            categoryPercentage: 0.7,
                            borderWidth: 0
                        },
                        {
                            label: 'AI Predicted GPA',
                            data: [null, null, null, null, 3.55],
                            backgroundColor: '#8b5cf6',
                            hoverBackgroundColor: '#a78bfa',
                            borderRadius: 10,
                            borderSkipped: false,
                            barPercentage: 0.55,
                            categoryPercentage: 0.7,
                            borderWidth: 0
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            position: 'top',
                            align: 'end',
                            labels: {
                                usePointStyle: true,
                                pointStyle: 'circle',
                                boxWidth: 8,
                                padding: 20,
                                font: { size: 12, weight: '600' },
                                color: '#94a3b8'
                            }
                        },
                        tooltip: {
                            backgroundColor: '#0f172a',
                            borderColor: 'rgba(148,163,184,0.15)',
                            borderWidth: 1,
                            padding: 14,
                            cornerRadius: 12,
                            titleColor: '#f1f5f9',
                            bodyColor: '#94a3b8',
                            callbacks: {
                                label: ctx => ctx.raw ? `  GPA: ${ctx.raw.toFixed(2)} / 4.00` : '  No data',
                                afterLabel: ctx => {
                                    if (!ctx.raw) return '';
                                    if (ctx.raw >= 3.67) return '  🏆 Dean\'s List';
                                    if (ctx.raw >= 3.5) return '  🌟 Outstanding';
                                    if (ctx.raw >= 3.0) return '  👍 Good Standing';
                                    return '  📚 Needs improvement';
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            min: 2.8, max: 4.0,
                            grid: { color: 'rgba(148,163,184,0.08)', drawBorder: false },
                            border: { display: false },
                            ticks: { stepSize: 0.2, callback: v => v.toFixed(1), color: '#475569', font: { size: 11 } },
                            title: { display: true, text: 'Grade Point Average', color: '#64748b', font: { size: 12, weight: '600' } }
                        },
                        x: {
                            grid: { display: false },
                            border: { display: false },
                            ticks: { color: '#475569', font: { size: 11 } },
                            title: { display: true, text: 'Academic Timeline', color: '#64748b', font: { size: 12, weight: '600' } }
                        }
                    },
                    animation: {
                        duration: 1400,
                        easing: 'easeOutQuart',
                        delay: ctx => ctx.dataIndex * 80
                    }
                }
            });
        }
    }

    // ==================== ATTENDANCE CHART ====================
    function initAttendanceChart() {
        const canvas = document.getElementById('weeklyAttendanceChart');
        if (!canvas) return;
        if (canvas._chartInst) { canvas._chartInst.destroy(); canvas._chartInst = null; }
        styleChartCard(canvas);

        const ctx = canvas.getContext('2d');

        // Stacked look plugin: thin separator lines between stacked segments
        const separatorPlugin = {
            id: 'separator',
            afterDatasetsDraw(chart) {
                const { ctx: c } = chart;
                chart.data.datasets.forEach((ds, i) => {
                    if (i !== 1) return; // only after last dataset
                    chart.getDatasetMeta(i).data.forEach((bar, idx) => {
                        if (!bar || bar.base === bar.y) return;
                        c.save();
                        c.strokeStyle = 'rgba(15,23,42,0.6)';
                        c.lineWidth = 2;
                        c.beginPath();
                        c.moveTo(bar.x - bar.width / 2, bar.base);
                        c.lineTo(bar.x + bar.width / 2, bar.base);
                        c.stroke();
                        c.restore();
                    });
                });
            }
        };

        canvas._chartInst = new Chart(ctx, {
            type: 'bar',
            plugins: [dotGridPlugin, separatorPlugin],
            data: {
                labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                datasets: [
                    {
                        label: 'Attended',
                        data: [5, 4, 5, 3, 4, 2],
                        backgroundColor: '#10b981',
                        hoverBackgroundColor: '#34d399',
                        borderRadius: { topLeft: 0, topRight: 0, bottomLeft: 10, bottomRight: 10 },
                        borderSkipped: false,
                        barPercentage: 0.6,
                        categoryPercentage: 0.65,
                        borderWidth: 0,
                        stack: 'a'
                    },
                    {
                        label: 'Missed',
                        data: [0, 1, 0, 2, 1, 1],
                        backgroundColor: '#f43f5e',
                        hoverBackgroundColor: '#fb7185',
                        borderRadius: { topLeft: 10, topRight: 10, bottomLeft: 0, bottomRight: 0 },
                        borderSkipped: false,
                        barPercentage: 0.6,
                        categoryPercentage: 0.65,
                        borderWidth: 0,
                        stack: 'a'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: {
                        position: 'top',
                        align: 'end',
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 8,
                            padding: 20,
                            font: { size: 12, weight: '600' },
                            color: '#94a3b8'
                        }
                    },
                    tooltip: {
                        backgroundColor: '#0f172a',
                        borderColor: 'rgba(148,163,184,0.15)',
                        borderWidth: 1,
                        padding: 14,
                        cornerRadius: 12,
                        titleColor: '#f1f5f9',
                        bodyColor: '#94a3b8',
                        callbacks: {
                            label: ctx => `  ${ctx.dataset.label}: ${ctx.raw} class${ctx.raw !== 1 ? 'es' : ''}`,
                            afterBody: items => {
                                const attended = items.find(i => i.dataset.label === 'Attended')?.raw ?? 0;
                                const missed   = items.find(i => i.dataset.label === 'Missed')?.raw ?? 0;
                                const total = attended + missed;
                                if (!total) return [];
                                const rate = Math.round(attended / total * 100);
                                return ['', `  Day rate: ${rate}%  ${rate >= 80 ? '✅' : rate >= 60 ? '⚠️' : '❌'}`];
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        stacked: true,
                        max: 7,
                        grid: { color: 'rgba(148,163,184,0.08)', drawBorder: false },
                        border: { display: false },
                        ticks: { stepSize: 1, precision: 0, color: '#475569', font: { size: 11 } },
                        title: { display: true, text: 'Number of Classes', color: '#64748b', font: { size: 12, weight: '600' } }
                    },
                    x: {
                        stacked: true,
                        grid: { display: false },
                        border: { display: false },
                        ticks: { color: '#475569', font: { size: 12, weight: '500' } },
                        title: { display: true, text: 'Day of Week', color: '#64748b', font: { size: 12, weight: '600' } }
                    }
                },
                animation: {
                    duration: 1400,
                    easing: 'easeOutQuart',
                    delay: ctx => ctx.dataIndex * 80
                }
            }
        });
    }

    // ==================== CHART CARD DARK STYLING ====================
    // Upgrades the parent .chart-card to a sleek dark glass card
    function styleChartCard(canvas) {
        const card = canvas.closest('.chart-card') || canvas.closest('.attendance-chart-container');
        if (!card || card._styled) return;
        card._styled = true;
        card.style.cssText += `
            background: linear-gradient(145deg, #0f172a 0%, #1e293b 100%) !important;
            border: 1px solid rgba(148,163,184,0.1) !important;
            box-shadow: 0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05) !important;
            border-radius: 20px !important;
            padding: 20px !important;
            transition: box-shadow 0.3s ease !important;
        `;
        const heading = card.querySelector('h5, h4');
        if (heading) {
            heading.style.cssText += 'color: #e2e8f0 !important; font-weight: 700 !important;';
            const icon = heading.querySelector('i');
            if (icon) icon.style.cssText += 'color: #60a5fa !important;';
        }
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.3), inset 0 1px 0 rgba(255,255,255,0.05)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05)';
        });
    }

    // ==================== INTERNSHIP LISTINGS ====================
    const internshipsData = [
        { id: 1, title: "Frontend Developer Intern", company: "Shopify", location: "Remote", match: "94%", type: "Full-time", skills: "React, HTML, CSS" },
        { id: 2, title: "Data Science Intern", company: "OpenAI", location: "San Francisco", match: "88%", type: "Hybrid", skills: "Python, SQL, ML" },
        { id: 3, title: "Cybersecurity Analyst", company: "Cisco", location: "Austin", match: "76%", type: "Onsite", skills: "Network Security, Linux" },
        { id: 4, title: "Product Management Intern", company: "Adobe", location: "Remote", match: "91%", type: "Remote", skills: "Agile, Market Research" },
        { id: 5, title: "Embedded Systems Intern", company: "Tesla", location: "Palo Alto", match: "82%", type: "Onsite", skills: "C++, Embedded C" }
    ];

    function renderInternshipList(filterText = "") {
        const container = document.getElementById('internshipList');
        if (!container) return;
        let filtered = internshipsData;
        if (filterText.trim()) {
            filtered = internshipsData.filter(i =>
                i.title.toLowerCase().includes(filterText.toLowerCase()) ||
                i.company.toLowerCase().includes(filterText.toLowerCase()) ||
                i.skills.toLowerCase().includes(filterText.toLowerCase())
            );
        }
        if (!filtered.length) {
            container.innerHTML = `<div class="intern-card" style="justify-content:center;">🔍 No matching internships found.</div>`;
            return;
        }
        container.innerHTML = filtered.map(intern => `
            <div class="intern-card">
                <div>
                    <strong>${intern.title}</strong> @ ${intern.company}<br>
                    <small>📍 ${intern.location} | ${intern.type} | Match: ${intern.match}</small><br>
                    <small>🔧 ${intern.skills}</small>
                </div>
                <button class="apply-intern-btn action-btn primary-sm" data-id="${intern.id}">Apply Now ✨</button>
            </div>
        `).join('');

        document.querySelectorAll('.apply-intern-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const intern = internshipsData.find(i => i.id == btn.getAttribute('data-id'));
                alert(`✅ Applied to ${intern.title} at ${intern.company}!\nMatching score: ${intern.match}`);
            });
        });
    }

    const searchInput = document.getElementById('internSearch');
    const searchBtn = document.getElementById('searchInternBtn');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => renderInternshipList(searchInput.value));
        searchInput.addEventListener('keyup', e => { if (e.key === 'Enter') renderInternshipList(searchInput.value); });
    }

    const postDemoBtn = document.getElementById('postDemoBtn');
    if (postDemoBtn) {
        postDemoBtn.addEventListener('click', () => {
            const title = prompt("Post internship — Enter title:");
            if (title?.trim()) {
                const company = prompt("Company name:");
                if (company) {
                    internshipsData.push({ id: internshipsData.length + 1, title: title.trim(), company: company.trim(), location: "Remote / TBD", match: "New", type: "Internship", skills: "Various" });
                    renderInternshipList(searchInput?.value || "");
                    alert(`✅ "${title}" posted successfully!`);
                }
            }
        });
    }

    const quickBrowseBtn = document.getElementById('quickBrowseBtn');
    if (quickBrowseBtn) {
        quickBrowseBtn.addEventListener('click', () => { switchPanel('internships'); if (searchInput) searchInput.value = ''; renderInternshipList(''); });
    }

    // ==================== ACTION BUTTONS ====================
    const requestInterventionBtn = document.querySelector('.intervention-request-btn, .early-warning-card .primary-btn');
    if (requestInterventionBtn) {
        requestInterventionBtn.addEventListener('click', () => {
            switchPanel('messages');
            const msgArea = document.querySelector('#messagesPanel textarea');
            if (msgArea) msgArea.value = "Hello supervisor, I received an early warning alert regarding AI205 attendance. I'd like to schedule a meeting to improve my performance.";
            alert("Navigated to Supervisor chat.");
        });
    }

    const viewAlertBtn = document.querySelector('.view-alert-btn');
    if (viewAlertBtn) viewAlertBtn.addEventListener('click', () => switchPanel('messages'));

    const sendMsgBtn = document.getElementById('sendMessageBtn');
    if (sendMsgBtn) {
        sendMsgBtn.addEventListener('click', () => {
            const msgBox = document.querySelector('#messagesPanel textarea');
            if (msgBox?.value.trim()) {
                alert(`Message sent:\n"${msgBox.value.trim()}"`);
                const chat = document.querySelector('#messagesPanel .chat-preview');
                if (chat) { const p = document.createElement('p'); p.innerHTML = `<strong>You:</strong> ${msgBox.value.trim()}`; chat.appendChild(p); }
                msgBox.value = "";
            } else { alert("Please type a message before sending."); }
        });
    }

    const recordAttendanceBtn = document.getElementById('recordAttendanceDemo');
    if (recordAttendanceBtn) {
        recordAttendanceBtn.addEventListener('click', () => {
            alert("✅ Attendance recorded: Present for today's session.\nOverall: 88% (+1%)");
            const pf = document.querySelector('#attendancePanel .progress-fill');
            if (pf) pf.style.width = "88%";
            const sv = document.querySelector('.stat-card:first-child .stat-value');
            if (sv) sv.innerText = "88%";
            setTimeout(() => { if (document.getElementById('attendancePanel').classList.contains('active-panel')) initAttendanceChart(); }, 100);
        });
    }

    const logout = document.getElementById('logoutBtn');
    if (logout) logout.addEventListener('click', () => { if (confirm("Logout?")) alert("Logged out."); });

    const bell = document.querySelector('.notification-bell');
    if (bell) bell.addEventListener('click', () => alert("🔔 New: AI suggests checking early warning messages."));

    if (document.getElementById('internshipList')) renderInternshipList("");

    // Initialise all charts
    setTimeout(() => { initPerformanceCharts(); initAttendanceChart(); }, 300);

    const attendanceNavLink = document.querySelector('[data-nav="attendance"]');
    if (attendanceNavLink) attendanceNavLink.addEventListener('click', () => setTimeout(initAttendanceChart, 200));

    console.log("EduSync — Premium charts loaded.");
});