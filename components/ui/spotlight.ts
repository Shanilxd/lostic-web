export function bindSpotlight(card: HTMLElement) {
    function move(event: PointerEvent) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--x', x + 'px');
        card.style.setProperty('--y', y + 'px');
        card.style.setProperty('--xp', String(x / rect.width));
        card.style.setProperty('--lit', '1');
    }
    function clear() {
        card.style.removeProperty('--lit');
    }
    function release(event: PointerEvent) {
        if (event.pointerType !== 'mouse') clear();
    }
    card.addEventListener('pointerenter', move);
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', clear);
    card.addEventListener('pointercancel', clear);
    card.addEventListener('pointerup', release);
    return () => {
        card.removeEventListener('pointerenter', move);
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', clear);
        card.removeEventListener('pointercancel', clear);
        card.removeEventListener('pointerup', release);
        clear();
    };
}
