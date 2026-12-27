const adrenalineBtn = document.getElementById('adrenalineBtn');
const adrenalineOverlay = document.querySelector('.adrenaline-overlay');

adrenalineBtn.addEventListener('click', () => {
    const isActive = document.body.classList.toggle('adrenaline-active');
    adrenalineBtn.setAttribute('aria-pressed', String(isActive));
    adrenalineOverlay.setAttribute('aria-hidden', String(!isActive));
});
