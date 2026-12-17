/* =========================================================
   EDIT YOUR CONTENT HERE. The page builds itself from these lists.
   Delete any line you don't need. Replace SAMPLE items with real ones.
   ========================================================= */

// Skills: [name, level]. Levels: "Learning", "Beginner", "Comfortable".
// Remove any skill you have not learned yet by deleting its line.
const skills = {
  "Programming languages": [["C","Learning"],["Python","Beginner"],["Java","Learning"],["JavaScript","Beginner"]],
  "Frontend": [["HTML","Comfortable"],["CSS","Beginner"],["JavaScript","Beginner"]],
  "Backend and databases": [["Node.js","Learning"],["MySQL","Learning"],["DBMS basics","Learning"]],
  "AI and data (exploring)": [["Python for AI","Learning"],["Machine learning basics","Learning"],["Prompt engineering","Beginner"],["Using AI APIs","Learning"]],
  "CS fundamentals": [["Data structures and algorithms","Learning"],["Object-oriented programming","Learning"],["Computer networks","Learning"],["Operating systems","Learning"]],
  "Tools": [["Git and GitHub","Beginner"],["VS Code","Comfortable"],["Linux basics","Learning"]]
};

// Achievements. All SAMPLES: replace with genuine ones. cat must match a category below.
const categories = ["All","Academic","Programming","Project","Technical event","Learning","Leadership"];
const achievements = [
  {cat:"Academic", title:"Sample: Strong semester result", desc:"Replace with your real result or subject recognition.", date:"Sem 1", link:""},
  {cat:"Programming", title:"Sample: Solved beginner problems on HackerRank", desc:"Add how many problems you solved and in which language.", date:"2026", link:"https://www.hackerrank.com"},
  {cat:"Project", title:"Sample: Built my personal portfolio website", desc:"This site could be your first project entry.", date:"Dec 2026", link:"https://github.com/abimaeludayakumarpp"},
  {cat:"Technical event", title:"Sample: Attended a technical workshop", desc:"Name the workshop, the host and what you learned.", date:"2026", link:""},
  {cat:"Learning", title:"Sample: Completed an online Python course", desc:"Add the course name, platform and completion date.", date:"2026", link:""},
  {cat:"Leadership", title:"Sample: Helped at a college tech event", desc:"Describe your role and what you organised.", date:"2026", link:""}
];

// Projects (sample ideas). Add your real GitHub and demo links.
const GH = "https://github.com/abimaeludayakumarpp";
const projects = [
  ["Personal Portfolio Website","The page you are looking at, built with HTML, CSS and JavaScript.","HTML, CSS, JavaScript"],
  ["Simple Calculator","A calculator with keyboard support.","HTML, CSS, JavaScript"],
  ["To-Do List App","Add, finish and delete tasks that persist after a refresh.","JavaScript"],
  ["Student Record Management System","Store and search student records from the terminal.","Python"],
  ["Library Management System","Issue and return books, backed by a database.","Python, MySQL"],
  ["Number Guessing Game","A small game that gives hints after each guess.","Python"],
  ["Tic-Tac-Toe","Two-player game with win detection.","HTML, CSS, JavaScript"],
  ["AI Chatbot Web App","A chat page that talks to an AI API. A beginner AI project.","HTML, CSS, JavaScript, AI API"],
  ["Full Stack App with Login","Sign up, log in and save data in a database. A future goal.","Frontend, backend, database"]
];

// Certificates (placeholders): [title, issuer, date]
const certs = [
  ["Programming certificate","[Issuer]","[Date]"],["Python certificate","[Issuer]","[Date]"],
  ["Web development certificate","[Issuer]","[Date]"],["Database certificate","[Issuer]","[Date]"],
  ["AI and machine learning certificate","[Issuer]","[Date]"],["Technical workshop certificate","[Issuer]","[Date]"],
  ["Online course completion","[Issuer]","[Date]"]
];

// Activities and education: [date, title, description]
const activities = [
  ["[Date]","College workshop (sample)","Name the workshop and what you built or learned."],
  ["[Date]","Hackathon (sample)","Add your team, the problem and your part."],
  ["[Date]","Tech fest or seminar (sample)","Add the event and your role."],
  ["[Date]","Peer-learning session (sample)","Add the topic you taught or learned."]
];
const education = [
  ["2026 to 2029","BCA, Full Stack AI Development, First Year","Jain University. Expected graduation: 2029."],
  ["2026","12 th Standard","[SEVENTH DAY ADVENTIST HIGHER SECONDARY SCHOOL THIRUVALLA, BIO COMP, ISC BOARD]"]
];

const typingPhrases = ["Aspiring full stack developer","AI enthusiast","Problem solver","Lifelong learner"];

/* =========================================================
   CODE BELOW BUILDS THE PAGE. You don't need to edit it.
   ========================================================= */
const $ = (id) => document.getElementById(id);

// Tiny helper: make an element with text or HTML inside
function make(tag, cls, html){ const e = document.createElement(tag); if(cls) e.className = cls; if(html) e.innerHTML = html; return e; }

