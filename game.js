const get = (id) => document.getElementById(id);
const screens = ['write', 'play', 'end'];
const nickname = get('nickname');
const targets = [...document.querySelectorAll('.target')];
const synth = window.speechSynthesis;
const chants = [
  "打你個小人頭，打到你有氣無埞抖，成世行衰運冇得救！",
  "打你個死人頭，打到你仆街冚家鏟，出街踩屎兼甩頭！",
  "打你個小人面，打到你成面生滿瘡，照鏡都嚇到自己變！",
  "打你個死八婆，日日喺度是非多，遲早俾雷劈到變燒鵝！",
  "打你個死仆街，日日喺度踩過界，遲早斷手斷腳瞓街！",
  "打你個小人眼，打到你睇嘢矇查查，行路跌落坑渠變死蝦！",
  "打你個小人耳，打到你耳聾聽唔到，俾車撞到飛起都唔知道！",
  "打你個小人鼻，打到你成世冇啖好食，聞到屎味當係寶！",
  "打你個小人口，打到你講嘢生痔瘡，講一句就甩一隻牙！",
  "打你個小人手，打到你手震腳震，拎起隻碗都倒瀉晒！",
  "打你個小人腳，打到你行路跛下跛下，追巴士永遠追唔到！",
  "打你個小人心，打到你黑心肝生瘡，日日心痛到想撞牆！",
  "打你個死老千，呃人錢財冇陰功，遲早生仔冇屎忽！",
  "打你個死擦鞋仔，日日奶老細袋底，奶到條脷生晒苔！",
  "打你個死雙面人，人前一套人後一套，遲早俾人拆穿變過街老鼠！",
  "打你個小人肚，打到你日日柯嘔肚痛，廁所都趕唔切去就瀨屎！",
  "打你個小人背，打到你駝背兼生骨刺，瞓覺永遠瞓唔著！",
  "打你個死孤寒種，一蚊雞都當係寶，死咗啲錢都帶唔走！",
  "打你個死懶鬼，返工日日蛇王，遲早俾老細炒魷魚炒到飛起！",
  "打你個死賤精，日日搞小動作，遲早自食其果仆街死！",
  "打你個小人頸，打到你瞓捩頸轉唔到頭，成世做隻縮頭烏龜！",
  "打你個小人膝頭哥，打到你跪地求饒都冇人理，行一步痛十步！",
  "打你個死八公，日日周圍撩事鬥非，遲早俾人打到變豬頭！",
  "打你個死綠茶婊，日日扮晒無辜，遲早俾人撕爛你塊假面具！",
  "打你個死老嘢，倚老賣老正仆街，遲早冇人送終瞓天橋底！",
  "打你個小人肺，打到你咳到肺都甩，睇醫生都醫唔好！",
  "打你個小人腎，打到你腎虧腳軟，行兩步就喘晒氣！",
  "打你個死二五仔，出賣朋友正人渣，出街俾狗咬到變殘廢！",
  "打你個死白鴿眼，睇人唔起正衰格，遲早破產要乞食！",
  "打你個死縮骨精，有事就推人去死，著數就自己拎晒，正一冚家富貴！",
  "打你個小人牙，打到你日日牙痛慘過大病，食粥都啃親！",
  "打你個小人頭髮，打到你甩晒變地中海，戴假髮都俾風吹走！",
  "打你個死蠢材，冇腦仲要扮晒嘢，日日喺度獻世！",
  "打你個死麻煩友，日日搵嘢嚟搞，遲早俾人當垃圾咁掉！",
  "打你個死負心漢，呃完感情就走佬，遲早下面生瘡爛晒！",
  "打你個死狐狸精，專搶人哋老公，遲早俾正印打到變殘廢！",
  "打你個小人腰，打到你閃親腰直唔起，成世做隻蝦米！",
  "打你個小人膊頭，打到你肩周炎舉唔起手，著衫都著唔到！",
  "打你個死黑心老細，刻薄成性正吸血鬼，遲早公司執笠要跳樓！",
  "打你個死廢柴，乜都唔識做淨係識推卸責任，正一社會垃圾！",
  "打你個小人指甲，打到你生蛇生到成身都係，痕到你抓爛塊面！",
  "打你個小人腳板底，打到你生滿雞眼，行路好似踩針咁痛！",
  "打你個死大話精，日日講大話唔眨眼，遲早俾雷劈死！",
  "打你個死無賴，借錢唔還正仆街，成世窮到燶冇得翻身！",
  "打你個死咸濕佬，日日眼甘甘望住人，遲早生眼挑針生到盲！",
  "打你個死八婆嘴，日日是非當人情，遲早俾人縫埋你把爛口！",
  "打你個小人胃，打到你胃潰瘍兼胃酸倒流，食乜嘔乜！",
  "打你個小人肝，打到你肝火盛爆血管，日日嬲到生蝦咁跳！",
  "打你個死世界仔，見高拜見低踩，遲早跌落萬丈深淵冇人救！",
  "打你個死陀衰家，成日搞風搞雨，正一掃把星上身！",
  "打你個小人屁股，打到你生滿大瘡坐唔低，企到你腳都斷！",
  "打你個小人舌頭，打到你講嘢大舌頭，成世冇人聽得明你講乜！",
  "打你個死癲狗，見人就咬正痴線，遲早俾漁護署捉去人道毀滅！",
  "打你個死衰人，日日做埋啲陰質嘢，遲早報應落晒你身上！",
  "打你個死吝嗇鬼，請食飯永遠唔見人，埋單就去廁所，正一孤寒鐸！",
  "打你個小人額頭，打到你印堂發黑，行到邊黑到邊！",
  "打你個小人下巴，打到你下巴甩骹合唔埋，流晒口水變白痴！",
  "打你個死厚面皮，塊面厚過城牆，子彈都打唔入！",
  "打你個死推卸狂，有功自己領有鑊人哋孭，遲早俾天收！",
  "打你個死自私精，淨係顧住自己，死咗都冇人幫你執骨！",
  "打你個小人血管，打到你血壓飆升爆血管，即刻入ICU！",
  "打你個小人神經線，打到你神經衰弱，日日發惡夢嚇醒！",
  "打你個死扮嘢王，明明冇料又要扮晒專家，遲早俾人當眾拆台！",
  "打你個死跟尾狗，日日跟住老細後面吠，遲早俾人一腳踢開！",
  "打你個死賤格精，見人好就眼紅，自己唔好就拉人落水，正一仆街仔！",
  "打你個小人喉嚨，打到你聲沙失聲，想鬧人都開唔到口！",
  "打你個小人皮膚，打到你成身濕疹兼牛皮癬，痕到你訓唔著！",
  "打你個死無恥之徒，做錯事仲要惡人先告狀，遲早俾車車死！",
  "打你個死搞屎棍，邊度有你邊度就亂，正一攪局王！",
  "打你個死臭口精，講嘢臭過坑渠，行埋嚟都想嘔！",
  "打你個小人關節，打到你風濕骨痛，落雨天痛到你嗌救命！",
  "打你個小人膀胱，打到你尿頻兼失禁，出街永遠搵唔到廁所！",
  "打你個死白痴仔，智商低過零，喺度阻住地球轉！",
  "打你個死陰險鬼，表面笑騎騎背後放毒箭，遲早中返自己啲毒！",
  "打你個死貪心鬼，見錢眼開冇底線，遲早貪字得個貧！",
  "打你個小人眼眉，打到你眉頭深鎖，成世都係苦瓜乾咁嘅樣！",
  "打你個小人手肘，打到你成日撞到麻痺，痛到你飆眼水！",
  "打你個死麻煩精，啲要求多到離譜，遲早冇人肯接你單生意！",
  "打你個死懶音王，講嘢唔正仲要扮晒ABC，聽見都覺得核突！",
  "打你個死擦邊球，日日喺度玩嘢，遲早玩火自焚！",
  "打你個小人腳趾尾，打到你日日踢到枱腳，痛到你跳起！",
  "打你個小人耳珠，打到你成世冇福氣，有錢都冇命享！",
  "打你個死黑仔王，行路踩狗屎，飲水都哽親，衰運跟足你一世！",
  "打你個死馬屁精，奶鞋底奶到出神入化，遲早食屎食到飽！",
  "打你個死挑剔狂，乜都要彈一餐，遲早孤獨終老冇人理！",
  "打你個小人肋骨，打到你唞氣都痛，笑一聲都痛到入心！",
  "打你個小人太陽穴，打到你日日偏頭痛，食幾多止痛藥都冇用！",
  "打你個死食碗面反碗底，忘恩負義正畜生，遲早俾天雷劈！",
  "打你個死假慈悲，日日扮晒好人，其實心腸毒過蛇蠍！",
  "打你個死拖數王，欠錢唔還仲要大聲夾惡，遲早俾大耳窿淋紅油！",
  "打你個小人手指公，打到你撳電話都撳錯，覆錯Message俾老細！",
  "打你個小人後尾枕，打到你成日跌倒撞親頭，變咗失憶症！",
  "打你個死博懵精，成日想佔人便宜，遲早蝕到連底褲都冇埋！",
  "打你個死黑心肝，日日詛咒人哋，啲毒咒全部反彈返你度！",
  "打你個死八婆格，日日喺度指指點點，遲早俾人斬斷你隻手指！",
  "打你個小人鎖骨，打到你著衫唔好睇，成個衣架咁款！",
  "打你個小人小腿，打到你半夜日日抽筋，痛到你喺張床度碌！",
  "打你個死人渣，做盡壞事唔怕報應，今次打到你即刻現眼報！",
  "打你個死仆街仔，神憎鬼厭正廢物，快啲消失唔好再出現！",
  "打到你個小人魂飛魄散，所有衰運跟住你走，好運全部留返俾我，急急如律令，打完收工！",
  "打你個死八婆嘴，日日是非當人情，祝你講一句甩一隻牙，講多兩句條脷打結咬死自己！",
  "打你個死孤寒鐸，一蚊雞都當係命，祝你死咗之後啲錢俾人使晒，自己喺下面連陰司紙都冇得燒！",
  "打你個死白鴿眼，睇人唔起正衰格，祝你即刻破產要瞓天橋底，日日執垃圾食！",
  "打你個死二五仔，出賣朋友正冚家富貴，祝你出街踩狗屎跣低撞爆頭，變咗植物人！",
  "打你個死麻煩精，啲要求多到離譜，以為自己鑲金邊呀？祝你成世都買唔到想要嘅嘢！",
  "打你個死大話精，日日講大話唔眨眼，祝你講一次大話生一粒痔瘡，生到你成個屎忽開花！",
  "打你個死無賴，借錢唔還正仆街，祝你買六合彩永遠差一個字，中親都係安慰獎，窮到燶！",
  "打你個死黑心肝，日日詛咒人哋，祝你啲毒咒全部十倍反彈返你同你全家身上！",
  "打你個死癲狗，見人就咬正痴線，快啲去青山排期啦，唔好喺度放出來害人！",
  "打你個死搞屎棍，邊度有你邊度就亂，祝你日日肚痛柯嘔，去到邊瀨到邊，瀨到成條褲都係屎！",
  "打你個死擦鞋仔，日日奶老細袋底奶到條脷起繭，祝你奶到成口生滿飛滋，升職加薪永遠冇你份！",
  "打你個死卸膊操，有功就搶到仆街，有鑊就推得快過閃電，祝你下次卸膊卸到甩骹，成世舉唔起隻手！",
  "打你個死雙面人，人前扮晒好兄弟，人後篤背脊篤到穿窿，祝你出街俾人當眾拆穿，冇面見人要捐山窿！",
  "打你個死厚面皮，塊面厚過紅磡海底隧道，子彈都打唔入，祝你塊面生滿暗瘡爛到流膿，照鏡都嚇死自己！",
  "打你個死跟尾狗，日日跟住老細後面吠，吠到聲沙都冇骨頭食，祝你遲早俾人當垃圾咁一腳踢開！",
  "打你個死貪心鬼，見錢眼開冇底線，連棺材本都想呃，祝你貪字得個貧，蝕到連底褲都冇埋！",
  "打你個死縮骨精，食飯永遠唔見人，埋單就去廁所，祝你下次去廁所唔記得帶紙巾，要用手指抆屎！",
  "打你個死老千，成日喺度畫大餅，畫到你老母都唔認得，祝你食餅啃親喉嚨，飲水都哽死！",
  "打你個死博懵精，成日想佔人便宜，當正人哋係水魚，祝你下次博懵俾人捉個正著，當場打到變豬頭！",
  "打你個死拖數狗，欠錢唔還仲要大聲夾惡，祝你銀行戶口即刻凍結，出街張八達通永遠負錢！",
  "打你個死扮嘢王，明明冇料又要扮晒專家，喺度指點江山，祝你下次講多錯多，當眾出醜瘀到想搵地窿捐！",
  "打你個死自私精，淨係顧住自己，死都唔肯益人半毫子，祝你將來有病痛冇人理，孤獨終老冇人幫你執骨！",
  "打你個死挑剔狂，乜都要彈一餐，以為自己係皇太后，祝你成世食親飯都加料，飲親湯都有曱甴！",
  "打你個死懶音王，講嘢唔正仲要扮晒ABC，聽見都覺得核突，祝你下次見工講錯英文，俾個HR笑到面黃！",
  "打你個死食碗面反碗底，忘恩負義正畜生，祝你出街行路踢到枱腳，痛到你飆眼水兼甩指甲！",
  "打你個死假慈悲，日日扮晒好心腸，其實心腸毒過蛇蠍，祝你啲假面具俾風吹爛，俾所有人睇穿你個衰格！",
  "打你個死世界仔，見高拜見低踩，奶鞋底奶到連尊嚴都冇埋，祝你遲早俾人當Condom用完即棄！",
  "打你個死黑仔王，行到邊黑到邊，仲要連累身邊人，祝你所有衰運全部鎖死喺你身上，唔好出嚟害街坊！",
  "打你個死馬屁精，奶鞋底奶到出神入化，連老細放個屁都話香，祝你下次奶中屎，成世個口都係屎味！",
  "打你個死推卸狂，做錯事永遠係人哋錯，自己就潔白無瑕，祝你下次推卸責任俾天收，行雷閃電劈正你個頭！",
  "打你個死懶鬼，返工日日蛇王扮忙，其實喺度睇片打機，祝你下次蛇王俾老細捉個正著，即刻炒魷魚冇得賠！",
  "打你個死陰險鬼，表面笑騎騎背後放毒箭，祝你放箭射中自己個屎忽，痛到你成個月坐唔低！",
  "打你個死臭口精，講嘢臭過深水埗公廁，行埋嚟都想嘔，祝你生滿口瘡爛到落喉嚨，成世開唔到口！",
  "打你個死無恥之徒，做錯事仲要惡人先告狀，面皮厚過城牆，祝你出街俾雀屎滴中頭，行運醫生都醫唔好！",
  "打你個死陀衰家，成日搞風搞雨，正一掃把星上身，祝你行到邊邊度就水浸，買親股票即刻跌停板！",
  "打你個死蠢材，冇腦仲要扮晒醒目，日日喺度獻世，祝你個腦生草兼生鏽，連一加一等於幾都唔記得！",
  "打你個死小氣鬼，少少事就記仇記足十年，心胸狹窄過針眼，祝你日日激氣激到爆血管，成塊面黑過墨斗！",
  "打你個死擦邊球，日日喺度玩嘢試底線，以為自己好撚醒，祝你下次玩火自焚，燒到連眉毛都冇埋！",
  "打你個死多事精，人哋嘅事關你叉事咩，日日喺度指指點點，祝你下次多事俾人一巴掌車埋牆！",
  "打你個死吝嗇鬼，請食飯永遠唔見人，有著數就衝第一，祝你下次衝太快跣低仆街，跌斷兩隻門牙！",
  "打你個死廢柴，乜柒都唔識做淨係識喺度吠，正一社會垃圾，祝你成世都搵唔到工，要執紙皮過活！",
  "打你個死衰人，日日做埋啲陰質嘢，唔怕生仔冇屎忽，祝你報應即刻到，出街踩屎兼甩鞋底！",
  "打你個死人渣，做盡壞事唔怕報應，以為自己好撚威，祝你今日就現眼報，飲涼茶都苦死你！",
  "打你個死賤格精，見人好就眼紅，自己唔好就拉人落水，祝你眼紅生眼挑針，生到成隻眼腫過雞蛋！",
  "打你個死搞局王，原本好地地俾你搞到一鑊粥，正一累人精，祝你以後煮親飯都燶，沖親涼都冇熱水！",
  "打你個死大頭蝦，做嘢甩漏百出仲要人哋幫你執手尾，祝你下次出街唔記得著褲，俾全街人睇蝕晒！",
  "打你個死冷血怪，見死不救仲要喺度講風涼話，心腸硬過石頭，祝你將來有事嗌救命，方圓十里都冇人應你！",
  "打你個死吹水王，日日喺度車大炮，吹到自己識飛咁滯，祝你下次吹牛吹爆個肺，講多句都喘晒氣！",
  "打你個死麻煩友，日日搵嘢嚟搞，唔得閒都要搵啲嘢煩住人，祝你部電話即刻壞機，成世都上唔到網！",
  "打你個死仆街仔，神憎鬼厭正廢物，快啲消失唔好再阻住地球轉，祝你所有衰運跟足你十世，永世冇得翻身！"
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

function localCantoneseVoices() {
  return synth?.getVoices().filter(({lang, localService}) =>
    localService && /^(yue(?:[-_]|$)|zh(?:[-_]Hant)?[-_]HK$)/i.test(lang)) ?? [];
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
  return voices.sort((a, b) => voiceRank(a) - voiceRank(b))[0];
}

function updateVoiceStatus() {
  const voice = cantoneseVoice();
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
synth?.addEventListener('voiceschanged', updateVoiceStatus);
updateVoiceStatus();

if ('serviceWorker' in navigator && /https?:/.test(location.protocol)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.warn));
}
