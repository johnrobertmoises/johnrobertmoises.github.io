// ---- Theme toggle (dark by default) ----
const root = document.documentElement;
try { const s = localStorage.getItem('theme'); if (s) root.dataset.theme = s; } catch (e) {}
document.getElementById('themeToggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// ---- Resume knowledge base for the chat assistant ----
const KB = [
 { id:'about', keys:['about','who','summary','yourself','introduce','john','profile','tell me'], title:'About John',
   bullets:['Technical Support Engineer and Business Process Automation (BPA) Specialist','Hands-on with Level 1 to 3 support, servers, networking and enterprise content management','Known for meticulous incident documentation and reliable case resolution'],
   code:['const john = {','  name: "John Robert G. Moises",','  role: "Technical Support Engineer & BPA Specialist",','  location: "Manila, Philippines",','  strengths: [','    "incident documentation",','    "clear communication",','    "reliable case resolution",','  ],','};'] },
 { id:'skills', keys:['skill','stack','tech','tools','language','programming','laserfiche','sql','python','javascript','c#','server','know'], title:'Skills',
   bullets:['<b>Support:</b> Level 1 to 3, remote monitoring, patch and incident management','<b>Systems:</b> Windows Server, virtual machines, Laserfiche Cloud and ECM/DMS','<b>Database and automation:</b> MSSQL optimization, BPA, workflow design','<b>Code:</b> C#, JavaScript, Python, HTML, CSS, REST APIs'],
   code:['const skills = {','  support: ["L1-L3", "remote monitoring", "patching"],','  systems: ["Windows Server", "VMs", "Laserfiche"],','  database: ["MSSQL optimization", "BPA"],','  networking: ["VPN", "routers", "TCP/IP", "firewalls"],','  code: ["C#", "JavaScript", "Python", "REST"],','  qa: ["test cases", "root cause analysis"],','};'] },
 { id:'experience', keys:['experience','work','job','career','imaging','current','employer','company','vpn','incident','troubleshoot'], title:'Current role: Imaging Works Inc.',
   bullets:['Junior Technical Support Engineer / BPA Specialist since Oct 2024','Main technical contact for enterprise clients across email, chat and phone','Connects over secure VPN to fix issues remotely, minimizing on-site visits','Optimizes MSSQL queries and builds scripts and REST integrations for Laserfiche workflows'],
   code:['const currentRole = {','  title: "Junior Technical Support Engineer / BPA Specialist",','  company: "Imaging Works Inc.",','  department: "DISSD",','  since: "Oct 2024",','  does: [','    "L1-L3 support for enterprise clients",','    "secure VPN remote troubleshooting",','    "MSSQL query optimization",','    "REST API + scripting for BPA",','  ],','};'] },
 { id:'automation', keys:['automation','bpa','workflow','api','rest','script'], title:'Automation work',
   bullets:['Builds custom scripts and REST API integrations on top of Laserfiche','Optimizes the MSSQL queries behind automation workflows','Goal: less manual intervention and fewer repeat issues'],
   code:['const automation = {','  platform: "Laserfiche ECM/DMS",','  tools: ["scripts", "REST APIs", "MSSQL"],','  outcome: "fewer manual steps, fewer repeat issues",','};'] },
 { id:'qa', keys:['qa','intern','thynker','test','quality','agile','bug','defect'], title:'QA internship: ThynkerTech',
   bullets:['Apr to Aug 2024 on the software development team','Designed and maintained manual test cases for defect fixes','Documented defects with clear reproduction steps','Worked with developers in an Agile environment'],
   code:['const internship = {','  company: "ThynkerTech",','  role: "Software QA Intern",','  period: "Apr 2024 - Aug 2024",','  focus: ["manual test cases", "defect reports", "Agile"],','};'] },
 { id:'network', keys:['network','router','lan','tcp','firewall','ip address','connectivity'], title:'Networking project work',
   bullets:['Jan to Mar 2024, project-based IT support','Installed and configured routers across multiple client locations','Managed LAN/TCP-IP addressing and tightened router security','Resolved connectivity issues to improve uptime'],
   code:['const networkSetup = {','  period: "Jan 2024 - Mar 2024",','  did: ["router installs", "LAN/TCP-IP", "access control"],','  result: "stable, more secure client networks",','};'] },
 { id:'education', keys:['education','school','study','degree','tup','university','college','aclc','graduate'], title:'Education',
   bullets:['Bachelor of Computer Engineering Technology, TUP Manila (2020 to 2024)','Information and Communications Technology, AMA Computer Learning Center (2018 to 2020)'],
   code:['const education = [','  {','    degree: "BS Computer Engineering Technology",','    school: "TUP - Manila",','    years: "2020-2024",','  },','  {','    program: "ICT",','    school: "AMA Computer Learning Center",','    years: "2018-2020",','  },','];'] },
 { id:'services', keys:['service','offer','website','web dev','template','consult','analysis','freelance','pricing'], title:'Services',
   bullets:['<b>Web Development:</b> responsive sites, with templates to browse','<b>Automations &amp; Programming:</b> Laserfiche BPA, scripts, REST integrations, MSSQL','<b>Technical Consultation &amp; Analysis:</b> root cause analysis, troubleshooting, documentation','See them all in <a href="#services">Services</a>, or <a href="#contact">get in touch</a>'],
   code:['const services = [','  "Web Development",','  "Automations & Programming",','  "Technical Consultation & Analysis",','];'] },
 { id:'contact', keys:['contact','email','phone','reach','hire','call','available','message','number'], title:'Get in touch',
   bullets:['Email: <a href="mailto:johnrobertmoises@gmail.com">johnrobertmoises@gmail.com</a>','Phone: <a href="tel:+639945672417">+63 994-567-2417</a>','Based in Gagalangin, Tondo, Manila'],
   code:['const contact = {','  email: "johnrobertmoises@gmail.com",','  phone: "+63 994-567-2417",','  location: "Tondo, Manila, PH",','};'] }
];
const HELP = { title:'Try asking about', bullets:['<code>/about</code> <code>/skills</code> <code>/experience</code>','<code>/services</code> <code>/education</code> <code>/contact</code>','Or type a question like "Does John know SQL?"'],
  code:['// Ask me anything about John','// Type "/" for commands','','const commands = [','  "/about", "/skills", "/experience",','  "/services", "/education", "/contact",','];'] };

// ---- Chat UI ----
const log = document.getElementById('log'), input = document.getElementById('q');
const codeEl = document.getElementById('code'), gutter = document.getElementById('gutter');
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function setCode(lines) {
  gutter.textContent = lines.map((_, i) => i + 1).join('\n');
  codeEl.innerHTML = lines.map(l => {
    if (l.trim().startsWith('//')) return '<span class="c">' + esc(l) + '</span>';
    return esc(l).replace(/"[^"]*"/g, m => '<span class="s">' + m + '</span>')
      .replace(/^(\s*)(const)\b/, '$1<span class="w">$2</span>')
      .replace(/^(\s*)([a-zA-Z]+):/, '$1<span class="k">$2</span>:');
  }).join('\n');
  codeEl.parentElement.scrollTop = 0;
}
function add(cls, html) {
  const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html;
  log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
}
function answerHTML(e) { return '<h4>' + e.title + '</h4><ul>' + e.bullets.map(b => '<li>' + b + '</li>').join('') + '</ul>'; }
function pick(q) {
  q = q.toLowerCase().trim();
  if (q.startsWith('/')) { const id = q.slice(1); return KB.find(e => e.id === id) || HELP; }
  let best = null, score = 0;
  KB.forEach(e => { const s = e.keys.filter(k => q.includes(k)).length; if (s > score) { score = s; best = e; } });
  return best || HELP;
}
function ask(text) {
  if (!text.trim()) return;
  add('u', esc(text));
  const t = add('a', 'Thinking...');
  setTimeout(() => { const e = pick(text); t.innerHTML = answerHTML(e); setCode(e.code); log.scrollTop = log.scrollHeight; }, 350);
}
document.getElementById('chatForm').addEventListener('submit', ev => { ev.preventDefault(); ask(input.value); input.value = ''; });
document.getElementById('chips').addEventListener('click', ev => { if (ev.target.tagName === 'BUTTON') ask(ev.target.textContent); });
add('a', '<h4>Hi, I am John\'s portfolio assistant</h4><ul><li>Ask about his experience, skills, education or contact details.</li><li>Use the shortcuts below or type <code>/</code> for commands.</li></ul>');
setCode(KB[0].code);

// ---- Marquee pause ----
const marq = document.getElementById('marq'), pauseBtn = document.getElementById('pause');
pauseBtn.addEventListener('click', () => {
  const p = marq.classList.toggle('paused');
  pauseBtn.innerHTML = p ? '&#9654;' : '&#10074;&#10074;';
  pauseBtn.setAttribute('aria-label', p ? 'Play scrolling' : 'Pause scrolling');
});

// ---- Nav highlight + footer year ----
const links = document.querySelectorAll('nav a[href^="#"]');
const obs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting)
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id)); }),
  { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach(s => obs.observe(s));
document.getElementById('year').textContent = new Date().getFullYear();
