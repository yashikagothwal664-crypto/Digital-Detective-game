/* ===== DIGITAL DETECTIVE - THE SHADOW NETWORK ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- Game data ---------- */
const RANKS = [["Rookie Detective",0],["Junior Investigator",100],["Senior Detective",250],["Cyber Expert",450],["Master Detective",700],["Elite Hunter",1200],["Cyber Commander",2500],["Shadow Breaker",5000],["Legendary Detective",9000],["Grandmaster",15000]];
const BADGES = {
  first:["🥇","First Case Solved","Solve any case."],sharp:["👁️","Sharp Eyes","Finish a case with 90%+ accuracy."],
  evidence:["🗂️","Evidence Expert","Flip every evidence card in a solved case."],speed:["⚡","Speed Investigator","Solve with more than half the time left."],
  perfect:["💎","Perfect Detective","Solve a case with zero mistakes."],exposed:["🌐","Shadow Network Exposed","Finish Chapter 1 (Level 5)."],
  ch2:["🕸️","Web Walker","Finish Chapter 2 (Level 10)."],ch3:["🔌","Grid Guardian","Finish Chapter 3 (Level 15)."],
  ch4:["🧬","Protocol Breaker","Finish Chapter 4 (Level 20)."],ch5:["🧨","Zero-Day Hunter","Finish Chapter 5 (Level 25)."],
  legend:["👑","Legendary Detective","Finish Level 30 and unmask Phantom."],
  ten:["🔟","Double Digits","Complete 10 different levels."],twenty:["🎖️","Veteran","Complete 20 different levels."],
  nohint:["🧠","Mind Reader","Perfect case from Level 6 on without using any hint."],clutch:["⏳","Clutch Master","Solve with 15 seconds or less left."],
  lightning:["🌩️","Lightning Mind","Solve with 75%+ of the time left."],iron:["🛡️","Iron Nerves","Solve Level 10+ with energy still at 90+."],
  comeback:["🔄","Comeback Kid","Solve a level you failed before."],streak3:["🎩","Hat-Trick","3 perfect cases in a row."],
  streak5:["🔥","Unstoppable","5 perfect cases in a row."],scanner:["🔭","Scan Master","Use Scan in 10 solved cases."],
  rich:["🤑","Coin Collector","Hold 500 coins at once."],elite:["⭐","Elite Rank","Reach the rank Elite Hunter."]};
