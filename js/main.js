import { initMusicController } from './music.js';
import { initAnimations, init3DTilt } from './animations.js';
import { initInteractiveNote } from './notes.js';
import { exportNoteAsPng } from './note-export.js';

/**
 * Punto de entrada principal — Proyecto Navidad Ajover Darnel 2026
 */
document.addEventListener('DOMContentLoaded', () => {
  const welcomeSection = document.getElementById('escena-bienvenida');
  const welcomeEnvelope = document.getElementById('welcome-envelope');
  const openLetterBtn = document.getElementById('btn-open-letter');
  const mainExperience = document.getElementById('main-experience');
  const chapterNav = document.getElementById('chapter-nav');
  const floatingControls = document.getElementById('floating-controls');

  const music = initMusicController();
  initInteractiveNote(exportNoteAsPng);
  init3DTilt();

  let letterOpened = false;

  const openExperience = () => {
    if (letterOpened) return;
    letterOpened = true;

    // 1. Reacción visual del sobre y apertura suave
    if (welcomeSection) {
      welcomeSection.classList.add('is-opening');
    }

    // 2. Inicia música ambiental tras interacción del usuario
    music.start();

    // 3. Transición cinematográfica hacia la carta principal
    setTimeout(() => {
      if (welcomeSection) {
        welcomeSection.classList.add('is-fading-out');
      }
      if (mainExperience) {
        mainExperience.hidden = false;
        requestAnimationFrame(() => {
          mainExperience.classList.add('is-visible');
        });
      }
      if (chapterNav) chapterNav.hidden = false;
      if (floatingControls) floatingControls.hidden = false;

      document.body.classList.remove('is-locked');
      initAnimations();
    }, 680);

    setTimeout(() => {
      if (welcomeSection) {
        welcomeSection.classList.add('is-dismissed');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 1500);
  };

  if (openLetterBtn) {
    openLetterBtn.addEventListener('click', openExperience);
  }
  if (welcomeEnvelope) {
    welcomeEnvelope.addEventListener('click', openExperience);
  }
});
