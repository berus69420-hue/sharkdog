/* ========================================
   $SHARKDOG — JS (Fries Architecture)
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    const CA = '8gEtFeKeRt1QREkU51dRih9pQ39PyYpRRZTyLg2v5qFn';

    // ---- Canvas Ocean Particles ----
    const canvas = document.getElementById('oceanCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let w, h;

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * w;
                this.y = h + 20 + Math.random() * 40;
                this.size = 1.5 + Math.random() * 3;
                this.speed = 0.2 + Math.random() * 0.5;
                this.opacity = 0;
                this.maxOpacity = 0.1 + Math.random() * 0.2;
                this.drift = (Math.random() - 0.5) * 0.3;
                this.life = 0;
                this.maxLife = 400 + Math.random() * 600;
            }
            update() {
                this.y -= this.speed;
                this.x += this.drift + Math.sin(this.life * 0.02) * 0.25;
                this.life++;
                if (this.life < 60) {
                    this.opacity = (this.life / 60) * this.maxOpacity;
                } else if (this.life > this.maxLife - 60) {
                    this.opacity = ((this.maxLife - this.life) / 60) * this.maxOpacity;
                }
                if (this.life >= this.maxLife || this.y < -20) this.reset();
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 229, 255, ${this.opacity})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < 35; i++) {
            const p = new Particle();
            p.y = Math.random() * h;
            p.life = Math.random() * p.maxLife;
            particles.push(p);
        }

        function animateParticles() {
            ctx.clearRect(0, 0, w, h);
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // ---- Video Playback & Fallback ----
    function setupVideo(videoId, fallbackId) {
        const video = document.getElementById(videoId);
        const fallback = document.getElementById(fallbackId);
        if (!video) return;

        const showFallback = () => {
            video.style.display = 'none';
            if (fallback) fallback.style.display = 'flex';
        };

        const showVideo = () => {
            video.style.display = 'block';
            if (fallback) fallback.style.display = 'none';
        };

        video.addEventListener('error', showFallback);
        video.addEventListener('playing', showVideo);
        video.addEventListener('loadeddata', showVideo);

        const source = video.querySelector('source');
        if (source) source.addEventListener('error', showFallback);

        video.muted = true;
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                showVideo();
            }).catch(() => {
                const playOnTouch = () => {
                    video.play().then(showVideo);
                    window.removeEventListener('touchstart', playOnTouch);
                    window.removeEventListener('click', playOnTouch);
                };
                window.addEventListener('touchstart', playOnTouch);
                window.addEventListener('click', playOnTouch);
            });
        }
    }

    setupVideo('heroVideo', 'heroFallback');
    setupVideo('shortSlotVideo', null);

    // ---- Navbar Scroll ----
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 50);
    });

    // ---- Mobile Menu ----
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
        navLinks.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => navLinks.classList.remove('open'))
        );
    }

    // ---- Copy CA ----
    function setupCopy(boxId, btnId, tooltipId) {
        const box = document.getElementById(boxId);
        const btn = document.getElementById(btnId);
        const tooltip = document.getElementById(tooltipId);
        if (!box || !btn) return;

        const copy = () => {
            navigator.clipboard.writeText(CA).catch(() => {
                const t = document.createElement('textarea');
                t.value = CA;
                document.body.appendChild(t);
                t.select();
                document.execCommand('copy');
                document.body.removeChild(t);
            });
            if (tooltip) {
                tooltip.classList.add('show');
                setTimeout(() => tooltip.classList.remove('show'), 1800);
            }
        };

        btn.addEventListener('click', e => { e.stopPropagation(); copy(); });
        box.addEventListener('click', copy);
    }

    setupCopy('caBox', 'caCopyBtn', 'copyTooltip');
    setupCopy('caBox2', 'caCopyBtn2', 'copyTooltip2');

    // ---- Scroll Animations ----
    const animEls = document.querySelectorAll(
        '.section-tag, .section-title, .about-desc, .about-media-wrap, .stat-pill, ' +
        '.chart-container, .step-item, .buy-ca-section'
    );

    animEls.forEach(el => el.classList.add('anim'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 60);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animEls.forEach(el => observer.observe(el));

    // ---- Live Chart Switcher (GeckoTerminal <-> DexScreener) ----
    const btnGecko = document.getElementById('btnGecko');
    const btnDex = document.getElementById('btnDex');
    const chartEmbed = document.getElementById('chartEmbed');

    if (btnGecko && btnDex && chartEmbed) {
        btnGecko.addEventListener('click', () => {
            btnGecko.classList.add('active');
            btnDex.classList.remove('active');
            chartEmbed.src = "https://www.geckoterminal.com/solana/pools/8gEtFeKeRt1QREkU51dRih9pQ39PyYpRRZTyLg2v5qFn?embed=1&info=1&swaps=1";
        });

        btnDex.addEventListener('click', () => {
            btnDex.classList.add('active');
            btnGecko.classList.remove('active');
            chartEmbed.src = "https://dexscreener.com/solana/8gEtFeKeRt1QREkU51dRih9pQ39PyYpRRZTyLg2v5qFn?embed=1&theme=dark&trades=0&info=0";
        });
    }

    // ---- Smooth Scroll ----
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    console.log('%c🦈🐕 $SHARKDOG', 'font-size: 20px; color: #00E5FF; background: #0a1a2e; padding: 6px 14px; border-radius: 6px;');
});
