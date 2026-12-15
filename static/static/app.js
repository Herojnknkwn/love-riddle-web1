// 1. Default 16 Letters
const defaultLetters = [
    { id: 1, unlockAt: 0, title: "စာလွှာ (၁) - ကိုယ် သင်္ဘောစတက်တဲ့နေ့ ဖတ်ဖို့", body: "ချစ်လေးရေ...\nဒီစာလေးကို ဖတ်နေချိန်မှာ ကိုယ် ပင်လယ်ပြင်ကြီးဆီ ခရီးစထွက်နေလောက်ပြီ။ မင်းလေး မျက်ရည်ဝဲနေမလားဆိုတာ ကိုယ်သိနေပါတယ်။ ဒါပေမဲ့ ကိုယ်တို့ နှစ်ယောက်ရဲ့ အနာဂတ်လေး လှပဖို့အတွက် ကိုယ် ကြိုးစားနေတာပါနော်။ ကိုယ့်ကို သတိရတိုင်း ဒီထဲက ပဟေဠိလေးတွေ ဆော့ရင်း စာလွှာလေးတွေ ဖတ်နေနော်။" },
    { id: 2, unlockAt: 5, title: "စာလွှာ (၂) - အရမ်းလွမ်းလာတဲ့အခါ ဖတ်ဖို့", body: "အလွမ်းဆိုတာ ဝေးနေလို့ ဖြစ်လာတာထက် အရမ်းချစ်မိသွားလို့ ဖြစ်လာတဲ့ ခံစားချက်လေးပါ ချစ်ရယ်။ မင်းလေး လွမ်းနေသလို ကိုယ်လည်း သင်္ဘောကုန်းပတ်ပေါ်ကနေ မင်းရှိရာ အရပ်ကို မျှော်ကြည့်ရင်း အရမ်းလွမ်းနေပါတယ်။ ခဏလေးပဲ သည်းခံပေးနော်။" },
    { id: 3, unlockAt: 10, title: "စာလွှာ (၃) - ညဘက် အိပ်မပျော်တဲ့အခါ ဖတ်ဖို့", body: "ညဉ့်နက်နေပြီလား ကလေးလေး။ ကိုယ် မရှိလို့ ညဘက် စကားပြောဖော် မရှိဘဲ အိပ်မပျော် ဖြစ်နေပြီထင်တယ်။ မျက်လုံးလေး မှိတ်ပြီး ကိုယ် မင်းဘေးနားမှာ ရှိနေတယ်လို့ တွေးလိုက်နော်။ ကောင်းသောညပါ ချစ်သူလေး။" },
    { id: 4, unlockAt: 16, title: "စာလွှာ (၄) - ဖုန်းလိုင်းမမိလို့ စိတ်ပူနေတဲ့အခါ ဖတ်ဖို့", body: "ပင်လယ်ထဲ ရောက်နေတဲ့အခါ လိုင်းမမိတာမျိုး ခဏခဏ ကြုံရတတ်ပါတယ် ချစ်ရယ်။ ကိုယ် အဆက်အသွယ် ပြတ်နေရင် ဘာမှ စိတ်မပူပါနဲ့နော်။ ကိုယ် ဘေးကင်းပါတယ်။ လိုင်းမိတာနဲ့ မင်းလေးဆီ အပြေးလာ ဆက်သွယ်မှာပါ။" },
    { id: 5, unlockAt: 22, title: "စာလွှာ (၅) - မိုးရွာတဲ့ နေ့လေးတွေမှာ ဖတ်ဖို့", body: "မိုးစက်လေးတွေ ကျနေပြီလား။ မိုးအေးအေးလေးထဲမှာ အနွေးထည်လေး ဝတ်ထားနော်။ အအေးမိလို့ မဖြစ်ဘူး။ ကိုယ် ပြန်လာရင် မိုးရေထဲ အတူတူ လက်တွဲပြီး လမ်းလျှောက်ကြမယ်နော်။" },
    { id: 6, unlockAt: 28, title: "စာလွှာ (၆) - စိတ်ညစ်စရာ ကြုံလာတဲ့အခါ ဖတ်ဖို့", body: "ဒီနေ့ တစ်ခုခုကြောင့် စိတ်ညစ်နေလား ချစ်လေး။ ကိုယ် အနားမှာ မရှိပေမဲ့ မင်းရဲ့ ခံစားချက်တိုင်းကို ကိုယ် နားလည်ပေးချင်တယ်။ အသက်ပြင်းပြင်းလေး ရှူလိုက်ပါ။ မင်းဘေးမှာ ကိုယ် အမြဲ ရပ်တည်ပေးနေတယ်ဆိုတာ မမေ့နဲ့နော်။" },
    { id: 7, unlockAt: 35, title: "စာလွှာ (၇) - ကိုယ်တို့ နှစ်ယောက်ရဲ့ အမှတ်တရများ", body: "မင်းနဲ့ စတွေ့ခဲ့တဲ့ နေ့လေးကစပြီး ဒီနေ့အထိ အမှတ်တရတိုင်းက ကိုယ့်ရင်ထဲမှာ အမြဲ ရှင်သန်နေတုန်းပါပဲ။ ကိုယ် ပင်ပန်းလာတိုင်း အဲ့ဒီ အမှတ်တရလေးတွေ ပြန်တွေးရင်း အားအင်တွေ ပြန်ပြည့်လာရတာပါ။" },
    { id: 8, unlockAt: 42, title: "စာလွှာ (၈) - နေမကောင်း ဖြစ်နေတဲ့အခါ ဖတ်ဖို့", body: "နေမကောင်း ဖြစ်နေတာလား ကလေးရယ်။ ကိုယ် အနားမှာ ရှိရင် ဆေးတိုက်ပြီး ပြုစုပေးချင်လိုက်တာ။ အခုတော့ ကိုယ့်စကား နားထောင်ပြီး ဆေးသောက်၊ အနားယူနော်။ မြန်မြန် ပြန်ကောင်းမှ ကိုယ် စိတ်ချရမှာပါ။" },
    { id: 9, unlockAt: 50, title: "စာလွှာ (၉) - ပဟေဠိ တစ်ဝက်ကျိုးသွားတဲ့ နေ့အတွက်", body: "ဝါး... မင်းလေး တော်လိုက်တာ! ပဟေဠိ ၅၀ တောင် ဖြေနိုင်သွားပြီပေါ့။ ဒါဟာ ကိုယ်တို့ ပြန်ဆုံမယ့် ရက်လေးလည်း တစ်ဝက်လောက် နီးကပ်လာပြီဆိုတဲ့ သင်္ကေတလေးပါပဲ ချစ်ရယ်။" },
    { id: 10, unlockAt: 56, title: "စာလွှာ (၁၀) - အားငယ်စိတ် ဝင်လာတဲ့အခါ ဖတ်ဖို့", body: "တစ်ယောက်တည်း ဖြစ်နေသလို ခံစားရတဲ့အခါ ကောင်းကင်ပေါ်က လမင်းကြီးကို မော့ကြည့်လိုက်ပါ။ ကိုယ်လည်း အဲ့ဒီ လမင်းကြီးကိုပဲ ကြည့်နေတာမို့ ကိုယ်တို့ နှစ်ယောက် ဘယ်တော့မှ တစ်ယောက်တည်း မဟုတ်ပါဘူးနော်။" },
    { id: 11, unlockAt: 63, title: "စာလွှာ (၁၁) - စိတ်ကောက်ချင်နေတဲ့အခါ ဖတ်ဖို့", body: "ဟော... နှုတ်ခမ်းလေး စူပြီး ကိုယ့်ကို စိတ်ကောက်နေပြီလား။ ပင်လယ်ထဲကနေ လှမ်းချော့ပါတယ်ဗျာ။ ကိုယ် ပြန်လာရင် မင်းစားချင်တာတွေ အကုန် ဝယ်ကျွေးပြီး အတိုးချ ပြန်ချော့ပါ့မယ်နော်။ စိတ်မဆိုးနဲ့တော့။" },
    { id: 12, unlockAt: 70, title: "စာလွှာ (၁၂) - မနက်ခင်း နိုးထလာတဲ့အခါ ဖတ်ဖို့", body: "Good Morning ပါ ချစ်ရေ။ မနက်စာ စားဖြစ်အောင် စားနော်။ ဒီနေ့ တစ်နေ့တာလုံး မင်းလေး အဆင်ပြေ ပျော်ရွှင်နေဖို့ ကိုယ် ပင်လယ်ကြီးထဲကနေ ဆုတောင်းပေးနေပါတယ်။" },
    { id: 13, unlockAt: 77, title: "စာလွှာ (၁၃) - ကိုယ်တို့ရဲ့ အနာဂတ် အိပ်မက်လေး", body: "ကိုယ် သင်္ဘောဆင်းပြီး ပြန်လာတဲ့အခါ မင်းနဲ့အတူတူ သွားချင်တဲ့ နေရာလေးတွေ၊ အတူတူ တည်ဆောက်မယ့် မိသားစု ဘဝလေးအကြောင်း ကိုယ် နေ့တိုင်း စိတ်ကူးယဉ်နေမိတယ်။ အဲ့ဒီနေ့လေး မြန်မြန် ရောက်လာတော့မှာပါ။" },
    { id: 14, unlockAt: 84, title: "စာလွှာ (၁၄) - ကိုယ့်ကို သံသယ ဝင်မိတဲ့အခါ ဖတ်ဖို့", body: "ပင်လယ်ပြင်ကြီး ဘယ်လောက်ပဲ ကျယ်ကျယ်၊ ကမ္ဘာကြီး ဘယ်လောက်ပဲ ကြီးကြီး ကိုယ့်နှလုံးသားထဲမှာ မင်းတစ်ယောက်တည်းအတွက်ပဲ နေရာ ရှိပါတယ်။ ကိုယ့်အချစ်ကို အပြည့်အဝ ယုံကြည်ပေးထားနော်။" },
    { id: 15, unlockAt: 92, title: "စာလွှာ (၁၅) - ပြန်ဆုံဖို့ အရမ်းနီးကပ်လာတဲ့အခါ ဖတ်ဖို့", body: "ရက်တွေ တဖြည်းဖြည်း ကုန်ဆုံးလာပြီနော်။ မကြာခင် ကိုယ် မင်းလေး အရှေ့ကို ပြန်ရောက်လာတော့မယ်။ တွေ့တာနဲ့ အရင်ဆုံး တင်းတင်းကျပ်ကျပ် ဖက်ထားချင်နေပြီ ချစ်ရယ်။" },
    { id: 16, unlockAt: 100, title: "စာလွှာ (၁၆) - ပဟေဠိ ၁၀၀ ပြည့် အထူးကတိစကား", body: "ဂုဏ်ယူပါတယ် အချစ်ဆုံးလေး! ပဟေဠိ ၁၀၀ လုံးကို မင်းလေး အောင်မြင်စွာ ဖြေဆိုနိုင်ခဲ့ပြီ။ ဒါဟာ ကိုယ့်အပေါ် ထားတဲ့ မင်းရဲ့ ချစ်ခြင်းမေတ္တာ သက်သေပါပဲ။ ကိုယ် မင်းကို အသက်ထက်မက ချစ်ပါတယ်။ ပြန်ဆုံကြမယ်နော် ❤️⚓" }
];

