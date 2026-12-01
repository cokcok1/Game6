const get = (id) => document.getElementById(id);
const screens = ['write', 'play', 'end'];
const nickname = get('nickname');
const targets = [...document.querySelectorAll('.target')];
const synth = window.speechSynthesis;
const chants = [
  "打你呢個仆街衰小人，打爆你個頭殼，諗嘢都錯晒！",
  "打你對眼打到盲，睇唔到任何好運，永遠黑燈瞎火！",
  "打殘你雙手，手指爛晒，攞錢都攞唔穩，一世窮到貼地！",
  "打你對腳打到跛，行路都仆街，出門就跌倒入坑！",
  "打爆你個賤口，講嘢冇人信，成日講大話被人拆穿！",
  "打你個衰心腸，日日心驚膽顫，夜晚發惡夢驚醒！",
  "打落你個背脊，腰痛到行唔郁，成日被人踩到落地！",
  "打你呢條死蛇，永遠爬唔起身，被人當死狗睇！",
  "打爆你個肚，食嘢噎親瀉到甩褲，成日屙到虛脫！",
  "打你個爛命，衰運當頭，買馬輸到脫褲，投資血本無歸！",
  "打你對耳打聾，聽唔到好消息，成日聽人鬧你仆街！",
  "打你個鼻打扁，成日塞到透唔到氣，氣都唔順！",
  "打你呢個賤格，人人憎你避你，朋友走晒連家人都嫌！",
  "打落你個肝，痛到瞓唔著，成日唔舒服到想死！",
  "打爆你對手掌，寫字都錯，簽單都簽錯，成日被人追數！",
  "打你個衰運，桃花絕種，成日遇衰仔衰女，一世單身！",
  "打你對腳趾打到腫，行路痛到喊，連拖鞋都著唔穩！",
  "打你個賤骨，一世唔掂，做咩都失敗，永遠被人踩低！",
  "打落你個胃，食嘢痛到彎腰，成日胃痛到嘔血！",
  "打你呢個仆街，坐車塞車、行路撞鬼、開門就遇衰人！",
  "打爆你個頭，腦殼痛到裂，諗嘢慢到似龜，永遠慢半拍！",
  "打你個衰心，日日驚青，夜晚心悸到瞓唔著！",
  "打你對眼眉打到歪，成日唔開心，面口都黑到似炭！",
  "打你呢條死狗，永遠受氣，被人鬧到無咗聲！",
  "打爆你個背，永遠唔舒服，成日被人背後插刀！",
  "打你個爛嘴，講嘢唔清，成日講錯嘢被人恥笑！",
  "打你個衰仔命，永遠冇錢使，打工都俾人炒，窮到甩褲！",
  "打落你個腳筋，行路都跛，連樓梯都爬唔上！",
  "打你呢個衰人，成日撞鬼遇小人，衰運一波接一波！",
  "打爆你個心口，心驚到跳停，成日驚死人！",
  "打你個賤格，人人避到遠遠，連狗都唔肯近你！",
  "打你對手指打斷，整親又痛，連電話都撳唔到！",
  "打你個衰運，買餸都買錯，煮飯都煮燶，成日衰到貼地！",
  "打落你個肩膊，痛到抬唔起手，成日被人壓住！",
  "打你呢條死蛇，永遠被人踩，爬都爬唔起！",
  "打爆你個口，講嘢都痛，成日口臭到冇人想聽！",
  "打你個爛命，一世衰仔，做生意執笠，投資蝕到脫褲！",
  "打你對耳仔，成日耳鳴，聽嘢都聽錯，永遠資訊落後！",
  "打你個衰心腸，日日唔安樂，夜晚驚到抖！",
  "打落你個腰，痛到企唔穩，成日被人推低！",
  "打你呢個仆街小人，出門就落雨、返屋企就漏水、成日衰到入骨！",
  "打爆你個腦，諗嘢都亂，決定永遠錯，一世走彎路！",
  "打你個賤骨，永遠唔順，事事唔如意，連飲水都噎親！",
  "打你對腳打到軟，行路都震，連站都站唔穩！",
  "打你呢個衰人，成日遇衰神，衰運纏身永世唔甩得甩！",
  "打爆你個肚腩，痛到彎腰，食嘢都痛到喊！",
  "打你個衰運，桃花絕、財運絕、健康絕，三絕齊到！",
  "打落你個背脊骨，永遠痛，成日被人背後講到臭！",
  "打你呢條死狗仆街，永遠受氣受辱，被人踩到入泥！",
  "打你呢個絕核衰小人，從頭打到腳、從心打到骨，永遠衰到貼地、永世唔翻身、永世做條死狗！"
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

const speechLang = 'zh-HK';

function cantoneseVoice() {
  const voices = synth?.getVoices() ?? [];
  return voices.find((voice) => voice.lang === speechLang &&
    ['Sin-ji', 'HiuMaan', 'Female', '女'].some((label) => voice.name.includes(label)))
    ?? voices.find((voice) => voice.lang === speechLang || voice.lang === 'zh_HK');
}

function updateVoiceStatus() {
  const voice = cantoneseVoice();
  get('voice-status').textContent = voice
    ? '粵語聲線 · ' + voice.name
    : synth ? '粵語聲線 · 瀏覽器預設' : '此瀏覽器未支援朗讀 · 有音效同字幕';
}

function stopSpeech() {
  activeSpeech = undefined;
  pendingLine = undefined;
  synth?.cancel();
}

function say(message, wait = false) {
  if (!sound || !synth || typeof SpeechSynthesisUtterance !== 'function') return;
  const voice = cantoneseVoice();
  if (wait && activeSpeech) {
    pendingLine = message;
    return;
  }
  stopSpeech();
  const speech = new SpeechSynthesisUtterance(message);
  if (voice) speech.voice = voice;
  speech.lang = speechLang;
  speech.rate = 1.0;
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
synth?.addEventListener('voiceschanged', updateVoiceStatus);
updateVoiceStatus();

if ('serviceWorker' in navigator && /https?:/.test(location.protocol)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.warn));
}
