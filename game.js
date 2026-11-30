const get = (id) => document.getElementById(id);
const screens = ['write', 'play', 'end'];
const nickname = get('nickname');
const targets = [...document.querySelectorAll('.target')];
const synth = window.speechSynthesis;
const chants = [
  '打走你把是非口，講多十句都冇人受！',
  '搬弄是非當本事，轉個頭就畀人睇穿晒！',
  '以為自己好巴閉，原來得把口最響！',
  '你啲陰招咁老土，連橋底阿婆都話悶！',
  '扮晒無辜講大話，照一照鏡就穿煲！',
  '你啲是非一籮籮，倒落垃圾桶啱啱好！',
  '背脊講人咁叻，當面一句都講唔出！',
  '扮好人扮到咁肉酸，連張紙都頂你唔順！',
  '你啲小動作咁多，叻極咪又係得個嘈！',
  '你有你喺度演，我有我熄機走人！',
  '口甜舌滑扮老友，一轉身就露底喇！',
  '一日到黑玩挑撥，最後得返自己同自己嘈！',
  '講大話講到咁入戲，自己信晒都冇人陪你信！',
  '專喺暗角搞是非，一見光就冇戲唱！',
  '想搶功勞扮大佬，先睇吓有冇人肯跟你！',
  '你啲說話兜十個圈，行到尾都係廢話！',
  '成日想睇人出醜，最搶鏡嗰個咪就係你！',
  '你啲花臣收返埋，出嚟獻世真係多餘！',
  '你話自己冇份搞，點解句句都係你傳出嚟？',
  '口口聲聲為人好，最想著數嗰個係邊個？',
  '有料就攞料出嚟，冇料就收一收把聲！',
  '你嗰啲假好意，留返畀自己慢慢嘆！',
  '一味踩低人抬高自己，企幾高都遮唔住你個樣！',
  '你以為自己係主角，原來大家早就轉咗台！',
  '借人個名去吹水，講到尾得你自己尷尬！',
  '講完大話仲扮忙，你套戲真係唔值得睇第二次！',
  '你啲歪理一大堆，排晒隊去橋底吹風啦！',
  '冇人問你攞意見，你把口就識得自動開工！',
  '你最叻加鹽加醋，真相出嚟就即刻收聲！',
  '是非戲影到呢度，收工啦，唔使返場！',
  '屌，講咁撚多廢話，你自己聽唔聽得落去呀？',
  '扮到鬼咁撚正氣，轉個頭又喺度搞小動作！',
  '你啲是非多撚到成地都係，自己掃返乾淨啦！',
  '你啲陰招都幾撚離譜，仲好意思扮無辜？',
  '唔好再喺度鳩噏啦，有料就攞證據出嚟！',
  '你啲大話假撚到連張紙都兜唔住！',
  '成日扮撚晒大佬，原來得把口識開工！',
  '屌，呢齣爛戲我睇夠喇，收皮啦！',
  '你以為啲花臣好撚高明？一早畀人睇穿晒啦！',
  '收埋你嗰堆撚樣歪理啦，我冇興趣同你嘥時間！',
  '你啲陰招連標點符號都識，係你仲以為冇人識！',
  '你把口咁撚多料，點解一問證據就冇晒訊號？',
  '你套戲最精彩嗰幕，就係你以為自己演得好嗰幕！',
  '屌，講大話都唔夾口供，你對自己份工可唔可以認真啲？',
  '你唔係高深莫測，你係講咗成晚都冇重點呀！',
  '咁撚鍾意喺背後講，轉過身啦，收音清楚啲！',
  '做人做到連道歉都要加句但係，你把口真係冇得頂！',
  '你攞正義做招牌，入到間舖原來賣緊自己嘅著數！',
  '你咁撚鍾意攞彩，點解一到埋單就唔見影？',
  '想兜就兜少兩個圈啦，我睇你兜都嫌攰！'
];
let chantDeck = [];
let lastChant;

function drawChant() {
  if (!chantDeck.length) {
    chantDeck = [...chants];
    for (let i = chantDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chantDeck[i], chantDeck[j]] = [chantDeck[j], chantDeck[i]];
    }
    const end = chantDeck.length - 1;
    if (chantDeck[end] === lastChant) {
      [chantDeck[end], chantDeck[0]] = [chantDeck[0], chantDeck[end]];
    }
  }
  lastChant = chantDeck.pop();
  return lastChant;
}

let hits = 0;
let activeSpeech;
let pendingLine;
let sound = true;
let audio;

const voiceSelect = get('voice-select');

function localCantoneseVoices() {
  return synth?.getVoices().filter(({lang, localService}) =>
    localService && /^(yue(?:[-_]|$)|zh(?:[-_]Hant)?[-_]HK$)/i.test(lang)) ?? [];
}

function voiceKey(voice) {
  return voice.voiceURI || voice.name;
}

function voiceRank(voice) {
  const label = voice.name + ' ' + voice.voiceURI;
  const siri = /siri/i.test(label);
  const hongKong = /[-_]HK$/i.test(voice.lang);
  const voiceTwo = /(?:voice|聲音|siri)[ ._-]*2(?!\d)/i.test(label);
  if (siri && voiceTwo && hongKong) return 0;
  if (siri && voiceTwo) return 1;
  if (siri && hongKong) return 2;
  if (siri) return 3;
  return hongKong ? 4 : 5;
}