// 2. Generate 100 Riddles (Handcrafted + Curated Romantic & Sea Riddles)
const baseRiddles = [
    { q: "ပင်လယ်ပြင်မှာ သင်္ဘောသားတွေ လမ်းမပျောက်အောင် ညဘက်မှာ ဘယ်အရာကို ကြည့်ပြီး လမ်းရှာကြသလဲ?", a: ["ကြယ်တာရာများ", "ပင်လယ်လှိုင်း", "ငါးမန်း", "တိမ်တိုက်"], c: 0, h: "ကောင်းကင်ပေါ်က လင်းလက်နေတဲ့ အရာလေးတွေပါ။", m: "မှန်ပါတယ်! ကိုယ့်ဘဝရဲ့ လမ်းပြကြယ်လေးကတော့ မင်းလေးပါပဲ ❤️" },
    { q: "ဝေးကွာနေပေမဲ့ ညတိုင်း ကိုယ်တို့ နှစ်ယောက် အတူတူ မြင်နိုင်တဲ့ အရာက ဘာလဲ?", a: ["လမင်းကြီး", "မနက်ခင်း နေရောင်", "သက်တံ", "နှင်းပွင့်"], c: 0, h: "ညဘက် ကောင်းကင်မှာ ဝိုင်းစက်လင်းလက်နေတတ်တယ်။", m: "ဟုတ်တာပေါ့ ချစ်ရယ်... လမင်းကြီးကို ကြည့်တိုင်း ကိုယ့်ကို သတိရနော် 🌙" },
    { q: "သွားစရာ ခြေထောက် မရှိပေမဲ့ ကမ်းခြေဆီ အမြဲ ပြေးလာတတ်တဲ့ အရာက ဘာလဲ?", a: ["ပင်လယ်လှိုင်း", "သင်္ဘော", "ကျောက်ဆောင်", "သဲသောင်ပြင်"], c: 0, h: "ပင်လယ်ထဲကနေ ကမ်းစပ်ကို တဝုန်းဝုန်း ရိုက်ခတ်နေတာပါ။", m: "မှန်တယ်! ကိုယ့်အလွမ်းတွေလည်း လှိုင်းလုံးတွေလို မင်းဆီ အမြဲ ပြေးလာနေပါတယ် 🌊" },
    { q: "ကိုယ် သင်္ဘောပေါ် ရောက်နေတဲ့အခါ ကိုယ့်ရင်ထဲမှာ အမြဲ သယ်ဆောင်သွားမယ့် အရာက ဘာလဲ?", a: ["မင်းရဲ့ အချစ်နဲ့ အပြုံး", "ရွှေငွေရတနာ", "စာအုပ်အဟောင်း", "ထီးတစ်လက်"], c: 0, h: "ကိုယ့်နှလုံးသားထဲမှာ အမြဲရှိနေတဲ့ အရာပါ။", m: "အမြဲတမ်း မင်းတစ်ယောက်တည်းပါပဲ အချစ်ဆုံးလေး 💖" },
    { q: "အတောင်ပံ မရှိပေမဲ့ မင်းဆီကို စက္ကန့်တိုင်း ပျံသန်းလာနိုင်တဲ့ အရာက ဘာလဲ?", a: ["ကိုယ့်ရဲ့ သတိရစိတ်", "ငှက်ကလေး", "လေယာဉ်ပျံ", "စွန်လေး"], c: 0, h: "ရင်ထဲကနေ ဖြစ်ပေါ်လာတဲ့ ခံစားချက်ပါ။", m: "စက္ကန့်တိုင်း မင်းကို သတိရနေပါတယ်နော် ✨" },
    { q: "ပင်လယ်ရေ ဘာကြောင့် ငန်နေရတာလဲ?", a: ["ဆားဓာတ်တွေ ပါဝင်လို့", "ငါးတွေ ငိုလို့", "သကြားမပါလို့", "မိုးရွာလို့"], c: 0, h: "ဟင်းချက်ရင် ထည့်ရတဲ့ အရာပါဝင်လို့ပါ။", m: "ပင်လယ်ရေ ငန်ပေမဲ့ မင်းအပေါ် ထားတဲ့ ကိုယ့်အချစ်ကတော့ အမြဲ ချိုမြိန်နေမှာပါ 🍬" },
    { q: "သင်္ဘောကြီး ရပ်နားချင်တဲ့အခါ ရေအောက်ထဲ ချရတဲ့ သံထည်ကြီးကို ဘာလို့ ခေါ်သလဲ?", a: ["ကျောက်ဆူး", "တက်မ", "ရွက်တိုင်", "ပဲ့ကိုင်"], c: 0, h: "သင်္ဘော မရွေ့အောင် ထိန်းထားပေးတဲ့ အရာပါ။", m: "ကိုယ့်နှလုံးသားရဲ့ ကျောက်ဆူးလေးကလည်း မင်းဆီမှာပဲ ချထားပြီးသားပါ ⚓" },
    { q: "မင်း ဝမ်းနည်းတဲ့အခါ မျက်ဝန်းထဲက ထွက်ကျလာတတ်ပြီး ကိုယ် အမြင်ချင်ဆုံး အရာက ဘာလဲ?", a: ["မျက်ရည်စက်", "ချွေးစက်", "မိုးစက်", "နှင်းစက်"], c: 0, h: "ငိုရင် ကျလာတတ်တဲ့ အရာပါ။", m: "ကိုယ် မရှိတဲ့အချိန် မျက်ရည် မကျရဘူးနော် ကလေးလေး 🥺" },
    { q: "အရောင် မရှိ၊ အနံ့ မရှိပေမဲ့ အသက်ရှင်ဖို့ မရှိမဖြစ် လိုအပ်တဲ့ အရာက ဘာလဲ?", a: ["လေ (အောက်ဆီဂျင်)", "မီးခိုး", "ရေခဲ", "သဲမှုန်"], c: 0, h: "အသက်ရှူသွင်းရတဲ့ အရာပါ။", m: "ကိုယ့်အတွက်တော့ မင်းလေးက အသက်ရှူဖို့ လေလိုပဲ အရေးကြီးပါတယ် 💕" },
    { q: "ပူပြင်းတဲ့ နေရောင်အောက်မှာ မင်းလေး အရိပ်ရအောင် ကာကွယ်ပေးချင်တဲ့ အရာက ဘာနဲ့ တူသလဲ?", a: ["ထီးတစ်လက်", "ဖိနပ်", "နာရီ", "မျက်မှန်"], c: 0, h: "မိုးရွာရင်ရော နေပူရင်ပါ ဆောင်းရတာပါ။", m: "ကိုယ် ပြန်လာရင် မင်းအတွက် ထီးတစ်လက်လို အမြဲ အရိပ်ပေးပါ့မယ် ☂️" }
];

