'use strict';
/* Audio continuo entre páginas. El control silencia SOLO el jazz.
   Volúmenes: jazz .12; jazz durante efectos .02; glitch 1; página .85; disco .75. */
(() => {
  const button = document.getElementById('music-toggle');
  const station = document.querySelector('.audio-station');
  const label = document.getElementById('audio-label');
  const caption = document.getElementById('audio-caption');
  const status = document.getElementById('audio-status');
  const tracks = {
    music: document.getElementById('audio-jazz'),
    intro: document.getElementById('audio-glitch'),
    page: document.getElementById('audio-page'),
    reel: document.getElementById('audio-reel')
  };
  const levels = {intro:1, page:.85, reel:.75};
  let context = null, musicGain = null;
  let started = false, introDone = false, musicBlocked = false;
  let currentEffect = '', queuedEffect = '', lastEffectAt = -1000;
  let musicMuted = false, failed = false;
  // Cada visita empieza con la música habilitada; el botón solo la silencia.
  const en = () => document.documentElement.lang === 'en';
  const text = (es, english) => en() ? english : es;

  function updateControl() {
    label.textContent = failed
      ? text('Reintentar audio','Retry audio')
      : musicBlocked ? text('Reanudar jazz','Resume jazz')
      : musicMuted ? text('Escuchar jazz','Play jazz') : text('Silenciar jazz','Mute jazz');
    caption.textContent = !started ? text('inicio automático · glitch + jazz','autoplay · glitch + jazz')
      : !introDone ? text('glitch · bienvenida','glitch · welcome')
      : musicMuted ? text('efectos activos','sound effects on') : 'bossa nova · HitsLab';
    button.setAttribute('aria-pressed',String(!musicMuted && !musicBlocked));
    button.setAttribute('aria-label',label.textContent);
    button.title = text('Silencia solo la música de fondo; los efectos siguen activos.','Mutes background music only; sound effects stay on.');
    station.classList.toggle('music-playing',started && introDone && !musicMuted && !musicBlocked);
    station.dataset.phase = !started ? (failed?'retry':'waiting') : introDone ? 'jazz' : 'glitch';
    station.dataset.musicMuted = String(musicMuted);
  }

  function buildMixer() {
    // HTMLAudio ofrece un respaldo para abrir index.html directamente en desktop.
    // En HTTP/HTTPS, GainNode controla también el volumen en iOS.
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass || location.protocol === 'file:') {
      for (const [key,level] of Object.entries(levels)) tracks[key].volume = level;
      return;
    }
    context = new AudioContextClass();
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -3;
    limiter.knee.value = 3;
    limiter.ratio.value = 12;
    limiter.attack.value = .003;
    limiter.release.value = .12;
    limiter.connect(context.destination);
    for (const [key,element] of Object.entries(tracks)) {
      const gain = context.createGain();
      gain.gain.value = key === 'music' ? 0 : levels[key];
      context.createMediaElementSource(element).connect(gain);
      gain.connect(limiter);
      if (key === 'music') musicGain = gain;
    }
  }

  function balanceMusic(fade=.12) {
    const level = !started || !introDone || musicMuted || musicBlocked ? 0 : currentEffect ? .02 : .12;
    if (musicGain) {
      const gain = musicGain.gain, now = context.currentTime;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(gain.value,now);
      gain.linearRampToValueAtTime(level,now+fade);
    } else tracks.music.volume = level;
    station.dataset.musicLevel = String(level);
  }

  function audioFailure(error) {
    started = false;
    introDone = false;
    musicBlocked = false;
    failed = error?.name !== 'NotAllowedError';
    for (const element of Object.values(tracks)) element.pause();
    balanceMusic(0);
    status.textContent = failed
      ? text('No se pudo iniciar el audio. Pulsa Reintentar audio.','Audio could not start. Press Retry audio.')
      : text('Música habilitada. El navegador espera tu primer clic o toque para reproducirla.','Music enabled. Your browser is waiting for your first click or tap to play it.');
    updateControl();
  }

  function startAudio(fromGesture=false) {
    if (started) return;
    try {
      if (!context && !musicGain) buildMixer();
      if (context && context.state !== 'running') {
        const resumed = context.resume();
        if (!fromGesture) {
          // Algunos navegadores dejan esta promesa pendiente hasta un gesto.
          // No se avanza el glitch en un contexto suspendido (sería inaudible).
          resumed.then(() => { if (context.state === 'running') beginPlayback(); }).catch(() => {});
          return;
        }
        void resumed.catch(audioFailure);
      }
      beginPlayback();
    } catch (error) { audioFailure(error); }
  }

  function beginPlayback() {
    if (started) return;
    try {
      started = true;
      failed = false;
      introDone = false;
      musicBlocked = false;
      currentEffect = '';
      balanceMusic(0);
      // Se desbloquean ambos medios dentro del gesto del usuario. El jazz
      // permanece a ganancia cero y vuelve a 0:00 al terminar el glitch.
      tracks.music.play().catch(() => {
        musicBlocked = true;
        balanceMusic(0);
        if (introDone) updateControl();
      });
      tracks.intro.currentTime = 0;
      tracks.intro.play().catch(audioFailure);
      updateControl();
      status.textContent = text('Bienvenida sonora. El jazz comenzará después del glitch.','Welcome sound. Jazz will begin after the glitch.');
    } catch (error) { audioFailure(error); }
  }

  function finishIntro() {
    if (!started || introDone) return;
    introDone = true;
    try { tracks.music.currentTime = 0; } catch {}
    balanceMusic(.65);
    updateControl();
    status.textContent = musicMuted ? text('Jazz silenciado; efectos activos.','Jazz muted; sound effects on.')
      : musicBlocked ? text('Pulsa Reanudar jazz para escuchar la música.','Press Resume jazz to hear the music.')
      : text('Jazz de fondo activo.','Background jazz is playing.');
    if (queuedEffect) { const effect = queuedEffect; queuedEffect = ''; playEffect(effect); }
  }

  function finishEffect(kind) {
    if (currentEffect !== kind) return;
    currentEffect = '';
    station.classList.remove('effect-playing');
    balanceMusic(.35);
  }

  function playEffect(kind) {
    if (!started) startAudio();
    if (!started) return;
    if (!introDone) { queuedEffect = kind; return; }
    const now = performance.now();
    if (now-lastEffectAt < 110) return;
    lastEffectAt = now;
    for (const key of ['page','reel']) {
      tracks[key].pause();
      try { tracks[key].currentTime = 0; } catch {}
    }
    currentEffect = kind;
    station.dataset.lastEffect = kind;
    station.classList.add('effect-playing');
    balanceMusic(.03);
    if (context?.state === 'suspended') void context.resume().catch(() => {});
    tracks[kind].play().catch(() => finishEffect(kind));
  }

  tracks.intro.addEventListener('ended',finishIntro);
  tracks.intro.addEventListener('error',() => { if (started) audioFailure(); });
  for (const key of ['page','reel']) {
    tracks[key].addEventListener('ended',() => finishEffect(key));
    tracks[key].addEventListener('error',() => finishEffect(key));
  }
  tracks.music.addEventListener('error',() => {
    if (!started) return;
    musicBlocked = true;
    balanceMusic();
    updateControl();
    status.textContent = text('No se pudo cargar el jazz. Los efectos siguen activos.','Jazz could not load. Sound effects are still on.');
  });

  button.addEventListener('click',() => {
    if (failed) { startAudio(true); return; }
    if (musicBlocked) {
      if (context?.state === 'suspended') void context.resume().catch(() => {});
      tracks.music.play().then(() => {
        musicBlocked = false;
        musicMuted = false;
        balanceMusic(.35);
        updateControl();
      }).catch(() => { status.textContent = text('No se pudo reproducir el jazz. Puedes volver a intentarlo.','Jazz could not play. You can try again.'); });
      return;
    }
    musicMuted = !musicMuted;
    if (!started) startAudio(true);
    balanceMusic(.1);
    updateControl();
    status.textContent = musicMuted ? text('Jazz silenciado; efectos activos.','Jazz muted; sound effects on.')
      : text('Jazz activado; efectos activos.','Jazz enabled; sound effects on.');
  });

  // Un gesto real desbloquea la bienvenida sin una pantalla adicional.
  document.addEventListener('click',event => {
    if (event.isTrusted && !event.target.closest('#music-toggle')) startAudio(true);
  },{capture:true});
  function firstKey(event) {
    if (event.isTrusted && ['Enter',' '].includes(event.key) && !event.target.closest('#music-toggle')) {
      startAudio(true);
      document.removeEventListener('keydown',firstKey,true);
    }
  }
  document.addEventListener('keydown',firstKey,true);
  document.addEventListener('click',event => {
    if (event.target.closest('[data-lang]')) updateControl();
    const tab = event.target.closest('#navigation a[href^="#"]');
    if (tab && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey
      && tab.getAttribute('href') !== (location.hash || '#inicio')) playEffect('page');
  });
  document.addEventListener('portfolio:reel-turn',() => playEffect('reel'));
  updateControl();
  startAudio();
})();
