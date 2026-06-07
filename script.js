document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navContainer = document.querySelector('.nav-container');
    const stateTrigger = document.getElementById('state-trigger');
    const statusBadge = document.getElementById('status-badge');

    if (navToggle && navContainer) {
        navToggle.addEventListener('click', () => {
            const isOpened = navToggle.getAttribute('aria-expanded') === 'true';
            
            navToggle.setAttribute('aria-expanded', !isOpened);
            navContainer.classList.toggle('open');
        });
    }

    if (stateTrigger && statusBadge) {
        stateTrigger.addEventListener('click', () => {
            statusBadge.classList.toggle('hidden');
            
            if (!statusBadge.classList.contains('hidden')) {
                stateTrigger.textContent = 'Reset State';
                stateTrigger.style.backgroundColor = '#A5956F';
                stateTrigger.style.color = '#FFFFFF';
            } else {
                stateTrigger.textContent = 'Toggle State';
                stateTrigger.style.backgroundColor = '';
                stateTrigger.style.color = '';
            }
        });
    }
});