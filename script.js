(() => {
    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const closeDrawerBtn = document.getElementById('closeDrawer');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const navLinks = document.querySelectorAll('.nav-link');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const workRows = document.querySelectorAll('.work-row');
    const workWinDomain = document.getElementById('workWinDomain');
    const workWinLink = document.getElementById('workWinLink');
    const workPreviewBody = document.getElementById('workPreviewBody');
    const workPreviewImg = document.getElementById('workPreviewImg');
    const workPreviewRole = document.getElementById('workPreviewRole');
    const workPreviewTitle = document.getElementById('workPreviewTitle');
    const workPreviewOutcome = document.getElementById('workPreviewOutcome');
    const workPreviewDesc = document.getElementById('workPreviewDesc');
    const workPreviewDiagram = document.getElementById('workPreviewDiagram');
    const workPreviewTags = document.getElementById('workPreviewTags');
    const apiTabs = document.querySelectorAll('.win-item');
    const apiWinUrl = document.getElementById('apiWinUrl');
    const apiWinStatus = document.getElementById('apiWinStatus');
    const apiWinCode = document.getElementById('apiWinCode');
    const systemTabs = document.querySelectorAll('.system-tab');
    const sysWinTitle = document.getElementById('sysWinTitle');
    const sysWinStatus = document.getElementById('sysWinStatus');
    const sysWinBody = document.getElementById('sysWinBody');
    const apiCopyBtn = document.getElementById('apiCopyBtn');
    const scrollProgress = document.getElementById('scrollProgress');
    const copyButtons = document.querySelectorAll('.copy-email-btn');
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');

    // Theme
    function applyTheme(theme) {
        const isDark = theme === 'dark';
        body.classList.toggle('dark-mode', isDark);
        if (themeToggle) {
            themeToggle.innerHTML = isDark
                ? '<i class="fas fa-sun" aria-hidden="true"></i>'
                : '<i class="fas fa-moon" aria-hidden="true"></i>';
        }
        localStorage.setItem('theme', theme);
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    themeToggle?.addEventListener('click', () => {
        applyTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
    });

    // Mobile Drawer
    function setDrawer(open) {
        mobileDrawer?.classList.toggle('active', open);
        drawerBackdrop?.classList.toggle('active', open);
        mobileDrawer?.setAttribute('aria-hidden', String(!open));
        mobileMenuToggle?.setAttribute('aria-expanded', String(open));
        body.style.overflow = open ? 'hidden' : '';
    }

    mobileMenuToggle?.addEventListener('click', () => setDrawer(true));
    closeDrawerBtn?.addEventListener('click', () => setDrawer(false));
    drawerBackdrop?.addEventListener('click', () => setDrawer(false));
    mobileDrawer?.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawer(false));
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer?.classList.contains('active')) {
            setDrawer(false);
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            themeToggle?.click();
        }
    });

    // Interactive Selected Work Showcase
    const projectData = {
        tuba: {
            url: 'https://tuba-t.com',
            img: 'tuba.png',
            alt: 'Tuba Real Estate platform',
            role: 'BACKEND DEVELOPER / PROJECT MANAGER',
            title: 'Tuba Real Estate',
            outcome: '1,000+ Users · On-Time',
            desc: 'Built and maintained the core Laravel backend and RESTful APIs powering property listings for 1,000+ active users, while coordinating frontend integration and milestone delivery.',
            flow: ['Client App', 'Laravel API', 'MySQL'],
            tags: ['Laravel', 'MySQL', 'RESTful API']
        },
        ejaabi: {
            url: 'https://ejaabi.com',
            img: 'ejabi.png',
            alt: 'Ejaabi platform',
            role: 'BACKEND DEVELOPER',
            title: 'Ejaabi',
            outcome: '30% Faster · 100% Uptime',
            desc: 'Engineered scalable backend services and tuned PostgreSQL queries, cutting response times by 30% with reliable API data flow across the platform.',
            flow: ['Frontend', 'Laravel API', 'PostgreSQL'],
            tags: ['Laravel', 'PostgreSQL', 'API Integration']
        },
        tekcard: {
            url: 'https://new.tekcard.net',
            img: 'tekcard.png',
            alt: 'Tekcard payment platform',
            role: 'BACKEND DEVELOPER / PROJECT MANAGER',
            title: 'Tekcard',
            outcome: 'Secure Checkout',
            desc: 'Designed secure Laravel API endpoints and integrated third-party payment gateways for seamless, verified user transactions.',
            flow: ['Checkout', 'Laravel Auth', 'Payment Gateway'],
            tags: ['Laravel', 'Payment Gateway', 'Security']
        },
        yhorg: {
            url: 'https://yhorg.org',
            img: 'yhg.png',
            alt: 'YH Organization platform',
            role: 'PROJECT MANAGER / BACKEND DEVELOPER',
            title: 'YH Organization',
            outcome: 'Award Winner',
            desc: 'Led end-to-end planning, cross-functional team coordination, and core Laravel backend logic to hit every release milestone cleanly.',
            flow: ['Sprint Plan', 'Laravel Core', 'Production'],
            tags: ['Laravel', 'Project Management', 'Team Lead']
        },
        mediaid: {
            url: 'https://mediaid.sa/ar',
            img: 'media.png',
            alt: 'MediaID platform',
            role: 'BACKEND DEVELOPER',
            title: 'MediaID',
            outcome: 'High Traffic · Intl',
            desc: 'Integrated third-party payment gateways and refactored database queries to support high-traffic international usage.',
            flow: ['API Edge', 'Payments', 'Indexed SQL'],
            tags: ['Laravel', 'Payment Integration', 'Optimization']
        },
        gvlc: {
            url: 'https://gvlc.healthfortraining.com',
            img: 'ccc.png',
            alt: 'GVLC Health platform',
            role: 'BACKEND DEVELOPER / PROJECT MANAGER',
            title: 'GVLC Health',
            outcome: 'Healthcare · Stabilized',
            desc: 'Diagnosed and resolved critical backend failures in Laravel, stabilizing production uptime and improving overall page speed.',
            flow: ['Diagnostics', 'Laravel Fix', 'Stable Prod'],
            tags: ['Laravel', 'Bug Fixing', 'Optimization']
        }
    };

    function selectProject(key) {
        const data = projectData[key];
        if (!data) return;

        workRows.forEach((row) => {
            const active = row.dataset.project === key;
            row.classList.toggle('active', active);
            row.setAttribute('aria-selected', String(active));
        });

        if (workWinDomain) workWinDomain.textContent = data.url;
        if (workWinLink) workWinLink.href = data.url;
        if (workPreviewImg) {
            workPreviewImg.src = data.img;
            workPreviewImg.alt = data.alt;
        }
        if (workPreviewRole) workPreviewRole.textContent = data.role;
        if (workPreviewTitle) workPreviewTitle.textContent = data.title;
        if (workPreviewOutcome) workPreviewOutcome.textContent = data.outcome;
        if (workPreviewDesc) workPreviewDesc.textContent = data.desc;
        if (workPreviewDiagram) {
            workPreviewDiagram.innerHTML = data.flow
                .map((step) => `<span class="diag-step">${step}</span>`)
                .join('<span class="diag-line"></span>');
        }
        if (workPreviewTags) {
            workPreviewTags.innerHTML = data.tags.map((t) => `<span class="chip">${t}</span>`).join('');
        }
        if (workPreviewBody) {
            workPreviewBody.classList.remove('is-swapping');
            void workPreviewBody.offsetWidth;
            workPreviewBody.classList.add('is-swapping');
        }
    }

    workRows.forEach((row) => {
        row.addEventListener('click', () => {
            if (row.dataset.project) selectProject(row.dataset.project);
        });
    });

    // Project Filter Tabs
    filterTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.filter;
            filterTabs.forEach((t) => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });

            let firstVisible = null;
            let activeStillVisible = false;

            workRows.forEach((row) => {
                const cats = (row.dataset.categories || '').split(' ');
                const show = filter === 'all' || cats.includes(filter);
                row.classList.toggle('is-hidden', !show);
                if (show && !firstVisible) firstVisible = row.dataset.project;
                if (show && row.classList.contains('active')) activeStillVisible = true;
            });

            if (!activeStillVisible && firstVisible) {
                selectProject(firstVisible);
            }
        });
    });

    // Interactive Production API Window (Hero Option B)
    const apiExamples = {
        tuba: {
            url: 'GET https://api.tuba-t.com/v1/properties',
            status: '200 OK · 38ms',
            code: `<span class="c-muted">// Production Architecture · Tuba Real Estate</span>\n{\n  "role": <span class="c-accent">"Backend Developer / Project Manager"</span>,\n  "stack": [<span class="c-accent">"Laravel"</span>, <span class="c-accent">"MySQL"</span>, <span class="c-accent">"RESTful API"</span>],\n  "scale": <span class="c-accent">"1,000+ active users"</span>,\n  "delivery": <span class="c-accent">"On-time milestone launch"</span>\n}`
        },
        tekcard: {
            url: 'POST https://new.tekcard.net/api/v1/checkout',
            status: '200 OK · 44ms',
            code: `<span class="c-muted">// Payment Gateway Integration · Tekcard</span>\n{\n  "role": <span class="c-accent">"Backend Developer / Project Manager"</span>,\n  "stack": [<span class="c-accent">"Laravel"</span>, <span class="c-accent">"Payment Gateway"</span>, <span class="c-accent">"Security"</span>],\n  "flow": <span class="c-accent">"Signed webhooks + idempotent verification"</span>,\n  "status": <span class="c-accent">"Production verified"</span>\n}`
        },
        ejaabi: {
            url: 'GET https://api.ejaabi.com/v1/catalog',
            status: '200 OK · 29ms',
            code: `<span class="c-muted">// Query Optimization · Ejaabi</span>\n{\n  "role": <span class="c-accent">"Backend Developer"</span>,\n  "stack": [<span class="c-accent">"Laravel"</span>, <span class="c-accent">"PostgreSQL"</span>, <span class="c-accent">"Indexed Queries"</span>],\n  "latency_gain": <span class="c-accent">"-30% response time"</span>,\n  "uptime": <span class="c-accent">"100%"</span>\n}`
        },
        mediaid: {
            url: 'GET https://mediaid.sa/api/v1/orders',
            status: '200 OK · 41ms',
            code: `<span class="c-muted">// High-Traffic Platform · MediaID</span>\n{\n  "role": <span class="c-accent">"Backend Developer"</span>,\n  "stack": [<span class="c-accent">"Laravel"</span>, <span class="c-accent">"Payment Integration"</span>, <span class="c-accent">"SQL Tuning"</span>],\n  "region": <span class="c-accent">"International · Arabic / EN"</span>,\n  "throughput": <span class="c-accent">"High-concurrency ready"</span>\n}`
        }
    };

    apiTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const key = tab.dataset.api;
            const entry = key && apiExamples[key];
            if (!entry) return;

            apiTabs.forEach((t) => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });

            if (apiWinUrl) apiWinUrl.textContent = entry.url;
            if (apiWinStatus) apiWinStatus.textContent = entry.status;
            if (apiWinCode) {
                apiWinCode.classList.remove('is-swapping');
                void apiWinCode.offsetWidth;
                apiWinCode.innerHTML = `<code>${entry.code}</code>`;
                apiWinCode.classList.add('is-swapping');
            }
        });
    });

    // Copy JSON in Hero API Window
    apiCopyBtn?.addEventListener('click', async () => {
        const label = apiCopyBtn.querySelector('.copy-label');
        const text = apiWinCode?.textContent || '';
        if (!label || !text) return;

        const original = label.textContent;
        try {
            await navigator.clipboard.writeText(text);
            label.textContent = 'Copied ✓';
        } catch {
            label.textContent = 'Copy';
        }
        setTimeout(() => {
            label.textContent = original;
        }, 1600);
    });

    // Interactive Systems & Stack Inspector (#systems)
    const systemExamples = {
        backend: {
            title: 'config/backend-architecture.json',
            status: 'VERIFIED IN PROD',
            desc: 'Clean RESTful architectures, third-party payment gateway integrations, role-based access control, and legacy production bug recovery.',
            code: `<span class="c-muted">// Backend &amp; API Benchmarks</span>\n{\n  "primary_stack": [<span class="c-accent">"PHP 8"</span>, <span class="c-accent">"Laravel"</span>, <span class="c-accent">"RESTful APIs"</span>],\n  "secondary": [<span class="c-accent">"Java"</span>, <span class="c-accent">"Python"</span>],\n  "api_response_gain": <span class="c-accent">"-20% latency across e-commerce &amp; medical apps"</span>,\n  "integrations": [<span class="c-accent">"Payment Gateways"</span>, <span class="c-accent">"Signed Webhooks"</span>]\n}`
        },
        data: {
            title: 'config/data-and-infra.json',
            status: '-30% SQL LATENCY',
            desc: 'Relational schema design, composite indexing, query refactoring, and reproducible Dockerized CI/CD pipelines.',
            code: `<span class="c-muted">// Database &amp; DevOps Telemetry</span>\n{\n  "databases": [<span class="c-accent">"MySQL"</span>, <span class="c-accent">"PostgreSQL"</span>, <span class="c-accent">"Oracle"</span>],\n  "containers": [<span class="c-accent">"Docker"</span>, <span class="c-accent">"CI/CD"</span>, <span class="c-accent">"Git"</span>],\n  "automation": [<span class="c-accent">"n8n workflows"</span>],\n  "measured_impact": {\n    "query_retrieval": <span class="c-accent">"+30% faster"</span>,\n    "deploy_errors": <span class="c-accent">"-40%"</span>\n  }\n}`
        },
        pm: {
            title: 'config/delivery-playbook.json',
            status: '100% ON-TIME',
            desc: 'Translating business requirements into sprint roadmaps, clear API contracts for frontend teams, and predictable releases.',
            code: `<span class="c-muted">// Technical Project Management</span>\n{\n  "methodology": [<span class="c-accent">"Agile"</span>, <span class="c-accent">"Scrum"</span>],\n  "certifications": [<span class="c-accent">"Google PM"</span>, <span class="c-accent">"Agile PM"</span>],\n  "shipped_projects": <span class="c-accent">"10+ client systems"</span>,\n  "client_productivity": <span class="c-accent">"+25% improvement"</span>\n}`
        }
    };

    systemTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const key = tab.dataset.system;
            const entry = key && systemExamples[key];
            if (!entry) return;

            systemTabs.forEach((t) => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });

            if (sysWinTitle) sysWinTitle.textContent = entry.title;
            if (sysWinStatus) sysWinStatus.textContent = entry.status;
            if (sysWinBody) {
                sysWinBody.classList.remove('is-swapping');
                void sysWinBody.offsetWidth;
                sysWinBody.innerHTML = `<p class="sys-desc">${entry.desc}</p><pre class="win-code"><code>${entry.code}</code></pre>`;
                sysWinBody.classList.add('is-swapping');
            }
        });
    });

    // Copy Email
    copyButtons.forEach((btn) => {
        btn.addEventListener('click', async () => {
            const email = btn.dataset.email;
            const label = btn.querySelector('.copy-label');
            if (!email || !label) return;

            const original = label.textContent;
            try {
                await navigator.clipboard.writeText(email);
                label.textContent = 'Copied ✓';
            } catch {
                label.textContent = email;
            }
            setTimeout(() => {
                label.textContent = original;
            }, 1800);
        });
    });

    // Active Nav on Scroll (rAF throttled)
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    let ticking = false;

    function updateActiveNav() {
        const scrollY = window.scrollY + 120;
        let currentId = sections[0]?.id || '';
        for (const section of sections) {
            if (scrollY >= section.offsetTop) {
                currentId = section.id;
            }
        }
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });

        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
            scrollProgress.style.transform = `scaleX(${ratio})`;
        }

        ticking = false;
    }

    // One-shot fast reveal observer
    const revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && revealEls.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('revealed'));
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateActiveNav);
            ticking = true;
        }
    }, { passive: true });
    updateActiveNav();

    // Contact Form (FormSubmit — works on static GitHub Pages)
    const contactStatusBadge = document.querySelector('.contact-window .win-status');

    contactForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (!submitBtn || !formStatus) return;

        const originalHTML = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span>';
        if (contactStatusBadge) contactStatusBadge.textContent = 'SENDING...';
        formStatus.className = '';
        formStatus.textContent = '';

        const formData = new FormData(contactForm);
        if (formData.get('_honey')) return;

        try {
            const res = await fetch('https://formsubmit.co/ajax/mohamed.boulmaiz@univ-constantine2.dz', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.get('name'),
                    email: formData.get('email'),
                    _subject: formData.get('subject'),
                    message: formData.get('message')
                })
            });
            const result = await res.json();
            if (!res.ok || (result.success !== 'true' && result.success !== true)) {
                throw new Error(result.message || 'Submission failed');
            }

            formStatus.textContent = 'Message sent! I will reply to your email shortly.';
            formStatus.className = 'success';
            if (contactStatusBadge) contactStatusBadge.textContent = '200 SENT';
            contactForm.reset();
        } catch (err) {
            formStatus.textContent = err?.message || 'Could not send message. Please email mohamed.boulmaiz@univ-constantine2.dz directly.';
            formStatus.className = 'error';
            if (contactStatusBadge) contactStatusBadge.textContent = 'ERROR';
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHTML;
        }
    });
})();
