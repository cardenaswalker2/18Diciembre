/**
 * Banco de notitas navideñas (32 mensajes originales y cálidos)
 * y lógica de asignación aleatoria estable por sesión.
 */

export const NOTES_BANK = [
  'Nunca olvides lo lejos que has llegado. Incluso los pasos pequeños cuentan.',
  'No necesitas tener toda tu vida resuelta. Sigue avanzando, un día a la vez.',
  'Sigue soñando como aquel niño que alguna vez imaginó todo lo que podía llegar a ser.',
  'Detrás de cada esfuerzo hay una historia que merece ser reconocida.',
  'Que nunca te falten motivos para sonreír ni personas con quienes compartir tu felicidad.',
  'No permitas que un año difícil te haga dudar de un futuro lleno de posibilidades.',
  'Regálate tiempo, tranquilidad y la oportunidad de volver a empezar.',
  'Lo mejor de tu historia todavía puede estar por escribirse.',
  'Está bien descansar. No tienes que poder con todo al mismo tiempo.',
  'Que esta Navidad te recuerde que los momentos más valiosos no siempre vienen envueltos en regalos.',
  'Que nunca pierdas la ilusión de aquel niño que llevas dentro.',
  'Cada día es una nueva oportunidad para convertirte en quien sueñas ser.',
  'Valora lo que has superado, celebra lo que has conseguido y sigue creyendo en lo que viene.',
  'A veces no vemos cuánto hemos avanzado porque estamos demasiado ocupados intentando llegar más lejos.',
  'Que el nuevo año te encuentre con el corazón lleno de ilusión.',
  'Tu esfuerzo también merece reconocimiento, incluso cuando nadie más lo ve.',
  'No todas las flores florecen al mismo tiempo. Respeta tu proceso.',
  'Que nunca falten abrazos sinceros, risas inesperadas y motivos para agradecer.',
  'Mereces disfrutar de las cosas bonitas que la vida todavía tiene preparadas.',
  'Recuerda que siempre puedes volver a comenzar.',
  'Que la paz de esta temporada abrace tu hogar y renueve tus fuerzas para lo que viene.',
  'Agradece quién eres hoy: eres el resultado de cada valentía silenciosa que tuviste.',
  'Lo que hoy parece una espera larga, mañana puede convertirse en una hermosa respuesta.',
  'Rodéate de calma, celebra tu vida y date el permiso de mirar el futuro con esperanza.',
  'Tu presencia hace la diferencia en la vida de quienes caminan contigo cada día.',
  'Que en tu mesa nunca falten la gratitud, las palabras amables y el calor de quienes amas.',
  'Has superado días que creías imposibles; confía en la fuerza que ya habita en ti.',
  'Guarda en tu corazón los instantes sencillos: son los que iluminan toda la vida.',
  'Que el 2027 te sorprenda con puertas abiertas, salud, serenidad y sueños cumplidos.',
  'No midas tu año solo por lo que lograste, sino también por todo lo que aprendiste y resististe.',
  'Siempre hay una luz discreta esperando al final de los días difíciles. Sigue adelante.',
  'Que la esperanza sea tu brújula y el cariño de los tuyos tu mejor refugio.'
];

const SESSION_NOTE_INDEX_KEY = 'ajover_darnel_navidad_2026_note_idx';
const SESSION_NOTE_OPENED_KEY = 'ajover_darnel_navidad_2026_note_opened';
const SESSION_HISTORY_KEY = 'ajover_darnel_navidad_2026_note_history';

/**
 * Obtiene un índice aleatorio sin repetir mensajes recientes en la misma sesión
 * y lo mantiene estable al recargar la página.
 */
export function getSessionNoteIndex() {
  try {
    const saved = sessionStorage.getItem(SESSION_NOTE_INDEX_KEY);
    if (saved !== null) {
      const parsed = Number.parseInt(saved, 10);
      if (!Number.isNaN(parsed) && parsed >= 0 && parsed < NOTES_BANK.length) {
        return parsed;
      }
    }

    let history = [];
    const rawHistory = sessionStorage.getItem(SESSION_HISTORY_KEY);
    if (rawHistory) {
      history = JSON.parse(rawHistory);
      if (!Array.isArray(history)) history = [];
    }

    const available = NOTES_BANK.map((_, i) => i).filter((i) => !history.includes(i));
    const pool = available.length > 0 ? available : NOTES_BANK.map((_, i) => i);
    const chosen = pool[Math.floor(Math.random() * pool.length)];

    history.push(chosen);
    sessionStorage.setItem(SESSION_NOTE_INDEX_KEY, String(chosen));
    sessionStorage.setItem(SESSION_HISTORY_KEY, JSON.stringify(history));
    return chosen;
  } catch {
    return Math.floor(Math.random() * NOTES_BANK.length);
  }
}

export function initInteractiveNote(onExportRequest) {
  const envelope = document.getElementById('note-envelope');
  const stage = document.getElementById('note-stage');
  const openBtn = document.getElementById('btn-open-note');
  const saveBtn = document.getElementById('btn-save-note');
  const messageEl = document.getElementById('note-message');
  const sparklesEl = document.getElementById('note-sparkles');
  const statusEl = document.getElementById('note-status');

  if (!envelope || !openBtn || !saveBtn || !messageEl) return;

  const noteIndex = getSessionNoteIndex();
  const noteText = NOTES_BANK[noteIndex];
  messageEl.textContent = `«${noteText}»`;

  let isOpened = false;

  const burstSparkles = () => {
    if (!sparklesEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    sparklesEl.innerHTML = '';
    const count = 16;
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement('span');
      dot.className = 'note-sparkle';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 55 + Math.random() * 85;
      dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(angle) * dist - 40}px`);
      dot.style.animationDelay = `${Math.random() * 0.22}s`;
      sparklesEl.appendChild(dot);
    }
  };

  const revealNote = (immediate = false) => {
    if (isOpened) return;
    isOpened = true;

    envelope.setAttribute('aria-expanded', 'true');
    if (stage) stage.classList.add('has-opened');
    openBtn.hidden = true;
    saveBtn.hidden = false;

    if (!immediate) {
      envelope.classList.add('is-opening-seal');
      burstSparkles();
      setTimeout(() => {
        envelope.classList.add('is-open');
      }, 220);
    } else {
      envelope.classList.add('is-open');
    }

    try {
      sessionStorage.setItem(SESSION_NOTE_OPENED_KEY, '1');
    } catch {
      // Ignorar si sessionStorage está restringido
    }
  };

  // Si ya se había abierto en esta sesión, restaurar el estado al refrescar
  try {
    if (sessionStorage.getItem(SESSION_NOTE_OPENED_KEY) === '1') {
      revealNote(true);
    }
  } catch {
    // Continuar normalmente
  }

  openBtn.addEventListener('click', () => revealNote(false));

  envelope.addEventListener('click', () => {
    if (!isOpened) revealNote(false);
  });

  envelope.addEventListener('keydown', (e) => {
    if (!isOpened && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      revealNote(false);
    }
  });

  saveBtn.addEventListener('click', async () => {
    if (statusEl) statusEl.textContent = 'Preparando tu tarjeta navideña...';
    saveBtn.disabled = true;
    try {
      await onExportRequest(noteText);
      if (statusEl) {
        statusEl.textContent = 'Tu notita se generó con éxito.';
      }
    } catch {
      if (statusEl) {
        statusEl.textContent = 'No pudimos generar la imagen en este dispositivo. Intenta nuevamente.';
      }
    } finally {
      saveBtn.disabled = false;
    }
  });
}
