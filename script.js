/* ===== DIGITAL DETECTIVE - THE SHADOW NETWORK ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- Game data ---------- */
const RANKS = [["Rookie Detective",0],["Junior Investigator",100],["Senior Detective",250],["Cyber Expert",450],["Master Detective",700]];
const BADGES = {first:["🥇","First Case Solved"],sharp:["👁️","Sharp Eyes"],evidence:["🗂️","Evidence Expert"],
  speed:["⚡","Speed Investigator"],perfect:["💎","Perfect Detective"],exposed:["🌐","Shadow Network Exposed"]};
// Each level: evidence cards (ev), one hidden clue, puzzle steps (pick / multi / code) and an ending story.
const LEVELS = [
 {title:"The Fake Email Mystery",diff:"Easy",time:150,desc:"Expose a phishing email and find its sender.",
  story:"Rookie, a staff member almost lost their savings to this email. Spot the red flags, then find the sender. Use 🔍 Scan to reveal hidden header data.",
  ev:[["📧 The Email","From: security@paypa1-support.com. 'Dear Customer, verify within 2 hours or your account is closed! Click: http://paypal.secure-login.xyz'"],["🕒 Mail Log","Sent at 3:05 AM from a campus computer lab."]],
  hidden:"Hidden header: Reply-To vik99@mail.xyz. Vik logged in to lab PC 7 at 3:00 AM.",
  steps:[{type:"multi",q:"Select ALL suspicious parts of the email.",opts:["Sender domain 'paypa1-support.com'","Greeting 'Dear Customer'","Threat: 'verify within 2 hours'","Link to 'secure-login.xyz'","The email has a subject line","Signed 'Support Team'"],ans:[0,1,2,3],hint:"Look for fake spelling, urgency and unknown links.",why:"Fake domain, generic greeting, urgency and a fake link are classic phishing signs."},
  {type:"pick",q:"Who sent the email?",opts:["Vik","Anaya","Rohan"],ans:0,hint:"Match the Reply-To name with the lab login.",why:"Vik's address and lab login match."}],
  end:"Vik confessed. In his bag: a card with a hooded eye. 'The Shadow Network sends its regards.'"},
 {title:"The Missing Password",diff:"Medium",time:180,desc:"Crack a password and find who opened the admin account.",
  story:"An admin account was opened at night. Crack the password using the clues, then find who used it.",
  ev:[["🪪 ID Card","Employee Meera Joshi, born 1999."],["🐾 Desk Photo","A cat named Luna sits beside the keyboard."],["📜 Login Log","3:12 AM: admin account opened from Desk 4."],["📋 Roster","Desk 4: Meera (night shift). Arjun: badge unused. Priya: on leave."]],
  hidden:"Sticky note: 'password = pet name + birth year, all lowercase'.",
  steps:[{type:"code",q:"Crack the admin password.",ans:"luna1999",hint:"Pet name + birth year, no spaces.",why:"Access granted: luna1999."},
  {type:"pick",q:"Who opened the admin account at 3:12 AM?",opts:["Arjun","Meera","Priya"],ans:1,hint:"Check the roster for Desk 4.",why:"Meera sat at Desk 4 on night shift."}],
  end:"Meera was being blackmailed to share access by a user called 'Phantom'."},
 {title:"The Stolen Identity",diff:"Medium-Hard",time:200,desc:"Analyse a fake profile and catch the lying suspect.",
  story:"Someone stole Sana Gupta's identity online. Prove the profile is fake, then compare the suspects' statements with the evidence.",
  ev:[["👤 Profile 'Sana_Real'","Photo found on a stock site. Created 2 days ago. Bio copied from the real Sana."],["💬 Kiran","'I was offline all night. I never touched that profile.'"],["💬 Dev","'My phone was in repair all week.'"],["💬 Tia","'I was at the gym at 1 AM.'"],["🖥️ Server Log","1:04 AM: Kiran's account was active and created a new profile."]],
  hidden:"Repair receipt confirms Dev's phone was in repair all week. Gym desk confirms Tia checked in at 12:50 AM.",
  steps:[{type:"multi",q:"Which details prove the profile is FAKE?",opts:["Photo from a stock site","Created 2 days ago","Has 1000 followers","Bio copied from a real user","Posts are in English"],ans:[0,1,3],hint:"Think about what a real person's profile would NOT have.",why:"Stolen photo, brand-new account and copied bio."},
  {type:"pick",q:"Whose statement is a lie?",opts:["Kiran","Dev","Tia"],ans:0,hint:"Compare each statement with the server log.",why:"The server log shows Kiran online at 1:04 AM."}],
  end:"Kiran admitted he was paid in crypto by 'Phantom'."},
 {title:"The Hidden Digital Trail",diff:"Hard",time:240,desc:"Decode encrypted clues and find the data-leak criminal.",
  story:"A data leak hit the company. The leaker hid the trail in coded clues. Decode them one by one.",
  ev:[["🔐 Encrypted File","Filename EBUB.MFBL: every letter was shifted forward by 1."],["🪞 Reversed Note","A username written backwards: tihoR"],["🚪 Door Log","2:00 AM: server room opened by Rohit's badge."],["🎫 Alibis","Isha was on a flight at 2 AM. Neel was on a video call."]],
  hidden:"File metadata: Author = Phantom. The same name appeared in earlier cases.",
  steps:[{type:"code",q:"Decode the filename (shift each letter back by 1).",ans:"DATALEAK",hint:"E becomes D, B becomes A...",why:"The stolen file was DATA.LEAK."},
  {type:"code",q:"Reverse the note to find the username.",ans:"rohit",hint:"Read 'tihoR' from right to left.",why:"The username is Rohit."},
  {type:"pick",q:"Who leaked the data?",opts:["Rohit","Isha","Neel"],ans:0,hint:"Who has no alibi and used the door badge?",why:"Only Rohit has no alibi."}],
  end:"Rohit was a pawn. Before he was taken away he whispered a code word: SKDQWRP."},
 {title:"The Shadow Network",diff:"Expert",time:300,desc:"Combine every skill to unmask the mastermind.",
  story:"Final case, detective. Connect every earlier case on your evidence board, decode the access phrase and name the mastermind.",
  ev:[["🔱 Logo","The hooded-eye logo appears on Vik's card and the Shadow admin panel."],["🧵 Same IP","The phishing email and the fake profile came from the same IP."],["🔑 Password Pattern","The Shadow panel reuses the pet name + year pattern."],["🔤 Access Phrase","Cipher SKDQWRP: letters shifted forward by 3."],["🎓 Staff List","Admin rights: Prof. Mehra and Director Rao. Only Mehra puts the hooded eye on his slides."]],
  hidden:"Admin panel footer: 'Phantom is a system role, not a real person.'",
  steps:[{type:"multi",q:"Evidence board: select ALL links that connect past cases to the Shadow Network.",opts:["Hooded-eye logo in Vik's case","Same IP in email and fake profile","Reused password pattern","The cafe Wi-Fi was slow","Rohit's lunch receipt"],ans:[0,1,2],hint:"Pick only clues seen in more than one case.",why:"These three clues tie the cases together."},
  {type:"code",q:"Decode the access phrase (shift each letter back by 3).",ans:"PHANTOM",hint:"S becomes P, K becomes H...",why:"Access phrase: PHANTOM."},
  {type:"pick",q:"Who is the mastermind?",opts:["Director Rao","Prof. Mehra","Agent Zed"],ans:1,hint:"Who has admin rights AND uses the hooded eye?",why:"Prof. Mehra is the mastermind."}],
  end:"Prof. Mehra is arrested and the Shadow Network is exposed. You are a true Master Detective!"}
];

