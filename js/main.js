/* SCRIPT PRINCIPAL (POINT D'ENTRÉE) */
import { initNavigation } from './modules/navigation.js';
import { initSkillsTabs } from './modules/skills-tabs.js';
import { initModal } from './modules/modal.js';

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSkillsTabs();
    initModal();
    initSectionReveal();
});

/** Apparition fluide des sections au défilement (une seule fois par section). */
function initSectionReveal() {
    const sections = document.querySelectorAll('.section');
    if (!('IntersectionObserver' in window)) {
        sections.forEach(s => s.classList.add('is-visible'));
        return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    sections.forEach(s => observer.observe(s));
}
