/**
 * Controlador de música ambiental.
 * Inicia únicamente tras la interacción del usuario con el botón de bienvenida.
 * Si `assets/audio/navidad.mp3` no está disponible, activa un acompañamiento
 * ambiental suave por Web Audio API sin interrumpir la experiencia.
 */

export function initMusicController() {
  const audioEl = document.getElementById('bg-music');
  const toggleBtn = document.getElementById('audio-toggle');
  const labelEl = document.getElementById('audio-toggle-label');

  if (!audioEl || !toggleBtn || !labelEl) {
    return {
      start: () => {}
    };
  }

  audioEl.volume = 0.35;
  audioEl.loop = false;

  const START_OFFSET_SECONDS = 10;
  let isPlaying = false;
  let useSynthFallback = false;
  let audioCtx = null;
  let synthTimer = null;
  let masterGain = null;

  function seekToStartOffset() {
    try {
      if (Number.isFinite(audioEl.duration) && audioEl.duration > START_OFFSET_SECONDS) {
        audioEl.currentTime = START_OFFSET_SECONDS;
      } else if (!Number.isFinite(audioEl.duration)) {
        audioEl.currentTime = START_OFFSET_SECONDS;
      }
    } catch {
      // Algunos navegadores requieren esperar loadedmetadata antes de ajustar currentTime
    }
  }

  function updateUI(playing) {
    isPlaying = playing;
    toggleBtn.classList.toggle('is-playing', playing);
    toggleBtn.setAttribute('aria-pressed', String(playing));
    toggleBtn.setAttribute(
      'aria-label',
      playing ? 'Pausar música ambiental' : 'Reanudar música ambiental'
    );
    labelEl.textContent = playing ? 'Música' : 'Pausada';
  }

  // Acompañamiento ambiental suave (piano cálido / celesta) si no hay MP3 local
  function startAmbientSynth() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;

    try {
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.12;
        masterGain.connect(audioCtx.destination);
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      // Progresión cálida navideña en Fa mayor (F - C - Dm - Bb)
      const chords = [
        [349.23, 440.0, 523.25, 659.25],
        [261.63, 329.63, 392.0, 523.25],
        [293.66, 349.23, 440.0, 587.33],
        [233.08, 293.66, 349.23, 523.25]
      ];
      let step = 0;

      const playNote = (freq, delaySec, durationSec) => {
        if (!audioCtx || !masterGain || !isPlaying) return;
        const now = audioCtx.currentTime + delaySec;
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(0.28, now + 0.18);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

        osc.connect(noteGain);
        noteGain.connect(masterGain);

        osc.start(now);
        osc.stop(now + durationSec + 0.05);
      };

      const playNextArpeggio = () => {
        if (!isPlaying) return;
        const chord = chords[step % chords.length];
        chord.forEach((freq, idx) => {
          playNote(freq, idx * 0.55, 3.2);
        });
        step += 1;
      };

      updateUI(true);
      playNextArpeggio();
      if (synthTimer) clearInterval(synthTimer);
      synthTimer = setInterval(playNextArpeggio, 3600);
      return true;
    } catch {
      return false;
    }
  }

  function stopAmbientSynth() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  }

  async function start() {
    try {
      if (audioEl.readyState >= 1) {
        seekToStartOffset();
      } else {
        audioEl.addEventListener('loadedmetadata', seekToStartOffset, { once: true });
      }
      await audioEl.play();
      if (audioEl.currentTime < START_OFFSET_SECONDS) {
        seekToStartOffset();
      }
      useSynthFallback = false;
      updateUI(true);
    } catch {
      // Si el archivo MP3 aún no está presente o el navegador no pudo reproducirlo,
      // usamos el acompañamiento suave Web Audio para mantener la atmósfera.
      useSynthFallback = true;
      const started = startAmbientSynth();
      if (!started) {
        updateUI(false);
      }
    }
  }

  function toggle() {
    if (useSynthFallback) {
      if (isPlaying) {
        updateUI(false);
        stopAmbientSynth();
      } else {
        startAmbientSynth();
      }
      return;
    }

    if (audioEl.paused) {
      audioEl
        .play()
        .then(() => updateUI(true))
        .catch(() => updateUI(false));
    } else {
      audioEl.pause();
      updateUI(false);
    }
  }

  audioEl.addEventListener('ended', () => {
    seekToStartOffset();
    audioEl.play().catch(() => updateUI(false));
  });

  audioEl.addEventListener('error', () => {
    useSynthFallback = true;
  });

  toggleBtn.addEventListener('click', toggle);

  return { start };
}