/* ---------- Saved player data (LocalStorage) ---------- */
let P = {name:"Agent",xp:0,coins:40,energy:100,done:{},badges:[],scores:[],set:{sfx:1,music:1,anim:1}};
try { P = {...P, ...JSON.parse(localStorage.getItem("ddShadow"))}; } catch(e){}
const save = () => { try { localStorage.setItem("ddShadow", JSON.stringify(P)); } catch(e){} };
let M = null; // current mission state

/* ---------- Sound (Web Audio API) ---------- */
let ac;
function tone(f, d = .12, type = "sine", delay = 0, vol = .12){
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + delay;
  o.type = type; o.frequency.value = f; o.connect(g); g.connect(ac.destination);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.start(t); o.stop(t + d);
}
const play = fn => { if(P.set.sfx) fn(); };
const sfx = {click:()=>tone(500,.07),good:()=>{tone(660,.1);tone(880,.15,"sine",.1)},bad:()=>tone(140,.3,"sawtooth"),
  clue:()=>{tone(1000,.08,"triangle");tone(1400,.15,"triangle",.08)},warn:()=>tone(900,.08,"square",0,.06),
  win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.25,"triangle",i*.15)),
  badge:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,.3,"sine",i*.12))};
// Background ambience: a slow, quiet note loop. Started only after the first click (autoplay rule).
let musicStarted = false;
function startMusic(){
  if(musicStarted) return; musicStarted = true;
  const notes = [110,131,147,165,98];
  setInterval(() => { if(P.set.music) tone(notes[Math.floor(Math.random()*5)], 2, "sine", 0, .04); }, 1800);
}