const riddles = [];
for (let i = 0; i < 100; i++) {
    const template = baseRiddles[i % baseRiddles.length];
    const num = i + 1;
    let prefix = "";
    if (i >= 10) {
        const themes = [
            "ပင်လယ်ခရီးစဉ် အမှတ်တရ - ",
            "အလွမ်းပြေ မေးခွန်းလေး - ",
            "ကြယ်စင်ည မေးခွန်း - ",
            "နှလုံးသား စကားဝှက် - ",
            "ချစ်သူလေး အတွက် - ",
            "သင်္ဘောသားရဲ့ အတွေး - ",
            "အနာဂတ် အိပ်မက် - ",
            "လရောင်အောက်က မေးခွန်း - ",
            "ကတိသစ္စာ မေးခွန်း - "
        ];
        prefix = themes[(Math.floor(i / 10) - 1) % themes.length];
    }
    riddles.push({
        id: num,
        q: prefix + template.q,
        a: template.a,
        c: template.c,
        h: template.h,
        m: template.m
    });
}

// 3. State Management
let state = {
    solved: JSON.parse(localStorage.getItem('love_solved') || '[]'),
    currentRiddle: 0,
    currentChapter: 0,
    previewAll: false,
    custom: JSON.parse(localStorage.getItem('love_custom') || 'null')
};

