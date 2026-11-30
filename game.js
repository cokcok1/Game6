const get = (id) => document.getElementById(id);
const screens = ['write', 'play', 'end'];
const nickname = get('nickname');
const targets = [...document.querySelectorAll('.target')];
const synth = window.speechSynthesis;
const chants = [
  "打你個小人頭！唞啖氣先啦你！行衰運行到咁，仲有心機搞我？",
  "打你個死人頭！仆街喇，望吓隻鞋先啦！踩到成腳都係呀！",
  "打你個小人面！塊面出晒瘡喇喎。照吓鏡啦，仲認唔認得自己呀？",
  "打你個死八婆！又唱衰邊個呀？行雷喇，咪一陣真係變燒鵝呀！",
  "打你個死仆街！條界畫到咁清楚，你隻腳仲踩過嚟？行返開啦，仆街！",
  "打你個小人眼！眼矇矇仲掛住望人？喂，前面個渠蓋開咗呀！",
  "打你個小人耳！叫你幾聲都聽唔到？隔籬枱講是非你又聽得咁清楚嘅？",
  "打你個小人鼻！聞到陣味未呀？嗰嚿係屎呀，你仲湊個鼻埋去？",
  "打你個小人口！你講多句吖，睇吓仲剩幾多隻牙畀你講！",
  "打你個小人手！隻手震到咁，碗湯都倒瀉晒喇。仲想伸手攞着數？",
  "打你個小人腳！慢慢行啦，追乜鬼巴士啫？你一到站，佢啱啱閂門囉！",
  "打你個小人心口！個心黑到咁，半夜瞓唔着係咪又諗住整蠱人呀？",
  "打你個死老千！呃完人啲錢，仲有面叫人信你？慳啲啦，老千！",
  "打你個死擦鞋仔！又幫老細擦鞋？對鞋都照到鏡喇，你條脷唔攰㗎？",
  "打你個死雙面人！你頭先當住我又唔係咁講喎。使唔使等你換埋另一塊面先？",
  "打你個小人肚！個肚又搞喇？廁所喺嗰邊呀，咪企喺度死撐喇！",
  "打你個小人背！條背梗到咁，瞓左邊又話痛，轉右邊又話頂住。今晚有排你碌呀！",
  "打你個死孤寒種！一蚊都揸到咁實，你諗住帶埋落去使呀？",
  "打你個死懶鬼！老細一行過你就撳熄個畫面，咁啱次次都係午飯時間咩？",
  "打你個死賤精！又喺枱底搞嘢？今次瀨嘢喇，自己搞返掂佢啦！",
  "打你個小人頸！條頸瞓捩咗呀？頭先夠膽講人，依家就縮到隻龜咁！",
  "打你個小人膝頭哥！膝頭哥痛咪坐囉。你求我孭鑊，跪埋都冇用㗎！",
  "打你個死八公！你把口撩完呢個又撩嗰個，成日嗌冤枉，邊有咁多巧合呀？",
  "打你個死綠茶婊！又擘大對眼扮唔知？收工喇，今次冇人陪你做戲喇！",
  "打你個死老嘢！開口埋口話當年，係呀，你食鹽多過我食米，飲啖水先吖！",
  "打你個小人肺！咳到成條街都聽到喇，仲死頂住要講埋人哋嗰份？",
  "打你個小人腎！行兩步就話腳軟，頭先搶頭位嗰陣又幾精神喎！",
  "打你個死二五仔！朋友交帶你嗰兩句，你轉頭就賣甩人？二五仔，仲想邊個信你呀！",
  "打你個死白鴿眼！成日用鼻哥窿望人，第時要問人借錢，睇你個頭擰去邊！",
  "打你個死縮骨精！有着數你就話「等我」，有鑊你就話「你嚟」。你都幾撚識分工喎！",
  "打你個小人牙！牙痛呀？粥都話要攤凍先敢食，叫你少啲磨牙啦！",
  "打你個小人頭髮！頂假髮戴穩未？鵝頸橋底啲風一嚟，追都追唔切㗎！",
  "打你個死蠢材！識就識，唔識咪問囉。你扮到咁醒，最後咪又係撳錯掣！",
  "打你個死麻煩友！冇嘢做咪早啲返屋企囉，做乜專登搵啲嘢嚟煩人啫？",
  "打你個死負心漢！氹人嗰陣把口甜到漏，一講要負責，你個電話就收唔到喇？",
  "打你個死狐狸精！人哋兩公婆嘅嘢，你又擠埋入去？咁窄都啱你坐呀？",
  "打你個小人腰！閃親條腰呀？彎到成隻蝦米咁，仲想拎晒啲着數走？",
  "打你個小人膊頭！膊頭痛呀？着件衫都舉唔起手，卸膊嗰下又幾順喎！",
  "打你個死黑心老細！加人工你就話公司窮，加班你就話我哋一家人。屌，邊有你咁嘅屋企人呀？",
  "打你個死廢柴！搞錯嘢又話唔關你事，咁你返工究竟有邊樣係關你事㗎？",
  "打你個小人指甲！成日手痕搞人啲嘢，依家痕返自己喇，睇你仲抓唔抓！",
  "打你個小人腳板底！腳板底粒雞眼頂住呀？你頭先行過嚟踩人嗰下又冇話痛喎！",
  "打你個死大話精！講大話眼都唔眨，行雷嗰陣你又縮得幾快喎！",
  "打你個死無賴！借錢嗰陣你識叫我大佬，還錢嗰陣你連我個名都唔記得？",
  "打你個死咸濕佬！望夠未呀？隻眼生眼挑針喇，你仲伸長條頸望！",
  "打你個死八婆嘴！嘩，隔籬屋閂埋門都俾你講到一集。你把口幾時先放假呀？",
  "打你個小人胃！個胃頂住頂住？食親乜都話想嘔，見到人哋有餐食你又要跟！",
  "打你個小人肝！啲火上晒嚟喇？嬲到跳起都冇用㗎，係你自己撩交嗌先喎！",
  "打你個死世界仔！對住經理笑騎騎，擰轉面就鬧阿姐。你塊面轉得快過𨋢門呀！",
  "打你個死陀衰家！你一嚟就搞到成屋雞毛鴨血，掃把喺門口呀，自己掃返啦！",
  "打你個小人屁股！坐低又話籮柚痛，企起身又話攰。張櫈見到你都想走呀！",
  "打你個小人舌頭！平時講是非咁流利，一問係咪你講，你條脷就打晒結喇？",
  "打你個死癲狗！一入嚟就周圍吠，有人撳錯門鐘咋，唔使咁大聲呀嘛！",
  "打你個死衰人！成日做埋啲陰質嘢，依家輪到自己中招，你又話冇天理？",
  "打你個死吝嗇鬼！一叫埋單你就急尿？間間酒樓個廁所你都熟過個伙記呀！",
  "打你個小人額頭！個印堂黑到咁，行到邊黑到邊，仲要賴我冇叫你帶遮？",
  "打你個小人下巴！聽到有人請食飯，下巴都跌埋。合返埋把口啦，流口水喇！",
  "打你個死厚面皮！俾人踢爆都面不改容，你塊面攞去補城牆啱啱好呀！",
  "打你個死推卸狂！攞獎嗰陣你企頭排，開會問責嗰陣你就坐近門口。熟路喎！",
  "打你個死自私精！成碟餸夾淨棵蔥先問人食唔食？你又真係好撚識做人喎！",
  "打你個小人血管！嬲到面紅晒喇？你自己搞出嚟㗎喎，深呼吸啦你！",
  "打你個小人神經線！半夜又扎醒呀？日頭作咁多故仔，發夢都要記住點兜，梗係攰啦！",
  "打你個死扮嘢王！講到自己乜都識，咁呢條數你計吖。咦，做乜望住我呀？",
  "打你個死跟尾狗！老細行前你就跟，老細停低你差啲撞埋去，行路睇吓路啦！",
  "打你個死賤格精！人哋好你就眼紅，自己衰就想搵人陪。你食個飯係咪都要拉人落水呀？",
  "打你個小人喉嚨！把聲沙晒喇？今日鬧人個額用完啦，收聲飲啖水啦！",
  "打你個小人皮膚！痕到瞓唔着呀？張被反完再反，成晚俾你捽到就嚟穿喇！",
  "打你個死無恥之徒！自己做錯仲夠膽鬧返人？大聲唔代表你啱㗎，聽到未？",
  "打你個死搞屎棍！成班人啱啱傾掂，你一開口又要由頭嚟。唉，你唞陣得唔得呀？",
  "打你個死臭口精！你一開口，我以為條坑渠倒灌添。行開兩步先講啦！",
  "打你個小人關節！未落雨你已經話膝頭痛，天文台都冇你報得咁準呀！",
  "打你個小人膀胱！一出街就急，見到廁所又話清潔緊。行快兩步啦，祖宗！",
  "打你個死白痴仔！諗都未諗就話人哋錯，點知你連張紙都攞轉咗喎！",
  "打你個死陰險鬼！面口笑騎騎，枱底做手腳。喂，張枱係玻璃㗎，我睇到晒呀！",
  "打你個死貪心鬼！有一蚊想要兩蚊，執到十蚊又嫌唔係一百。你條數點先叫夠呀？",
  "打你個小人眼眉！兩條眉擰埋一嚿，成條苦瓜咁。又邊個有着數冇預你呀？",
  "打你個小人手肘！隻手肘又撞到門框呀？嗰下痺到跳舞，仲話自己冇事！",
  "打你個死麻煩精！改完又改，最後你話都係第一版好。下次你自己接自己張單啦！",
  "打你個死懶音王！扮晒外國返嚟，講到一半先細細聲問我嗰個字點讀，做乜啫？",
  "打你個死擦邊球！你當條規矩係橡筋呀？次次扯吓扯吓，彈返埋自己塊面喇！",
  "打你個小人腳趾尾！腳趾尾又踢到枱腳呀？嗰聲嗌到樓下都以為你中咗獎！",
  "打你個小人耳珠！話自己耳珠大有福氣，咁點解次次有着數你都摸門釘呀？",
  "打你個死黑仔王！行路踩狗屎，洗完隻鞋又落雨。今日你真係黑得幾足本喎！",
  "打你個死馬屁精！老細對鞋都畀你奶到反光喇，使唔使攞張紙巾畀你抹嘴呀？",
  "打你個死挑剔狂！凍又嫌凍，熱又嫌熱。你落單嗰陣不如講埋要幾多度吖！",
  "打你個小人肋骨！笑一笑就話扯住條肋骨，頭先笑人仆親嗰陣又咁大聲？",
  "打你個小人太陽穴！一擰螺絲就話頭痛，一話放工即刻好返。你隻藥都幾快見效喎！",
  "打你個死食碗面反碗底！碗麵都仲未吞晒，你已經反轉隻碗話人冇請你食？抹咗嘴先啦！",
  "打你個死假慈悲！當住人就話「等我幫你」，一熄鏡頭你就走咗去。拍完喇咩？",
  "打你個死拖數王！借收據你就有，還錢紀錄就一次都冇。追你條數仲辛苦過返工呀！",
  "打你個小人手指公！撳錯人喇！你鬧老細嗰句啱啱發咗畀老細呀，仲撳公仔？",
  "打你個小人後尾枕！撞親個後尾枕，連借過錢都唔記得？喂，轉數嗰張圖我有留㗎！",
  "打你個死博懵精！當人哋水魚，一見着數就埋去。今次蝕底喇，仲博唔博呀？",
  "打你個死黑心肝！成日咒人黑仔，點知你自己出門就瀨嘢。把口借咗畀邊個呀？",
  "打你個死八婆格！隻手指指住人做乜？你指錯人喇，後面幅鏡嗰個先係呀！",
  "打你個小人鎖骨！件衫掛喺你膊頭度吊吊揈，問我好唔好睇？個衣架都着得貼身過你喎！",
  "打你個小人小腿！半夜隻腳抽筋呀？頭先仲霸晒成張床，依家碌到床邊喇！",
  "打你個死人渣！仲話冇報應？你頭先笑人跌嗰下，自己轉個頭就踩中同一灘水！",
  "打你個死仆街仔！你喺度人人都頭痛，一話你走，成枱人即刻捨得叫多碟餸！",
  "鞋底拍埋呢一下，衰氣跟你走，好運留畀我！得喇，收工！",
  "打你個死八婆嘴！是非當人情派呀？講一句甩一隻牙，睇你仲夠唔夠牙講埋下半句！",
  "打你個死孤寒鐸！一蚊雞都當係條命，你收埋咁多錢，第時邊個幫你記住個密碼呀？",
  "打你個死白鴿眼！平時擰高個頭望人，一到要人幫，你個頭又低得幾貼地喎！",
  "打你個死二五仔！朋友一轉身你就爆人料，仲問點解個群組少咗你？你估吓吖！",
  "打你個死麻煩精！煎蛋又要燶邊、又要冇啡色，你個早餐係咪要搵師傅即場畫畀你呀？",
  "打你個死大話精！你講一次大話生一粒痔瘡嘅話，嘩，你仲敢坐呢張膠凳呀？",
  "打你個死無賴！買六合彩差一個字就話天妒英才，爭我嗰幾百蚊又唔見你咁上心？",
  "打你個死黑心肝！鬧人嗰陣記得熄咗個咪先啦。成個群組都聽到，你而家仲扮斷線？",
  "打你個死癲狗！拍枱拍咁大力做乜？人哋問你攞返支筆咋，你吠足成條街呀！",
  "打你個死搞屎棍！次次搞到一鑊屎就嗌肚痛。廁紙喺度，今次你自己執手尾啦！",
  "打你個死擦鞋仔！老細行過你就話對鞋靚，佢今日着拖鞋喎。擦鞋都望清楚先吖！",
  "打你個死卸膊王！有功你搶到飛起，有鑊你卸膊卸到甩骹。使唔使幫你搵跌打呀？",
  "打你個死雙面人！人前搭住我膊頭，人後篤我背脊。下次咪咁心急，我都未行出門口呀！",
  "打你個死厚面皮！你塊面厚過隧道幅牆，俾人當面踢爆，你仲夠膽問有冇掌聲？",
  "打你個死跟尾狗！老細咳一聲你就點頭，佢清緊喉嚨咋！你啱啱應承咗啲乜呀？",
  "打你個死貪心鬼！人哋棺材本你都想打主意，你個銀包係穿咗窿定點呀？",
  "打你個死縮骨精！埋單又話去廁所？你慢慢去，張單我攝咗喺你部電話下面喇！",
  "打你個死老千！日日畫大餅，餅就大過塊枱。幾時先有一啖真係食得落肚呀？",
  "打你個死博懵精！又想博懵扮畀咗錢？八達通嗰聲嘟都未響，你行咁快去邊呀？",
  "打你個死拖數狗！追數你就話銀行維修，借錢嗰晚凌晨三點你又收得咁快？",
  "打你個死扮嘢王！教人撳呢個掣嗰陣幾撚大聲，部機一響你就問「邊個撳㗎」？",
  "打你個死自私精！雞髀你攞咗兩隻，仲好意思問人點解淨係食菜？你望吓隻碟啦！",
  "打你個死挑剔狂！湯淡你又彈，加咗鹽你又彈。得喇，個廚房交畀你，煮嚟試吓！",
  "打你個死懶音王！見工扮晒講英文，講到一半窒住，仲要怪人哋個問題有口音？",
  "打你個死食碗面反碗底！人哋請你食碗麵，你抹抹嘴就話湯底差。早知留返雙筷子畀你自己煮啦！",
  "打你個死假慈悲！一見有人影相你就扶阿婆，影完袋餸又塞返畀人。你都幾撚有交帶喎！",
  "打你個死世界仔！見到波士你拉埋凳，見到看更就當人透明。咁識做人，點解冇人預你食飯呀？",
  "打你個死黑仔王！自己黑仔就算啦，咪成日拉我陪你買飛。兩個位都畀你揀正條柱後面！",
  "打你個死馬屁精！老細放個屁你都話香？咁你坐近啲啦，我呢個位讓畀你呀！",
  "打你個死推卸狂！自己撳錯「全部回覆」，轉頭鬧部電腦多事。部機識出聲都屌返你啦！",
  "打你個死懶鬼！蛇王睇片仲扮開會？你個耳機未插實呀，成間房都聽到笑聲喇！",
  "打你個死陰險鬼！笑住口話幫我，轉個頭就放暗箭。今次撻返落自己個籮柚，坐得安樂未呀？",
  "打你個死臭口精！行埋兩步你就開口，嘩，深水埗公廁都冇咁搶鼻呀！",
  "打你個死無恥之徒！自己插隊仲話人頂住你？條龍喺後面呀，成車人都睇到啦！",
  "打你個死陀衰家！一入場就搞風搞雨，你買邊隻股票早啲講聲，我避開佢呀！",
  "打你個死蠢材！一加一都要撳計數機，仲撳完話部機錯？你睇清楚嗰個係乘號呀！",
  "打你個死小氣鬼！十年前嗰兩蚊你仲記得？你開簿記我條數，簿仔都貴過兩蚊啦！",
  "打你個死擦邊球！扮唔知條界喺邊？頭先你仲用隻腳尖度過，差半吋都要偷呀！",
  "打你個死多事精！我叫杯少甜你都話要畀意見。喂，杯嘢係我飲㗎，你咁得閒？",
  "打你個死吝嗇鬼！請食飯你就潛水，有贈品你就衝第一。你部電話淨係收到「免費」兩個字㗎？",
  "打你個死廢柴！問你做咗乜，你就數晒全公司邊個做錯。屌，問緊你呀！",
  "打你個死衰人！做埋啲陰質嘢仲話天知地知？條街有鏡頭㗎，大佬！",
  "打你個死人渣！你咪繼續扮威囉，頭先飲啖廿四味都苦到要問我攞糖！",
  "打你個死賤格精！見人升職對眼即刻紅晒，仲話係眼挑針？你對眼都幾識揀日子喎！",
  "打你個死搞局王！好好哋一煲飯，你揭五次蓋又加三次水，依家真係一鑊粥喇！",
  "打你個死大頭蝦！鎖匙又擺咗喺屋入面？你今朝仲提我記得帶鎖匙㗎喎！",
  "打你個死冷血怪！人哋要幫手你就企埋邊講風涼話，到你搬屋又問點解冇人得閒？",
  "打你個死吹水王！吹到自己同個老闆好熟？啱啱佢行過，你仲問我嗰個係邊個喎！",
  "打你個死麻煩友！部電話一震就知又係你，「有個小小問題」！上次你嗰個小問題搞咗我成晚呀！",
  "打你個死仆街仔！你一嚟衰氣就跟埋嚟。攞返你份啦，唔使留低，唔該晒！"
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
