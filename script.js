function copyEmail(btn) {
    const email = btn.dataset.email;
    navigator.clipboard.writeText(email).then(() => {
        const textEl = btn.querySelector('.email-text');
        const original = textEl.textContent;
        textEl.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
            textEl.textContent = original;
            btn.classList.remove('copied');
        }, 2000);
    });
}

function toggleMore(id, btn) {
    const list = document.getElementById(id);
    const isVisible = list.classList.contains('visible');
    list.classList.toggle('visible', !isVisible);
    btn.textContent = isVisible ? '+ Show more' : '– Show less';
}


(function initTypewriter() {
    const el = document.getElementById('typeTarget');
    if (!el) return;

    const TITLES = ['Cyber Analyst', 'Penetration Tester', 'Programmer'];
    const TYPE_SPEED = 70;
    const DELETE_SPEED = 40;
    const HOLD_TIME = 1600;
    const GAP_TIME = 500;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        el.textContent = TITLES[0];
        return;
    }

    let titleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
        const current = TITLES[titleIndex];

        if (!deleting) {
            charIndex++;
            el.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(tick, HOLD_TIME);
                return;
            }
            setTimeout(tick, TYPE_SPEED);
        } else {
            charIndex--;
            el.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                titleIndex = (titleIndex + 1) % TITLES.length;
                setTimeout(tick, GAP_TIME);
                return;
            }
            setTimeout(tick, DELETE_SPEED);
        }
    }

    tick();
})();

(function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('.experience-card, .cv-download-box');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('in-view'));
        return;
    }

    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => observer.observe(el));
})();