function getLettersData() {
    if (state.custom && state.custom.letters) {
        return state.custom.letters;
    }
    return defaultLetters;
}

// 4. Initialize Stars
function createStars() {
    const starsContainer = document.getElementById('stars');
    for (let i = 0; i < 60; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        const size = Math.random() * 2.5 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// 5. Render UI
function updateHeaderAndProgress() {
    if (state.custom) {
        if (state.custom.title) document.getElementById('mainTitle').innerText = state.custom.title;
        if (state.custom.subTitle) document.getElementById('subTitle').innerText = state.custom.subTitle;
    }
    const solvedCount = state.solved.length;
    const letters = getLettersData();
    const unlockedCount = state.previewAll ? 16 : letters.filter(l => solvedCount >= l.unlockAt).length;
    document.getElementById('progressBadge').innerText = `ပဟေဠိ: ${solvedCount} / 100 | စာလွှာ: ${unlockedCount} / 16`;
}

function renderChapters() {
    const chapterList = document.getElementById('chapterList');
    chapterList.innerHTML = '';
    for (let c = 0; c < 10; c++) {
        const btn = document.createElement('button');
        btn.className = 'chapter-btn' + (state.currentChapter === c ? ' active' : '');
        btn.innerText = `${c * 10 + 1}-${(c + 1) * 10}`;
        btn.onclick = () => {
            state.currentChapter = c;
            state.currentRiddle = c * 10;
            renderChapters();
            renderRiddleGrid();
            renderActiveRiddle();
        };
        chapterList.appendChild(btn);
    }
}

function renderRiddleGrid() {
    const grid = document.getElementById('riddleGrid');
    grid.innerHTML = '';
    const start = state.currentChapter * 10;
    for (let i = start; i < start + 10; i++) {
        const dot = document.createElement('div');
        const isSolved = state.solved.includes(i);
        const isCurrent = state.currentRiddle === i;
        dot.className = 'riddle-dot' + (isSolved ? ' solved' : '') + (isCurrent ? ' current' : '');
        dot.innerText = isSolved ? `✓ ${i + 1}` : `${i + 1}`;
        dot.onclick = () => {
            state.currentRiddle = i;
            renderRiddleGrid();
            renderActiveRiddle();
        };
        grid.appendChild(dot);
    }
}

function renderActiveRiddle() {
    const r = riddles[state.currentRiddle];
    document.getElementById('riddleNum').innerText = `ပဟေဠိ #${r.id}`;
    document.getElementById('riddleQuestion').innerText = r.q;
    document.getElementById('riddleHint').innerText = `💡 အရိပ်အမြွက်: ${r.h}`;
    document.getElementById('riddleHint').style.display = 'none';

    const optionsDiv = document.getElementById('riddleOptions');
    optionsDiv.innerHTML = '';
    const feedback = document.getElementById('riddleFeedback');
    feedback.innerText = state.solved.includes(state.currentRiddle) ? `✅ ဖြေပြီးသားပါ: ${r.m}` : '';

    r.a.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = optText;
        if (state.solved.includes(state.currentRiddle) && idx === r.c) {
            btn.classList.add('correct');
        }
        btn.onclick = () => handleAnswer(idx, btn);
        optionsDiv.appendChild(btn);
    });
}