// --- Skills ---
for (const group in skills){
  const box = make("div","", `<h3>${group}</h3>`);
  const ul = make("ul");
  skills[group].forEach(([n,l]) => ul.append(make("li","", `${n}<span>${l}</span>`)));
  box.append(ul); $("skillList").append(box);
}

// --- Ticker (list twice so the loop looks seamless) ---
const names = [...new Set(Object.values(skills).flat().map(s => s[0]))];
$("ticker").innerHTML = [...names,...names].map(n => `<span>${n}</span>`).join("");

// --- Achievements with category filter ---
let current = "All";
function showAchievements(){
  $("achList").innerHTML = "";
  achievements.filter(a => current==="All" || a.cat===current).forEach(a => {
    $("achList").append(make("article","ach",
      `<time>${a.date}</time>
       <div><h3>${a.title}</h3><p>${a.desc}</p><span class="tag">${a.cat}</span>${a.link?`<a href="${a.link}" target="_blank" rel="noopener">View link</a>`:""}</div>
       <div class="proof">Proof image placeholder</div>`));
  });
}
categories.forEach(c => {
  const b = make("button","",c); b.setAttribute("role","tab"); b.setAttribute("aria-selected", c===current);
  b.onclick = () => { current = c; document.querySelectorAll("#filters button").forEach(x => x.setAttribute("aria-selected", x===b)); showAchievements(); };
  $("filters").append(b);
});
showAchievements();

// --- Projects ---
projects.forEach(([t,d,s]) => $("projList").append(make("article","proj",
  `<h3>${t}</h3><p>${d}</p><span class="stack">${s}</span>
   <div class="actions"><a class="btn" href="${GH}" target="_blank" rel="noopener">GitHub</a><a class="btn ghost" href="#projects" data-demo>Live demo</a></div>`)));
// Demo links aren't ready yet, so tell the visitor instead of doing nothing
document.querySelectorAll("[data-demo]").forEach(a => a.onclick = (e) => { e.preventDefault(); alert("Add your live demo link in script.js."); });

// --- Certificates with preview dialog ---
certs.forEach(([t,i,d]) => {
  const c = make("article","cert", `<h3>${t}</h3><p>${i}<br>${d}</p>`);
  const b = make("button","btn","View certificate");
  b.onclick = () => { $("certTitle").textContent = t; $("certMeta").textContent = `${i}, ${d}`; $("certDialog").showModal(); };
  c.append(b); $("certGrid").append(c);
});
$("certClose").onclick = () => $("certDialog").close();

// --- Timelines ---
function timeline(id, rows){ rows.forEach(([d,t,p]) => $(id).append(make("li","", `<time>${d}</time><h3>${t}</h3><p>${p}</p>`))); }
timeline("actList", activities); timeline("eduList", education);

// --- Typing animation ---
let pi = 0, ci = 0, deleting = false;
function type(){
  const word = typingPhrases[pi];
  ci += deleting ? -1 : 1;
  $("typed").textContent = word.slice(0, ci);
  let wait = deleting ? 40 : 85;
  if(!deleting && ci === word.length){ deleting = true; wait = 1400; }
  else if(deleting && ci === 0){ deleting = false; pi = (pi+1) % typingPhrases.length; wait = 300; }
  setTimeout(type, wait);
}
type();

// --- Theme toggle (remembers your choice) ---
const root = document.documentElement;
const saved = localStorage.getItem("theme");
if(saved) root.dataset.theme = saved;
function syncThemeLabel(){ $("theme").textContent = root.dataset.theme === "dark" ? "Light" : "Dark"; }
syncThemeLabel();
$("theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; localStorage.setItem("theme", root.dataset.theme); syncThemeLabel(); };

// --- Mobile menu ---
$("burger").onclick = () => { const open = $("menu").classList.toggle("open"); $("burger").setAttribute("aria-expanded", open); };
$("menu").onclick = () => { $("menu").classList.remove("open"); $("burger").setAttribute("aria-expanded", false); };

// --- Back to top ---
$("top").onclick = () => window.scrollTo({top:0, behavior:"smooth"});

// --- Active nav link + scroll reveal ---
const links = document.querySelectorAll("#menu a");
document.querySelectorAll("main section").forEach((s) => {
  new IntersectionObserver((entries) => entries.forEach(en => {
    if(en.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + s.id));
  }), {rootMargin:"-45% 0px -50% 0px"}).observe(s);
});
const reveal = new IntersectionObserver((entries) => entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add("in"); reveal.unobserve(en.target); } }), {threshold:.08});
document.querySelectorAll(".rv").forEach(e => reveal.observe(e));

// --- Contact form validation (no server: nothing is actually sent) ---
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target; let ok = true;
  const rules = {
    name: v => v.trim().length >= 2 || "Enter your name.",
    email: v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || "Enter a valid email address.",
    subject: v => v.trim().length >= 3 || "Enter a subject.",
    message: v => v.trim().length >= 10 || "Write at least 10 characters."
  };
  for(const k in rules){
    const r = rules[k](f[k].value);
    f[k].parentElement.querySelector("small").textContent = r === true ? "" : r;
    if(r !== true) ok = false;
  }
  $("formMsg").textContent = ok ? "Form is valid. No server is connected yet, so nothing was sent. Email me directly instead." : "";
  if(ok) f.reset();
});
