// script.js - EduSync Student Dashboard with High-Quality Charts
// Fixed: Weekly Attendance Breakdown chart now displays correctly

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
                if (link.getAttribute('data-nav') === panelId) {
                    parentLi.classList.add('active');
                } else {
                    parentLi.classList.remove('active');
                }
            }
        });
        updateHeaderTitle(panelId);
        
        if (panelId === 'performance') {
            setTimeout(() => initPerformanceCharts(), 150);
        }
        if (panelId === 'attendance') {
            setTimeout(() => initAttendanceChart(), 200);
        }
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

    // -------------------- HIGH-QUALITY BLUE-GREEN CHARTS --------------------
    
    const premiumColors = {
        primaryBlue: '#3B82F6',
        darkBlue: '#1E40AF',
        lightBlue: '#60A5FA',
        ultraLightBlue: '#DBEAFE',
        primaryGreen: '#10B981',
        darkGreen: '#047857',
        lightGreen: '#34D399',
        ultraLightGreen: '#D1FAE5',
        teal: '#14B8A6',
        navy: '#1E3A8A',
        white: '#FFFFFF',
        gray: '#64748B',
        lightGray: '#F1F5F9',
        warning: '#F59E0B',
        danger: '#EF4444'
    };

    function initPerformanceCharts() {
        // Chart 1: Grade Distribution - Premium Doughnut Chart
        const gradeCtx = document.getElementById('gradeDistributionChart');
        if (gradeCtx) {
            if (gradeCtx.chart) gradeCtx.chart.destroy();
            const ctx = gradeCtx.getContext('2d');
            
            gradeCtx.chart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['A Grade (45%) - Excellent', 'B Grade (35%) - Good', 'C Grade (15%) - Average', 'D/F Grade (5%) - Needs Improvement'],
                    datasets: [{
                        data: [45, 35, 15, 5],
                        backgroundColor: [premiumColors.primaryBlue, premiumColors.primaryGreen, premiumColors.teal, premiumColors.lightBlue],
                        borderWidth: 0,
                        hoverOffset: 15,
                        cutout: '68%',
                        borderRadius: 12,
                        spacing: 6,
                        offset: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { 
                                font: { size: 11, family: 'Inter', weight: '500' },
                                padding: 12,
                                usePointStyle: true,
                                pointStyle: 'circle',
                                boxWidth: 10,
                                boxHeight: 10,
                                color: '#1e293b'
                            }
                        },
                        tooltip: { 
                            callbacks: { 
                                label: (ctx) => {
                                    const percentage = ctx.raw;
                                    const grade = ctx.label.split(' - ')[0];
                                    return `${grade}: ${percentage}% (${percentage} of total grades)`;
                                }
                            },
                            backgroundColor: '#1e293b',
                            titleColor: '#f1f5f9',
                            bodyColor: '#cbd5e1',
                            padding: 12,
                            cornerRadius: 8,
                            displayColors: true
                        }
                    },
                    animation: {
                        animateScale: true,
                        animateRotate: true,
                        duration: 1800,
                        easing: 'easeOutCubic'
                    }
                }
            });
        }

        // Chart 2: Weekly Attendance Trend - Line Chart
        const attendanceTrendCtx = document.getElementById('attendanceTrendChart');
        if (attendanceTrendCtx) {
            if (attendanceTrendCtx.chart) attendanceTrendCtx.chart.destroy();
            const ctx = attendanceTrendCtx.getContext('2d');
            
            const gradient = ctx.createLinearGradient(0, 0, 0, 400);
            gradient.addColorStop(0, 'rgba(59, 130, 246, 0.35)');
            gradient.addColorStop(0.3, 'rgba(16, 185, 129, 0.15)');
            gradient.addColorStop(1, 'rgba(20, 184, 166, 0.02)');
            
            attendanceTrendCtx.chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Week 1\nSep 2-8', 'Week 2\nSep 9-15', 'Week 3\nSep 16-22', 'Week 4\nSep 23-29', 'Week 5\nSep 30-Oct 6', 'Week 6\nOct 7-13', 'Week 7\nOct 14-20', 'Week 8\nOct 21-27'],
                    datasets: [
                        {
                            label: '📊 Your Attendance',
                            data: [92, 88, 85, 82, 78, 75, 72, 68],
                            borderColor: premiumColors.primaryBlue,
                            backgroundColor: gradient,
                            borderWidth: 3.5,
                            tension: 0.3,
                            fill: true,
                            pointBackgroundColor: premiumColors.primaryBlue,
                            pointBorderColor: premiumColors.white,
                            pointRadius: 7,
                            pointHoverRadius: 12,
                            pointBorderWidth: 2.5,
                            pointStyle: 'circle'
                        },
                        {
                            label: '🎯 Class Average',
                            data: [88, 87, 86, 85, 84, 83, 82, 81],
                            borderColor: premiumColors.primaryGreen,
                            backgroundColor: 'transparent',
                            borderWidth: 3,
                            borderDash: [8, 6],
                            tension: 0.3,
                            pointRadius: 5,
                            pointBackgroundColor: premiumColors.primaryGreen,
                            pointBorderColor: premiumColors.white,
                            pointBorderWidth: 2,
                            pointStyle: 'rectRounded'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: { 
                            position: 'top', 
                            labels: { 
                                font: { size: 12, weight: '600', family: 'Inter' },
                                padding: 15,
                                usePointStyle: true,
                                color: '#1e293b'
                            } 
                        },
                        tooltip: { 
                            callbacks: { 
                                label: (ctx) => `${ctx.dataset.label}: ${ctx.raw}%`,
                                afterLabel: (ctx) => {
                                    if (ctx.dataset.label.includes('Your Attendance')) {
                                        const diff = ctx.raw - 75;
                                        return diff >= 0 ? `✅ Above minimum requirement by ${diff}%` : `⚠️ Below minimum requirement by ${Math.abs(diff)}%`;
                                    }
                                    return '';
                                }
                            },
                            backgroundColor: '#1e293b',
                            titleColor: '#f1f5f9',
                            bodyColor: '#cbd5e1',
                            padding: 12,
                            cornerRadius: 8
                        }
                    },
                    scales: {
                        y: { 
                            beginAtZero: true, 
                            max: 100, 
                            title: { display: true, text: 'Attendance Percentage (%)', font: { weight: '600', size: 13 }, color: '#1e293b' },
                            grid: { color: '#e2e8f0', drawBorder: true },
                            ticks: { stepSize: 20, color: '#475569', callback: (val) => val + '%' }
                        },
                        x: { 
                            title: { display: true, text: 'Academic Weeks', font: { weight: '600', size: 13 }, color: '#1e293b' },
                            grid: { display: false },
                            ticks: { color: '#475569', font: { size: 10 } }
                        }
                    },
                    animation: {
                        duration: 1800,
                        easing: 'easeInOutQuart'
                    }
                }
            });
        }

        // Chart 3: GPA Progression - Bar Chart
        const gpaTrendCtx = document.getElementById('gpaTrendChart');
        if (gpaTrendCtx) {
            if (gpaTrendCtx.chart) gpaTrendCtx.chart.destroy();
            const ctx = gpaTrendCtx.getContext('2d');
            
            gpaTrendCtx.chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Semester 1\nFreshman Fall', 'Semester 2\nFreshman Spring', 'Semester 3\nSophomore Fall', 'Current\nSophomore Spring', '🎯 AI Predicted\nNext Semester'],
                    datasets: [
                        {
                            label: '📈 Actual GPA Achieved',
                            data: [3.2, 3.4, 3.5, 3.68, null],
                            backgroundColor: premiumColors.primaryBlue,
                            borderRadius: 12,
                            barPercentage: 0.6,
                            categoryPercentage: 0.75,
                            hoverBackgroundColor: premiumColors.darkBlue,
                            borderWidth: 0
                        },
                        {
                            label: '🔮 AI Predicted GPA',
                            data: [null, null, null, null, 3.55],
                            backgroundColor: premiumColors.primaryGreen,
                            borderRadius: 12,
                            barPercentage: 0.6,
                            categoryPercentage: 0.75,
                            hoverBackgroundColor: premiumColors.darkGreen,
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
                            labels: { 
                                font: { size: 12, weight: '600', family: 'Inter' },
                                padding: 15,
                                usePointStyle: true,
                                color: '#1e293b'
                            } 
                        },
                        tooltip: { 
                            callbacks: { 
                                label: (ctx) => `${ctx.dataset.label}: ${ctx.raw?.toFixed(2) || 'N/A'} / 4.00`,
                                afterLabel: (ctx) => {
                                    if (ctx.raw && ctx.dataset.label.includes('Actual')) {
                                        if (ctx.raw >= 3.67) return '🏆 Excellent! Dean\'s List candidate';
                                        if (ctx.raw >= 3.5) return '🌟 Outstanding performance';
                                        if (ctx.raw >= 3.0) return '👍 Good work, keep improving';
                                        return '📚 Room for improvement, seek support';
                                    }
                                    if (ctx.raw && ctx.dataset.label.includes('Predicted')) {
                                        return '🔮 Based on current performance trends';
                                    }
                                    return '';
                                }
                            },
                            backgroundColor: '#1e293b',
                            titleColor: '#f1f5f9',
                            bodyColor: '#cbd5e1',
                            padding: 12,
                            cornerRadius: 8
                        }
                    },
                    scales: {
                        y: { 
                            min: 0, 
                            max: 4, 
                            title: { display: true, text: 'Grade Point Average (GPA)', font: { weight: '600', size: 13 }, color: '#1e293b' },
                            grid: { color: '#e2e8f0' },
                            ticks: { stepSize: 0.5, color: '#475569', callback: (val) => val.toFixed(1) }
                        },
                        x: { 
                            title: { display: true, text: 'Academic Timeline', font: { weight: '600', size: 13 }, color: '#1e293b' },
                            grid: { display: false },
                            ticks: { color: '#475569', font: { size: 10 } }
                        }
                    },
                    animation: {
                        duration: 1800,
                        easing: 'easeOutBounce',
                        delay: (context) => context.dataIndex * 120
                    }
                }
            });
        }
    }

    // FIXED: Weekly Attendance Breakdown Chart - Now properly displays
    function initAttendanceChart() {
        const canvas = document.getElementById('weeklyAttendanceChart');
        
        // Check if canvas exists
        if (!canvas) {
            console.error("weeklyAttendanceChart canvas not found!");
            return;
        }
        
        // Destroy existing chart if it exists
        if (canvas.chart) {
            canvas.chart.destroy();
            canvas.chart = null;
        }
        
        const ctx = canvas.getContext('2d');
        
        // Clear any previous content
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Create new chart
        canvas.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Monday\n9:00 AM', 'Tuesday\n10:30 AM', 'Wednesday\n9:00 AM', 'Thursday\n2:00 PM', 'Friday\n11:00 AM', 'Saturday\n10:00 AM'],
                datasets: [
                    {
                        label: '✅ Classes Attended',
                        data: [5, 4, 5, 3, 4, 2],
                        backgroundColor: premiumColors.primaryGreen,
                        borderRadius: 10,
                        barPercentage: 0.65,
                        categoryPercentage: 0.75,
                        hoverBackgroundColor: premiumColors.darkGreen,
                        borderWidth: 0
                    },
                    {
                        label: '❌ Classes Missed',
                        data: [0, 1, 0, 2, 1, 1],
                        backgroundColor: premiumColors.primaryBlue,
                        borderRadius: 10,
                        barPercentage: 0.65,
                        categoryPercentage: 0.75,
                        hoverBackgroundColor: premiumColors.darkBlue,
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
                        labels: { 
                            font: { size: 12, weight: '600', family: 'Inter' },
                            padding: 15,
                            usePointStyle: true,
                            pointStyle: 'rect',
                            color: '#1e293b'
                        } 
                    },
                    tooltip: { 
                        callbacks: { 
                            label: (ctx) => `${ctx.dataset.label}: ${ctx.raw} class(es)`,
                            afterLabel: (ctx) => {
                                if (ctx.dataset.label.includes('Attended')) {
                                    const rate = (ctx.raw / 5 * 100);
                                    return `🎯 Attendance rate: ${rate}%`;
                                } else {
                                    return `⚠️ Missed ${ctx.raw} session(s), review materials`;
                                }
                            }
                        },
                        backgroundColor: '#1e293b',
                        titleColor: '#f1f5f9',
                        bodyColor: '#cbd5e1',
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: { 
                        beginAtZero: true,
                        max: 6,
                        title: { display: true, text: 'Number of Classes', font: { weight: '600', size: 13 }, color: '#1e293b' },
                        grid: { color: '#e2e8f0' },
                        ticks: { stepSize: 1, precision: 0, color: '#475569' }
                    },
                    x: { 
                        title: { display: true, text: 'Day of Week', font: { weight: '600', size: 13 }, color: '#1e293b' },
                        grid: { display: false },
                        ticks: { color: '#475569', font: { size: 11 } }
                    }
                },
                animation: {
                    duration: 1600,
                    easing: 'easeOutElastic',
                    delay: (context) => context.dataIndex * 100
                }
            }
        });
        
        console.log("Weekly Attendance Chart initialized successfully");
    }

    // -------------------- INTERNSHIP LISTINGS --------------------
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
        if (filterText.trim() !== "") {
            filtered = internshipsData.filter(intern => 
                intern.title.toLowerCase().includes(filterText.toLowerCase()) || 
                intern.company.toLowerCase().includes(filterText.toLowerCase()) ||
                intern.skills.toLowerCase().includes(filterText.toLowerCase())
            );
        }
        if (filtered.length === 0) {
            container.innerHTML = `<div class="intern-card" style="justify-content:center;">🔍 No matching internships found. Try different keywords.</div>`;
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
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                const internship = internshipsData.find(i => i.id == id);
                alert(`✅ Applied to ${internship.title} at ${internship.company}!\nMatching score: ${internship.match}. The system will notify supervisor.`);
            });
        });
    }

    const searchInput = document.getElementById('internSearch');
    const searchBtn = document.getElementById('searchInternBtn');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => renderInternshipList(searchInput.value));
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter') renderInternshipList(searchInput.value);
        });
    }

    const postDemoBtn = document.getElementById('postDemoBtn');
    if (postDemoBtn) {
        postDemoBtn.addEventListener('click', () => {
            const newTitle = prompt("Demo: Post new internship opportunity\nEnter internship title:");
            if (newTitle && newTitle.trim()) {
                const company = prompt("Company name:");
                if (company) {
                    const newIntern = {
                        id: internshipsData.length + 1,
                        title: newTitle.trim(),
                        company: company.trim(),
                        location: "Remote / TBD",
                        match: "New",
                        type: "Internship",
                        skills: "Various"
                    };
                    internshipsData.push(newIntern);
                    renderInternshipList(searchInput ? searchInput.value : "");
                    alert(`✅ Internship "${newTitle}" posted successfully!`);
                }
            }
        });
    }

    const quickBrowseBtn = document.getElementById('quickBrowseBtn');
    if (quickBrowseBtn) {
        quickBrowseBtn.addEventListener('click', () => {
            switchPanel('internships');
            if (searchInput) searchInput.value = '';
            renderInternshipList('');
        });
    }

    // -------------------- ACTION BUTTONS --------------------
    document.querySelectorAll('.submit-assignment-btn, .action-btn.primary-sm').forEach(btn => {
        if (btn.innerText.includes('Submit') || btn.innerText.includes('Submit Now')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                alert("📄 Assignment submission portal opened.\nPlease upload your file. System will record submission.");
            });
        } else if (btn.innerText.includes('Take Quiz')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                alert("📝 Starting quiz: 10 multiple-choice questions.\nAuto-grading will be applied after submission.");
            });
        }
    });

    const requestInterventionBtn = document.querySelector('.intervention-request-btn, .early-warning-card .primary-btn');
    if (requestInterventionBtn) {
        requestInterventionBtn.addEventListener('click', () => {
            switchPanel('messages');
            const msgArea = document.querySelector('#messagesPanel textarea');
            if (msgArea) msgArea.value = "Hello supervisor, I received an early warning alert regarding AI205 attendance. I'd like to schedule a meeting to improve my performance.";
            alert("Navigated to Supervisor chat. You can send a message now.");
        });
    }

    const viewAlertBtn = document.querySelector('.view-alert-btn');
    if (viewAlertBtn) {
        viewAlertBtn.addEventListener('click', () => switchPanel('messages'));
    }

    const sendMsgBtn = document.getElementById('sendMessageBtn');
    if (sendMsgBtn) {
        sendMsgBtn.addEventListener('click', () => {
            const msgBox = document.querySelector('#messagesPanel textarea');
            if (msgBox && msgBox.value.trim() !== "") {
                alert(`Message sent to Academic Supervisor:\n"${msgBox.value.trim()}"\nIntervention workflow triggered.`);
                const chatPreviewDiv = document.querySelector('#messagesPanel .chat-preview');
                if (chatPreviewDiv) {
                    const newMsg = document.createElement('p');
                    newMsg.innerHTML = `<strong>You:</strong> ${msgBox.value.trim()}`;
                    chatPreviewDiv.appendChild(newMsg);
                }
                msgBox.value = "";
            } else {
                alert("Please type a message before sending.");
            }
        });
    }

    const recordAttendanceBtn = document.getElementById('recordAttendanceDemo');
    if (recordAttendanceBtn) {
        recordAttendanceBtn.addEventListener('click', () => {
            alert("✅ Attendance recorded: Present for today's session.\nOverall percentage recalculated: 88% (+1%)");
            const progressFill = document.querySelector('#attendancePanel .progress-fill');
            if (progressFill) progressFill.style.width = "88%";
            const statAttendance = document.querySelector('.stat-card:first-child .stat-value');
            if (statAttendance) statAttendance.innerText = "88%";
            // Refresh attendance chart with new data after recording
            setTimeout(() => {
                if (document.getElementById('attendancePanel').classList.contains('active-panel')) {
                    initAttendanceChart();
                }
            }, 100);
        });
    }

    const logout = document.getElementById('logoutBtn');
    if (logout) {
        logout.addEventListener('click', () => {
            if (confirm("Are you sure you want to logout?")) {
                alert("Logged out. Redirecting to login page...");
            }
        });
    }

    const bell = document.querySelector('.notification-bell');
    if (bell) {
        bell.addEventListener('click', () => {
            alert("🔔 New: AI suggests you check early warning messages. Supervisor commented on assignment.");
        });
    }

    if (document.getElementById('internshipList')) renderInternshipList("");
    
    // Initialize ALL charts when page loads
    setTimeout(() => {
        initPerformanceCharts();
        initAttendanceChart();
        console.log("All charts initialized - Weekly Attendance Chart should be visible");
    }, 300);

    // Also initialize attendance chart when attendance panel becomes visible
    const attendanceNavLink = document.querySelector('[data-nav="attendance"]');
    if (attendanceNavLink) {
        attendanceNavLink.addEventListener('click', () => {
            setTimeout(() => {
                initAttendanceChart();
            }, 200);
        });
    }

    console.log("EduSync student portal ready with fixed Weekly Attendance Breakdown chart.");
});