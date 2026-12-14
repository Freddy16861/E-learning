/* Skin adapter for the legacy textbook. Keep all battle behavior in ultraman. */
(() => {
  'use strict';
  const KEY = 'englishBookNailongState.v1';
  const COMMON_KEY = 'englishBookLearningStats.v1';
  const stickers = [['👂','认真听'],['🎙️','勇敢读'],['📖','句子搭档'],['🍪','分享点心'],['🌼','快乐学习'],['🌟','乐园小明星']];
  const $ = id => document.getElementById(id);
  const localDay = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const normal = value => String(value || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const empty = () => ({version:1,energy:0,earned:0,stickers:0,day:localDay(),rewarded:[],sound:true,reduced:false,voice:true,voiceVolume:.6,bombSeen:false,identitySeen:false});
  let state = empty();
  let storageFailed = false;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && saved.version === 1) {
      for (const key of ['energy','earned','stickers']) if (Number.isFinite(saved[key])) state[key] = Math.max(0,Math.floor(saved[key]));
      state.energy = Math.min(100,state.energy); state.stickers = Math.min(6,state.stickers);
      state.sound = saved.sound !== false; state.reduced = saved.reduced === true;
      state.voice=saved.voice!==false; state.voiceVolume=Number.isFinite(saved.voiceVolume)?Math.max(0,Math.min(1,saved.voiceVolume)):.6;
      state.bombSeen=saved.bombSeen===true; state.identitySeen=saved.identitySeen===true;
      if (saved.day === state.day && Array.isArray(saved.rewarded)) state.rewarded = saved.rewarded.filter(x => typeof x === 'string').slice(-5000);
    }
    const common = JSON.parse(localStorage.getItem(COMMON_KEY) || 'null');
    if (common) for (const key of ['wordsLearned','sentencesLearned']) if (Number.isFinite(common[key])) stats[key] = Math.max(0,Math.floor(common[key]));
  } catch (_) { /* Corrupt / unavailable storage never blocks the textbook. */ }
  let busy = false, dragonActionTimer = null, interactionAt = 0, panelExpanded = false;
  let playback = null, recognition = null, recordingTimeout = null, audioBusy = false;
  let skinGeneration = 0;
  let albumOpener = null;
  const originals = {};
  const remember = name => originals[name] = window[name];
  ['applySkin','applyCompanion','setZeroAction','setZeroQuote','updateZeroInteraction','renderStats','updateSkillButtonsState','gainEnergyWithFlight','startSpeechRecording','stopSpeechRecording','evaluatePronunciation','renderPage','openMnemonicModal','closeMnemonicModal','playMnemonicAudio','speakFallback'].forEach(remember);
  const hero = () => currentSkinId === 'ultraman';
  const dragon = () => currentSkinId === 'nailong';
  function save() {
    try {
      localStorage.setItem(KEY,JSON.stringify(state));
      localStorage.setItem(COMMON_KEY,JSON.stringify({wordsLearned:stats.wordsLearned,sentencesLearned:stats.sentencesLearned}));
    } catch (_) { storageFailed = true; }
  }
  window.__nailongUnlockMax = () => {
    state.energy = 100;
    state.earned = Math.max(state.earned, 100);
    state.stickers = 6;
    state.bombSeen = true;
    save();
    if (typeof renderDragon === 'function') renderDragon();
  };
  window.__nailongResetState = () => {
    state = empty();
    save();
    if (typeof renderDragon === 'function') renderDragon();
  };
  function rollDay() { if (state.day !== localDay()) { state.day = localDay(); state.rewarded = []; } }
  function quote(text) { if ($('nailongQuote')) $('nailongQuote').textContent = text; }
  function sprite(action = 'idle',duration = 0) {
    const el = $('nailongSprite'); if (!el) return;
    clearTimeout(dragonActionTimer);
    const index = {idle:0,greet:1,drag:2,pet:3,feed:4,clap:5,celebrate:6}[action] ?? 0;
    el.style.backgroundPosition = `${(index%4)*100/3}% ${index<4?0:100}%`;
    el.dataset.action = action;
    if (duration) dragonActionTimer = setTimeout(() => { busy = false; sprite(); renderDragon(); },duration);
  }
  function sound(type) {
    if (window.CharacterAudio) { CharacterAudio.fx(type==='pet'?'belly':type==='happy'?'celebrate':type); return; }
    if (!state.sound || audioBusy || isRecording || (mnemonicAudioObj && !mnemonicAudioObj.paused) || window.speechSynthesis?.speaking) return;
    try {
      const ctx = getAudioContext(); if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(type === 'pet'?380:620,ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(type === 'pet'?180:850,ctx.currentTime+.16);
      gain.gain.setValueAtTime(.07,ctx.currentTime); gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.2);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime+.21);
    } catch (_) {}
  }
  function renderDragon() {
    if (!$('nailongPanel')) return;
    $('nailongFeed').disabled = busy; $('nailongParty').disabled = busy;
    $('nailongParty').textContent = state.energy === 100 ? '🎉 开心派对 · 已就绪' : '🎉 开心派对 · 100 点';
    $('nailongAlbumCount').textContent = `${state.stickers} / 6`;
    $('nailongPanelAlbum').textContent = `🌼 学习贴纸 ${state.stickers} / 6`;
    $('nailongEnergy').value = state.energy;
    $('nailongEnergyText').textContent = `点心能量 ${state.energy} / 100`;
    $('nailongSound').checked = state.sound; $('nailongReduced').checked = state.reduced;
    if($('nailongVoice')){ $('nailongVoice').checked=state.voice; $('nailongVoiceVolume').value=Math.round(state.voiceVolume*100); $('nailongVoiceValue').textContent=`${Math.round(state.voiceVolume*100)}%`; }
    $('bombloongActor')?.classList.toggle('joined',state.bombSeen);
    document.body.classList.toggle('nailong-reduced',dragon() && state.reduced);
    if (dragon()) {
      $('energyPercent').textContent = `${state.energy} / 100`;
      $('energyFill').style.width = `${state.energy}%`;
      $('stationRecordLabel').textContent = isRecording ? '正在聆听，请跟读…' : '点击开始跟读练习';
      $('rankBadge').textContent = ['🌱 初识伙伴','🌼 听读伙伴','📖 朗读搭档','🌟 乐园小明星'][stats.wordsLearned >= 20?3:stats.wordsLearned >=10?2:stats.wordsLearned>=5?1:0];
      $('nailongToggle').textContent = panelExpanded ? '收起奶龙 ×' : `奶龙 · ${state.energy} 点`;
      $('nailongPanel').dataset.expanded = String(panelExpanded);
      $('nailongToggle').setAttribute('aria-expanded',String(panelExpanded));
      $('nailongNote').textContent = storageFailed ? '浏览器暂时无法保存，当前进度仅保留到关闭页面。' : '听完新词赚点心，奶龙和你一起学。';
    }
    $('nailongStickerGrid').replaceChildren(...stickers.map(([icon,title],i) => {
      const item = document.createElement('div'); item.className = `nailong-sticker${i<state.stickers?'':' locked'}`;
      const symbol = document.createElement('span'); symbol.textContent = i<state.stickers?icon:'🔒';
      item.append(symbol,document.createTextNode(title)); return item;
    }));
    $('nailongAlbumStatus').textContent = state.stickers === 6 ? '六枚学习贴纸已集齐！继续听读，奶龙还会陪你庆祝。' : `已收集 ${state.stickers} 枚。每次满能量派对解锁下一枚贴纸。`;
  }
  function reward(kind,target,amount) {
    if (!dragon() || !normal(target)) return false;
    rollDay(); const key = `${kind}:${normal(target)}`;
    if (state.rewarded.includes(key)) { quote('这个目标今天已经收集过点心啦，我们可以继续练习！'); return false; }
    if (state.energy >= 100) { quote('点心能量满啦！先喂饼干或开派对，再继续收集吧。'); return false; }
    state.rewarded.push(key);
    const gained = Math.min(amount,100-state.energy); state.energy += gained; state.earned += gained;
    if (kind === 'word') stats.wordsLearned++;
    if (kind === 'sentence') stats.sentencesLearned++;
    save(); renderStats();
    quote(`${kind==='speech'?'谢谢你和我一起练习！':'听完啦，试着跟着读一次吧！'} 点心 +${gained} ⭐`);
    if (!busy) sprite(kind==='word'?'greet':'clap',800);
    return true;
  }
  function cleanEffects() { document.querySelectorAll('.nailong-cookie,.nailong-confetti').forEach(el=>el.remove()); }
  function spend(action) {
    if (!dragon() || busy) return;
    const cost = action === 'feed'?25:100;
    if (state.energy < cost) { quote(`还差 ${cost-state.energy} 点，再听几个新词就能${action==='feed'?'一起吃饼干':'开派对'}啦！`); return; }
    busy = true; state.energy -= cost;
    if (action === 'celebrate') state.stickers = Math.min(6,state.stickers+1);
    save(); renderStats(); cleanEffects();
    quote(action==='feed'?'咔嚓咔嚓～谢谢你的饼干，吃完我们继续学！':state.stickers===6?'六枚贴纸都集齐啦！谢谢你一直和我练习！':'今天又学会了一点，送你一枚新贴纸！');
    sprite(action,action==='feed'?2200:3000); sound(action==='feed'?'delivery':'celebrate');
    if(action==='feed')startSnack();else startParty();
    if (!state.reduced && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (action==='feed') { const el=document.createElement('span'); el.className='nailong-cookie'; $('nailongStage').append(el); el.addEventListener('animationend',()=>el.remove(),{once:true}); }
      else for(let i=0;i<12;i++){const el=document.createElement('span'); el.className='nailong-confetti'; el.textContent='✦'; el.style.setProperty('--x',`${5+i*8}%`); el.style.setProperty('--color',['#e4a831','#78a658','#ef986c'][i%3]); el.style.animationDelay=`${i*.04}s`; $('nailongStage').append(el); el.addEventListener('animationend',()=>el.remove(),{once:true});}
    }
  }
  function pet(area) {
    if (!dragon() || busy || Date.now()-interactionAt<900) return;
    interactionAt = Date.now(); sprite(area==='belly'?'pet':'greet',900);
    quote(area==='belly'?'老板，五盘牛肉丸，七盘牛肉片！':'你好呀，我准备好陪你学英语啦！'); sound('pet');
    speakVariant(area==='belly'?'pet':'greet',[],{cooldownKey:'nailong-touch'});
  }
  function cancelPlayback() {
    interruptDuo();
    if (playback) playback.cancelled = true;
    playback = null; audioBusy = false;
    if (currentAudioObj) { currentAudioObj.onended=null; currentAudioObj.onerror=null; currentAudioObj.onpause=null; currentAudioObj.pause(); }
    window.speechSynthesis?.cancel(); $('soundWave')?.classList.add('idle');
  }
  function resetRecordingUI() {
    isRecording = false; clearTimeout(recordingTimeout);
    $('stationRecordBtn')?.classList.remove('is-recording'); $('hudRecordBtn')?.classList.remove('recording'); $('soundWave')?.classList.add('idle');
    if ($('stationRecordLabel')) $('stationRecordLabel').textContent = hero()?'点击开始跟读打分':'点击开始跟读练习';
  }
  function cancelRecording() {
    clearTimeout(recordingTimer); clearTimeout(recordingTimeout);
    if (recognition) { recognition.cancelled=true; recognition.rec.onresult=null; recognition.rec.onend=null; recognition.rec.onerror=null; try {recognition.rec.abort();}catch(_){} recognition=null; }
    if (speechRecognizer) { speechRecognizer.onresult=null; speechRecognizer.onend=null; speechRecognizer.onerror=null; try {speechRecognizer.abort();}catch(_){} speechRecognizer=null; }
    resetRecordingUI();
  }
  function finishRecording(session) {
    if (recognition!==session || session.cancelled) return;
    recognition=null; resetRecordingUI();
    const valid = !session.error && normal(session.text) && session.skin===currentSkinId && session.generation===skinGeneration;
    $('scoreNumBadge').textContent = valid?'已完成跟读':'请再试一次';
    $('scoreTip').textContent = valid?'已听到你的跟读，继续练习新词吧！':session.error==='not-allowed'?'请允许麦克风访问，或继续听读课本。':'没有获取到有效语音，请重试或继续听读。';
    if (valid && dragon()) { reward('speech',session.target,10); duoLearn('speech',session.target); }
    else if (dragon()) { quote($('scoreTip').textContent); if(!session.error || session.error==='no-speech')speak(['nailong_retry'],{cooldownKey:'retry'}); }
    renderDragon();
  }

  let snackPending=false, choiceMode=null;
  const heardWords=new Set();
  function bombPose(action='idle') {
    const index={idle:0,peek:1,arms:2,cookie:3,feed:4,point:5,celebrate:6,drag:6,talk:7}[action] ?? 0;
    const el=$('bombloongSprite');if(!el)return;
    el.style.backgroundPosition=`${index%4*100/3}% ${index<4?0:100}%`;el.dataset.action=action;
  }
  function summonBomb(){state.bombSeen=true;save();$('bombloongActor')?.classList.add('joined');bombPose('peek');}
  function interruptDuo(){
    window.CharacterAudio?.stop();choiceMode=null;
    if($('duoChoices'))$('duoChoices').hidden=true;
    if($('duoStop'))$('duoStop').hidden=true;
    if($('nailongPanel'))$('nailongPanel').dataset.speaking='';
    bombPose();
  }
  function speak(ids,options={}){
    const accepted=CharacterAudio.play(ids,{...options,onDone:()=>{options.onDone?.();if(!choiceMode)$('duoStop').hidden=true;if(!busy)sprite();bombPose();}});
    if(accepted)$('duoStop').hidden=false;
    return accepted;
  }
  const voicePools={greet:['nailong_identity','nailong_greet_1','nailong_greet_2'],pet:['nailong_laugh','nailong_pet_1','nailong_pet_2'],thanks:['nailong_thanks','nailong_thanks_1','nailong_thanks_2'],yummy:['nailong_yummy','nailong_yummy_1','nailong_yummy_2'],read:['nailong_read','nailong_read_1','nailong_read_2'],party:['nailong_party','nailong_party_1','nailong_party_2'],lift:['nailong_lift','nailong_lift_1','nailong_lift_2'],five:['nailong_five','nailong_five_1','nailong_five_2']};
  const voiceTurns=new Map();
  function speakVariant(group,tail=[],options={}){
    const pool=voicePools[group],turn=voiceTurns.get(group)||0;
    // Only an accepted interaction advances the cycle; cooldown taps keep the next line.
    if(speak([pool[turn%pool.length],...tail],options))voiceTurns.set(group,turn+1);
  }
  function choose(mode){
    choiceMode=mode;$('duoChoices').hidden=false;
    $('duoChoicePrompt').textContent=mode==='snack'?'暴暴龙也想尝一点，你来决定：':'黄色奶龙和蓝色暴暴龙，点谁听原声回应？';
    $('duoChoiceA').textContent=mode==='snack'?'分享给他':'黄色奶龙';
    $('duoChoiceB').textContent=mode==='snack'?'先一起学':'蓝色暴暴龙';
  }
  function startSnack(){
    snackPending=false;summonBomb();choose('snack');bombPose('cookie');
    speakVariant('thanks',['bombloong_cookie'],{onDone:()=>CharacterAudio.fx('chew')});
  }
  function shareSnack(){
    snackPending=false;choiceMode=null;$('duoChoices').hidden=true;
    summonBomb();bombPose('feed');sprite('feed',2200);
    speakVariant('yummy',['bombloong_share'],{onDone:()=>CharacterAudio.fx('chew')});
  }
  function startParty(){
    snackPending=false;choiceMode=null;$('duoChoices').hidden=true;
    summonBomb();bombPose('celebrate');
    speakVariant('party',['bombloong_party'],{onDone:()=>{$('duoStop').hidden=true;bombPose();}});
  }
  function duoLearn(kind,target){
    if(snackPending){shareSnack();return;}
    if(kind==='speech'){
      summonBomb();speakVariant('read',['bombloong_read'],{automatic:true});return;
    }
    if(kind!=='word'||heardWords.has(normal(target)))return;
    heardWords.add(normal(target));
    if(heardWords.size%5===0){summonBomb();speakVariant('five',['bombloong_read'],{automatic:true});}
  }

  function installVoiceLibrary(){
    const dialog=document.createElement('dialog');dialog.id='duoVoiceLibrary';dialog.className='duo-voice-library';
    dialog.setAttribute('aria-labelledby','duoLibraryTitle');
    dialog.innerHTML=`<div class="duo-library-header"><div><h2 id="duoLibraryTitle">双龙原声馆</h2><p>35 条动画原声 · 可以直接听，不消耗点心</p></div><button type="button" id="duoLibraryClose" class="nailong-button secondary" aria-label="关闭原声馆">关闭</button></div>
      <div class="duo-library-toolbar"><label>角色 <select id="duoLibraryRole"><option value="all">全部 · 35 条</option><option value="nailong">奶龙 · 27 条</option><option value="bombloong">暴暴龙 · 8 条</option></select></label><button type="button" id="duoLibraryAll" class="nailong-button">顺序播放</button><button type="button" id="duoLibraryStop" class="nailong-button secondary">停止</button></div>
      <label class="duo-library-voice"><input type="checkbox" id="duoLibraryVoice">角色语音</label><p id="duoLibraryStatus" role="status" aria-live="polite">点一句试听，或顺序播放当前角色的全部原声。</p><div id="duoLibraryList" class="duo-library-list"></div>`;
    document.body.append(dialog);
    let playing=false;
    const clips=()=>CHARACTER_VOICES.filter(c=>$('duoLibraryRole').value==='all'||c.role===$('duoLibraryRole').value);
    const status=text=>{$('duoLibraryStatus').textContent=text;};
    const clear=()=>{playing=false;dialog.querySelectorAll('[aria-current]').forEach(el=>el.removeAttribute('aria-current'));};
    const play=items=>{
      if(!state.voice){status('角色语音已关闭，勾选上方“角色语音”即可试听。');return;}
      const accepted=CharacterAudio.play(items.map(c=>c.clipId),{
        onClip:clip=>{clear();playing=true;const row=$('duoLibraryList').querySelector(`[data-clip="${clip.clipId}"]`);row?.setAttribute('aria-current','true');row?.scrollIntoView({block:'nearest'});status(`正在播放 ${items.indexOf(clip)+1} / ${items.length}：${clip.subtitle}`);},
        onDone:()=>{clear();status('本轮试听结束。');}
      });
      if(!accepted)status('教材播放或跟读进行中，结束后再来试听。');
    };
    const render=()=>{
      const list=$('duoLibraryList');list.replaceChildren();
      clips().forEach((clip,index)=>{const button=document.createElement('button');button.type='button';button.className='duo-library-clip';button.dataset.clip=clip.clipId;button.textContent=`${index+1}. ${clip.role==='nailong'?'奶龙':'暴暴龙'} · ${clip.subtitle}`;button.addEventListener('click',()=>play([clip]));list.append(button);});
    };
    $('duoLibraryOpen').addEventListener('click',()=>{CharacterAudio.stop();render();$('duoLibraryVoice').checked=state.voice;status('点一句试听，或顺序播放当前角色的全部原声。');dialog.showModal();});
    $('duoLibraryClose').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{if(playing)CharacterAudio.stop();});
    $('duoLibraryAll').addEventListener('click',()=>play(clips()));
    $('duoLibraryStop').addEventListener('click',()=>{CharacterAudio.stop();status('已停止试听。');});
    $('duoLibraryRole').addEventListener('change',()=>{CharacterAudio.stop();render();status(`当前有 ${clips().length} 条原声，点一句即可试听。`);});
    $('duoLibraryVoice').addEventListener('change',e=>{$('nailongVoice').checked=e.target.checked;$('nailongVoice').dispatchEvent(new Event('change'));status(e.target.checked?'语音已开启，点一句试听吧。':'角色语音已关闭。');});
    document.addEventListener('character-audio-stop',()=>{if(playing)status('试听已停止。');clear();});
  }

  function installDuo(){
    CharacterAudio.configure({
      canPlay:()=>dragon()&&!audioBusy&&!isRecording&&!(mnemonicAudioObj&&!mnemonicAudioObj.paused)&&!window.speechSynthesis?.speaking&&!$('mnemonicModal')?.classList.contains('is-open'),
      enabled:()=>state.voice,volume:()=>state.voiceVolume,effects:()=>state.sound,
      present:clip=>{quote(`${clip.role==='nailong'?'奶龙':'暴暴龙'}：${clip.subtitle}`);$('nailongQuote').dataset.source=clip.kind;if(clip.role==='nailong') {if(!busy)sprite(clip.action);}else{summonBomb();bombPose(clip.action);}},
      speaking:clip=>{$('nailongPanel').dataset.speaking=clip.role;if(clip.role==='bombloong'&&!busy)bombPose('talk');},
      finish:()=>{if($('nailongPanel'))$('nailongPanel').dataset.speaking='';},
      failed:clip=>{quote(`${clip.role==='nailong'?'奶龙':'暴暴龙'}：${clip.subtitle}（声音暂不可用）`);}
    });
    $('bombloongCall').addEventListener('click',()=>{summonBomb();sound('peek');speak(['bombloong_intro'],{cooldownKey:'bomb-call'});});
    $('bombloongActor').addEventListener('click',()=>{if(bombDragMoved)return;summonBomb();bombPose('arms');speak(['bombloong_challenge'],{cooldownKey:'bomb-touch'});});
    $('duoIdentity').addEventListener('click',()=>{
      if(audioBusy||isRecording)return;snackPending=false;summonBomb();state.identitySeen=true;save();choose('identity');
      speak(['nailong_identity','bombloong_identity'],{cooldownKey:'identity'});
    });
    $('duoChoiceA').addEventListener('click',()=>{if(choiceMode==='snack')shareSnack();else if(choiceMode==='identity'){choiceMode=null;$('duoChoices').hidden=true;speak(['nailong_pride'],{cooldownKey:'identity-answer'});}});
    $('duoChoiceB').addEventListener('click',()=>{
      if(choiceMode==='snack'){snackPending=true;choiceMode=null;$('duoChoices').hidden=true;bombPose('point');speak(['nailong_listen','bombloong_study']);}
      else if(choiceMode==='identity'){choiceMode=null;$('duoChoices').hidden=true;speak(['bombloong_identity'],{cooldownKey:'identity-answer'});}
    });
    $('duoStop').addEventListener('click',()=>{snackPending=false;interruptDuo();busy=false;clearTimeout(dragonActionTimer);sprite();cleanEffects();renderDragon();quote('点心和贴纸已保留，我们继续学吧！');});
    $('nailongVoice').addEventListener('change',e=>{state.voice=e.target.checked;CharacterAudio.stop();save();});
    $('nailongVoiceVolume').addEventListener('input',e=>{state.voiceVolume=Number(e.target.value)/100;CharacterAudio.setVolume(state.voiceVolume);save();$('nailongVoiceValue').textContent=`${e.target.value}%`;});
    $('nailongSound').addEventListener('change',()=>{if(!state.sound)CharacterAudio.stopFx();});
  }

  SKINS.nailong = {
    name:'奶龙陪学乐园',background:'#fff9e8',showThreeScene:false,
    companion:{name:'奶龙陪学伙伴',alt:'奶龙',defaultQuote:'今天一起听几个新单词吧！',primaryLabel:'喂块饼干',secondaryLabel:'开心派对',actions:{stand:'assets/nailong/companion-atlas.png'}},
    ui:{doubleClickHint:'✌ 双击单词，听完整句子',energyCardTitle:'奶龙的点心小站',energyLabel:'点心能量',rankLabel:'我们的学习称号',scoreTitle:'🎙️ 奶龙跟读练习',scoreTip:'听完单词和句子，收集点心能量！',ranks:['🌱 初识伙伴','🌼 听读伙伴','📖 朗读搭档','🌟 乐园小明星']}
  };
  // Guard delayed legacy callbacks as well as direct user actions.
  ['damageMonster','checkFormEvolution','flashZeroTimer','triggerUltimateBeam','triggerCompanionAction','toggleZeroFlight','startZeroFlight','openCompanionPicker','openCardAlbum','dropRandomCard','setMonsterForLesson','tauntMonster','pingRadarScan','fireQuickActionRay','fireQuickMeleeSlash','triggerVictoryFlightLoop','checkMilestoneRewards','playSynthBeamCharge','playSynthBeamBlast','playSynthHit','playSynthSlash','playSynthVictory','playSynthScoreDing','playSynthTooFast','playSynthEnergyCollect'].forEach(name=>{
    const original=window[name]; if (typeof original==='function') window[name]=function(...args){if(hero())return original.apply(this,args);};
  });
  const originalData=getCompanionData;
  getCompanionData=function(id){if(hero())return originalData(id);return {id:currentSkinId,name:dragon()?'奶龙':'学习伙伴',shortName:'伙伴',img:'assets/nailong/companion-atlas.png',defaultQuote:'一起听读，勇敢练习！',action1:{name:'学习奖励',shortName:'学习奖励',icon:'⭐',badge:'认真学习'},action2:{name:'学习互动',shortName:'学习互动',icon:'🌼',badge:'开心互动'},quotes:{word:['听完后试着读一次吧！'],sentence:['一起练习完整句子吧！'],dock:'继续一起学英语吧！'}};};
  setZeroAction=function(action,duration){if(hero())return originals.setZeroAction(action,duration);if(dragon()&&!busy)sprite(action==='stand'?'idle':'clap',duration);};
  setZeroQuote=function(text){if(hero())return originals.setZeroQuote(text);if(dragon())quote(/赛罗|奥特|光能|射线|怪兽/.test(text||'')?'一起打开记忆小屋，听听这个词怎么记吧！':text||'今天一起听几个新词吧！');};
  applyCompanion=function(id){if(hero())return originals.applyCompanion(id);};
  updateSkillButtonsState=function(){if(hero())return originals.updateSkillButtonsState();};
  gainEnergyWithFlight=function(...args){if(hero())return originals.gainEnergyWithFlight(...args);};
  updateZeroInteraction=function(type,source){
    if(hero())return originals.updateZeroInteraction(type,source);
    if(dragon()){if(!busy)sprite('greet',650);quote('我和你一起听，听完就能收集点心啦！');return;}
    if(canEarnWordEnergy()){stats[type==='word'?'wordsLearned':'sentencesLearned']++;save();renderStats();}
  };
  renderStats=function(){originals.renderStats();save();if(!hero()){$('scoreNumBadge').textContent ||= '准备练习';}if(dragon())renderDragon();};
  applySkin=function(id,persist=true){
    const next=SKINS[id]?id:'ultraman'; const changed=next!==currentSkinId;
    if(changed){ $('duoVoiceLibrary')?.close();snackPending=false; if(isZeroCruising)stopZeroFlight(); cancelPlayback();cancelRecording();skinGeneration++;clearTimeout(dragonActionTimer);clearTimeout(actionTimer);busy=false;cleanEffects();closeAlbum();
      ['companionPickerModal','cardAlbumModal','cardDropModal','cardDetailModal','awakeningModal'].forEach(key=>{const el=$(key);if(el){el.style.display='none';el.classList.remove('is-open');}});
      if(actionTimer)clearTimeout(actionTimer);
    }
    originals.applySkin(next,persist);
    if(hero())originals.applyCompanion(currentCompanionId);
    if($('nailongPanel')){$('nailongPanel').hidden=!dragon();resetNailongPosition();}
    const hint=document.querySelector('.hint-strip span:nth-child(5)');if(hint)hint.textContent=hero()?'💡 长按单词 1.5s，开启赛罗助记魔法屋':'💡 长按单词 1.5s，开启单词记忆小屋';
    document.querySelector('.mnemonic-title').textContent=hero()?'赛罗单词记忆魔法屋':'单词记忆小屋';
    const replay=document.querySelector('[onclick="replayMnemonicAudio()"]');if(replay)replay.title='再听一次助记讲解';
    $('hudRecordBtn').title=hero()?'点击跟读打分':'点击跟读练习';
    const cardIcon=document.querySelector('#energyStationCard .card-icon');if(cardIcon)cardIcon.textContent=dragon()?'🍪':hero()?'⚡':'📖';
    if(!hero()){$('scoreNumBadge').textContent='准备练习';$('stationRecordLabel').textContent='点击开始跟读练习';$('scoreTip').textContent=dragon()?SKINS.nailong.ui.scoreTip:'选择单词或句子，跟着发音练习。';}
    document.querySelector('meta[name="theme-color"]').content=dragon()?'#fff9e8':hero()?'#060913':'#eef6ff';
    if(dragon()){renderDragon();if(changed){sprite('greet',1000);quote('今天一起听几个新单词吧！');}}
  };
  renderPage=function(idx){if(!window.BOOK_DATA?.pages[idx])return;snackPending=false;cancelPlayback();cancelRecording();clearTimeout(tapTimer);currentItem=null;lastTapTime=0;return originals.renderPage(idx);};
  function playText(audioId,text,rate=speechRate){
    cancelPlayback();if(isRecording)cancelRecording();
    const isTarget=currentItem && currentItem.audioId===audioId && normal(currentItem.cleanText||currentItem.text)===normal(text);
    const session={skin:currentSkinId,page:currentPageIndex,generation:skinGeneration,cancelled:false,finished:false,target:isTarget?(currentItem.cleanText||currentItem.text):text,type:isTarget?currentItem.type:null,started:false};
    playback=session;audioBusy=true;$('soundWave')?.classList.remove('idle');
    const finish=()=>{if(playback!==session||session.finished||session.cancelled)return;session.finished=true;audioBusy=false;playback=null;$('soundWave')?.classList.add('idle');
      if(session.skin==='nailong'&&dragon()&&session.generation===skinGeneration&&session.page===currentPageIndex&&session.started&&['word','sentence'].includes(session.type)){reward(session.type,session.target,session.type==='word'?2:5);duoLearn(session.type,session.target);}
      setTimeout(()=>{if(!playback)clearAllHighlights();},300);
    };
    const fail=()=>{if(playback!==session)return;session.cancelled=true;playback=null;audioBusy=false;$('soundWave')?.classList.add('idle');if(dragon())quote('音频暂时无法播放，请重试；点心能量没有变化。');};
    let usedFallback=false;
    const fallback=()=>{if(playback!==session||session.cancelled||usedFallback)return;usedFallback=true;
      if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined'){fail();return;}
      const speech=new SpeechSynthesisUtterance(text);speech.lang=currentVoiceKey==='jenny'?'en-US':'en-GB';speech.rate=rate;
      speech.onstart=()=>{session.started=true;};speech.onend=finish;speech.onerror=fail;window.speechSynthesis.speak(speech);
    };
    const audio=new Audio(`audio/${currentVoiceKey}/${audioId}.mp3`);currentAudioObj=audio;audio.playbackRate=rate;
    audio.onplaying=()=>{if(playback===session)session.started=true;};audio.onended=finish;audio.onerror=fallback;
    audio.onpause=()=>{if(!audio.ended&&playback===session&&!usedFallback)fail();};
    audio.play().catch(fallback);
  }
  playAudioClip=function(id,text){playText(id,text);};
  playSlowCurrent=function(){if(currentItem)playText(currentItem.audioId,currentItem.cleanText||currentItem.text,.72);};
  startSpeechRecording=function(){
    interruptDuo();
    if(hero())return originals.startSpeechRecording();if(isRecording)return;
    if(!currentItem){$('scoreTip').textContent='先点一个单词或句子，再开始跟读吧。';if(dragon())quote($('scoreTip').textContent);return;}
    const API=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!API){$('scoreNumBadge').textContent='听读模式';$('scoreTip').textContent='当前浏览器不支持语音识别，可以继续听读，或在支持的浏览器中练习。';if(dragon())quote($('scoreTip').textContent);return;}
    cancelPlayback();if(mnemonicAudioObj)mnemonicAudioObj.pause();
    const rec=new API();const session={rec,skin:currentSkinId,generation:skinGeneration,target:currentItem.cleanText||currentItem.text,text:'',error:null,cancelled:false};recognition=session;
    rec.lang=currentVoiceKey==='jenny'?'en-US':'en-GB';rec.interimResults=false;rec.continuous=false;
    rec.onresult=e=>{if(recognition!==session)return;for(let i=e.resultIndex||0;i<e.results.length;i++)if(e.results[i].isFinal!==false)session.text+=` ${e.results[i][0].transcript}`;};
    rec.onerror=e=>{session.error=e.error||'recognition-error';finishRecording(session);};rec.onend=()=>finishRecording(session);
    isRecording=true;$('stationRecordBtn').classList.add('is-recording');$('hudRecordBtn').classList.add('recording');$('soundWave').classList.remove('idle');$('stationRecordLabel').textContent='正在聆听，请跟读…';
    try{rec.start();recordingTimeout=setTimeout(()=>{if(recognition===session){try{rec.stop();}catch(_){session.error='timeout';finishRecording(session);}}},8000);}catch(_){session.error='not-allowed';finishRecording(session);}
  };
  stopSpeechRecording=function(...args){if(hero())return originals.stopSpeechRecording(...args);if(recognition){try{recognition.rec.stop();}catch(_){recognition.error='stopped';finishRecording(recognition);}}else resetRecordingUI();};
  evaluatePronunciation=function(...args){if(hero())return originals.evaluatePronunciation(...args);};
  openMnemonicModal=function(word){cancelPlayback();cancelRecording();originals.openMnemonicModal(word);if(!hero())setZeroQuote('一起看看单词的音节、释义和记忆方法吧！');};
  playMnemonicAudio=function(src,word,detail){interruptDuo();if(hero())return originals.playMnemonicAudio(src,word,detail);if(mnemonicAudioObj){mnemonicAudioObj.pause();mnemonicAudioObj=null;}return speakMnemonicExplanation(detail);};
  function closeAlbum(){if($('nailongStickers'))$('nailongStickers').hidden=true;if(albumOpener){albumOpener.focus();albumOpener=null;}}
  function mount(){
    const option=document.createElement('button');option.type='button';option.className='skin-option';option.dataset.skinOption='nailong';option.setAttribute('role','menuitem');option.setAttribute('aria-pressed','false');
    option.innerHTML='<span class="skin-option-preview nailong">🍪</span><span class="skin-option-copy"><span class="skin-option-name">奶龙陪学乐园</span><span class="skin-option-description">暖萌乐园 · 奶龙陪你读英语</span></span><span class="skin-option-check">✓</span>';option.addEventListener('click',()=>selectSkin('nailong'));$('skinMenu').append(option);
    const ui=document.createElement('div');ui.innerHTML=`
      <div class="nailong-scene nailong-only" aria-hidden="true"><div class="nailong-flowers"><span>🌼 🌱</span><span>🌱 🌼</span></div></div>
      <button id="nailongToggle" class="nailong-toggle nailong-only" type="button" aria-expanded="false" aria-controls="nailongPanel">奶龙 · 0 点</button>
      <section id="nailongPanel" class="nailong-panel nailong-only" aria-label="奶龙陪学互动" data-expanded="false">
        <div class="nailong-heading"><strong>奶龙陪学伙伴</strong><span class="nailong-tag">一起学，一起玩</span></div>
        <p id="nailongQuote" class="nailong-bubble" role="status" aria-live="polite">今天一起听几个新单词吧！</p>
        <div id="nailongStage" class="nailong-stage"><div id="nailongActor" class="nailong-actor"><div id="nailongSprite" class="nailong-sprite" role="img" aria-label="黄色奶龙陪学伙伴"></div><button class="nailong-hit head" type="button" aria-label="摸摸奶龙的头"></button><button class="nailong-hit belly" type="button" aria-label="摸摸奶龙的肚子"></button></div><button id="bombloongActor" class="bombloong-actor" type="button" aria-label="与暴暴龙互动"><span id="bombloongSprite" class="bombloong-sprite" aria-hidden="true"></span><span class="bombloong-name">暴暴龙</span></button></div>
        <div class="nailong-actions"><button id="nailongFeed" class="nailong-button" type="button">🍪 喂块饼干<span class="nailong-cost">25 点心能量</span></button><button id="nailongParty" class="nailong-button secondary" type="button">🎉 开心派对 · 100 点</button></div>
        <div class="duo-tools"><button id="bombloongCall" class="nailong-button secondary" type="button">叫暴暴龙</button><button id="duoIdentity" class="nailong-button secondary" type="button">听双龙回应</button></div>
        <div id="duoChoices" class="duo-choices" hidden aria-label="双龙剧情选择"><span id="duoChoicePrompt"></span><div><button id="duoChoiceA" class="nailong-button" type="button"></button><button id="duoChoiceB" class="nailong-button secondary" type="button"></button></div></div>
        <button id="duoStop" class="nailong-reset duo-stop" type="button" hidden>结束互动 · 继续学习</button>
        <div class="nailong-mini-progress"><span id="nailongEnergyText">点心能量 0 / 100</span><progress id="nailongEnergy" value="0" max="100" aria-label="奶龙点心能量"></progress><button id="nailongPanelAlbum" class="nailong-reset" type="button">🌼 学习贴纸 0 / 6</button></div>
        <div class="nailong-settings"><label><input id="nailongSound" type="checkbox" checked>互动音效</label><label><input id="nailongReduced" type="checkbox">减少动态</label><button id="nailongReset" class="nailong-reset" type="button">归位</button></div>
        <details class="duo-voice-settings"><summary>角色声音设置</summary><label><input id="nailongVoice" type="checkbox" checked>角色语音</label><label class="duo-volume" for="nailongVoiceVolume">角色音量 <output id="nailongVoiceValue">60%</output><input id="nailongVoiceVolume" type="range" min="0" max="100" value="60"></label><p>奶龙和暴暴龙：动画原声短句</p><button id="duoLibraryOpen" class="nailong-reset duo-library-open" type="button">浏览原声 · 35 条 ›</button></details>
        <p id="nailongNote" class="nailong-learning-note">摸头、摸肚子、拖动各有回应；同类互动语音间隔 8 秒。听完新词还能赚点心。</p>
      </section>
      <div id="nailongStickers" class="nailong-stickers" hidden><section class="nailong-album" role="dialog" aria-modal="true" aria-labelledby="nailongAlbumTitle"><h2 id="nailongAlbumTitle">奶龙学习贴纸册</h2><p id="nailongAlbumStatus"></p><div id="nailongStickerGrid" class="nailong-sticker-grid"></div><button id="nailongAlbumClose" class="nailong-button" type="button">继续一起学</button></section></div>`;
    document.body.append(ui);
    const album=document.createElement('button');album.id='nailongAlbumBtn';album.type='button';album.className='nailong-button nailong-album-entry nailong-only';album.innerHTML='🌼 学习贴纸册 <span id="nailongAlbumCount">0 / 6</span>';$('energyCardBody').append(album);
    $('nailongFeed').addEventListener('click',()=>spend('feed'));$('nailongParty').addEventListener('click',()=>spend('celebrate'));
    $('nailongStage').querySelector('.head').addEventListener('click',()=>{if(!dragMoved)pet('head');});$('nailongStage').querySelector('.belly').addEventListener('click',()=>{if(!dragMoved)pet('belly');});
    $('nailongSound').addEventListener('change',e=>{state.sound=e.target.checked;save();});$('nailongReduced').addEventListener('change',e=>{state.reduced=e.target.checked;cleanEffects();save();renderDragon();});
    $('nailongReset').addEventListener('click',()=>{resetNailongPosition();if(!busy)sprite();});
    $('nailongToggle').addEventListener('click',()=>{panelExpanded=!panelExpanded;renderDragon();});
    const openAlbum=()=>{albumOpener=document.activeElement;$('nailongStickers').hidden=false;renderDragon();$('nailongAlbumClose').focus();};
    album.addEventListener('click',openAlbum);$('nailongPanelAlbum').addEventListener('click',openAlbum);
    $('nailongAlbumClose').addEventListener('click',closeAlbum);$('nailongStickers').addEventListener('click',e=>{if(e.target===$('nailongStickers'))closeAlbum();});
    document.addEventListener('keydown',e=>{if(!$('nailongStickers').hidden){if(e.key==='Escape'){e.preventDefault();closeAlbum();}if(e.key==='Tab'){e.preventDefault();$('nailongAlbumClose').focus();}}});
    const art=new Image();art.onerror=()=>{if(!$('nailongFallback')){const fallback=document.createElement('span');fallback.id='nailongFallback';fallback.className='nailong-fallback';fallback.textContent='🐲';fallback.setAttribute('aria-label','奶龙素材暂时无法显示');$('nailongActor').append(fallback);}};art.src='assets/nailong/companion-atlas.png';
    installDuo();installVoiceLibrary();installDrag();applySkin(getSavedSkin(),false);renderDragon();
  }
  let pos={x:0,y:0},drag=null,dragMoved=false,bombDrag=null,bombDragMoved=false;
  function resetNailongPosition(){
    pos={x:0,y:0};drag=null;dragMoved=false;
    $('nailongActor')?.removeAttribute('style');
    bombDrag=null;bombDragMoved=false;$('bombloongActor')?.removeAttribute('style');
    $('bombloongActor')?.classList.remove('is-dragging','is-landing');
  }
  function installDrag(){
    // Move only Nailong and its hit targets; Bombloong stays on the shared stage.
    const actor=$('nailongActor');
    actor.addEventListener('pointerdown',e=>{
      dragMoved=false;
      if(e.button!==0||matchMedia('(max-width:1050px)').matches||busy||!dragon())return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,px:pos.x,py:pos.y,rect:actor.getBoundingClientRect()};
    });
    window.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!dragMoved&&Math.hypot(dx,dy)<7)return;
      dragMoved=true;sprite('drag');
      if(actor.style.position!=='fixed'){
        actor.style.position='fixed';actor.style.left=`${drag.rect.left}px`;actor.style.top=`${drag.rect.top}px`;actor.style.bottom='auto';
      }
      const baseX=drag.rect.left-drag.px,baseY=drag.rect.top-drag.py;
      pos.x=Math.max(12-baseX,Math.min(innerWidth-drag.rect.width-12-baseX,drag.px+dx));
      pos.y=Math.max(110-baseY,Math.min(innerHeight-drag.rect.height-160-baseY,drag.py+dy));
      actor.style.transform=`translate(${pos.x}px,${pos.y}px)`;e.preventDefault();
    });
    const end=()=>{if(!drag)return;drag=null;if(dragMoved){sprite('pet',650);speakVariant('lift',[],{cooldownKey:'drag'});}setTimeout(()=>{dragMoved=false;},0);};
    window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
    const bomb=$('bombloongActor');
    bomb.addEventListener('pointerdown',e=>{
      bombDragMoved=false;
      if(e.button!==0||matchMedia('(max-width:1050px)').matches||busy||!dragon())return;
      bombDrag={id:e.pointerId,x:e.clientX,y:e.clientY,rect:bomb.getBoundingClientRect()};
    });
    window.addEventListener('pointermove',e=>{
      if(!bombDrag||bombDrag.id!==e.pointerId)return;
      const dx=e.clientX-bombDrag.x,dy=e.clientY-bombDrag.y;
      if(!bombDragMoved&&Math.hypot(dx,dy)<7)return;
      const started=!bombDragMoved;
      bombDragMoved=true;
      if(bomb.style.position!=='fixed'){
        summonBomb();bomb.style.position='fixed';bomb.style.right='auto';bomb.style.bottom='auto';bomb.style.transform='none';
      }
      if(started){bomb.classList.remove('is-landing');bomb.classList.add('is-dragging');bombPose('drag');}
      bomb.style.left=`${Math.max(12,Math.min(innerWidth-bombDrag.rect.width-12,bombDrag.rect.left+dx))}px`;
      bomb.style.top=`${Math.max(110,Math.min(innerHeight-bombDrag.rect.height-160,bombDrag.rect.top+dy))}px`;
      e.preventDefault();
    });
    const endBomb=()=>{
      if(!bombDrag)return;bombDrag=null;
      if(bombDragMoved){bomb.classList.remove('is-dragging');bomb.classList.add('is-landing');bombPose('arms');}
      // Suppress the click generated by pointerup after a drag; ordinary taps still respond.
      setTimeout(()=>{bombDragMoved=false;},0);
    };
    $('bombloongSprite').addEventListener('animationend',e=>{if(e.animationName==='bombloong-land')bomb.classList.remove('is-landing');});
    window.addEventListener('pointerup',endBomb);window.addEventListener('pointercancel',endBomb);
    window.addEventListener('resize',resetNailongPosition);
  }
  window.addEventListener('DOMContentLoaded',mount);
  // Every mutation is saved synchronously; don't overwrite newer tab data on unload.
  window.addEventListener('pagehide',()=>{cancelPlayback();cancelRecording();});
})();
