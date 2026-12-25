const gallery = document.querySelector('#features');
const stage = gallery.querySelector('.stage');
const slides = [...stage.querySelectorAll('img')];
const selectors = [...gallery.querySelectorAll('.choices button')];
let active = 0;

function selectSlide(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
        slide.setAttribute('aria-hidden', String(position !== active));
        selectors[position].setAttribute('aria-pressed', String(position === active));
    });
    gallery.querySelector('.caption p').textContent = slides[active].dataset.caption;
}

selectors.forEach((button, index) => {
    button.addEventListener('click', () => selectSlide(index));
});
gallery.querySelector('.previous').onclick = () => selectSlide(active - 1);
gallery.querySelector('.next').onclick = () => selectSlide(active + 1);
gallery.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    selectSlide(active + (event.key === 'ArrowRight' ? 1 : -1));
    if (selectors.includes(event.target)) selectors[active].focus();
});

let startPoint;
stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    stage.setPointerCapture(event.pointerId);
    startPoint = event;
});
stage.addEventListener('pointerup', event => {
    if (startPoint?.pointerId !== event.pointerId) return;
    const dx = event.clientX - startPoint.clientX;
    const dy = event.clientY - startPoint.clientY;
    startPoint = null;
    if (Math.abs(dx) > Math.max(35, Math.abs(dy))) selectSlide(active + (dx < 0 ? 1 : -1));
});
stage.addEventListener('lostpointercapture', () => { startPoint = null; });

function createParticleLogo(container) {
    const surface = container.querySelector('canvas');
    const fallback = container.querySelector('img');
    const brush = surface.getContext('2d');
    if (!brush) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const size = 260;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    surface.width = surface.height = Math.round(size * scale);
    brush.scale(surface.width / size, surface.height / size);

    if (!fallback.complete) {
        fallback.addEventListener('load', () => createParticleLogo(container), { once: true });
        return;
    }
    if (!fallback.naturalWidth) return;
    const grid = 64;
    const sample = document.createElement('canvas');
    sample.width = sample.height = grid;
    const sampler = sample.getContext('2d');
    sampler.drawImage(fallback, 0, 0, grid, grid);
    const rgba = sampler.getImageData(0, 0, grid, grid).data;
    const particles = [];
    const spacing = size * .54 / grid;
    for (let y = 0; y < grid; y++) {
        for (let x = 0; x < grid; x++) {
            const offset = 4 * (y * grid + x);
            if (rgba[offset + 3] < 128) continue;
            const homeX = size / 2 + (x + .5 - grid / 2) * spacing;
            const homeY = size / 2 + (y + .5 - grid / 2) * spacing;
            const color = 'rgb(' + rgba.slice(offset, offset + 3).join(',') + ')';
            particles.push({homeX, homeY, x: homeX, y: homeY, vx: 0, vy: 0, color});
        }
    }
    let pointer = null;
    let frame = 0;
    let lastTime = 0;

    function paint() {
        brush.clearRect(0, 0, size, size);
        for (const dot of particles) {
            brush.fillStyle = dot.color;
            brush.beginPath();
            brush.arc(dot.x, dot.y, .94, 0, Math.PI * 2);
            brush.fill();
        }
    }

    function tick(time) {
        const dt = Math.max(.1, Math.min(1.5, (time - lastTime) / 16.67));
        lastTime = time;
        frame = 0;
        let moving = false;
        for (const dot of particles) {
            let ax = (dot.homeX - dot.x) * .082;
            let ay = (dot.homeY - dot.y) * .082;
            if (pointer) {
                const dx = dot.x - pointer.x;
                const dy = dot.y - pointer.y;
                const distance = Math.hypot(dx, dy);
                if (distance < 42) {
                    const force = 9 * (1 - distance / 42) ** 2 / Math.max(.01, distance);
                    ax += dx * force;
                    ay += dy * force;
                }
            }
            dot.vx = (dot.vx + ax * dt) * .80 ** dt;
            dot.vy = (dot.vy + ay * dt) * .80 ** dt;
            dot.x += dot.vx * dt;
            dot.y += dot.vy * dt;
            if (Math.abs(dot.vx) + Math.abs(dot.vy) + Math.abs(ax) + Math.abs(ay) > .015) moving = true;
        }
        paint();
        if (moving) frame = requestAnimationFrame(tick);
    }

    function disturb(event) {
        if (motion.matches) return;
        const bounds = surface.getBoundingClientRect();
        pointer = event ? {
            x: (event.clientX - bounds.left) * size / bounds.width,
            y: (event.clientY - bounds.top) * size / bounds.height
        } : null;
        if (!frame) {
            lastTime = performance.now();
            frame = requestAnimationFrame(tick);
        }
    }
    function showLogo() {
        cancelAnimationFrame(frame);
        frame = 0;
        pointer = null;
        surface.hidden = motion.matches;
        fallback.hidden = !motion.matches;
        for (const dot of particles) {
            dot.x = dot.homeX;
            dot.y = dot.homeY;
            dot.vx = dot.vy = 0;
        }
        paint();
    }
    surface.addEventListener('pointermove', disturb);
    surface.addEventListener('pointerdown', disturb);
    surface.addEventListener('pointerleave', () => disturb(null));
    surface.addEventListener('pointercancel', () => disturb(null));
    surface.addEventListener('pointerup', event => {
        if (event.pointerType !== 'mouse') disturb(null);
    });
    motion.addEventListener('change', showLogo);
    showLogo();
}
createParticleLogo(document.querySelector('.particle-logo'));

// Interactive hero ClickGUI preview
const guiShell = document.querySelector('.gui-shell');
if (guiShell) {
    const catButtons = [...guiShell.querySelectorAll('[data-gui-cat]')];
    const moduleCards = [...guiShell.querySelectorAll('[data-gui-module-cat]')];
    const titleEl = guiShell.querySelector('[data-gui-title]');
    const searchInput = guiShell.querySelector('.gui-search input');
    const themeBtn = guiShell.querySelector('[data-gui-theme-btn]');
    let currentCat = catButtons[0]?.dataset.guiCat || 'Combat';

    function syncGui() {
        const query = (searchInput?.value || '').trim().toLowerCase();
        if (titleEl) titleEl.textContent = query ? 'Search' : currentCat;
        moduleCards.forEach(card => {
            const matchCat = card.dataset.guiModuleCat === currentCat;
            const matchQuery = !query || card.dataset.guiModuleName.includes(query);
            card.hidden = query ? !matchQuery : !matchCat;
        });
    }

    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCat = btn.dataset.guiCat;
            if (searchInput) searchInput.value = '';
            catButtons.forEach(b => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-selected', String(active));
            });
            syncGui();
        });
    });

    searchInput?.addEventListener('input', syncGui);

    moduleCards.forEach(card => {
        card.addEventListener('click', () => {
            const next = !card.classList.contains('on');
            card.classList.toggle('on', next);
            card.setAttribute('aria-pressed', String(next));
        });
    });

    themeBtn?.addEventListener('click', () => {
        const nextLight = guiShell.dataset.guiTheme !== 'light';
        guiShell.dataset.guiTheme = nextLight ? 'light' : 'dark';
        themeBtn.setAttribute('aria-pressed', String(nextLight));
    });
}

// One-click copy chips in the quickstart install cards
document.querySelectorAll('[data-copy]').forEach(btn => {
    const label = btn.textContent;
    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(btn.dataset.copy);
            btn.textContent = 'Copied!';
            setTimeout(() => { btn.textContent = label; }, 1400);
        } catch {
            btn.textContent = label;
        }
    });
});