/* ---------- Helpers: screens, toast, modal, typing, confetti ---------- */
function show(id){
  $$(".screen").forEach(s => s.classList.remove("active")); $("#" + id).classList.add("active");
  $("#nav").classList.toggle("hidden", id === "loading" || id === "intro");
  if(id !== "game") clearInterval(M && M.timer);
  ({dash:renderDash, missions:renderMissions, profile:renderProfile, settings:renderSettings})[id]?.();
  window.scrollTo(0, 0);
}
function toast(msg, kind = ""){
  const t = $("#toast"); t.textContent = msg; t.className = "show " + kind;
  clearTimeout(t._t); t._t = setTimeout(() => t.className = "", 3200);
}
function modal(html, buttons){
  $("#mBody").innerHTML = html; $("#mBtns").innerHTML = "";
  buttons.forEach(([label, fn]) => { const b = document.createElement("button"); b.className = "btn"; b.textContent = label;
    b.onclick = () => { $("#modal").classList.add("hidden"); sfx.click && play(sfx.click); fn && fn(); }; $("#mBtns").appendChild(b); });
  $("#modal").classList.remove("hidden");
}
function typeText(el, text){   // typing effect for detective dialogue
  clearInterval(el._t); el.textContent = ""; if(!P.set.anim){ el.textContent = text; return; }
  let i = 0; el._t = setInterval(() => { el.textContent += text[i++] || ""; if(i >= text.length) clearInterval(el._t); }, 22);
}
function confetti(){
  if(!P.set.anim) return;
  for(let i = 0; i < 40; i++){ const s = document.createElement("span"); s.className = "conf"; s.textContent = ["🎉","⭐","✨","💎"][i % 4];
    s.style.left = Math.random() * 100 + "vw"; s.style.animationDelay = Math.random() + "s"; document.body.appendChild(s); setTimeout(() => s.remove(), 4500); }
}
function countUp(el, to){      // animated XP / score counter
  let n = 0; const step = Math.max(1, Math.ceil(to / 40));
  const t = setInterval(() => { n = Math.min(to, n + step); el.textContent = n; if(n >= to) clearInterval(t); }, 25);
}
const rankIndex = () => RANKS.reduce((r, x, i) => P.xp >= x[1] ? i : r, 0);
const unlocked = i => i === 0 || !!P.done[i - 1];
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");