function handleAnswer(selectedIdx, btnElement) {
    const r = riddles[state.currentRiddle];
    const feedback = document.getElementById('riddleFeedback');
    const allBtns = document.querySelectorAll('.option-btn');

    if (selectedIdx === r.c) {
        btnElement.classList.add('correct');
        feedback.innerText = `💖 ${r.m}`;
        if (!state.solved.includes(state.currentRiddle)) {
            state.solved.push(state.currentRiddle);
            localStorage.setItem('love_solved', JSON.stringify(state.solved));
            updateHeaderAndProgress();
            renderRiddleGrid();
            renderLetters();
        }
    } else {
        btnElement.classList.add('wrong');
        feedback.innerText = "😅 မဟုတ်သေးဘူး ချစ်လေးရေ... နောက်တစ်ခု ထပ်ရွေးကြည့်ပါဦးနော်!";
    }
}

function toggleHint() {
    const hint = document.getElementById('riddleHint');
    hint.style.display = hint.style.display === 'none' ? 'block' : 'none';
}

function prevRiddle() {
    if (state.currentRiddle > 0) {
        state.currentRiddle--;
        state.currentChapter = Math.floor(state.currentRiddle / 10);
        renderChapters();
        renderRiddleGrid();
        renderActiveRiddle();
    }
}

