const translations = {
  ar: {
    brandTag:"Play together",menuLabel:"القائمة الرئيسية",home:"الرئيسية",games:"الألعاب",rooms:"غرف اللعب",community:"المجتمع",
    joinCommunity:"انضم إلى مجتمعنا",communityHint:"العب مع أصدقائك",joinWhatsApp:"انضم إلى مجموعة واتساب",onlineNow:"جاهز للعب الآن",
    welcome:"مرحبًا بك في",heroEyebrow:"مكانك المفضل للعب الجماعي",heroTitleA:"اللعب أفضل",heroTitleB:"مع الأصدقاء.",
    heroDescription:"اجمع أصدقاءك، اختر لعبتك، وابدأ التحدي. لحظات ممتعة ومنافسة حماسية في مكان واحد.",
    exploreGames:"استكشف الألعاب",joinFriends:"العب مع أصدقائك",availableGames:"ألعاب متاحة",funMoments:"لحظات ممتعة",readyToPlay:"جاهز للعب",
    tagFriends:"الأصدقاء متصلون",tagChallenge:"ابدأ تحديك القادم",sectionKicker:"اختر لعبتك",gamesTitle:"ألعاب تجمعنا",gamesSubtitle:"تحدَّ أصدقاءك في ألعاب بسيطة، ممتعة، وسريعة.",viewAll:"عرض الكل",
    twoPlayers:"لاعبان",strategy:"استراتيجية",xoDescription:"لعبة كلاسيكية سريعة. كن أول من يصنع خطًا من ثلاث علامات.",
    groupGame:"لعبة جماعية",deduction:"استنتاج",mafia:"مافيا",mafiaDescription:"أدوار سرية، نقاش، وخداع. اكتشف المافيا قبل أن تسيطر على اللعبة.",
    quickMatch:"مواجهة سريعة",competition:"منافسة",rps:"حجر ورقة مقص",rpsDescription:"اختر حركتك في الوقت المناسب، وتغلب على خصمك في جولات خاطفة.",
    ready:"جاهزة للعب",comingSoon:"قريبًا",playNow:"العب الآن",communityTitle:"اللعب أحلى مع جماعتك",
    communityDescription:"انضم إلى مجتمع JoeStars على واتساب، وتابع أخبار الألعاب وتحديات الأصدقاء.",joinGroup:"انضم إلى المجموعة",
    footerText:"صُمم للأصدقاء، وصُنع للمتعة.",backTop:"العودة للأعلى ↑",xoToast:"سيتم فتح لعبة XO في المرحلة التالية من المشروع."
  },
  en: {
    brandTag:"Play together",menuLabel:"MAIN MENU",home:"Home",games:"Games",rooms:"Game rooms",community:"Community",
    joinCommunity:"Join our community",communityHint:"Play with your friends",joinWhatsApp:"Join WhatsApp group",onlineNow:"Ready to play",
    welcome:"Welcome to",heroEyebrow:"Your favorite place for party games",heroTitleA:"Play is better",heroTitleB:"with friends.",
    heroDescription:"Bring your friends, pick a game, and start the challenge. Fun moments and friendly competition in one place.",
    exploreGames:"Explore games",joinFriends:"Play with friends",availableGames:"Games available",funMoments:"Fun moments",readyToPlay:"Always ready",
    tagFriends:"Friends are online",tagChallenge:"Start your next challenge",sectionKicker:"PICK YOUR GAME",gamesTitle:"Games we play together",gamesSubtitle:"Challenge your friends with simple, fun, and quick games.",viewAll:"View all",
    twoPlayers:"2 players",strategy:"Strategy",xoDescription:"A quick classic. Be the first to line up three marks.",
    groupGame:"Party game",deduction:"Deduction",mafia:"Mafia",mafiaDescription:"Secret roles, discussion, and bluffing. Find the mafia before they take over.",
    quickMatch:"Quick match",competition:"Competition",rps:"Rock Paper Scissors",rpsDescription:"Pick your move and beat your opponent in fast-paced rounds.",
    ready:"Ready to play",comingSoon:"Coming soon",playNow:"Play now",communityTitle:"Games are better with your crew",
    communityDescription:"Join JoeStars on WhatsApp for game updates and fun challenges with friends.",joinGroup:"Join the group",
    footerText:"Made for friends. Built for fun.",backTop:"Back to top ↑",xoToast:"XO will open in the next development phase."
  }
};
const html = document.documentElement;
const languageToggle = document.getElementById("languageToggle");
const languageLabel = document.getElementById("languageLabel");
const themeToggle = document.getElementById("themeToggle");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("backdrop");
const toast = document.getElementById("toast");
let currentLang = localStorage.getItem("joestars-language") || "ar";
let toastTimer;

function applyLanguage(lang){
  currentLang = lang;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  languageLabel.textContent = lang === "ar" ? "EN" : "AR";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[lang][key]) el.textContent = translations[lang][key];
  });
  localStorage.setItem("joestars-language",lang);
}
function applyTheme(theme){
  html.dataset.theme = theme;
  localStorage.setItem("joestars-theme",theme);
}
function openMenu(){sidebar.classList.add("open");backdrop.classList.add("show");}
function closeMenu(){sidebar.classList.remove("open");backdrop.classList.remove("show");}
function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2800);
}
languageToggle.addEventListener("click",()=>applyLanguage(currentLang==="ar"?"en":"ar"));
themeToggle.addEventListener("click",()=>applyTheme(html.dataset.theme==="dark"?"light":"dark"));
document.getElementById("openSidebar").addEventListener("click",openMenu);
document.getElementById("closeSidebar").addEventListener("click",closeMenu);
backdrop.addEventListener("click",closeMenu);
document.querySelectorAll(".nav-link").forEach(link=>{
  link.addEventListener("click",()=>{
    document.querySelectorAll(".nav-link").forEach(item=>item.classList.remove("active"));
    link.classList.add("active");
    closeMenu();
  });
});
document.querySelectorAll('[data-game="xo"]').forEach(button=>{
  button.addEventListener("click",()=>showToast(translations[currentLang].xoToast));
});
applyLanguage(currentLang);
applyTheme(localStorage.getItem("joestars-theme") || "dark");