/* ---------- Dashboard, missions, profile, settings ---------- */
function renderDash(){
  const r = rankIndex(), next = RANKS[r + 1], base = RANKS[r][1];
  const pct = next ? (P.xp - base) / (next[1] - base) * 100 : 100;
  $("#dashBody").innerHTML = `<div class="glass"><h3>🕵️ ${P.name}</h3><p>Rank: <b>${RANKS[r][0]}</b></p>
    <div class="bar"><i style="width:0" data-w="${pct}"></i></div><small>${P.xp} XP ${next ? "/ " + next[1] + " for next rank" : "(max rank)"}</small></div>
   <div class="grid" style="margin-top:12px">
    <div class="glass"><div class="stat">${P.xp}</div>Total XP</div><div class="glass"><div class="stat">${P.coins}</div>🪙 Coins</div>
    <div class="glass"><div class="stat">${P.energy}</div>⚡ Energy</div><div class="glass"><div class="stat">${Object.keys(P.done).length}/5</div>Missions done</div></div>
   <div class="glass" style="margin-top:12px"><h3>Badges</h3>${badgeRow()}</div>
   <div class="row" style="margin-top:12px"><button class="btn" data-go="missions">▶ Missions</button>
   <button class="btn ghost" id="recharge">🔋 Recharge (20 🪙)</button></div>`;
  setTimeout(() => $$("[data-w]").forEach(b => b.style.width = b.dataset.w + "%"), 50);
  $("#recharge").onclick = () => {
    if(P.energy >= 100) return toast("Energy is already full.");
    if(P.coins < 20) return toast("You need 20 coins to recharge.", "bad");
    P.coins -= 20; P.energy = Math.min(100, P.energy + 30); save(); play(sfx.good); renderDash();
  };
}
const badgeRow = () => Object.entries(BADGES).map(([k, b]) => `<span class="badge ${P.badges.includes(k) ? "" : "off"}" title="${b[1]}">${b[0]}</span>`).join("");
function renderMissions(){
  $("#missionList").innerHTML = LEVELS.map((l, i) => {
    const open = unlocked(i), d = P.done[i];
    return `<div class="glass mission ${open ? "" : "locked"}"><h3>Level ${i + 1}: ${l.title}</h3><p>${l.desc}</p>
     <p>Difficulty: <b>${l.diff}</b> · ⏱️ ${l.time}s<br>Reward: ${40 * (i + 1)}+ XP, coins</p>
     <p>${d ? "✅ Completed · best " + d.score : open ? "🔓 Unlocked" : "🔒 Locked"}</p>
     <button class="btn small" data-m="${i}" ${open ? "" : "disabled"}>${d ? "↻ Replay" : "▶ Play"}</button></div>`; }).join("");
  $$("[data-m]").forEach(b => b.onclick = () => { sfx.click && play(sfx.click); startMission(+b.dataset.m); });
}
function renderProfile(){
  const best = Object.entries(P.done).map(([i, d]) => `<tr><td>Level ${+i + 1}</td><td>${d.score}</td><td>${d.acc}%</td></tr>`).join("") || "<tr><td>No missions yet</td></tr>";
  const board = P.scores.map((s, i) => `<tr><td>#${i + 1}</td><td>${s.name}</td><td>L${s.lvl}</td><td>${s.score}</td></tr>`).join("") || "<tr><td>No scores yet</td></tr>";
  $("#profBody").innerHTML = `<div class="grid"><div class="glass"><div class="stat">${RANKS[rankIndex()][0]}</div>Rank</div>
    <div class="glass"><div class="stat">${Object.keys(P.done).length}</div>Missions completed</div>
    <div class="glass"><div class="stat">${P.xp} XP · ${P.coins} 🪙</div>Collected rewards</div></div>
    <div class="glass" style="margin-top:12px"><h3>Badges</h3>${badgeRow()}</div>
    <div class="glass" style="margin-top:12px"><h3>Best scores and accuracy</h3><table><tr><th>Mission</th><th>Score</th><th>Accuracy</th></tr>${best}</table></div>
    <div class="glass" style="margin-top:12px"><h3>🏆 Leaderboard</h3><p><small>Scores are stored locally on this browser only. This is not an online server.</small></p><table>${board}</table></div>`;
}
function renderSettings(){
  const on = v => v ? "ON" : "OFF";
  $("#setSfx").textContent = "🔊 Sound effects: " + on(P.set.sfx); $("#setMusic").textContent = "🎵 Music: " + on(P.set.music);
  $("#setAnim").textContent = "✨ Animations: " + on(P.set.anim);
  $("#qSfx").textContent = "🔊 SFX " + on(P.set.sfx); $("#qMusic").textContent = "🎵 Music " + on(P.set.music);
  document.body.classList.toggle("noanim", !P.set.anim);
}
function toggleSetting(k){ P.set[k] = P.set[k] ? 0 : 1; save(); renderSettings(); startMusic(); }

