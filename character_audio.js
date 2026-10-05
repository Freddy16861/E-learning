/* One cancellable character channel; textbook and microphone own priority. */
(() => {
  'use strict';
  let config = {}, active = null, effect = null, generation = 0, timer = null;
  let unlocked = false, lastAuto = 0;
  const cooldowns = new Map();
  document.addEventListener('pointerdown', () => { unlocked = true; }, {capture:true});
  document.addEventListener('keydown', () => { unlocked = true; }, {capture:true});
  const allowed = () => config.canPlay?.() === true;
  function stop(preserveEffect = false) {
    generation++; clearTimeout(timer);
    document.dispatchEvent(new Event("character-audio-stop"));
    if (active) { active.onended = active.onerror = active.onplaying = null; active.pause(); active = null; }
    if (effect && !preserveEffect) { effect.pause(); effect = null; }
    config.finish?.();
  }
  function play(ids, options = {}) {
    if (!allowed()) return false;
    const now = Date.now();
    if (options.automatic && (active || !unlocked || now-lastAuto < 20000)) return false;
    const key = options.cooldownKey;
    if (key && now-(cooldowns.get(key)||0) < (options.cooldown ?? 8000)) return false;
    if (key) cooldowns.set(key,now);
    if (options.automatic) lastAuto = now;
    stop(!config.enabled?.()); const token = generation;
    const clips = ids.map(id => window.CHARACTER_VOICES?.find(c => c.clipId === id)).filter(Boolean);
    let index = 0;
    const next = () => {
      if (token !== generation || !allowed()) return;
      clearTimeout(timer); active = null; config.finish?.();
      const clip = clips[index++];
      if (!clip) { options.onDone?.(); return; }
      options.onClip?.(clip);
      config.present?.(clip);
      if (!config.enabled?.() || !unlocked || clip.status !== 'ready') { timer = setTimeout(next,750); return; }
      const audio = new Audio(clip.src); active = audio;
      audio.volume = Math.max(0,Math.min(1,config.volume?.() ?? .6));
      let finished = false;
      const advance = () => { if (finished || token !== generation) return; finished = true; audio.onended=audio.onerror=audio.onplaying=null; audio.pause(); next(); };
      audio.onplaying = () => { if (token === generation) config.speaking?.(clip); };
      audio.onended = advance;
      audio.onerror = () => { clearTimeout(timer); config.failed?.(clip); timer = setTimeout(advance,300); };
      // Watchdog also clears a stalled/missing file, without leaking a stale story.
      timer = setTimeout(advance,Math.min(6500,(clip.duration || 3)*1000+1200));
      audio.play().catch(() => { if(token===generation){clearTimeout(timer);config.failed?.(clip);timer=setTimeout(advance,300);} });
    };
    next(); return true;
  }
  function fx(name) {
    if (!allowed() || active || !unlocked || !config.effects?.()) return;
    effect?.pause(); effect = new Audio(`audio/nailong/${name}-fx.wav`); effect.volume=.35;
    const audio=effect;audio.onended=()=>{if(effect===audio)effect=null;};audio.play().catch(()=>{if(effect===audio)effect=null;});
  }
  window.CharacterAudio = {configure(value){config=value;},play,stop,fx,stopFx(){effect?.pause();effect=null;},get active(){return active;},setVolume(value){if(active)active.volume=value;}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  window.addEventListener('pagehide',stop);
})();