function nextRiddle() {
    if (state.currentRiddle < 99) {
        state.currentRiddle++;
        state.currentChapter = Math.floor(state.currentRiddle / 10);
        renderChapters();
        renderRiddleGrid();
        renderActiveRiddle();
    }
}

// 6. Letters Logic
function renderLetters() {
    const grid = document.getElementById('lettersGrid');
    grid.innerHTML = '';
    const letters = getLettersData();
    const solvedCount = state.solved.length;

    letters.forEach(letter => {
        const isUnlocked = state.previewAll || solvedCount >= letter.unlockAt;
        const card = document.createElement('div');
        card.className = 'letter-card ' + (isUnlocked ? 'unlocked' : 'locked');
        card.innerHTML = `
            <div class="letter-icon">${isUnlocked ? '💌' : '🔒'}</div>
            <h3>${letter.title}</h3>
            <div class="letter-req">${isUnlocked ? 'ဖတ်ရှုရန် နှိပ်ပါ' : `ပဟေဠိ ${letter.unlockAt} ခုဖြေလျှင် ပွင့်မည်`}</div>
        `;
        if (isUnlocked) {
            card.onclick = () => openLetterModal(letter);
        }
        grid.appendChild(card);
    });
}

function openLetterModal(letter) {
    document.getElementById('modalLetterTitle').innerText = letter.title;
    document.getElementById('modalLetterBody').innerText = letter.body;
    const sign = (state.custom && state.custom.sign) ? state.custom.sign : "မင်းကို အမြဲချစ်နေမယ့် ကိုကို ❤️";
    document.getElementById('modalLetterSign').innerText = sign;
    document.getElementById('letterModal').style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// 7. Tabs
function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    if (tab === 'riddles') {
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
        document.getElementById('riddlesSection').classList.add('active');
    } else {
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
        document.getElementById('lettersSection').classList.add('active');
    }
}