/* ---------- Mission gameplay ---------- */
function startMission(i){
  if(P.energy <= 0) return toast("No energy left! Recharge on the dashboard or wait for it to refill.", "bad");
  const L = LEVELS[i];
  M = {i, L, step:0, right:0, wrong:0, hints:0, time:L.time, paused:false, scanned:false, flipped:new Set(), over:false};
  $("#gTitle").textContent = `L${i + 1}: ${L.title}`; $("#journal").innerHTML = ""; typeText($("#story"), L.story);
  $("#evBox").innerHTML = L.ev.map((e, n) => `<div class="flip" data-e="${n}"><div><span class="f">🔒 Evidence ${n + 1}</span><span class="b"><b>${e[0]}</b><br>${e[1]}</span></div></div>`).join("");
  $$(".flip").forEach(c => c.onclick = () => flipCard(c));
  addJournal(`Case opened: ${L.title}`); renderStep(); updateHud(); show("game");
  M.timer = setInterval(tick, 1000);
}
function tick(){
  if(M.paused || M.over) return;
  M.time--; updateHud();
  if(M.time <= 10 && M.time > 0) play(sfx.warn);   // countdown warning
  if(M.time <= 0) finish("fail", "Time ran out!");
}
function updateHud(){
  $("#gTime").textContent = Math.max(0, M.time); $("#gCoins").textContent = P.coins;
  $("#gEnergy").style.width = P.energy + "%"; $(".hud").classList.toggle("warn", M.time <= 10);
}
function addJournal(text){ const li = document.createElement("li"); li.textContent = text; $("#journal").appendChild(li); }
function flipCard(card){
  card.classList.toggle("on"); const n = +card.dataset.e;
  if(!M.flipped.has(n)){ M.flipped.add(n); play(sfx.clue); addJournal(M.L.ev[n][0] + ": " + M.L.ev[n][1]); }
}
function renderStep(){
  const s = M.L.steps[M.step]; let h = `<h3>Puzzle ${M.step + 1}/${M.L.steps.length}: ${s.q}</h3>`;
  if(s.type === "code") h += `<input id="codeIn" placeholder="Type your answer" autocomplete="off"><br><button class="btn" id="sub">Submit</button>`;
  else { h += s.opts.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join("");
    if(s.type === "multi") h += `<button class="btn" id="sub">Submit selection</button>`; }
  $("#stepBox").innerHTML = h + `<p id="hintBox"></p>`;
  $$(".opt").forEach(b => b.onclick = () => { play(sfx.click);
    if(s.type === "pick") checkAnswer(+b.dataset.i); else b.classList.toggle("sel"); });
  $("#sub").onclick = () => checkAnswer();
}
function checkAnswer(pickIndex){
  if(M.over || M.paused) return;
  const s = M.L.steps[M.step]; let ok = false;
  if(s.type === "pick") ok = pickIndex === s.ans;
  if(s.type === "multi"){
    const chosen = $$(".opt.sel").map(b => +b.dataset.i);
    if(!chosen.length) return toast("Select at least one option first.");
    ok = chosen.length === s.ans.length && s.ans.every(a => chosen.includes(a));
  }
  if(s.type === "code"){
    const v = $("#codeIn").value; if(!norm(v)) return toast("Type an answer first.");
    ok = norm(v) === norm(s.ans);
  }
  if(ok){
    M.right++; play(sfx.good); toast("✅ " + s.why, "good"); addJournal("Solved: " + s.why); M.step++;
    if(M.step >= M.L.steps.length) setTimeout(() => finish("done"), 900); else renderStep();
  } else {
    M.wrong++; play(sfx.bad); P.energy = Math.max(0, P.energy - (4 + 3 * (M.i + 1))); save();   // harder levels cost more energy
    document.body.classList.add("shake"); setTimeout(() => document.body.classList.remove("shake"), 400);
    toast("❌ Not quite. Check the evidence and try again.", "bad"); updateHud();
    if(P.energy <= 0) finish("fail", "You ran out of energy!");
  }
}
$("#hintBtn").onclick = () => {
  if(!M || M.over) return;
  if(P.coins < 10) return toast("A hint costs 10 coins.", "bad");
  P.coins -= 10; M.hints++; save(); updateHud(); play(sfx.clue);
  $("#hintBox").textContent = "💡 " + M.L.steps[M.step].hint;
};
$("#scanBtn").onclick = () => {
  if(!M || M.over) return;
  if(M.scanned) return toast("You already scanned this scene.");
  M.scanned = true; play(sfx.clue); toast("🔍 Hidden clue found!", "good"); addJournal("🔍 " + M.L.hidden);
};
$("#pauseBtn").onclick = () => {
  if(!M || M.over) return; M.paused = true;
  modal("<h2>⏸ Paused</h2><p>The timer is stopped.</p>", [["▶ Resume", () => M.paused = false]]);
};