const CHAPTERS = ["The Shadow Network","Dark Descent","Operation Blackout","Phantom Protocol","Zero Day","Endgame"];
const pk=(q,opts,ans,hint,why)=>({type:"pick",q,opts,ans,hint,why}), mu=(q,opts,ans,hint,why)=>({type:"multi",q,opts,ans,hint,why}),
  cd=(q,ans,hint,why)=>({type:"code",q,ans,hint,why}), lv=(title,diff,time,desc,story,ev,hidden,steps,end)=>({title,diff,time,desc,story,ev,hidden,steps,end});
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
  end:"Prof. Mehra is arrested and the Shadow Network is exposed. You are a true Master Detective! But a last message appears: 'Phantom was only a role. Someone else wears the mask now.'"},
 /* ===== Chapter 2: Dark Descent ===== */
 lv("The Wi-Fi Impostor","Medium",180,"Unmask a fake cafe hotspot.","Customers lost money after using the cafe Wi-Fi. Find out which network is fake and who runs it.",
  [["📶 Network List","CafeFree_WiFi (open, very strong signal), CafeFree-WiFi (password, normal signal), Cafe_Guest (password)."],["💳 Complaints","Three customers lost money after banking on 'CafeFree_WiFi'."],["📱 Device Scan","The open hotspot's MAC address belongs to a phone registered to Zane Ali."]],
  "Router log: the cafe's real router never broadcast 'CafeFree_WiFi'.",
  [mu("Which signs show a fake 'evil twin' network?",["Open network with no password","Name almost identical to the real one","Unusually strong signal","The cafe sells coffee","Cafe has a menu"],[0,1,2],"Compare it with the real network.","Open access, a look-alike name and a too-strong signal are classic evil-twin signs."),
  pk("Who ran the fake hotspot?",["Zane","Mira","The cafe owner"],0,"Check the Device Scan.","The MAC address belongs to Zane's phone.")],
  "Zane carried a USB stick stamped with the hooded eye. The Shadow Network is not finished."),
 lv("The Secret Message","Medium",190,"Decode a cipher and trace its origin.","An intercepted forum post hides a code word. Decode it and find where it was sent from.",
  [["🔤 Intercepted Text","VKDGRZ: every letter was shifted forward by 3."],["📛 Forum Post","The post was sent from IP 10.0.0.9 at 11:11 PM."],["🌐 IP Table","10.0.0.4 = Cafe. 10.0.0.7 = Dorm. 10.0.0.9 = Library PC."]],
  "The Library PC was booked by a guest named 'P'.",
  [cd("Decode the word (shift each letter back by 3).","shadow","V becomes S, K becomes H...","The code word is SHADOW."),
  pk("Where was the message sent from?",["Cafe","Library","Dorm"],1,"Match the IP address with the table.","10.0.0.9 is the Library PC.")],
  "The word SHADOW was a signal to wake sleeping agents."),
 lv("The Fake Invoice","Medium-Hard",210,"Stop a fraudulent payment.","Accounts almost paid a fake invoice. Find the red flags and the person whose login was abused.",
  [["🧾 Invoice","From 'Acme Supplies'. File name: invoice.pdf.exe. 'Pay today!' New bank account ends in 9027."],["📒 Vendor Record","Acme's real bank account ends in 4410."],["🖊️ Approval Log","Approved under Leela's login at 6:58 PM from Desk 9. Leela was in another city."],["📋 Desk Map","Desk 9 belongs to Omar, an accounts intern."]],
  "Omar says a 'recruiter' asked him for his office login last week.",
  [mu("Select ALL red flags on the invoice.",["File ends in .pdf.exe","Bank account differs from the vendor record","'Pay today' pressure","The invoice has a number","The logo is blue"],[0,1,2],"Check the file, the money and the pressure.","A fake file type, wrong account and urgency are all red flags."),
  pk("Who really approved the payment using Leela's login?",["Leela","Omar","Acme"],1,"Leela was away. Who sits at Desk 9?","Omar sat at Desk 9.")],
  "Omar was tricked by a recruiter linked to the Shadow Network."),
 lv("The Deleted Files","Hard",230,"Recover a deleted report and decode the last editor.","A key report was deleted. Preserve the evidence correctly and decode who last saved it.",
  [["🗑️ Recycle Bin","report_final.docx deleted at 4:40 PM."],["💽 Backup","Restore point 'Backup_0415' holds the original file."],["🔡 Last Saved By","Hex codes: 4C 61 6E 61 (ASCII)."]],
  "Hex table: 41 = A, 4C = L, 61 = a, 6E = n.",
  [pk("What should you do FIRST to protect the evidence?",["Format the disk and start fresh","Restore from the backup copy and leave the original disk untouched","Keep using the PC normally"],1,"Never alter the original evidence.","Work on a copy and keep the original untouched."),
  cd("Decode the hex codes into the editor's name.","lana","4C is L, 61 is a.","The last editor was Lana.")],
  "Lana was a contractor who vanished the same night."),
 lv("The Phantom Calls","Hard",240,"Beat a phone scam and name the victim.","Three people got scam calls. Learn the tricks, decode the caller ID and find who lost money.",
  [["📞 Call Log","Calls at 9:00, 9:15 and 9:30 PM from the same number."],["🔊 Voice Note","'Your account is blocked. Tell me your OTP now.'"],["🪞 Caller ID","Display name: motnahP"],["💬 Victims","Neel and Ria hung up. Sam shared his OTP and lost money."]],
  "Sam's phone has a final text: 'BLACKOUT in 5 days.'",
  [mu("Select ALL vishing (voice phishing) red flags.",["Asks for an OTP","Claims the account is blocked","Creates urgency","Call came in the evening","The caller was polite"],[0,1,2],"Real banks never ask for your OTP.","Asking for OTPs, fake blocks and urgency are scam tricks."),
  cd("Reverse the caller ID to read the name.","phantom","Read 'motnahP' from right to left.","The caller ID says Phantom."),
  pk("Who lost money?",["Neel","Ria","Sam"],2,"Who shared the OTP?","Sam shared his OTP.")],
  "Sam's warning text starts a countdown. Operation Blackout begins."),
 /* ===== Chapter 3: Operation Blackout ===== */
 lv("The Power Grid Alert","Hard",240,"Find the weak passwords behind a grid breach.","Hackers entered the power grid control system. Find how and propose the right fix.",
  [["⚡ Control Log","Login admin/admin123 succeeded. The same password is used on 3 substations."],["📜 Policy","Passwords need 12+ characters, mixed case and must be unique per system."],["👷 Staff","Engineer Bala set all the passwords."]],
  "Two-factor login was disabled 'for convenience'.",
  [mu("Which mistakes allowed the breach?",["Easy password 'admin123'","Same password on 3 substations","Password too short","A password with symbols","Changing it every month"],[0,1,2],"Compare with the policy.","Weak, short and reused passwords broke the policy."),
  pk("What is the BEST fix?",["Unique long passwords plus 2FA","Write passwords on sticky notes","Share one strong password"],0,"Think unique and layered.","Unique strong passwords plus 2FA is best.")],
  "Bala was careless, not guilty. Someone else knew the passwords."),
 lv("The Ransom Note","Hard",250,"Respond to ransomware and decode the attacker's hint.","Every file was renamed .locked. Decode the attacker's slip and choose the right response.",
  [["📝 Ransom Note","'Pay 2 BTC in 48 hours or lose everything.'"],["💻 Left Behind","Binary text: 01001011 01000101 01011001"],["🗂️ Backups","Offline backups from last night are safe."]],
  "ASCII: 01001011 = 75 = K, 01000101 = 69 = E, 01011001 = 89 = Y.",
  [cd("Decode the binary (ASCII).","key","75 is K, 69 is E, 89 is Y.","The attacker left the word KEY."),
  pk("What is the right response?",["Pay immediately","Isolate systems, restore from backups, report it","Ignore it"],1,"Do not reward criminals; use clean backups.","Isolate, restore from offline backups and report.")],
  "The decryption key was never real. The attack was a distraction."),
 lv("The Insider","Hard",260,"Find who copied data in the server room.","Data was copied to a USB drive at 1:32 AM. Work out who was inside.",
  [["🚪 Access Log","Tara: in 12:50, out 1:00. Uday: in 1:25, out 1:45. Veer: in 1:50."],["💾 File Transfer","Large copy to USB at 1:32 AM."],["📸 CCTV","The room was empty between 1:00 and 1:25."]],
  "Uday's badge was used twice to re-enter at 1:25.",
  [pk("Who was inside at 1:32 AM?",["Tara","Uday","Veer"],1,"Check who was inside at that time.","Only Uday was in the room at 1:32."),
  cd("How many minutes after Uday entered did the copy start?","7","Subtract 1:25 from 1:32.","1:32 minus 1:25 is 7 minutes.")],
  "Uday copied the files for 'a friend with a hooded-eye ring'."),
 lv("The Botnet Map","Hard",270,"Understand a botnet attack and stop it.","4,000 devices attacked a server at the same second. Name the attack and the defenses.",
  [["🌍 Traffic","Server 203.0.113.5 got 4,000 requests in one second from different devices."],["📷 Devices","Infected smart cameras with factory-default passwords."],["🛡️ Toolbox","Rate limiting, firmware updates, password changes."]],
  "All cameras were bought in the same batch and share one default password.",
  [pk("What type of attack is this?",["Phishing","DDoS","Shoulder surfing"],1,"Many devices flood one server.","A Distributed Denial of Service (DDoS) attack."),
  mu("Which actions help stop it?",["Change default device passwords","Update firmware","Rate-limit traffic","Keep default passwords","Disable all updates"],[0,1,2],"Fix the devices and limit the flood.","Hardening devices and limiting traffic helps.")],
  "The botnet was rented out. The renter's name: Rohan, a fired engineer."),
 lv("Blackout Showdown","Expert",300,"Stop the blackout before the counter hits zero.","The grid kill switch is armed. Decode both fragments, then name who triggered it.",
  [["🔌 Fragment A","XYTU: letters shifted forward by 5."],["🧩 Fragment B","hctiws: written backwards."],["👤 HR Record","Rohan was fired last week, but his badge was never disabled."],["🧑 Others","Bala and Tara have valid alibis."]],
  "Kill-switch panel footer: 'Property of Phantom Protocol'.",
  [cd("Decode Fragment A (shift each letter back by 5).","stop","X becomes S, Y becomes T...","Fragment A is STOP."),
  cd("Reverse Fragment B.","switch","Read 'hctiws' from right to left.","Fragment B is SWITCH."),
  pk("Who triggered the blackout?",["Bala","Rohan","Tara"],1,"Who still had access without a right to it?","Rohan's badge still worked.")],
  "The blackout is stopped. Rohan's laptop wears a sticker: 'Phantom Protocol'."),
 /* ===== Chapter 4: Phantom Protocol ===== */
 lv("The Social Engineer","Expert",280,"Spot a manipulator and respond correctly.","A caller pretended to be IT and almost got a security code. Study the call.",
  [["📞 Transcript","'Hi, I'm from IT. The CEO is locked out. Read me your code, quickly!'"],["🏷️ Visitor Badge","The caller's visitor badge expired yesterday."],["📋 Company Rule","Never share codes by phone."]],
  "The caller used the name of a real manager found on LinkedIn.",
  [mu("Which social-engineering tactics were used?",["Pretending to be IT","Urgency and authority","Asking for a secret code","Offering a gift card","Showing a real ID"],[0,1,2],"Who? How fast? What did they want?","Fake identity, pressure and a secret code request."),
  pk("What is the best response?",["Hang up and call IT on the official number","Read half the code","Ask them to email it"],0,"Verify through a trusted channel.","Always verify through an official number.")],
  "The caller used a voice changer registered to the Phantom Protocol."),
 lv("The Metadata Trail","Expert",290,"Read hidden photo data to find a location.","A threatening photo was posted online. Its hidden data can reveal where and when it was taken.",
  [["🖼️ Photo Data","GPS 23.2599 N, 77.4126 E. Taken at 8:15 PM."],["🗺️ Map Table","Bhopal ≈ 23.26 N, 77.41 E. Mumbai ≈ 19.08 N, 72.88 E. Delhi ≈ 28.61 N, 77.21 E."]],
  "The camera's serial number matches a phone sold to Dr. Sen's lab.",
  [pk("Where was the photo taken?",["Bhopal","Mumbai","Delhi"],0,"Compare the GPS numbers.","The coordinates match Bhopal."),
  cd("Write the time in 24-hour format, like 0930.","2015","8 PM is 20:00.","8:15 PM is 2015.")],
  "Lesson: turn off GPS tags before sharing photos."),
 lv("The Two-Factor Trap","Expert",300,"Beat a live phishing page.","A fake bank page asks for your password AND your SMS code. Understand the trap.",
  [["📱 SMS","'Your code is 482913. Never share it.'"],["🎣 Fake Page","URL: bank-secure.help. Asks for password and code."],["🧠 Tip","The real bank domain is bank.com."]],
  "The fake page forwards every typed value to the attacker instantly.",
  [pk("Why is this page dangerous?",["It relays your code to the attacker in real time","2FA is useless","SMS arrives late"],0,"The attacker uses your code immediately.","The code is relayed live to the attacker."),
  mu("Which habits keep you safe?",["Use an authenticator app","Use a hardware security key","Share the code with support","Check the URL before typing","Reply to the SMS with the code"],[0,1,3],"Strong 2FA plus a careful look at the URL.","Authenticator apps, keys and URL checks help.")],
  "The kit belongs to a reseller who sold it to Dr. Sen."),
 lv("The Encrypted Vault","Expert",310,"Open the vault with a passphrase and PIN.","The vault holds Phantom's plans. Crack the passphrase and the PIN.",
  [["🔐 Passphrase Hint","First letters of 'Shadows Never Sleep Under Moonlight'."],["🔢 PIN Hint","Number of letters in PROTOCOL, multiplied by 2."],["📜 Warning","Three wrong tries lock the vault."]],
  "Scratched inside the vault door: 'Long random words beat clever tricks'.",
  [cd("Enter the passphrase (first letters in order).","snsum","S, N, S, U, M.","The passphrase is SNSUM."),
  cd("Enter the PIN.","16","PROTOCOL has 8 letters.","8 times 2 is 16."),
  pk("Which password style is strongest?",["123456","Your pet's name","A passphrase of random words"],2,"Long and unpredictable wins.","Random passphrases are hard to guess.")],
  "Inside: a plan with four steps and an author field."),
 lv("The Phantom Protocol","Expert",320,"Link the four attack steps and name the planner.","The vault plan lists four steps: phishing, fake network, insider, blackout. Who wrote it?",
  [["📜 Protocol","Step 1 phishing, Step 2 fake network, Step 3 insider, Step 4 blackout."],["🧾 Metadata","Author field: nes rD (written backwards)."],["👥 Suspects","Director Rao, Dr. Sen, Agent Zed."]],
  "Dr. Sen's lab key opened the vault room last Friday.",
  [mu("Select ALL clues that connect Chapters 2 and 3.",["Zane's USB stick had the hooded eye","Rohan's laptop had the Phantom Protocol sticker","Sam's text predicted the BLACKOUT","Calls came in the evening","The cafe sells coffee"],[0,1,2],"Look for clues that repeat in different cases.","The logo, sticker and warning tie the cases together."),
  cd("Reverse the author field to read the name.","drsen","Reverse 'nes rD'.","The author is Dr Sen."),
  pk("Who wrote the protocol?",["Director Rao","Dr. Sen","Agent Zed"],1,"Use the author field.","Dr. Sen wrote it.")],
  "Dr. Sen smiles: 'You caught a name. Not the network.'"),
 /* ===== Chapter 5: Zero Day ===== */
 lv("The Zero-Day Alert","Expert",300,"React to an unknown software flaw.","A flaw with no patch is being attacked right now. Choose the right defense.",
  [["🐞 Bug Report","Unknown flaw in the login module. No vendor patch exists. Attacks began 3 hours ago."],["🧯 Options","Isolate systems, add monitoring, apply vendor workaround."]],
  "The attack started minutes after a Phantom forum post.",
  [pk("What is a zero-day?",["A flaw unknown to the vendor with no patch","A bug fixed long ago","A day off"],0,"Zero days to fix it.","A zero-day has no patch yet."),
  mu("Which immediate steps are right?",["Isolate affected systems","Add extra monitoring","Wait for attackers to leave","Apply the vendor workaround","Delete all logs"],[0,1,3],"Contain first, hide nothing.","Isolate, monitor and use workarounds.")],
  "The flaw was sold to Phantom for 50,000 coins."),
 lv("Log Detective","Expert",310,"Read server logs to catch the intruder.","A server log shows a break-in. Read it like a detective.",
  [["📄 Log","10:01 login fail (ana) x1. 10:02 login fail (root) x40. 10:03 login success (root). 10:04 download db.zip."],["🌐 Source","Attacker IP 198.51.100.23 through an unknown proxy."]],
  "Root's password was 'welcome1', found in a leaked list.",
  [pk("Which attack happened?",["Phishing","Brute force","SQL injection"],1,"Many guesses, then success.","Many password guesses means brute force."),
  cd("How many failed root logins were there?","40","Read the 10:02 line.","There were 40 failed attempts."),
  pk("Which account was compromised?",["ana","guest","root"],2,"Who logged in successfully?","The root account.")],
  "The stolen file db.zip holds every customer record."),
 lv("SQL Injection Scene","Expert",320,"Understand and fix a database attack.","A search box leaked the entire user table. See why.",
  [["⌨️ Input Used","' OR '1'='1"],["🧱 Code","query = \"SELECT * FROM users WHERE name='\" + input + \"'\""]],
  "The web server shows raw database errors to visitors.",
  [pk("What does the input do?",["Nothing","Makes the condition always true and dumps all users","Deletes the page"],1,"'1'='1' is always true.","It makes the WHERE condition always true."),
  mu("Which are good defenses?",["Parameterized queries","Input validation","Gluing user input into queries","Least-privilege database accounts","Showing raw error messages"],[0,1,3],"Separate code from data.","Parameterized queries, validation and least privilege.")],
  "The vulnerable site was Phantom's test target, built by Zed."),
 lv("The Honeypot","Expert",330,"Use a decoy server to catch an attacker.","You set a fake server 'FinanceDB-X' as bait. Someone touched it at 3:33 AM.",
  [["🍯 Honeypot Log","FinanceDB-X was accessed at 3:33 AM from an IP ending in .77"],["🧾 Staff IPs","Dr. Sen: .77 (home VPN). Mira: .31. Zane: .12."]],
  "Dr. Sen is out on bail and still has a VPN.",
  [mu("Why is a honeypot useful?",["It looks like a real target","It records attacker behaviour","It stores real customer data","It raises early alerts","It speeds up the network"],[0,1,3],"Fake bait, real information.","A honeypot attracts, records and alerts."),
  cd("What is the last number of the attacker's IP?","77","Read the log.","It ends in 77."),
  pk("Who touched the honeypot?",["Mira","Dr. Sen","Zane"],1,"Match .77 with the staff IP list.","The .77 address is Dr. Sen's VPN.")],
  "The trap worked. Dr. Sen is back in custody."),
 lv("Zero Hour","Expert",340,"Defuse the final payload.","The payload activates when the counter reaches 0. Find the key and the second-in-command.",
  [["💣 Counter","Payload runs at 0. Counter reads 5."],["🔢 Key","Next number in 1, 1, 2, 3, 5, 8, ?"],["🔤 Sign-off Pattern","Phantom signs P, H, A, N, T, O and then ?"],["📱 Link","Agent Zed's phone is tied to every zero-day sale."]],
  "Spelling the pattern gives PHANTOM. Count the letters.",
  [cd("Enter the next number in the sequence.","13","Add the last two numbers.","8 plus 5 is 13."),
  cd("Enter the next sign-off letter.","m","P-H-A-N-T-O-?","The letter is M."),
  pk("Who is Phantom's second-in-command?",["Agent Zed","Mira","Tara"],0,"Who sold the zero-days?","Agent Zed.")],
  "Zed shouts into a phone: 'Rao, they know!' The last name is Director Rao."),
 /* ===== Chapter 6: Endgame ===== */
 lv("The Double Agent","Expert",330,"Identify 'D.R.' from messages and calendars.","Zed's phone sends weekly messages to 'D.R.' Match them with calendars.",
  [["🕶️ Zed's Phone","Messages to 'D.R.' every Friday at 11 PM."],["📅 Director Rao","'Board call' every Friday at 11 PM."],["📅 Dr. Sen","In custody."],["📅 Mira","Gym every Friday morning."]],
  "Zed's contact list shows D.R. with a hooded-eye emoji.",
  [mu("Which clues support the identification?",["The initials D.R.","Friday 11 PM matches the calendar","Zed likes tea","Dr. Sen is in custody","Mira goes to the gym"],[0,1,3],"Initials, timing and elimination.","Initials, timing and Sen being in custody."),
  pk("Who is 'D.R.'?",["Dr. Sen","Director Rao","Mira"],1,"Use the initials and the calendar.","Director Rao.")],
  "Rao has been hiding in plain sight as the Director."),
 lv("Follow the Money","Expert",340,"Trace the payments to their source.","Every agent was paid. Follow the money back to its source.",
  [["💰 Ledger","Vik 500, Meera 800, Kiran 1200, Rohit 2000, Rohan 3500 (coins)."],["🏦 Shell Company","All payments came from 'Umbra Ltd', owned by D. Rao's brother-in-law."]],
  "Umbra Ltd's address is a mailbox next to the Arena.",
  [cd("What is the total paid to the five agents?","8000","Add all five payments.","500+800+1200+2000+3500 = 8000."),
  pk("Who received the largest payment?",["Rohit","Rohan","Kiran"],1,"Find the biggest number.","Rohan received 3500.")],
  "The paper trail ends at Rao's family."),
 lv("The Final Cipher","Expert",350,"Decode Rao's last two messages.","Rao left two ciphers for his last meeting. Crack both and name the place.",
  [["🔠 Cipher 1","TQQV: letters shifted forward by 2."],["📍 Cipher 2","ZIVMZ: Atbash cipher (A=Z, B=Y, C=X ...)."],["📝 Rao's Note","'Meet at the place named by cipher 2.'"]],
  "Atbash is a mirror alphabet: first letter swaps with last.",
  [cd("Decode Cipher 1 (shift each letter back by 2).","root","T becomes R.","Cipher 1 is ROOT."),
  cd("Decode Cipher 2 (Atbash).","arena","Z becomes A, I becomes R.","Cipher 2 is ARENA."),
  pk("Where is the final meeting?",["City Library","Old Arena","Cafe"],1,"Use cipher 2.","The Old Arena.")],
  "You know where Rao will be tonight."),
 lv("The Last Trap","Expert",360,"Predict the escape route.","Rao will try to escape the Arena. Use the plan to predict the exit.",
  [["🏟️ Arena Plan","Exits: North, South, East. Rao's car is at South."],["📹 Cameras","North camera off. South camera off. East camera on."],["🚨 Timeline","The arrest team arrives in 3 minutes."]],
  "Rao is wearing a hood and avoids lit cameras.",
  [mu("Which facts predict his exit?",["South camera is off","His car is at South","East camera is on","The Arena is old","Arrest team arrives in 3 minutes"],[0,1,2],"Where is the car and where is no camera?","No camera and his car point to South."),
  pk("Which exit will Rao use?",["North","South","East"],1,"Combine car and camera.","South."),
  cd("How many seconds until the arrest team arrives (3 minutes)?","180","3 times 60.","3 x 60 = 180 seconds.")],
  "The team closes the South exit just in time."),
 lv("Unmask Phantom","Nightmare",400,"The final case: expose the true Phantom.","Everything has led to this. Prove who Phantom is and finish the Shadow Network.",
  [["🔱 Master Key","Phantom's system role was created by the admin account 'dr-rao'."],["🎙️ Confession","'Mehra was my deputy, Sen my planner, Zed my hands.'"],["🧾 Final Proof","Ledger owner, Friday messages and admin role all lead to Rao."],["🪞 Final Seal","krowteN wodahS (written backwards)."]],
  "Every case this season used the same hooded-eye signature.",
  [mu("Select ALL proof that ties Rao to Phantom.",["Admin role created by 'dr-rao'","Friday 11 PM messages to D.R.","Payments from his brother-in-law's company","Zed likes tea","The Arena cafe menu"],[0,1,2],"Pick the evidence that came from earlier cases.","Admin role, messages and payments tie him in."),
  cd("Reverse the Final Seal (two words, no spaces needed).","shadownetwork","Read it from the end.","The seal reads Shadow Network."),
  pk("Who is the true Phantom?",["Prof. Mehra","Dr. Sen","Director Rao"],2,"Follow the money, the calls and the admin role.","Director Rao.")],
  "Director Rao is arrested. The Shadow Network is gone. You are a Legendary Digital Detective!")

];

