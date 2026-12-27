import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getDatabase, ref, set, get, onValue, update, runTransaction, remove, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB9Z5Tjc0yWg69GlWdUBTZ9VgUcGrh5mMU",
  authDomain: "v-scans.firebaseapp.com",
  databaseURL: "https://v-scans-default-rtdb.firebaseio.com/",
  projectId: "v-scans",
  storageBucket: "v-scans.firebasestorage.app",
  messagingSenderId: "545198752043",
  appId: "1:545198752043:web:3613f980479687064ec56e",
  measurementId: "G-BTH3ZF5VR7"
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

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
    quickMatch:"مواجهة سريعة",competition:"منافسة",rps:"حجر ورقة مقص",rpsDescription:"اختر حركتك في الوقت المناسب، وتغلب على خصسك في جولات خاطفة.",
    ready:"جاهزة للعب",comingSoon:"قريبًا",playNow:"العب الآن",communityTitle:"اللعب أحلى مع جماعتك",
    communityDescription:"انضم إلى مجتمع JoeStars على واتساب، وتابع أخبار الألعاب وتحديات الأصدقاء.",joinGroup:"انضم إلى المجموعة",
    footerText:"صُمم للأصدقاء، وصُنع للمتعة.",backTop:"العودة للأعلى ↑",
    xoToast:"تعذّر بدء اللعبة.",xoHeading:"لعبة XO أونلاين",xoIntro:"أنشئ غرفة وشارك رمزها مع صديقك، أو انضم إلى غرفة موجودة.",
    xoNameLabel:"اسمك داخل اللعبة",xoCreate:"إنشاء غرفة",xoJoin:"انضمام",xoRoomLabel:"رمز الغرفة",xoCopy:"نسخ",
    xoWait:"تم إنشاء الغرفة! أرسل الرمز لصديقك وانتظر انضمامه.",xoTurn:"دورك الآن",xoOtherTurn:"دور اللاعب الآخر",xoWaiting:"بانتظار اللاعب الثاني…",
    xoWin:"مبروك! لقد فزت 🎉",xoLose:"انتهت الجولة، فاز صديقك.",xoDraw:"تعادل! لا أحد فاز.",xoRematch:"إعادة اللعب",xoExit:"مغادرة الغرفة",
    xoNeedName:"اكتب اسمًا أولًا.",xoBadCode:"اكتب رمز غرفة صحيحًا من 6 أحرف.",xoNotFound:"الغرفة غير موجودة.",xoFull:"الغرفة مكتملة بالفعل.",
    xoStarted:"المباراة بدأت!",xoCopied:"تم نسخ رمز الغرفة.",xoCopyFail:"تعذّر النسخ، انسخ الرمز يدويًا.",xoAuth:"جارٍ الاتصال بخدمة اللعب…",xoAuthFail:"تعذّر تسجيل الدخول إلى اللعب. تحقق من إعداد Firebase Authentication.",
    xoRoomGone:"انتهت الغرفة أو لم تعد موجودة.",xoMoveError:"لم تنجح الحركة. تأكد أن الدور لك ثم حاول مجددًا.",xoRematchWait:"طلبت إعادة اللعب. انتظر صديقك.",xoRematchReady:"بدأت جولة جديدة!",xoExitConfirm:"هل تريد مغادرة الغرفة؟"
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
    footerText:"Made for friends. Built for fun.",backTop:"Back to top ↑",
    xoToast:"Could not start the game.",xoHeading:"Online XO",xoIntro:"Create a room and share its code, or join a room your friend created.",
    xoNameLabel:"Your player name",xoCreate:"Create room",xoJoin:"Join room",xoRoomLabel:"Room code",xoCopy:"Copy",
    xoWait:"Room created! Send the code to your friend and wait for them to join.",xoTurn:"Your turn",xoOtherTurn:"Opponent's turn",xoWaiting:"Waiting for the second player…",
    xoWin:"You won! 🎉",xoLose:"Round over. Your friend won.",xoDraw:"It's a draw!",xoRematch:"Play again",xoExit:"Leave room",
    xoNeedName:"Please enter a name first.",xoBadCode:"Enter a valid 6-character room code.",xoNotFound:"Room not found.",xoFull:"This room already has two players.",
    xoStarted:"The match has started!",xoCopied:"Room code copied.",xoCopyFail:"Copy failed. Please copy the code manually.",xoAuth:"Connecting to game service…",xoAuthFail:"Game sign-in failed. Check Firebase Authentication settings.",
    xoRoomGone:"The room ended or no longer exists.",xoMoveError:"Move failed. Make sure it is your turn and try again.",xoRematchWait:"Rematch requested. Waiting for your friend.",xoRematchReady:"A new round has started!",xoExitConfirm:"Leave this room?"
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
function t(key){return translations[currentLang][key] || key;}
function applyLanguage(lang){
  currentLang=lang;html.lang=lang;html.dir=lang==="ar"?"rtl":"ltr";
  languageLabel.textContent=lang==="ar"?"EN":"AR";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[lang][key]) el.textContent=translations[lang][key];
  });
  localStorage.setItem("joestars-language",lang);
  renderRoom();
}
function applyTheme(theme){html.dataset.theme=theme;localStorage.setItem("joestars-theme",theme);}
function openMenu(){sidebar.classList.add("open");backdrop.classList.add("show");}
function closeMenu(){sidebar.classList.remove("open");backdrop.classList.remove("show");}
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2800);}
languageToggle.addEventListener("click",()=>applyLanguage(currentLang==="ar"?"en":"ar"));
themeToggle.addEventListener("click",()=>applyTheme(html.dataset.theme==="dark"?"light":"dark"));
document.getElementById("openSidebar").addEventListener("click",openMenu);
document.getElementById("closeSidebar").addEventListener("click",closeMenu);
backdrop.addEventListener("click",closeMenu);
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{document.querySelectorAll(".nav-link").forEach(item=>item.classList.remove("active"));link.classList.add("active");closeMenu();}));

