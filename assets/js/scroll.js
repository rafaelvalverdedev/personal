const containers = document.getElementById('horizontal');
const panels = Array.from(document.querySelectorAll('.panel'));
const mobileQuery = window.matchMedia('(max-width: 600px)');

let currentIndex = 0;
let isScrolling = false;
let touchStartX = 0;
let touchStartY = 0;

function isMobileLayout() {
    return mobileQuery.matches;
}

function updateIndexFromViewport() {
    if (!isMobileLayout()) return;
    const center = window.innerHeight * 0.45;
    let bestIndex = 0;
    let bestDistance = Infinity;
    panels.forEach((panel, index) => {
        const rect = panel.getBoundingClientRect();
        const distance = Math.abs((rect.top + Math.min(rect.height, window.innerHeight) / 2) - center);
        if (distance < bestDistance) { bestDistance = distance; bestIndex = index; }
    });
    currentIndex = bestIndex;
}

function changeSection(direction) {
    if (isMobileLayout() || isScrolling) return;
    const nextIndex = Math.max(0, Math.min(panels.length - 1, currentIndex + direction));
    if (nextIndex === currentIndex) return;
    goToSection(nextIndex);
}

function goToSection(index) {
    if (index < 0 || index >= panels.length) return;
    currentIndex = index;

    if (isMobileLayout()) {
        panels[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
    }
    if (isScrolling) return;
    isScrolling = true;
    containers.style.transform = `translateX(-${index * 100}vw)`;
    window.setTimeout(() => { isScrolling = false; }, 800);
}

window.addEventListener('keydown', (event) => {
    if (isMobileLayout()) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') changeSection(1);
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') changeSection(-1);
});

window.addEventListener('wheel', (event) => {
    if (isMobileLayout()) return;
    if (Math.abs(event.deltaY) < 10 && Math.abs(event.deltaX) < 10) return;
    changeSection((event.deltaY || event.deltaX) > 0 ? 1 : -1);
}, { passive: true });

containers.addEventListener('touchstart', (event) => {
    if (!event.touches.length) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
}, { passive: true });

containers.addEventListener('touchend', (event) => {
    if (isMobileLayout() || !event.changedTouches.length) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
        changeSection(deltaX < 0 ? 1 : -1);
    }
}, { passive: true });

window.addEventListener('scroll', () => {
    if (isMobileLayout()) updateIndexFromViewport();
}, { passive: true });

function resetLayout() {
    if (isMobileLayout()) {
        containers.style.transform = 'none';
        updateIndexFromViewport();
    } else {
        containers.style.transform = `translateX(-${currentIndex * 100}vw)`;
    }
}
mobileQuery.addEventListener?.('change', resetLayout);
window.addEventListener('resize', resetLayout);