function cantoneseVoice() {
  const voices = localCantoneseVoices();
  return voices.find((voice) => voiceKey(voice) === voiceSelect.value)
    ?? voices.sort((a, b) => voiceRank(a) - voiceRank(b))[0];
}

function refreshVoices() {
  const selected = voiceSelect.value;
  for (const option of [...voiceSelect.options].slice(1)) option.remove();
  for (const voice of localCantoneseVoices()) {
    voiceSelect.add(new Option(voice.name, voiceKey(voice)));
  }
  if ([...voiceSelect.options].some((option) => option.value === selected)) {
    voiceSelect.value = selected;
  }
  updateVoiceStatus();
}

function updateVoiceStatus() {
  const voice = cantoneseVoice();
  get('voice-test').disabled = !sound || !voice;
  get('voice-status').textContent = voice
    ? '粵語聲線 · ' + voice.name
    : '未偵測到本機粵語聲線 · 有音效同字幕';
}

function stopSpeech() {
  activeSpeech = undefined;
  pendingLine = undefined;
  synth?.cancel();
}

function say(message, wait = false) {
  const voice = sound && cantoneseVoice();
  if (!voice) return;
  if (wait && activeSpeech) {
    pendingLine = message;
    return;
  }
  stopSpeech();
  const speech = new SpeechSynthesisUtterance(message);
  speech.voice = voice;
  speech.lang = voice.lang;
  speech.rate = 0.95;
  activeSpeech = speech;
  const advance = () => {
    if (activeSpeech !== speech) return;
    const next = pendingLine;
    activeSpeech = undefined;
    pendingLine = undefined;
    if (next) say(next);
  };
  speech.onend = advance;
  speech.onerror = advance;
  synth.speak(speech);
}

function knock() {
  if (!sound) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    audio ??= new Audio();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    const length = Math.floor(audio.sampleRate * 0.11);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const time = i / audio.sampleRate;
      const decay = Math.exp(-55 * time);
      samples[i] = ((Math.random() * 2 - 1) * 0.45 + Math.sin(2 * Math.PI * 130 * time) * 0.35) * decay;
    }
    const source = audio.createBufferSource();
    source.buffer = buffer;
    source.connect(audio.destination);
    source.start();
  } catch {
    // Visual feedback and captions remain available.
  }
}

function show(screen, focusId) {
  for (const id of screens) get(id).hidden = id !== screen;
  get(focusId).focus();
}

function nameForRound() {
  return nickname.value.trim() || '四方小人';
}

function restart() {
  stopSpeech();
  nickname.value = '';
  get('preview-name').textContent = nameForRound();
  get('paper-name').textContent = '';
  get('caption').textContent = '';
  get('confetti').replaceChildren();
  show('write', 'nickname');
}

nickname.addEventListener('input', () => {
  get('preview-name').textContent = nameForRound();
});

get('name-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = nameForRound();
  get('paper-name').textContent = name;
  get('caption').textContent = '寫好喇。今日要打嘅小人係 ' + name + '！';
  hits = 0;
  get('count').textContent = '已拍 0 下';
  show('play', 'play-title');
  say(get('caption').textContent);
});

function animate(element, name) {
  element.classList.remove(name);
  void element.offsetWidth;
  element.classList.add(name);
}

for (const target of targets) {
  target.addEventListener('click', () => {
    if (get('play').hidden) return;
    const shoe = get('shoe');
    shoe.style.left = getComputedStyle(target).left;
    shoe.style.top = getComputedStyle(target).top;
    animate(shoe, 'swing');
    animate(get('doll'), 'shake');
    knock();
    get('count').textContent = '已拍 ' + (++hits) + ' 下';
    const chant = drawChant();
    get('caption').textContent = chant;
    say(chant, true);
  });
}

get('finish').addEventListener('click', () => {
  const confetti = get('confetti');
  for (let i = 0; i < 22; i++) {
    const flake = document.createElement('i');
    flake.style.left = (i * 17 % 100) + '%';
    flake.style.animationDelay = (i % 7 * 0.12) + 's';
    confetti.append(flake);
  }
  get('paper-name').textContent = '';
  nickname.value = '';
  get('preview-name').textContent = nameForRound();
  get('caption').textContent = '';
  show('end', 'blessing');
  say('是非走，貴人到！');
});

get('sound').addEventListener('click', () => {
  sound = !sound;
  if (!sound) stopSpeech();
  get('sound').textContent = sound ? '聲音開' : '聲音關';
  get('sound').setAttribute('aria-pressed', String(sound));
  updateVoiceStatus();
});
get('again').addEventListener('click', restart);
get('back').addEventListener('click', restart);
voiceSelect.addEventListener('change', () => {
  stopSpeech();
  updateVoiceStatus();
});
get('voice-test').addEventListener('click', () => say('呢度係鵝頸橋，試吓呢把聲啱唔啱聽。'));
synth?.addEventListener('voiceschanged', refreshVoices);
refreshVoices();

if ('serviceWorker' in navigator && /https?:/.test(location.protocol)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.warn));
}