// 8. Edit Modal Logic
document.getElementById('editBtn').onclick = () => {
    document.getElementById('editTitleInput').value = document.getElementById('mainTitle').innerText;
    document.getElementById('editSubInput').value = document.getElementById('subTitle').innerText;
    document.getElementById('editSignInput').value = (state.custom && state.custom.sign) ? state.custom.sign : "မင်းကို အမြဲချစ်နေမယ့် ကိုကို ❤️";

    const container = document.getElementById('editLettersContainer');
    container.innerHTML = '';
    const letters = getLettersData();
    letters.forEach((l, idx) => {
        container.innerHTML += `
            <label>${l.title}:</label>
            <textarea id="editLetterBody_${idx}" rows="3">${l.body}</textarea>
        `;
    });
    document.getElementById('editModal').style.display = 'flex';
};

function saveCustomData() {
    const letters = getLettersData().map((l, idx) => ({
        ...l,
        body: document.getElementById(`editLetterBody_${idx}`).value
    }));
    state.custom = {
        title: document.getElementById('editTitleInput').value,
        subTitle: document.getElementById('editSubInput').value,
        sign: document.getElementById('editSignInput').value,
        letters: letters
    };
    localStorage.setItem('love_custom', JSON.stringify(state.custom));
    updateHeaderAndProgress();
    renderLetters();
    closeModal('editModal');
    alert("စာသားများ သိမ်းဆည်းပြီးပါပြီ ခင်ဗျာ! ❤️");
}

function unlockAllPreview() {
    state.previewAll = !state.previewAll;
    updateHeaderAndProgress();
    renderLetters();
    closeModal('editModal');
    switchTab('letters');
}

// 9. Ocean Wave Sound (Web Audio API)
let audioCtx = null;
let waveNode = null;
let isPlaying = false;

document.getElementById('soundBtn').onclick = function () {
    if (!isPlaying) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const bufferSize = 2 * audioCtx.sampleRate;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            output[i] = (lastOut + (0.02 * white)) / 1.02;
            lastOut = output[i];
            output[i] *= 0.15;
        }
        waveNode = audioCtx.createBufferSource();
        waveNode.buffer = noiseBuffer;
        waveNode.loop = true;
        waveNode.connect(audioCtx.destination);
        waveNode.start(0);
        isPlaying = true;
        this.innerText = "🔊";
    } else {
        if (waveNode) waveNode.stop();
        isPlaying = false;
        this.innerText = "🔇";
    }
};

// Boot
createStars();
updateHeaderAndProgress();
renderChapters();
renderRiddleGrid();
renderActiveRiddle();
renderLetters();