/* ---------- Saved player data (LocalStorage) ---------- */
let P = {name:"Agent",xp:0,coins:40,energy:100,done:{},badges:[],scores:[],streak:0,failed:{},scans:0,set:{sfx:1,music:1,anim:1}};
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
    <div class="glass"><div class="stat">${P.energy}</div>⚡ Energy</div><div class="glass"><div class="stat">${Object.keys(P.done).length}/${LEVELS.length}</div>Missions done</div></div>
   <div class="glass" style="margin-top:12px"><h3>Awards (${P.badges.length}/${Object.keys(BADGES).length})</h3>${badgeRow()}</div>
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
const awardGrid = () => Object.entries(BADGES).map(([k, b]) => { const on = P.badges.includes(k);
  return `<div class="glass bcard ${on ? "" : "off"}"><span class="bi">${b[0]}</span><b>${b[1]}</b><small>${on ? "✅ " : "🔒 "}${b[2]}</small></div>`; }).join("");
function renderMissions(){
  $("#missionList").innerHTML = LEVELS.map((l, i) => {
    const open = unlocked(i), d = P.done[i];
    const ch = Math.floor(i / 5), head = i % 5 ? "" : `<h3 class="chap">Chapter ${ch + 1}: ${CHAPTERS[ch]} <small>(${[0,1,2,3,4].filter(k => P.done[ch * 5 + k]).length}/5)</small></h3>`;
    return head + `<div class="glass mission ${open ? "" : "locked"}"><h3>Level ${i + 1}: ${l.title}</h3><p>${l.desc}</p>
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
    <div class="glass" style="margin-top:12px"><h3>Awards (${P.badges.length}/${Object.keys(BADGES).length})</h3>${badgeRow()}</div>
    <div class="glass" style="margin-top:12px"><h3>🏅 Awards Guide</h3><div class="grid">${awardGrid()}</div></div>
    <div class="glass" style="margin-top:12px"><h3>Best scores and accuracy</h3><table><tr><th>Mission</th><th>Score</th><th>Accuracy</th></tr>${best}</table></div>
    <div class="glass" style="margin-top:12px"><h3>🏆 Leaderboard</h3><p><small>Scores are stored locally on this browser only. This is not an online server.</small></p><table>${board}</table></div>`;
}
function renderSettings(){
  const on = v => v ? "ON" : "OFF";
  $("#setSfx").textContent = "🔊 Sound effects: " + on(P.set.sfx); $("#setMusic").textContent = "🎵 Music: " + on(P.set.music);
  $("#setAnim").textContent = "✨ Animations: " + on(P.set.anim);
  $("#qSfx").textContent = "🔊 SFX " + on(P.set.sfx); $("#qMusic").textContent = "🎵 Music " + on(P.set.music);
  document.body.classList.toggle("noanim", !P.set.anim); syncVideo();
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
  $("#gEnergy").style.width = P.energy + "%";
  $("#gScore").textContent = Math.max(0, M.right * 100 + M.time * 3 + P.energy * 2 - M.hints * 20);   // live score (same formula as final score)
  $("#gBest").textContent = (P.done[M.i] || {score:0}).score;   // personal best for this case
  $(".hud").classList.toggle("warn", M.time <= 10);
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
    M.wrong++; play(sfx.bad); P.energy = Math.max(0, P.energy - Math.min(20, 4 + 3 * (M.i + 1))); save();   // harder levels cost more energy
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
  P.streak = outcome === "perfect" ? (P.streak || 0) + 1 : 0;
  const hadFail = !!P.failed[M.i]; if(!solved) P.failed[M.i] = 1;
  if(solved){
    delete P.failed[M.i]; if(M.scanned) P.scans = (P.scans || 0) + 1;
    P.energy = Math.min(100, P.energy + 15);
    const old = P.done[M.i]; P.done[M.i] = {score: Math.max(score, old ? old.score : 0), acc: Math.max(acc, old ? old.acc : 0)};
    P.scores.push({name: P.name, lvl, score}); P.scores.sort((a, b) => b.score - a.score); P.scores = P.scores.slice(0, 5);
    const n = Object.keys(P.done).length, last = M.i;
    const earn = {first:true, sharp:acc >= 90, evidence:M.flipped.size === M.L.ev.length, speed:M.time > M.L.time / 2,
      perfect:outcome === "perfect", exposed:last === 4, ch2:last === 9, ch3:last === 14, ch4:last === 19, ch5:last === 24, legend:last === LEVELS.length - 1,
      ten:n >= 10, twenty:n >= 20, nohint:outcome === "perfect" && M.hints === 0 && last >= 5, clutch:M.time > 0 && M.time <= 15,
      lightning:M.time >= M.L.time * .75, iron:last >= 9 && P.energy >= 90, comeback:hadFail, streak3:P.streak >= 3, streak5:P.streak >= 5,
      scanner:P.scans >= 10, rich:P.coins >= 500, elite:rankIndex() >= 5};
    Object.entries(earn).forEach(([k, v]) => { if(v && !P.badges.includes(k)){ P.badges.push(k); newBadges.push(k); } });
    if(newBadges.length){ P.coins += 25 * newBadges.length; P.xp += 30 * newBadges.length; }   // badge bonus
  }
  save();
  const titles = {perfect:"💎 Perfect Investigation!", partial:"🟡 Partially Correct Investigation", wrong:"🔴 Incorrect Conclusion", fail:"💥 Game Over: Mission Failed"};
  const text = {perfect:"Flawless work. " + M.L.end, partial:"Case closed, but with some mistakes. " + M.L.end,
    wrong:"Too many wrong conclusions. The culprit slipped away. Replay to try again.", fail:(reason || "") + " The trail went cold. Try again."};
  $("#resBody").innerHTML = `<h2>${titles[outcome]}</h2><p class="typed" id="resTxt"></p>
   <div class="grid"><div class="glass"><div class="stat" id="rScore">0</div>Score</div><div class="glass"><div class="stat">${acc}%</div>Accuracy</div>
   <div class="glass"><div class="stat" id="rXp">0</div>XP earned</div><div class="glass"><div class="stat" id="rCoin">0</div>🪙 Coins earned</div></div>
   <div class="row" style="margin-top:12px">${solved && M.i < LEVELS.length - 1 ? `<button class="btn" id="nextBtn">Next Level ▶</button>` : ""}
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
    modal(`<div style="font-size:4rem">${b[0]}</div><h2>Badge Unlocked!</h2><p><b>${b[1]}</b></p><p>${b[2]}</p><p>🎁 Bonus: +25 🪙 and +30 XP</p>`, [["Awesome!", () => showBadges(list)]]); }, 1500);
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

/* ---------- Extra controls: Restart case button and Enter key (addEventListener events) ---------- */
$("#restartMission").addEventListener("click", () => {
  if(!M || M.over) return; M.paused = true;
  modal("<h2>Restart this case?</h2><p>Your progress in this case will be lost.</p>",
    [["Cancel", () => M.paused = false], ["Yes, restart", () => { clearInterval(M.timer); startMission(M.i); }]]);
});
document.addEventListener("keydown", e => { if(e.key === "Enter" && e.target.id === "codeIn") checkAnswer(); });   // Enter submits typed answers

let pct = 0;
const loader = setInterval(() => {
  pct += 5; $("#loadBar").style.width = pct + "%";
  $("#loadTxt").textContent = pct < 50 ? "Booting forensic systems..." : "Decrypting case files...";
  if(pct >= 100){ clearInterval(loader); $("#nameIn").value = P.name === "Agent" ? "" : P.name; show("intro");
    typeText($("#introType"), "Welcome, recruit. A hacker group called the Shadow Network is attacking us. Solve 30 cases across 6 chapters and expose them."); }
}, 100);
renderSettings();

/* ---------- Background: looping office video (paused when Animations are OFF) ---------- */
function syncVideo(){ const v = $("#bgv"); if(!v) return; if(P.set.anim) v.play().catch(()=>{}); else v.pause(); }
syncVideo();

/* floating particles in the background (disabled when animations are off) */
(function(){
  for(let i=0;i<22;i++){
    const d=document.createElement("span"); d.className="fp";
    const sz=5+Math.random()*10;
    d.style.cssText=`left:${Math.random()*100}vw;width:${sz}px;height:${sz}px;animation-duration:${9+Math.random()*12}s;animation-delay:${-Math.random()*20}s`;
    document.body.appendChild(d);
  }
})();
