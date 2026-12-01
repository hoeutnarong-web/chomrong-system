/**
 * Build Bright University (BBU) - Main Static JavaScript
 * Neon UI: particle background, 3D tilt, typing, counters, reveal, ripple.
 */
document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Auto-dismiss alerts ---------- */
    document.querySelectorAll('.alert.alert-dismissible').forEach(function (alert) {
        setTimeout(function () {
            alert.style.transition = 'opacity 0.6s ease';
            alert.style.opacity = '0';
            setTimeout(function () { alert.remove(); }, 600);
        }, 5000);
    });

    /* ---------- Particle background ---------- */
    var cv = document.getElementById('bgCanvas');
    var mouse = { x: -999, y: -999 };
    window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });

    if (cv && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var cx = cv.getContext('2d'), W, H, P = [];
        var resize = function () {
            W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
            var n = Math.min(80, Math.floor(W * H / 18000));
            P = Array.from({ length: n }, function () {
                return { x: Math.random() * W, y: Math.random() * H,
                         vx: (Math.random() - .5) * .55, vy: (Math.random() - .5) * .55, r: Math.random() * 2 + 1 };
            });
        };
        window.addEventListener('resize', resize); resize();
        (function loop() {
            cx.clearRect(0, 0, W, H);
            for (var i = 0; i < P.length; i++) {
                var p = P[i];
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > W) p.vx *= -1;
                if (p.y < 0 || p.y > H) p.vy *= -1;
                cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fillStyle = 'rgba(160,200,255,.75)'; cx.fill();
                for (var j = i + 1; j < P.length; j++) {
                    var q = P[j], d = Math.hypot(p.x - q.x, p.y - q.y);
                    if (d < 120) {
                        cx.strokeStyle = 'rgba(124,140,255,' + (1 - d / 120) * .3 + ')';
                        cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(q.x, q.y); cx.stroke();
                    }
                }
                var m = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (m < 150) {
                    cx.strokeStyle = 'rgba(0,212,255,' + (1 - m / 150) * .55 + ')';
                    cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(mouse.x, mouse.y); cx.stroke();
                }
            }
            requestAnimationFrame(loop);
        })();
    }

    /* ---------- 3D tilt (login card) ---------- */
    var tilt = document.querySelector('.neon-wrap');
    if (tilt) {
        window.addEventListener('mousemove', function (e) {
            var x = (e.clientX / window.innerWidth - .5) * 2, y = (e.clientY / window.innerHeight - .5) * 2;
            tilt.style.transform = 'perspective(1000px) rotateY(' + x * 5 + 'deg) rotateX(' + (-y * 5) + 'deg)';
        });
    }

    /* ---------- Typing effect: <span data-typed="text"> ---------- */
    document.querySelectorAll('[data-typed]').forEach(function (el) {
        var text = el.getAttribute('data-typed'), i = 0;
        el.classList.add('typed-cursor');
        (function tick() { el.textContent = text.slice(0, i++); if (i <= text.length) setTimeout(tick, 55); })();
    });

    /* ---------- Count-up numbers: <span data-count="123"> ---------- */
    document.querySelectorAll('[data-count]').forEach(function (el) {
        var target = parseInt(el.getAttribute('data-count'), 10) || 0, t0 = null, dur = 1200;
        (function step(ts) {
            if (!t0) t0 = ts;
            var k = Math.min((ts - t0) / dur, 1);
            el.textContent = Math.floor(target * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(step); else el.textContent = target;
        })(performance.now());
    });

    /* ---------- Reveal on scroll ---------- */
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el); });

    /* ---------- Button ripple ---------- */
    document.querySelectorAll('.btn-neon').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            var r = document.createElement('span'), b = btn.getBoundingClientRect(), s = Math.max(b.width, b.height);
            r.className = 'ripple';
            r.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - b.left - s / 2) + 'px;top:' + (e.clientY - b.top - s / 2) + 'px';
            btn.appendChild(r); setTimeout(function () { r.remove(); }, 600);
        });
    });

    /* ---------- Show / hide password ---------- */
    document.querySelectorAll('[data-toggle-pw]').forEach(function (b) {
        b.addEventListener('click', function () {
            var input = document.getElementById(b.getAttribute('data-toggle-pw'));
            if (input) input.type = input.type === 'password' ? 'text' : 'password';
        });
    });
});