/* ---------- Finishing a mission: outcome, rewards, badges ---------- */
function finish(kind, reason){
  if(M.over) return; M.over = true; clearInterval(M.timer);
  const tries = M.right + M.wrong, acc = tries ? Math.round(M.right / tries * 100) : 0;
  let outcome = kind === "fail" ? "fail" : M.wrong === 0 ? "perfect" : acc >= 60 ? "partial" : "wrong";
  const lvl = M.i + 1, solved = outcome === "perfect" || outcome === "partial";
  const xp = outcome === "perfect" ? 60 * lvl + 50 : outcome === "partial" ? 40 * lvl : 10;
  const coins = outcome === "perfect" ? 30 + 10 * lvl : outcome === "partial" ? 20 + 5 * lvl : 5;
  const score = Math.max(0, M.right * 100 + M.time * 3 + P.energy * 2 - M.hints * 20);
  P.xp += xp; P.coins += coins; let newBadges = [];
  if(solved){
    P.energy = Math.min(100, P.energy + 15);
    const old = P.done[M.i]; P.done[M.i] = {score: Math.max(score, old ? old.score : 0), acc: Math.max(acc, old ? old.acc : 0)};
    P.scores.push({name: P.name, lvl, score}); P.scores.sort((a, b) => b.score - a.score); P.scores = P.scores.slice(0, 5);
    const earn = {first:true, sharp:acc >= 90, evidence:M.flipped.size === M.L.ev.length, speed:M.time > M.L.time / 2,
      perfect:outcome === "perfect", exposed:M.i === 4};
    Object.entries(earn).forEach(([k, v]) => { if(v && !P.badges.includes(k)){ P.badges.push(k); newBadges.push(k); } });
  }
  save();
  const titles = {perfect:"💎 Perfect Investigation!", partial:"🟡 Partially Correct Investigation", wrong:"🔴 Incorrect Conclusion", fail:"💥 Mission Failed"};
  const text = {perfect:"Flawless work. " + M.L.end, partial:"Case closed, but with some mistakes. " + M.L.end,
    wrong:"Too many wrong conclusions. The culprit slipped away. Replay to try again.", fail:(reason || "") + " The trail went cold. Try again."};
  $("#resBody").innerHTML = `<h2>${titles[outcome]}</h2><p class="typed" id="resTxt"></p>
   <div class="grid"><div class="glass"><div class="stat" id="rScore">0</div>Score</div><div class="glass"><div class="stat">${acc}%</div>Accuracy</div>
   <div class="glass"><div class="stat" id="rXp">0</div>XP earned</div><div class="glass"><div class="stat" id="rCoin">0</div>🪙 Coins earned</div></div>
   <div class="row" style="margin-top:12px">${solved && M.i < 4 ? `<button class="btn" id="nextBtn">Next Level ▶</button>` : ""}
   <button class="btn ghost" id="replayBtn">↻ Replay</button><button class="btn ghost" data-go="missions">Missions</button></div>`;
  show("result"); typeText($("#resTxt"), text[outcome]); countUp($("#rScore"), score); countUp($("#rXp"), xp); countUp($("#rCoin"), coins);
  $("#replayBtn").onclick = () => startMission(M.i);
  if($("#nextBtn")) $("#nextBtn").onclick = () => startMission(M.i + 1);
  if(solved){ play(sfx.win); confetti(); }
  else play(sfx.bad);
  showBadges(newBadges);
}
function showBadges(list){        // badge-unlock celebration, one popup per badge
  if(!list.length) return;
  const k = list.shift(), b = BADGES[k];
  setTimeout(() => { play(sfx.badge); confetti(); toast("🏅 Achievement unlocked: " + b[1], "good");
    modal(`<div style="font-size:4rem">${b[0]}</div><h2>Badge Unlocked!</h2><p>${b[1]}</p>`, [["Awesome!", () => showBadges(list)]]); }, 1500);
}