// XO multiplayer
const modal=document.getElementById("xoModal"), nameInput=document.getElementById("xoName"), codeInput=document.getElementById("xoRoomCode");
const createBtn=document.getElementById("xoCreate"), joinBtn=document.getElementById("xoJoin"), gamePanel=document.getElementById("xoGamePanel");
const codeShow=document.getElementById("xoRoomCodeShow"), playersText=document.getElementById("xoPlayers"), myMark=document.getElementById("xoMyMark");
const statusText=document.getElementById("xoStatus"), board=document.getElementById("xoBoard"), errorText=document.getElementById("xoError");
let user=null, roomId=null, myMarkValue=null, roomData=null, unsubscribeRoom=null, busy=false;

function setError(msg){errorText.textContent=msg||"";}
function showModal(){modal.classList.add("open");modal.setAttribute("aria-hidden","false");setError("");}
function hideModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
function roomRef(id){return ref(db,`xoRooms/${id}`);}
function makeCode(){const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let code="";for(let i=0;i<6;i++)code+=chars[Math.floor(Math.random()*chars.length)];return code;}
function winningMark(cells){
  const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for(const line of lines){const [a,b,c]=line;if(cells[a]&&cells[a]===cells[b]&&cells[a]===cells[c])return cells[a];}
  return null;
}
function currentPlayerId(room){return room?.turn==="X"?room?.players?.X?.uid:room?.players?.O?.uid;}
function renderRoom(){
  if(!roomData)return;
  gamePanel.hidden=false;codeShow.textContent=roomId;myMark.textContent=myMarkValue||"";
  const pX=roomData.players?.X?.name||"X",pO=roomData.players?.O?.name||t("xoWaiting");
  playersText.textContent=`X: ${pX}  •  O: ${pO}`;
  const cells=roomData.board||Array(9).fill("");
  [...board.querySelectorAll("button")].forEach((btn,i)=>{
    btn.textContent=cells[i]||"";btn.classList.toggle("x-mark",cells[i]==="X");btn.classList.toggle("o-mark",cells[i]==="O");
    btn.disabled=!!cells[i]||roomData.status!=="playing"||roomData.turn!==myMarkValue||!roomData.players?.O;
  });
  if(roomData.status==="waiting")statusText.textContent=t("xoWait");
  else if(roomData.status==="won")statusText.textContent=roomData.winner===myMarkValue?t("xoWin"):t("xoLose");
  else if(roomData.status==="draw")statusText.textContent=t("xoDraw");
  else statusText.textContent=roomData.turn===myMarkValue?t("xoTurn"):t("xoOtherTurn");
}
function subscribeRoom(id){
  if(unsubscribeRoom)unsubscribeRoom();
  unsubscribeRoom=onValue(roomRef(id),snap=>{
    if(!snap.exists()){setError(t("xoRoomGone"));return;}
    roomData=snap.val();renderRoom();
  },err=>setError(err.message||t("xoRoomGone")));
}
async function ensureAuth(){
  if(user)return user;
  setError(t("xoAuth"));
  return new Promise((resolve,reject)=>{
    const unsub=onAuthStateChanged(auth,async existing=>{
      unsub();
      if(existing){user=existing;resolve(user);}
      else{try{const result=await signInAnonymously(auth);user=result.user;resolve(user);}catch(e){reject(e);}}
    },reject);
  });
}
function cleanName(){return nameInput.value.trim().slice(0,18);}
async function createRoom(){
  if(busy)return;busy=true;createBtn.disabled=true;setError("");
  try{
    const playerName=cleanName();if(!playerName){setError(t("xoNeedName"));return;}
    await ensureAuth();
    let code,created=false;
    for(let i=0;i<8&&!created;i++){code=makeCode();const snap=await get(roomRef(code));if(!snap.exists()){created=true;}}
    if(!created)throw new Error("Could not reserve a unique room code. Try again.");
    const initial={createdAt:Date.now(),status:"waiting",board:Array(9).fill(""),turn:"X",winner:null,players:{X:{uid:user.uid,name:playerName},O:null},rematch:{X:false,O:false}};
    await set(roomRef(code),initial);
    roomId=code;myMarkValue="X";roomData=initial;subscribeRoom(code);renderRoom();
  }catch(e){setError(e.message||t("xoAuthFail"));}
  finally{busy=false;createBtn.disabled=false;}
}
async function joinRoom(){
  if(busy)return;busy=true;joinBtn.disabled=true;setError("");
  try{
    const playerName=cleanName(),code=codeInput.value.trim().toUpperCase();
    if(!playerName){setError(t("xoNeedName"));return;}
    if(!/^[A-Z2-9]{6}$/.test(code)){setError(t("xoBadCode"));return;}
    await ensureAuth();
    const result=await runTransaction(roomRef(code),room=>{
      if(!room||room.status==="closed")return;
      if(room.players?.X?.uid===user.uid||room.players?.O?.uid===user.uid)return room;
      if(room.players?.O)return;
      room.players=room.players||{};
      room.players.O={uid:user.uid,name:playerName};
      room.status="playing";room.turn="X";room.board=room.board||Array(9).fill("");
      return room;
    });
    if(!result.committed){const snap=await get(roomRef(code));if(!snap.exists())setError(t("xoNotFound"));else setError(t("xoFull"));return;}
    const data=result.snapshot.val();
    if(data.players?.X?.uid===user.uid){roomId=code;myMarkValue="X";}
    else if(data.players?.O?.uid===user.uid){roomId=code;myMarkValue="O";}
    else{setError(t("xoFull"));return;}
    roomData=data;subscribeRoom(code);renderRoom();
  }catch(e){setError(e.message||t("xoAuthFail"));}
  finally{busy=false;joinBtn.disabled=false;}
}
async function playCell(index){
  if(!roomId||!user||busy)return;busy=true;
  try{
    const result=await runTransaction(roomRef(roomId),room=>{
      if(!room||room.status!=="playing"||room.turn!==myMarkValue||!room.players?.O||room.players?.[myMarkValue]?.uid!==user.uid)return;
      const cells=room.board||Array(9).fill("");if(cells[index])return;
      cells[index]=myMarkValue;room.board=cells;
      const winner=winningMark(cells);
      if(winner){room.status="won";room.winner=winner;}
      else if(cells.every(Boolean)){room.status="draw";room.winner=null;}
      else room.turn=myMarkValue==="X"?"O":"X";
      return room;
    });
    if(!result.committed)setError(t("xoMoveError"));
  }catch(e){setError(e.message||t("xoMoveError"));}
  finally{busy=false;}
}
async function rematch(){
  if(!roomId||!user)return;
  try{
    const result=await runTransaction(roomRef(roomId),room=>{
      if(!room||!["won","draw"].includes(room.status))return;
      const mark=myMarkValue;room.rematch=room.rematch||{X:false,O:false};room.rematch[mark]=true;
      if(room.rematch.X&&room.rematch.O){room.board=Array(9).fill("");room.turn="X";room.status="playing";room.winner=null;room.rematch={X:false,O:false};}
      return room;
    });
    if(!result.committed)setError(t("xoRematchWait"));
  }catch(e){setError(e.message||t("xoRematchWait"));}
}
async function exitRoom(){
  if(!roomId)return;
  try{
    await runTransaction(roomRef(roomId),room=>{
      if(!room)return;
      room.status="closed";room.closedAt=Date.now();return room;
    });
  }catch{}
  if(unsubscribeRoom)unsubscribeRoom();unsubscribeRoom=null;roomId=null;myMarkValue=null;roomData=null;gamePanel.hidden=true;setError("");hideModal();
}
document.querySelectorAll('[data-game="xo"]').forEach(button=>button.addEventListener("click",showModal));
document.getElementById("xoClose").addEventListener("click",hideModal);
modal.addEventListener("click",e=>{if(e.target===modal)hideModal();});
createBtn.addEventListener("click",createRoom);joinBtn.addEventListener("click",joinRoom);
board.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>playCell(Number(btn.dataset.cell))));
document.getElementById("xoCopy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(roomId);showToast(t("xoCopied"));}catch{setError(t("xoCopyFail"));}});
document.getElementById("xoRematch").addEventListener("click",rematch);
document.getElementById("xoExit").addEventListener("click",exitRoom);
applyLanguage(currentLang);
applyTheme(localStorage.getItem("joestars-theme")||"dark");