/* ---------- Setup: buttons, loading screen, background particles ---------- */
document.addEventListener("click", e => {          // all [data-go] buttons switch screens
  const g = e.target.closest("[data-go]"); if(g){ startMusic(); play(sfx.click); show(g.dataset.go); }
});
$("#startBtn").onclick = () => {
  const n = $("#nameIn").value.trim(); if(n) P.name = n; save(); startMusic(); play(sfx.good); show("dash");
};
$("#setSfx").onclick = $("#qSfx").onclick = () => toggleSetting("sfx");
$("#setMusic").onclick = $("#qMusic").onclick = () => toggleSetting("music");
$("#setAnim").onclick = () => toggleSetting("anim");
$("#restartBtn").onclick = () => modal("<h2>Restart game?</h2><p>All progress, badges and scores will be deleted.</p>",
  [["Cancel"], ["Yes, restart", () => { localStorage.removeItem("ddShadow"); location.reload(); }]]);
setInterval(() => { if(P.energy < 100){ P.energy++; save(); if(M && !M.over) updateHud(); } }, 10000);   // slow energy recovery

let pct = 0;
const loader = setInterval(() => {
  pct += 5; $("#loadBar").style.width = pct + "%";
  $("#loadTxt").textContent = pct < 50 ? "Booting forensic systems..." : "Decrypting case files...";
  if(pct >= 100){ clearInterval(loader); $("#nameIn").value = P.name === "Agent" ? "" : P.name; show("intro");
    typeText($("#introType"), "Welcome, recruit. A hacker group called the Shadow Network is attacking us. Solve 5 cases and expose them."); }
}, 100);
renderSettings();

const cv = $("#bg"), cx = cv.getContext("2d"); let dots = [];
function resize(){ cv.width = innerWidth; cv.height = innerHeight; dots = Array.from({length:55}, () => ({x:Math.random()*cv.width, y:Math.random()*cv.height, r:Math.random()*2+.5, v:Math.random()*.4+.1})); }
resize(); addEventListener("resize", resize);
(function drawParticles(){
  cx.clearRect(0, 0, cv.width, cv.height);
  if(P.set.anim) dots.forEach(d => { d.y -= d.v; if(d.y < 0) d.y = cv.height; cx.fillStyle = "rgba(11,111,168,.45)"; cx.beginPath(); cx.arc(d.x, d.y, d.r, 0, 7); cx.fill(); });
  requestAnimationFrame(drawParticles);
})();