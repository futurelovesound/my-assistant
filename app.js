
/* ---------- reference data ---------- */
const FOODS = [
  ["Гречка варёная",110,4.2,1.1,21.3],["Рис варёный",116,2.2,0.5,24.9],["Овсянка на воде",88,3,1.7,15],["Овсянка на молоке",102,3.2,4.1,14.2],
  ["Макароны варёные",112,3.5,0.4,23],["Картофель варёный",82,2,0.4,16.7],["Картофель жареный",192,2.8,9.5,23.4],["Булгур варёный",83,3.1,0.2,18.6],
  ["Куриная грудка варёная",137,29.8,1.8,0.5],["Куриное филе жареное",165,31,3.6,0],["Куриное бедро запечённое",210,23,13,0],["Индейка филе",130,29,1.2,0],
  ["Говядина тушёная",232,16.8,18.3,0],["Говядина отварная",254,25.8,16.8,0],["Баранина варёная",293,24.6,21.6,0],["Конина отварная",175,25,8,0],["Казы",330,15,30,0],
  ["Лосось запечённый",208,20,13,0],["Тунец консервированный",116,25.5,1,0],["Минтай отварной",79,17.6,1,0],
  ["Яйцо куриное (1 шт ≈ 55 г)",157,12.7,11.5,0.7],["Омлет",184,9.6,15.4,1.9],["Творог 5%",121,17.2,5,1.8],["Творог 0%",71,16.5,0,1.3],
  ["Йогурт греческий 2%",73,10,2,3.6],["Кефир 2,5%",50,2.9,2.5,4],["Молоко 2,5%",52,2.8,2.5,4.7],["Сыр твёрдый",360,25,28,0],["Брынза",260,17.9,20.1,0.4],
  ["Курт",340,50,12,6],["Кумыс",50,2.1,1.9,5],["Шубат",88,3.5,6,4],
  ["Хлеб ржаной",210,6.7,1.2,42.4],["Хлеб белый",265,8,3.2,49],["Лепёшка (нан)",280,8,4,53],["Баурсак",360,7,17,45],
  ["Плов с мясом",180,7,8,20],["Бешбармак",210,12,10,18],["Манты",220,10,11,20],["Лагман",130,6,5,15],["Самса",330,10,18,32],
  ["Борщ",50,2,2.5,5],["Суп куриный с лапшой",45,3,1.5,5],["Пельмени",250,11,12,26],
  ["Огурец",15,0.8,0.1,2.8],["Помидор",20,1.1,0.2,3.7],["Салат овощной с маслом",90,1,7,5],["Капуста тушёная",75,2,3.3,9],["Брокколи",34,2.8,0.4,6.6],
  ["Авокадо",160,2,14.7,8.5],["Банан",89,1.1,0.3,22.8],["Яблоко",52,0.3,0.2,13.8],["Апельсин",43,0.9,0.2,8.1],["Виноград",72,0.6,0.6,15.4],["Финики",282,2.5,0.4,75],
  ["Грецкий орех",654,15.2,65.2,7],["Миндаль",609,18.6,53.7,13],["Шоколад тёмный",546,6.2,35.4,48.2],["Печенье",450,7,18,65],["Торт",380,5,20,45],
  ["Сахар",399,0,0,99.7],["Мёд",329,0.8,0,81.5],["Масло оливковое",898,0,99.8,0],["Масло сливочное",748,0.5,82.5,0.8],
  ["Чай / кофе без сахара",1,0,0,0],["Капучино",40,2,2,3.5],["Сок апельсиновый",45,0.7,0.2,10.4],["Кола",42,0,0,10.6]
].map(([n,k,p,f,c])=>({n,k,p,f,c}));
const MEALS = ["Завтрак","Обед","Ужин","Перекус"];
const SPORTS = {"Ходьба":3.5,"Бег":9,"Силовая":5,"Йога / пилатес":3,"Велосипед":7,"Плавание":7,"Танцы":6,"HIIT":8,"Другое":4};
const OUT_CATS = ["Продукты","Кафе и доставка","Транспорт","Дом и ЖКУ","Здоровье","Красота","Одежда","Развлечения","Связь и подписки","Образование","Подарки","Другое"];
const IN_CATS = ["Зарплата","Фриланс","Подарок","Другое"];
const ACTIVITY = [[1.2,"Сидячий образ жизни"],[1.375,"Лёгкая активность (1–3 тренировки)"],[1.55,"Средняя (3–5 тренировок)"],[1.725,"Высокая (6–7 тренировок)"]];
const PACES = [[0.25,"Мягко: −0,25 кг в неделю"],[0.5,"Оптимально: −0,5 кг в неделю"],[0.75,"Быстро: −0,75 кг в неделю"]];
const MONTHS = ["январь","февраль","март","апрель","май","июнь","июль","август","сентябрь","октябрь","ноябрь","декабрь"];

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const z = n => String(n).padStart(2, "0");
const dkey = d => d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
const todayKey = () => dkey(new Date());
const parseKey = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return dkey(d); };
const ymOf = k => k.slice(0, 7);
const addMonths = (ym, n) => { const [y, m] = ym.split("-").map(Number); const d = new Date(y, m - 1 + n, 1); return d.getFullYear() + "-" + z(d.getMonth() + 1); };
const daysInMonth = ym => { const [y, m] = ym.split("-").map(Number); return new Date(y, m, 0).getDate(); };
const monthName = ym => { const [y, m] = ym.split("-").map(Number); const n = MONTHS[m - 1]; return n[0].toUpperCase() + n.slice(1) + " " + y; };
const prettyDay = k => parseKey(k).toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
const weekday = k => parseKey(k).toLocaleDateString("ru-RU", { weekday: "long" });
const tg = n => Math.round(n || 0).toLocaleString("ru-RU") + " ₸";
const r1 = n => Math.round(n * 10) / 10;
const num = v => { if (v === "" || v == null) return null; const n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : null; };
const clone = o => JSON.parse(JSON.stringify(o));
const toMin = t => { if (!t) return null; const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const avg = a => { const v = a.filter(x => x != null && isFinite(x)); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
const sum = a => a.reduce((s, x) => s + (x || 0), 0);
const hm = h => { if (h == null) return "—"; const t = Math.round(h * 60); return Math.floor(t / 60) + " ч " + z(t % 60) + " м"; };

/* ---------- data store ---------- */
const DEF_SETTINGS = {
  profile: { sex: "f", age: "", height: "", weight: "", target: "", activity: 1.375, pace: 0.5 },
  manual: null, sleepHours: 8, bedtime: "23:00", water: 2000,
  habits: [{ id: "h1", text: "10 000 шагов" }, { id: "h2", text: "Без сладкого после 18:00" }, { id: "h3", text: "20 минут чтения" }],
  reminders: [
    { id: "r1", time: "08:00", text: "Взвеситься, выпить стакан воды, отметить сон" },
    { id: "r2", time: "13:00", text: "Записать завтрак и обед" },
    { id: "r3", time: "19:30", text: "Записать ужин и расходы за день" },
    { id: "r4", time: "21:30", text: "Проверить план дня, перенести невыполненное" },
    { id: "r5", time: "22:30", text: "Убрать телефон, готовиться ко сну" }
  ],
  budgets: {}, foods: []
};
const S = { settings: null, days: {}, money: {}, plans: {}, savings: null, chat: null, training: null };
const CFG = window.APP_CONFIG || {};
const sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey);
let user = null, mode = "connecting";
const LS = "assistant-cache-v1", LQ = "assistant-queue-v1";
function saveLocal() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }
function loadLocal() { try { const d = JSON.parse(localStorage.getItem(LS) || "null"); if (d) Object.assign(S, d); } catch (e) {} }

function settings() { const s = S.settings || {}; return { ...clone(DEF_SETTINGS), ...s, profile: { ...DEF_SETTINGS.profile, ...(s.profile || {}) } }; }
function getDay(k) { return { date: k, sleep: {}, water: 0, meals: [], workouts: [], health: {}, tasks: [], weight: null, steps: null, ...(S.days[k] || {}) }; }
function getMonth(ym) { return { tx: [], ...(S.money[ym] || {}) }; }
function getPlan(ym) { return { goals: [], focus: "", ...(S.plans[ym] || {}) }; }
function getSavings() { return { goals: [], ...(S.savings || {}) }; }

function applyLocal(path, data) {
  const [col, id] = path.split("/");
  if (col === "settings") S.settings = data;
  else if (col === "chat") S.chat = data;
  else if (col === "savings") S.savings = data;
  else if (col === "training") S.training = data;
  else if (col === "days") S.days[id] = data;
  else if (col === "money") S.money[id] = data;
  else if (col === "plans") S.plans[id] = data;
}

/* Offline-first: every change goes to a persisted queue and is pushed to Supabase when online. */
let queue = {};
try { queue = JSON.parse(localStorage.getItem(LQ) || "{}") || {}; } catch (e) { queue = {}; }
const persistQueue = () => { try { localStorage.setItem(LQ, JSON.stringify(queue)); } catch (e) {} };
function put(path, data) {
  applyLocal(path, data); saveLocal();
  queue[path] = { data, v: uid() }; persistQueue();
  render(); flushQueue();
}
const mutDay = (k, fn) => { const d = clone(getDay(k)); fn(d); put("days/" + k, d); };
const mutSettings = fn => { const s = clone(settings()); fn(s); put("settings/main", s); };
const mutMonth = (ym, fn) => { const d = clone(getMonth(ym)); fn(d); put("money/" + ym, d); };
const mutPlan = (ym, fn) => { const d = clone(getPlan(ym)); fn(d); put("plans/" + ym, d); };
const mutSavings = fn => { const d = clone(getSavings()); fn(d); put("savings/main", d); };
let flushing = false;
async function flushQueue() {
  if (flushing || !user || !navigator.onLine) { setSync(); return; }
  flushing = true;
  try {
    for (let i = 0; i < 5; i++) {
      const paths = Object.keys(queue); if (!paths.length) break;
      const snap = {}; paths.forEach(p => snap[p] = queue[p].v);
      const rows = paths.map(p => ({ user_id: user.id, path: p, data: queue[p].data, updated_at: new Date().toISOString() }));
      const { error } = await sb.from("docs").upsert(rows, { onConflict: "user_id,path" });
      if (error) { mode = "error"; break; }
      paths.forEach(p => { if (queue[p] && queue[p].v === snap[p]) delete queue[p]; });
      persistQueue(); mode = "cloud";
    }
  } finally { flushing = false; setSync(); }
}
async function loadAll() {
  const { data, error } = await sb.from("docs").select("path,data");
  if (error) { mode = "error"; setSync(); return; }
  const fresh = { settings: null, days: {}, money: {}, plans: {}, savings: null, chat: null, training: null };
  Object.assign(S, fresh);
  data.forEach(r => applyLocal(r.path, r.data));
  Object.keys(queue).forEach(p => applyLocal(p, queue[p].data));
  mode = "cloud"; saveLocal(); setSync(); render();
}
let channel = null;
function subscribe() {
  if (channel) sb.removeChannel(channel);
  channel = sb.channel("docs-" + user.id)
    .on("postgres_changes", { event: "*", schema: "public", table: "docs", filter: "user_id=eq." + user.id }, payload => {
      const r = payload.new;
      if (r && r.path && !queue[r.path]) { applyLocal(r.path, r.data); saveLocal(); render(); }
    }).subscribe();
}
window.addEventListener("online", flushQueue);
window.addEventListener("offline", setSync);
document.addEventListener("visibilitychange", () => { if (!document.hidden && user) { loadAll(); flushQueue(); } });

async function initDb() {
  loadLocal();
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { showLogin(); return; }
  await startSession(session.user);
}
async function startSession(u) {
  user = u; $("#tabs").hidden = false; render();
  await loadAll(); subscribe(); flushQueue();
}
function setSync() {
  const el = $("#sync"); if (!el) return;
  const pending = Object.keys(queue).length;
  if (!navigator.onLine) { el.className = "sync local"; el.textContent = pending ? `Офлайн · ждут отправки: ${pending}` : "Офлайн"; }
  else if (mode === "error") { el.className = "sync local"; el.textContent = "Ошибка синхронизации"; }
  else if (mode === "cloud") { el.className = "sync ok"; el.textContent = pending ? "Сохраняю…" : "Синхронизировано"; }
  else { el.className = "sync"; el.textContent = "Подключаюсь…"; }
}

/* ---------- login ---------- */
let authMode = "in";
function showLogin(msg) {
  $("#tabs").hidden = true;
  $("#main").innerHTML = `
  <div class="card" style="margin-top:8vh">
    <div><div class="eyebrow">Добро пожаловать</div><h1>${authMode === "in" ? "Вход" : "Новый аккаунт"}</h1></div>
    <p class="small muted">Один аккаунт для телефона и компьютера. Данные видишь только ты.</p>
    <form class="stack" id="login" style="gap:10px">
      <input type="email" id="lg-e" name="email" placeholder="Email" autocomplete="email" required style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:11px">
      <input type="password" id="lg-p" name="password" placeholder="Пароль, от 6 символов" autocomplete="${authMode === "in" ? "current-password" : "new-password"}" minlength="6" required style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:11px">
      <button class="btn pri">${authMode === "in" ? "Войти" : "Создать аккаунт"}</button>
    </form>
    ${msg ? `<div class="note">${esc(msg)}</div>` : ""}
    <button class="btn" id="lg-switch">${authMode === "in" ? "У меня ещё нет аккаунта" : "У меня уже есть аккаунт"}</button>
  </div>`;
  $("#lg-switch").onclick = () => { authMode = authMode === "in" ? "up" : "in"; showLogin(); };
  $("#login").onsubmit = async e => {
    e.preventDefault(); e.stopPropagation();
    const email = $("#lg-e").value.trim(), password = $("#lg-p").value;
    const btn = e.target.querySelector("button"); btn.disabled = true;
    if (authMode === "up") {
      const { data, error } = await sb.auth.signUp({ email, password });
      if (error) { btn.disabled = false; return showLogin(authErr(error)); }
      if (!data.session) { authMode = "in"; return showLogin("Готово. Подтверди email по ссылке из письма и войди."); }
      return startSession(data.session.user);
    }
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) { btn.disabled = false; return showLogin(authErr(error)); }
    startSession(data.user);
  };
}
function authErr(e) {
  const m = (e && e.message || "").toLowerCase();
  if (m.includes("invalid login")) return "Неверный email или пароль.";
  if (m.includes("not confirmed")) return "Email ещё не подтверждён. Открой письмо и нажми ссылку.";
  if (m.includes("already registered")) return "Такой аккаунт уже есть. Войди.";
  return "Не получилось: " + (e && e.message || "ошибка сети");
}
async function logout() { await sb.auth.signOut(); user = null; try { localStorage.removeItem(LS); localStorage.removeItem(LQ); } catch (e) {} queue = {}; Object.assign(S, { settings: null, days: {}, money: {}, plans: {}, savings: null, chat: null, training: null }); authMode = "in"; showLogin(); }

/* ---------- calculations ---------- */
function lastWeight(upTo) {
  const keys = Object.keys(S.days).filter(k => !upTo || k <= upTo).sort().reverse();
  for (const k of keys) if (S.days[k].weight) return S.days[k].weight;
  return num(settings().profile.weight);
}
function targets() {
  const s = settings();
  if (s.manual && s.manual.kcal) return { ...s.manual, auto: false };
  const p = s.profile, w = lastWeight() || num(p.weight), h = num(p.height), a = num(p.age);
  if (!w || !h || !a) return null;
  const bmr = 10 * w + 6.25 * h - 5 * a + (p.sex === "m" ? 5 : -161);
  const tdee = bmr * Number(p.activity || 1.375);
  const kcal = Math.round(Math.max(tdee - Number(p.pace || 0.5) * 1100, p.sex === "m" ? 1500 : 1200) / 10) * 10;
  const pr = Math.round(w * 1.7), fat = Math.round(Math.max(w * 0.8, kcal * 0.25 / 9));
  const carb = Math.max(50, Math.round((kcal - pr * 4 - fat * 9) / 4));
  return { kcal, p: pr, f: fat, c: carb, tdee: Math.round(tdee), bmr: Math.round(bmr), auto: true };
}
const eaten = d => d.meals.reduce((a, m) => ({ k: a.k + (m.k || 0), p: a.p + (m.p || 0), f: a.f + (m.f || 0), c: a.c + (m.c || 0) }), { k: 0, p: 0, f: 0, c: 0 });
function sleepH(d) { const b = toMin(d.sleep && d.sleep.bed), w = toMin(d.sleep && d.sleep.wake); if (b == null || w == null) return null; let m = w - b; if (m <= 0) m += 1440; return m / 60; }
const burned = d => sum(d.workouts.map(w => w.kcal));
function taskStats(d) { const t = d.tasks || []; return { done: t.filter(x => x.done).length, total: t.length }; }
function monthTotals(ym) {
  const tx = getMonth(ym).tx;
  const inc = sum(tx.filter(t => t.t === "in").map(t => t.amt)), out = sum(tx.filter(t => t.t === "out").map(t => t.amt)), sav = sum(tx.filter(t => t.t === "save").map(t => t.amt));
  const byCat = {}; tx.filter(t => t.t === "out").forEach(t => byCat[t.cat] = (byCat[t.cat] || 0) + t.amt);
  return { inc, out, sav, rest: inc - out - sav, byCat, tx };
}

/* ---------- UI state ---------- */
const VIEWS_LIST = [
  ["today", "Сегодня", '<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/><circle cx="12" cy="12" r="4"/>'],
  ["chat", "Чат", '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'],
  ["train", "Тренировки", '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>'],
  ["food", "Питание", '<path d="M7 3v8a3 3 0 0 0 6 0V3M10 3v18M17 3c-1.7 1.5-2.5 4-2.5 7H17v11"/>'],
  ["stats", "Аналитика", '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],
  ["setup", "Профиль", '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>']
];
const ui = { view: "today", date: todayKey(), month: ymOf(todayKey()), period: 7, meal: guessMeal(), foodQ: "", parsed: null, parseBusy: false, aiText: "", aiBusy: false, txType: "out" };
function guessMeal() { const h = new Date().getHours(); return h < 11 ? "Завтрак" : h < 16 ? "Обед" : h < 21 ? "Ужин" : "Перекус"; }
const hv = (location.hash || "").slice(1); if (VIEWS_LIST.some(v => v[0] === hv)) ui.view = hv;

function renderTabs() {
  $("#tabs .in").innerHTML = VIEWS_LIST.map(([id, l, ic]) =>
    `<button data-act="view" data-v="${id}" class="${ui.view === id ? "on" : ""}" aria-label="${l}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic}</svg><span>${l}</span></button>`).join("");
}

/* ---------- small components ---------- */
function ring(frac, color, value, label) {
  const R = 30, C = 2 * Math.PI * R, f = Math.max(0, Math.min(1, frac || 0));
  return `<div class="ring"><svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="${R}" fill="none" stroke="var(--surface-2)" stroke-width="7"/>
    <circle cx="38" cy="38" r="${R}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C * f} ${C}" transform="rotate(-90 38 38)"/>
    <text x="38" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" font-family="Manrope, sans-serif">${Math.round(f * 100)}%</text></svg>
    <div class="vl">${value}</div><div class="lb">${label}</div></div>`;
}
const bar = (frac, cls = "") => `<div class="bar ${cls} ${frac > 1.02 && cls !== "good" ? "over" : ""}"><i style="width:${Math.min(100, Math.max(0, (frac || 0) * 100))}%"></i></div>`;
const scale = (field, val, lo, hi) => `<div class="scale">${[1, 2, 3, 4, 5].map(n => `<button data-act="scale" data-field="${field}" data-n="${n}" class="${val === n ? "on" : ""}">${n}</button>`).join("")}</div><div class="scale-l"><span>${lo}</span><span>${hi}</span></div>`;
function datebar(k) {
  const t = todayKey(), lbl = k === t ? "Сегодня" : k === addDays(t, -1) ? "Вчера" : weekday(k);
  return `<div class="datebar"><button class="arrow" data-act="day" data-n="-1" aria-label="Предыдущий день">‹</button>
    <div class="mid"><div class="eyebrow">${esc(lbl)}</div><h1>${prettyDay(k)}</h1></div>
    <button class="arrow" data-act="day" data-n="1" aria-label="Следующий день" ${k >= t ? "disabled" : ""}>›</button></div>`;
}
function monthbar() {
  return `<div class="datebar"><button class="arrow" data-act="month" data-n="-1" aria-label="Предыдущий месяц">‹</button>
    <div class="mid"><h1>${monthName(ui.month)}</h1></div>
    <button class="arrow" data-act="month" data-n="1" aria-label="Следующий месяц">›</button></div>`;
}
// A reminder without date repeats daily; with date it fires once on that day.
const remActive = (r, k = todayKey()) => !r.date || r.date === k;
const remLabel = r => r.date ? `${prettyDay(r.date)}, разово` : "каждый день";
const pruneRems = s => s.reminders = s.reminders.filter(r => !r.date || r.date >= todayKey());
function nextReminder() {
  const s = settings(), now = new Date(), m = now.getHours() * 60 + now.getMinutes();
  const list = s.reminders.filter(r => remActive(r)).sort((a, b) => a.time.localeCompare(b.time));
  return list.find(r => toMin(r.time) > m) || null;
}

/* ---------- views ---------- */
function vToday() {
  const k = ui.date, d = getDay(k), T = targets(), e = eaten(d);
  const w = lastWeight(k);
  return `
  ${datebar(k)}
  <div class="daily"><div class="eyebrow">Послание дня</div><p>${esc(dailyNote(k))}</p></div>

  <div class="card">
    <div class="card-h"><h2>Питание</h2><button class="btn sm" data-act="view" data-v="food">Открыть дневник</button></div>
    ${T ? `<div class="row"><span class="big">${Math.max(0, Math.round(T.kcal - e.k))}<small> ккал осталось</small></span></div>
      <div class="grid4">${[["Белки", e.p, T.p], ["Жиры", e.f, T.f], ["Углеводы", e.c, T.c]].map(([l, v, t]) => `<div class="macro"><div class="l"><span>${l}</span><span>${Math.round(v)}/${t}</span></div>${bar(v / t, l === "Белки" ? "good" : "")}</div>`).join("")}
        <div class="macro"><div class="l"><span>Сожжено</span><span>${Math.round(burned(d))}</span></div>${bar(0)}</div></div>`
      : `<div class="empty">Заполни профиль, чтобы рассчитать норму калорий и БЖУ под похудение.</div><button class="btn" data-act="view" data-v="setup">Заполнить профиль</button>`}
  </div>

  <div class="card">
    <div class="card-h"><h2>Тело</h2></div>
    <div class="grid2">
      <label class="f">Вес утром, кг<input type="number" step="0.1" inputmode="decimal" id="b-w" data-field="weight" value="${d.weight ?? ""}" placeholder="${w ? r1(w) : ""}"></label>
      <label class="f">Шаги<input type="number" inputmode="numeric" id="b-s" data-field="steps" value="${d.steps ?? ""}"></label>
    </div>
  </div>

  ${trTodayCard(k)}

  <div class="card">
    <div class="card-h"><h2>Спорт</h2><span class="meta">${sum(d.workouts.map(x => x.min))} мин · ${Math.round(burned(d))} ккал</span></div>
    ${d.workouts.length ? `<div class="list">${d.workouts.map(x => `<div class="li"><span class="grow">${esc(x.type)}</span><span class="muted small">${x.min} мин · ${Math.round(x.kcal)} ккал</span><button class="x" data-act="delwork" data-id="${x.id}" aria-label="Удалить">×</button></div>`).join("")}</div>` : `<div class="empty">Тренировок пока нет.</div>`}
    <form class="row" data-form="addwork">
      <select id="w-type" name="type" style="flex:2 1 140px">${Object.keys(SPORTS).map(t => `<option>${t}</option>`).join("")}</select>
      <input type="number" id="w-min" name="min" placeholder="минут" inputmode="numeric" style="flex:1 1 80px" required>
      <button class="btn">Добавить</button>
    </form>
  </div>`;
}

function vFood() {
  const k = ui.date, d = getDay(k), T = targets(), e = eaten(d);
  const byMeal = MEALS.map(m => [m, d.meals.filter(x => x.meal === m)]);
  return `
  ${datebar(k)}
  <div class="card">
    ${T ? `<div class="card-h"><div><div class="eyebrow">Осталось на день</div><div class="big">${Math.round(T.kcal - e.k)}<small> из ${T.kcal} ккал</small></div></div></div>
      ${bar(e.k / T.kcal, "gold")}
      <div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[["Белки", e.p, T.p, "good"], ["Жиры", e.f, T.f, ""], ["Углеводы", e.c, T.c, ""]].map(([l, v, t, c]) => `<div class="macro"><div class="l"><span>${l}</span><span>${Math.round(v)} / ${t} г</span></div>${bar(v / t, c)}</div>`).join("")}</div>
      <div class="note">Белок держи в норме в первую очередь: он сохраняет мышцы при похудении и дольше даёт сытость. Сожжённые на тренировке калории не «доедай», так дефицит надёжнее.</div>`
      : `<div class="empty">Чтобы считать норму, заполни рост, вес, возраст и желаемый вес в профиле.</div><button class="btn" data-act="view" data-v="setup">Заполнить профиль</button>`}
  </div>

  <div class="card">
    <div class="card-h"><h2>Дневник</h2><span class="meta">${Math.round(e.k)} ккал · Б ${Math.round(e.p)} · Ж ${Math.round(e.f)} · У ${Math.round(e.c)}</span></div>
    ${d.meals.length ? byMeal.filter(([, a]) => a.length).map(([m, a]) => `<div class="meal-h"><span>${m}</span><span class="muted">${Math.round(sum(a.map(x => x.k)))} ккал</span></div>
      <div class="list">${a.map(x => `<div class="li"><span class="grow">${esc(x.name)} <span class="muted small">${x.g ? Math.round(x.g) + " г" : ""}</span></span><span class="small muted">Б ${Math.round(x.p)} Ж ${Math.round(x.f)} У ${Math.round(x.c)}</span><span class="num">${Math.round(x.k)}</span><button class="x" data-act="delmeal" data-id="${x.id}" aria-label="Удалить">×</button></div>`).join("")}</div>`).join("")
      : `<div class="empty">Пока ничего не записано за этот день. Напиши или пришли фото еды в чат, и оно появится здесь.</div><button class="btn" data-act="view" data-v="chat">Открыть чат</button>`}
  </div>
  ${weightCard()}`;
}
function allFoods() { return [...settings().foods.map(f => ({ ...f, mine: true })), ...FOODS]; }
function foodResults() {
  const q = ui.foodQ.trim().toLowerCase();
  const list = allFoods().filter(f => !q || f.n.toLowerCase().includes(q)).slice(0, q ? 30 : 12);
  if (!list.length) return `<div class="empty" style="padding:10px">Не нашла. Опиши еду в поле ИИ выше или введи вручную.</div>`;
  return list.map(f => `<button data-act="addfood" data-n="${esc(f.n)}"><span>${esc(f.n)}${f.mine ? ' <span class="tag">моё</span>' : ""}</span><span class="small muted">${Math.round(f.k)} ккал · Б${r1(f.p)} Ж${r1(f.f)} У${r1(f.c)}</span></button>`).join("");
}
function weightSeries(n) {
  const t = todayKey(), pts = [];
  for (let i = n - 1; i >= 0; i--) { const k = addDays(t, -i); const w = S.days[k] && S.days[k].weight; pts.push({ k, v: w || null }); }
  return pts;
}
function weightCard() {
  const s = settings(), pts = weightSeries(30), have = pts.filter(p => p.v);
  const target = num(s.profile.target);
  let forecast = "";
  if (have.length >= 3) {
    const xs = have.map(p => (parseKey(p.k) - parseKey(have[0].k)) / 864e5), ys = have.map(p => p.v);
    const mx = avg(xs), my = avg(ys); let nmr = 0, den = 0; xs.forEach((x, i) => { nmr += (x - mx) * (ys[i] - my); den += (x - mx) ** 2; });
    const slope = den ? nmr / den : 0, weekly = slope * 7, cur = ys[ys.length - 1];
    if (target && slope < -0.005 && cur > target) { const days = Math.round((cur - target) / -slope); forecast = `Темп ${r1(weekly).toString().replace(".", ",")} кг в неделю. При таком темпе цель ${target} кг будет примерно ${prettyDay(addDays(todayKey(), days))}.`; }
    else forecast = `Темп ${weekly > 0 ? "+" : ""}${r1(weekly).toString().replace(".", ",")} кг в неделю.` + (target && slope >= 0 ? " Вес не снижается: проверь, сходится ли дефицит калорий и не занижен ли учёт." : "");
  }
  return `<div class="card"><div class="card-h"><h2>Вес за 30 дней</h2><span class="meta">${have.length ? "сейчас " + r1(have[have.length - 1].v) + " кг" : ""}${target ? " · цель " + target + " кг" : ""}</span></div>
    ${have.length >= 2 ? lineChart(pts, target) + `<div class="small">${forecast}</div>` : `<div class="empty">Взвешивайся утром натощак и записывай вес на вкладке «Сегодня». После 2–3 записей здесь появится график и прогноз даты достижения цели.</div>`}</div>`;
}

function vMoney() {
  const ym = ui.month, m = monthTotals(ym), prev = monthTotals(addMonths(ym, -1)), s = settings(), sv = getSavings();
  const t = todayKey(), isCur = ymOf(t) === ym, dim = daysInMonth(ym), passed = isCur ? parseKey(t).getDate() : dim;
  const perDay = passed ? m.out / passed : 0, forecast = isCur ? perDay * dim : m.out;
  const cats = OUT_CATS.map(c => ({ c, v: m.byCat[c] || 0, b: num(s.budgets[c]) })).filter(x => x.v || x.b).sort((a, b) => b.v - a.v);
  const allCats = OUT_CATS.map(c => ({ c, v: m.byCat[c] || 0, b: num(s.budgets[c]) }));
  const budgetTotal = sum(Object.values(s.budgets).map(num));
  const insights = [];
  if (m.inc) insights.push([m.sav / m.inc >= 0.2 ? "good" : "warn", `Откладываешь ${Math.round(m.sav / m.inc * 100)}% дохода. Ориентир: от 20%.`]);
  if (prev.out && m.out) { const ch = (isCur ? forecast : m.out) / prev.out - 1; insights.push([ch > 0.05 ? "warn" : "good", `${isCur ? "Прогноз расходов" : "Расходы"} ${ch > 0 ? "выше" : "ниже"} прошлого месяца на ${Math.abs(Math.round(ch * 100))}%.`]); }
  if (cats[0] && m.out) insights.push(["", `Самая большая статья: ${cats[0].c}, ${Math.round(cats[0].v / m.out * 100)}% всех трат.`]);
  allCats.filter(x => x.b && x.v > x.b).forEach(x => insights.push(["bad", `Превышен бюджет «${x.c}» на ${tg(x.v - x.b)}.`]));
  if (budgetTotal && isCur && forecast > budgetTotal) insights.push(["bad", `По текущему темпу месяц закроется на ${tg(forecast - budgetTotal)} выше общего бюджета.`]);
  const catOpts = ui.txType === "out" ? OUT_CATS : ui.txType === "in" ? IN_CATS : (sv.goals.length ? sv.goals.map(g => g.name) : ["Накопления"]);
  return `
  ${monthbar()}
  <div class="card"><div class="grid4">
    <div class="tile"><span class="k">Доход</span><span class="v" style="color:var(--good)">${tg(m.inc)}</span></div>
    <div class="tile"><span class="k">Расход</span><span class="v">${tg(m.out)}</span></div>
    <div class="tile"><span class="k">Отложено</span><span class="v" style="color:var(--gold)">${tg(m.sav)}</span></div>
    <div class="tile"><span class="k">Свободно</span><span class="v" style="color:${m.rest < 0 ? "var(--bad)" : "var(--ink)"}">${tg(m.rest)}</span></div>
  </div>
  <div class="small muted">В среднем ${tg(perDay)} в день${isCur ? ` · прогноз на месяц ${tg(forecast)}` : ""}${budgetTotal ? ` · бюджет ${tg(budgetTotal)}` : ""}</div></div>

  <div class="card">
    <div class="card-h"><h2>Новая операция</h2><div class="seg">${[["out", "Расход"], ["in", "Доход"], ["save", "Отложить"]].map(([v, l]) => `<button data-act="txtype" data-t="${v}" class="${ui.txType === v ? "on" : ""}">${l}</button>`).join("")}</div></div>
    <form class="stack" data-form="addtx" style="gap:8px">
      <div class="grid2"><input type="number" id="t-amt" name="amt" placeholder="Сумма, ₸" inputmode="decimal" required>
        <select id="t-cat" name="cat">${catOpts.map(c => `<option>${esc(c)}</option>`).join("")}</select></div>
      <div class="grid2"><input type="date" id="t-date" name="date" value="${isCur ? t : ym + "-01"}"><input type="text" id="t-note" name="note" placeholder="Комментарий"></div>
      <button class="btn pri">Записать</button>
    </form>
  </div>

  ${insights.length ? `<div class="card"><h2>Выводы</h2><div>${insights.map(([c, x]) => `<div class="insight"><span class="dot ${c}"></span><span>${x}</span></div>`).join("")}</div></div>` : ""}

  <div class="card">
    <div class="card-h"><h2>Расходы по категориям</h2><span class="meta">лимит можно задать справа</span></div>
    <div class="list">${allCats.map(x => `<div class="li" style="flex-wrap:wrap">
      <div class="grow" style="flex:1 1 150px"><div class="row" style="justify-content:space-between"><span>${x.c}</span><span class="num">${tg(x.v)}</span></div>${x.b ? bar(x.v / x.b) : bar(m.out ? x.v / m.out : 0, "gold")}</div>
      <input type="number" data-act="budget" data-c="${x.c}" id="bud-${OUT_CATS.indexOf(x.c)}" value="${x.b ?? ""}" placeholder="лимит" style="width:96px" aria-label="Лимит на ${x.c}"></div>`).join("")}</div>
  </div>

  <div class="card">
    <div class="card-h"><h2>Накопления</h2><span class="meta">всего ${tg(sum(sv.goals.map(g => g.saved)))}</span></div>
    ${sv.goals.length ? `<div class="list">${sv.goals.map(g => {
      const left = Math.max(0, g.target - g.saved); let need = "";
      if (g.deadline && left) { const months = Math.max(1, (parseKey(g.deadline + "-01") - parseKey(ymOf(t) + "-01")) / (864e5 * 30.4) + 1); need = ` · по ${tg(left / months)} в месяц до ${monthName(g.deadline).toLowerCase()}`; }
      return `<div class="li" style="flex-direction:column;align-items:stretch;gap:6px"><div class="row" style="justify-content:space-between"><strong>${esc(g.name)}</strong><span class="row"><span class="num">${tg(g.saved)} / ${tg(g.target)}</span><button class="x" data-act="delsave" data-id="${g.id}" aria-label="Удалить цель">×</button></span></div>
      ${bar(g.saved / g.target, "gold")}<div class="small muted">${left ? "осталось " + tg(left) + need : "Цель достигнута"}</div></div>`; }).join("")}</div>` : `<div class="empty">Добавь цель: подушка безопасности, отпуск, техника. Пополнения записывай через «Отложить».</div>`}
    <form class="stack" data-form="addsave" style="gap:8px">
      <div class="grid2"><input type="text" id="sv-n" name="name" placeholder="На что копим" required><input type="number" id="sv-t" name="target" placeholder="Сумма цели, ₸" required></div>
      <div class="grid2"><label class="f">Срок (месяц)<input type="month" id="sv-d" name="deadline" style="background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:9px 11px"></label><label class="f">Уже есть, ₸<input type="number" id="sv-s" name="saved" placeholder="0"></label></div>
      <button class="btn">Добавить цель</button>
    </form>
  </div>

  <div class="card">
    <div class="card-h"><h2>Операции</h2><span class="meta">${m.tx.length}</span></div>
    ${m.tx.length ? `<div class="list">${[...m.tx].sort((a, b) => b.d.localeCompare(a.d)).map(x => `<div class="li"><span class="small muted" style="width:44px">${parseKey(x.d).getDate()} ${MONTHS[parseKey(x.d).getMonth()].slice(0, 3)}</span>
      <span class="grow">${esc(x.cat)}${x.note ? ` <span class="muted small">· ${esc(x.note)}</span>` : ""}</span>
      <span class="num" style="color:${x.t === "in" ? "var(--good)" : x.t === "save" ? "var(--gold)" : "var(--ink)"}">${x.t === "in" ? "+" : x.t === "save" ? "→ " : "−"}${tg(x.amt)}</span>
      <button class="x" data-act="deltx" data-id="${x.id}" aria-label="Удалить">×</button></div>`).join("")}</div>` : `<div class="empty">Операций за этот месяц нет.</div>`}
  </div>`;
}

function vGoals() {
  const ym = ui.month, p = getPlan(ym), s = settings(), dim = daysInMonth(ym), t = todayKey();
  const doneN = p.goals.filter(g => g.kind === "count" ? g.progress >= g.target : g.done).length;
  const habitDone = (hid, k) => (S.days[k] && (S.days[k].tasks || []).some(x => x.habitId === hid && x.done));
  return `
  ${monthbar()}
  <div class="card">
    <label class="f">Главный фокус месяца<input type="text" id="g-focus" data-plan="focus" value="${esc(p.focus)}" placeholder="Например: минус 2 кг и подушка 300 000 ₸"></label>
  </div>
  <div class="card">
    <div class="card-h"><h2>Цели на месяц</h2><span class="meta">${doneN} из ${p.goals.length} достигнуто</span></div>
    ${p.goals.length ? `<div class="list">${p.goals.map(g => {
      const frac = g.kind === "count" ? g.progress / g.target : g.done ? 1 : 0;
      return `<div class="li" style="flex-direction:column;align-items:stretch;gap:6px">
        <div class="row" style="justify-content:space-between;flex-wrap:nowrap">
          ${g.kind === "count" ? `<span class="grow">${esc(g.text)}</span><span class="row" style="flex-wrap:nowrap"><button class="btn sm" data-act="gstep" data-id="${g.id}" data-n="-1" aria-label="Минус">−</button><span class="num">${g.progress}/${g.target}</span><button class="btn sm" data-act="gstep" data-id="${g.id}" data-n="1" aria-label="Плюс">+</button></span>`
          : `<label class="check grow"><input type="checkbox" data-act="gdone" data-id="${g.id}" ${g.done ? "checked" : ""}> <span style="${g.done ? "text-decoration:line-through;color:var(--muted)" : ""}">${esc(g.text)}</span></label>`}
          <button class="x" data-act="delgoal" data-id="${g.id}" aria-label="Удалить">×</button></div>
        ${g.kind === "count" ? bar(frac, frac >= 1 ? "good" : "gold") : ""}</div>`; }).join("")}</div>`
      : `<div class="empty">Запиши 3–5 целей. Цели с числом («12 тренировок», «прочитать 2 книги») попадают в план дня как шаги, и выполненный шаг сам добавляет +1.</div>`}
    <form class="stack" data-form="addgoal" style="gap:8px">
      <input type="text" id="g-text" name="text" placeholder="Цель, например: 12 тренировок" required>
      <div class="row"><select id="g-kind" name="kind" style="flex:2 1 160px"><option value="count">Счётчик (сделать N раз)</option><option value="check">Галочка (сделать один раз)</option></select>
        <input type="number" id="g-target" name="target" placeholder="N" value="10" style="flex:1 1 70px"><button class="btn">Добавить</button></div>
    </form>
  </div>
  <div class="card">
    <div class="card-h"><h2>Ежедневные привычки</h2><span class="meta">каждый день попадают в план</span></div>
    <div class="list">${s.habits.map(h => `<div class="li"><span class="grow">${esc(h.text)}</span><button class="x" data-act="delhabit" data-id="${h.id}" aria-label="Удалить">×</button></div>`).join("")}</div>
    <form class="inline" data-form="addhabit"><input type="text" id="hb-t" name="text" placeholder="Новая привычка" required><button class="btn">Добавить</button></form>
    ${s.habits.length ? `<div class="hgrid"><table><tr><th></th>${Array.from({ length: dim }, (_, i) => `<th>${i + 1}</th>`).join("")}</tr>
      ${s.habits.map(h => `<tr><th class="h" title="${esc(h.text)}">${esc(h.text)}</th>${Array.from({ length: dim }, (_, i) => { const k = ym + "-" + z(i + 1); return `<td><i class="${k > t ? "fut" : habitDone(h.id, k) ? "on" : ""}"></i></td>`; }).join("")}</tr>`).join("")}
    </table></div>` : ""}
  </div>`;
}

function periodKeys(n) { const t = todayKey(), a = []; for (let i = n - 1; i >= 0; i--) a.push(addDays(t, -i)); return a; }
function vStats() {
  const T = targets(), keys = periodKeys(ui.period), days = keys.map(getDay);
  const kc = days.map(d => d.meals.length ? eaten(d).k : null), pr = days.map(d => d.meals.length ? eaten(d).p : null);
  const work = sum(days.map(d => d.workouts.length)), workMin = sum(days.map(d => sum(d.workouts.map(w => w.min))));
  const ins = [];
  const avgK = avg(kc), avgP = avg(pr), logged = kc.filter(x => x != null).length;
  if (T && avgK != null) ins.push([Math.abs(avgK - T.kcal) <= T.kcal * 0.1 ? "good" : avgK > T.kcal ? "bad" : "warn", `В среднем ${Math.round(avgK)} ккал при норме ${T.kcal}. Еда записана в ${logged} из ${ui.period} дней.`]);
  if (T && avgP != null && avgP < T.p * 0.8) ins.push(["warn", `Белка ${Math.round(avgP)} г при норме ${T.p} г. Добавь творог, яйца, курицу или рыбу в каждый приём пищи.`]);
  ins.push([work >= ui.period / 7 * 3 ? "good" : "warn", `Тренировок: ${work}, всего ${workMin} мин. ВОЗ советует от 150 мин в неделю.`]);
  return `
  <div class="row" style="justify-content:space-between"><h1>Аналитика</h1><div class="seg">${[7, 14, 30].map(n => `<button data-act="period" data-n="${n}" class="${ui.period === n ? "on" : ""}">${n} дней</button>`).join("")}</div></div>
  <div class="card"><div class="grid4" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    <div class="tile"><span class="k">Калорий в день</span><span class="v">${avgK != null ? Math.round(avgK) : "—"}</span></div>
    <div class="tile"><span class="k">Белка в день</span><span class="v">${avgP != null ? Math.round(avgP) + " г" : "—"}</span></div>
    <div class="tile"><span class="k">Спорт</span><span class="v">${workMin} мин</span></div>
  </div></div>
  <div class="card"><div class="card-h"><h2>ИИ-разбор периода</h2></div>
    <div class="small muted">Посмотрит на питание, вес и спорт вместе и даст 3–5 конкретных действий.</div>
    <button class="btn pri" data-act="ai" ${ui.aiBusy ? "disabled" : ""}>${ui.aiBusy ? "Анализирую…" : "Сделать разбор"}</button>
    ${ui.aiText ? `<div class="ai-out" id="ai-out">${esc(ui.aiText)}</div>` : `<div id="ai-out" hidden class="ai-out"></div>`}
  </div>
  <div class="card"><h2>Выводы</h2><div>${ins.map(([c, x]) => `<div class="insight"><span class="dot ${c}"></span><span>${x}</span></div>`).join("")}</div></div>
  <div class="card"><div class="card-h"><h2>Калории</h2><span class="meta">${T ? "линия: норма " + T.kcal : ""}</span></div>${bars(keys, kc, T && T.kcal, "var(--gold)", v => Math.round(v))}</div>
  ${weightCard()}`;
}

function vSetup() {
  const s = settings(), p = s.profile, T = targets();
  return `
  <h1>Профиль и настройки</h1>
  <div class="card">
    <div class="card-h"><h2>Данные для расчёта БЖУ</h2></div>
    <div class="grid2">
      <label class="f">Пол<select id="p-sex" data-set="profile.sex"><option value="f" ${p.sex === "f" ? "selected" : ""}>Женский</option><option value="m" ${p.sex === "m" ? "selected" : ""}>Мужской</option></select></label>
      <label class="f">Возраст<input type="number" id="p-age" data-set="profile.age" value="${esc(p.age)}" inputmode="numeric"></label>
      <label class="f">Рост, см<input type="number" id="p-h" data-set="profile.height" value="${esc(p.height)}" inputmode="numeric"></label>
      <label class="f">Вес сейчас, кг<input type="number" step="0.1" id="p-w" data-set="profile.weight" value="${esc(p.weight)}" inputmode="decimal"></label>
      <label class="f">Желаемый вес, кг<input type="number" step="0.1" id="p-t" data-set="profile.target" value="${esc(p.target)}" inputmode="decimal"></label>
      <label class="f">Темп похудения<select id="p-pace" data-set="profile.pace">${PACES.map(([v, l]) => `<option value="${v}" ${Number(p.pace) === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    </div>
    <label class="f">Активность<select id="p-act" data-set="profile.activity">${ACTIVITY.map(([v, l]) => `<option value="${v}" ${Number(p.activity) === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
    ${T ? `<div class="grid4"><div class="tile"><span class="k">Калории</span><span class="v">${T.kcal}</span></div><div class="tile"><span class="k">Белки</span><span class="v">${T.p} г</span></div><div class="tile"><span class="k">Жиры</span><span class="v">${T.f} г</span></div><div class="tile"><span class="k">Углеводы</span><span class="v">${T.c} г</span></div></div>
      <div class="note">${T.auto ? `Формула Миффлина – Сан Жеора: базовый обмен ${T.bmr} ккал, расход с активностью ${T.tdee} ккал, минус дефицит под выбранный темп. Белок 1,7 г на кг веса. Норма пересчитывается, когда ты записываешь новый вес.` : "Используется ручная норма."}</div>` : `<div class="empty">Заполни возраст, рост и вес, и я посчитаю норму.</div>`}
    <details ${s.manual ? "open" : ""}><summary class="small" style="cursor:pointer">Задать норму вручную (например, от диетолога)</summary>
      <form class="grid4" data-form="manual" style="margin-top:10px">
        <input type="number" id="mn-k" name="kcal" placeholder="ккал" value="${s.manual ? s.manual.kcal : ""}"><input type="number" id="mn-p" name="p" placeholder="Б" value="${s.manual ? s.manual.p : ""}"><input type="number" id="mn-f" name="f" placeholder="Ж" value="${s.manual ? s.manual.f : ""}"><input type="number" id="mn-c" name="c" placeholder="У" value="${s.manual ? s.manual.c : ""}">
        <button class="btn">Сохранить</button>${s.manual ? `<button type="button" class="btn" data-act="clearmanual">Вернуть авто</button>` : ""}
      </form></details>
  </div>
  <div class="card">
    <div class="card-h"><h2>Сон и вода</h2></div>
    <div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))">
      <label class="f">Цель сна, ч<input type="number" step="0.5" id="st-sh" data-set="sleepHours" value="${s.sleepHours}"></label>
      <label class="f">Отбой<input type="time" id="st-bt" data-set="bedtime" value="${esc(s.bedtime)}"></label>
      <label class="f">Вода, мл<input type="number" step="100" id="st-w" data-set="water" value="${s.water}"></label>
    </div>
  </div>
  <div class="card">
    <div class="card-h"><h2>Напоминания</h2></div>
    <div class="list">${s.reminders.filter(r => !r.date || r.date >= todayKey()).sort((a, b) => (a.date || "").localeCompare(b.date || "") || a.time.localeCompare(b.time)).map(r => `<div class="li"><span class="num" style="width:52px">${esc(r.time)}</span><span class="grow">${esc(r.text)}<span class="small muted"> · ${remLabel(r)}</span></span><button class="x" data-act="delrem" data-id="${r.id}" aria-label="Удалить">×</button></div>`).join("")}</div>
    <form class="row" data-form="addrem"><input type="time" id="rm-t" name="time" required style="flex:0 1 120px"><input type="text" id="rm-x" name="text" placeholder="Что напомнить" required style="flex:1 1 160px"><input type="date" id="rm-d" name="date" title="Дата для разового напоминания, пусто = каждый день" style="flex:0 1 150px"><button class="btn">Добавить</button></form>
    <div class="small muted">Без даты напоминание приходит каждый день, с датой один раз. Время по часовому поясу устройства. Вечерние напоминания (после 20:00) подсказывают, сколько задач дня ещё не выполнено.</div>
  </div>
  <div class="card">
    <div class="card-h"><h2>Данные и аккаунт</h2><span class="meta">${esc(user && user.email || "")}</span></div>
    <div class="small muted">Данные хранятся в твоей базе Supabase и синхронизируются между устройствами. Без интернета всё сохраняется на устройстве и отправится, когда связь появится.</div>
    <div class="row"><button class="btn" data-act="export">Скачать резервную копию</button>
      <label class="btn" for="imp-file" style="cursor:pointer">Загрузить из копии</label><input type="file" id="imp-file" accept="application/json,.json" hidden>
      <button class="btn" data-act="logout">Выйти</button></div>
  </div>
  ${pushCard()}`;
}

/* ---------- charts ---------- */
function bars(keys, vals, target, color, fmt) {
  const W = 340, H = 150, pl = 4, pr = 4, pt = 16, pb = 18, n = keys.length;
  const max = Math.max(target || 0, ...vals.map(v => v || 0)) * 1.12 || 1;
  const bw = (W - pl - pr) / n, y = v => pt + (H - pt - pb) * (1 - v / max);
  const step = n <= 14 ? 1 : 5;
  let out = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">`;
  out += `<line x1="${pl}" x2="${W - pr}" y1="${H - pb}" y2="${H - pb}" stroke="var(--line)"/>`;
  vals.forEach((v, i) => {
    const x = pl + i * bw + bw * 0.18, w = bw * 0.64;
    if (v != null && v > 0) {
      out += `<rect x="${x}" y="${y(v)}" width="${w}" height="${H - pb - y(v)}" rx="${Math.min(3, w / 3)}" fill="${color}" opacity="${i === n - 1 ? 1 : .75}"/>`;
      if (n <= 14) out += `<text x="${x + w / 2}" y="${y(v) - 4}" text-anchor="middle">${fmt(v)}</text>`;
    }
    if (i % step === 0 || i === n - 1) out += `<text x="${x + w / 2}" y="${H - 5}" text-anchor="middle">${parseKey(keys[i]).getDate()}</text>`;
  });
  if (target) out += `<line x1="${pl}" x2="${W - pr}" y1="${y(target)}" y2="${y(target)}" stroke="var(--bad)" stroke-dasharray="4 3" stroke-width="1"/>`;
  return out + `</svg>`;
}
function lineChart(pts, target) {
  const W = 340, H = 140, pl = 30, pr = 8, pt = 10, pb = 18, have = pts.filter(p => p.v);
  let lo = Math.min(...have.map(p => p.v)), hi = Math.max(...have.map(p => p.v));
  if (target && target < lo && lo - target < 6) lo = target;
  lo = Math.floor(lo - 0.5); hi = Math.ceil(hi + 0.5);
  const x = i => pl + (W - pl - pr) * i / (pts.length - 1), y = v => pt + (H - pt - pb) * (1 - (v - lo) / (hi - lo));
  const line = pts.map((p, i) => p.v ? [x(i), y(p.v)] : null).filter(Boolean);
  let o = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">`;
  [lo, (lo + hi) / 2, hi].forEach(v => o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 4}" y="${y(v) + 3}" text-anchor="end">${r1(v)}</text>`);
  if (target && target >= lo) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(target)}" y2="${y(target)}" stroke="var(--good)" stroke-dasharray="4 3"/>`;
  o += `<path d="M${line.map(p => p.join(",")).join("L")}" fill="none" stroke="var(--sky)" stroke-width="2" stroke-linejoin="round"/>`;
  line.forEach((p, i) => o += `<circle cx="${p[0]}" cy="${p[1]}" r="${i === line.length - 1 ? 4 : 2.5}" fill="var(--sky)"/>`);
  [0, Math.floor((pts.length - 1) / 2), pts.length - 1].forEach(i => o += `<text x="${x(i)}" y="${H - 4}" text-anchor="middle">${parseKey(pts[i].k).getDate()}.${z(parseKey(pts[i].k).getMonth() + 1)}</text>`);
  return o + `</svg>`;
}

/* ---------- training program («Тренировки на попу», 8 weeks from 21.12.2026) ---------- */
// w: start weight kg, s: step every 2 weeks, p: pair of dumbbells, t: hold seconds, side: per side. Ticks sync via docs path training/main.
const TR_START = "2026-12-21", TR_WEEKS = 8, TR_ORDER = ["mon", "wed", "fri"];
const TR_PLAN = {
  mon: { name: "Понедельник", focus: "Ягодицы: силовой день", ex: [
    { n: "Ягодичный мост от дивана с гантелью", sets: 4, r: "10–12", w: 16, s: 2, tip: "Лопатки на краю дивана, гантель на бёдрах. Вверху сожми ягодицы на 2 секунды, подбородок к груди.", q: "ягодичный мост от дивана с гантелью" },
    { n: "Румынская тяга", sets: 3, r: "10–12", w: 8, s: 1, p: 1, tip: "Колени чуть согнуты, таз уходит назад, спина ровная. Опускай гантели до середины голени.", q: "румынская тяга с гантелями" },
    { n: "Болгарские выпады", sets: 3, r: "10 на ногу", w: 4, s: 1, p: 1, tip: "Задняя нога на диване, корпус чуть наклонён вперёд — так работают ягодицы, а не квадрицепс.", q: "болгарские выпады с гантелями ягодицы" },
    { n: "Тяга гантели в наклоне одной рукой", sets: 3, r: "12 на руку", w: 8, s: 1, tip: "Колено и рука на опоре, тяни локоть к поясу, а не плечо к уху.", q: "тяга гантели одной рукой в наклоне" },
    { n: "Мёртвый жук", sets: 3, r: "10 на сторону", w: 0, tip: "Поясница прижата к полу всё время. Медленно, с выдохом на выпрямлении.", q: "упражнение мёртвый жук" }] },
  wed: { name: "Среда", focus: "Ягодицы и верх тела", ex: [
    { n: "Приседания с гантелью у груди", sets: 4, r: "12", w: 12, s: 2, tip: "Гантель вертикально у груди, приседай глубоко, до параллели и ниже, колени в сторону носков.", q: "гоблет присед с гантелью" },
    { n: "Ягодичный мост на одной ноге", sets: 3, r: "12 на ногу", w: 0, s: 2, tip: "Таз не перекашивай. Вес кладёшь на бедро рабочей ноги.", q: "ягодичный мост на одной ноге" },
    { n: "Отведение ноги лёжа на боку", sets: 3, r: "15–20 на ногу", w: 0, tip: "Носок чуть вниз, нога немного назад. Работает верх ягодицы — он даёт округлую форму.", q: "отведение ноги лёжа на боку средняя ягодичная" },
    { n: "Жим гантелей лёжа на полу", sets: 3, r: "12", w: 6, s: 1, p: 1, tip: "Локти под углом 45° к телу, касаешься пола трицепсом и выжимаешь вверх.", q: "жим гантелей лёжа на полу" },
    { n: "Планка на предплечьях", sets: 3, t: 30, tip: "Тело одной линией, ягодицы напряжены, живот подтянут. Дыши ровно.", q: "планка на предплечьях" }] },
  fri: { name: "Пятница", focus: "Ягодицы: объёмный день", ex: [
    { n: "Приседания сумо с гантелью", sets: 4, r: "12", w: 16, s: 2, tip: "Широкая стойка, носки в стороны, гантель висит между ног. Опускайся глубоко.", q: "присед сумо с гантелью" },
    { n: "Выпады назад", sets: 3, r: "10 на ногу", w: 6, s: 1, p: 1, tip: "Шаг назад длинный, толкайся пяткой передней ноги.", q: "выпады назад с гантелями" },
    { n: "Ягодичный мост с паузой", sets: 3, r: "15", w: 12, s: 2, tip: "Пауза 3 секунды в верхней точке на каждом повторении.", q: "ягодичный мост с паузой гантель" },
    { n: "Жим гантелей вверх сидя", sets: 3, r: "10–12", w: 4, s: 1, p: 1, tip: "Спина прижата к спинке стула, не прогибайся в пояснице.", q: "жим гантелей сидя вверх" },
    { n: "Боковая планка", sets: 3, t: 20, side: 1, tip: "Локоть под плечом, таз не провисает. Можно с колена, если тяжело.", q: "боковая планка на локте" }] }
};
const TR_RULES = [
  "Перед тренировкой 5 минут разминки: ходьба, круги тазом, 15 мостиков без веса.",
  "Отдых между подходами 60–90 секунд, в мосте и приседаниях до 2 минут.",
  "Последние 2 повторения в подходе должны даваться тяжело, но с чистой техникой. Если легко, бери на 2 кг больше, не дожидаясь следующей недели.",
  "Если не получается сделать нижнюю границу повторений, оставь вес прошлой недели.",
  "В остальные дни дорожка от 70 минут, в дни тренировок ещё 40–45 минут."
];
const trYt = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q + " техника");
const trWeekOf = k => Math.min(TR_WEEKS, Math.max(1, Math.floor((parseKey(k) - parseKey(TR_START)) / 864e5 / 7) + 1));
const trDayOf = k => { const dow = parseKey(k).getDay(); return dow <= 1 ? "mon" : dow <= 3 ? "wed" : "fri"; };
const trDate = (w, day) => addDays(TR_START, (w - 1) * 7 + TR_ORDER.indexOf(day) * 2);
const trKey = (w, day) => `w${w}-${day}`;
function trDateToSession(k) { // a calendar date that is a planned training day → its session, else null
  const n = Math.round((parseKey(k) - parseKey(TR_START)) / 864e5); if (n < 0 || n >= TR_WEEKS * 7) return null;
  const i = [0, 2, 4].indexOf(n % 7); return i < 0 ? null : { w: Math.floor(n / 7) + 1, day: TR_ORDER[i] };
}
function trLoad(x, w) {
  const st = Math.floor((w - 1) / 2);
  if (x.t) return { v: (x.t + 5 * st) + " с", l: x.side ? "на каждую сторону" : "удержание" };
  if (!x.w && !x.s) return { v: "свой вес", l: "без гантелей" };
  const kg = Math.min(40, x.w + (x.s || 0) * st);
  if (!kg) return { v: "свой вес", l: "с 3-й недели гантель" };
  return { v: (x.p ? "2 × " : "") + kg + " кг", l: x.p ? "по гантели в руку" : "одна гантель" };
}
function getTraining() { return { done: {}, ...(S.training || {}) }; }
function trStats(w, day) {
  const p = TR_PLAN[day], d = getTraining().done[trKey(w, day)] || {};
  const total = sum(p.ex.map(x => x.sets)), cnt = Object.values(d).filter(Boolean).length;
  return { total, cnt: Math.min(cnt, total) };
}
function trToggle(w, day, id, on) {
  const key = trKey(w, day), before = trStats(w, day);
  const t = clone(getTraining()); t.done[key] = { ...(t.done[key] || {}), [id]: on };
  if (!on) delete t.done[key][id];
  put("training/main", t);
  const after = trStats(w, day);
  // A finished session goes into «Спорт» on the Today tab once, as a strength workout.
  if (after.cnt === after.total && before.cnt < before.total) {
    const k = todayKey();
    if (!getDay(k).workouts.some(x => x.tr === key)) {
      const kg = lastWeight(k) || 65, min = 45;
      mutDay(k, d => d.workouts.push({ id: uid(), type: "Силовая", min, kcal: SPORTS["Силовая"] * kg * min / 60, tr: key }));
      toast("Тренировка сделана. Записала в «Спорт»: силовая, 45 минут");
    }
  }
}
function vTrain() {
  const m = ui.trMode || "gym";
  return `
  <div><h1>Тренировки</h1></div>
  <div class="seg tr-mode">${[["gym", "Силовая"], ["walk", "Дорожка"]].map(([v, l]) => `<button data-act="trmode" data-v="${v}" class="${m === v ? "on" : ""}" aria-pressed="${m === v}">${l}</button>`).join("")}</div>
  ${m === "walk" ? vWalk() : vGym()}`;
}
function vGym() {
  if (!ui.trW) { ui.trW = trWeekOf(todayKey()); ui.trD = trDayOf(todayKey()); }
  const w = ui.trW, day = ui.trD, p = TR_PLAN[day], key = trKey(w, day), d = getTraining().done[key] || {}, st = trStats(w, day);
  const today = trDateToSession(todayKey());
  return `
  <div><h2>Тренировки на попу</h2>
    <p class="small muted" style="margin:4px 0 0">Дома с гантелями, пн/ср/пт по 45–50 минут. Вес растёт раз в 2 недели. Отмечай сделанные подходы.</p></div>
  <div class="stack" style="gap:8px">
    <div class="eyebrow">Неделя программы</div>
    <div class="tr-weeks">${Array.from({ length: TR_WEEKS }, (_, i) => `<button data-act="trw" data-n="${i + 1}" class="${i + 1 === w ? "on" : ""}" aria-pressed="${i + 1 === w}">${i + 1}${trStats(i + 1, "mon").cnt + trStats(i + 1, "wed").cnt + trStats(i + 1, "fri").cnt ? "<i></i>" : ""}</button>`).join("")}</div>
    <div class="seg tr-days">${TR_ORDER.map(k => { const s = trStats(w, k); return `<button data-act="trd" data-d="${k}" class="${k === day ? "on" : ""}" aria-pressed="${k === day}">${TR_PLAN[k].name}${s.cnt === s.total ? " ✓" : ""}</button>`; }).join("")}</div>
  </div>
  <div class="card">
    <div class="card-h"><div><div class="eyebrow">${esc(p.focus)}</div><h2>${p.name}, неделя ${w}</h2></div><span class="meta">${prettyDay(trDate(w, day))}${today && today.w === w && today.day === day ? " · сегодня" : ""}</span></div>
    <div class="macro"><div class="l"><span>Сделано подходов</span><span>${st.cnt} из ${st.total}</span></div>${bar(st.cnt / st.total, "good")}</div>
  </div>
  ${p.ex.map((x, i) => { const L = trLoad(x, w); return `
  <div class="card tr-ex">
    <div class="tr-h"><span class="tr-n">${i + 1}</span><h3>${esc(x.n)}</h3></div>
    <div class="grid2">
      <div class="tile"><span class="v">${x.sets} × ${esc(x.t ? L.v : x.r)}</span><span class="k">${x.t ? "подходы × " + L.l : "подходы × повторения"}</span></div>
      <div class="tile"><span class="v">${esc(x.t ? "свой вес" : L.v)}</span><span class="k">${esc(x.t ? "без гантелей" : L.l)}</span></div>
    </div>
    <p class="small muted" style="margin:0">${esc(x.tip)}</p>
    <div class="row" style="justify-content:space-between">
      <div class="tr-sets">${Array.from({ length: x.sets }, (_, s) => { const id = i + "-" + s; return `<label><input type="checkbox" data-act="trset" data-id="${id}" ${d[id] ? "checked" : ""}><span title="Подход ${s + 1}">${s + 1}</span></label>`; }).join("")}</div>
      <a class="tr-vid" href="${trYt(x.q)}" target="_blank" rel="noopener">Видео техники ↗</a>
    </div>
  </div>`; }).join("")}
  <div class="card">
    <h2>Как тренироваться, чтобы был результат</h2>
    <ul class="tr-rules">${TR_RULES.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
    <div class="tr-warn"><strong>После операции:</strong> без скручиваний и подъёмов ног лёжа, выдыхай на усилии и не задерживай дыхание. Если тянет или болит внизу живота, снизь вес или остановись.</div>
    <div class="small muted">Стартовые веса — ориентир для начала, подстрой их по первой тренировке. Видео ведут на поиск YouTube по технике упражнения.</div>
  </div>`;
}
function trTodayCard(k) {
  const s = k === todayKey() ? trDateToSession(k) : null, walk = k === todayKey() ? wkTodayRows() : "";
  if (!s && !walk) return "";
  const p = s && TR_PLAN[s.day], st = s && trStats(s.w, s.day);
  return `<div class="card">
    <div class="card-h"><h2>Тренировки сегодня</h2><button class="btn sm" data-act="tropen" ${s ? `data-w="${s.w}" data-d="${s.day}"` : ""}>Открыть</button></div>
    ${s ? `<div class="macro"><div class="l"><span>Силовая: ${p.name.toLowerCase()}, неделя ${s.w}</span><span>${st.cnt} из ${st.total} подходов</span></div>${bar(st.cnt / st.total, "good")}</div>` : ""}
    ${walk}
  </div>`;
}

/* ---------- treadmill walking («Ходьба на дорожке»): every day, 8 weeks from the same start ---------- */
const WK_DN = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"], WK_STRENGTH = [0, 2, 4];
const WK_RULES = [
  "Рабочий темп — когда можешь говорить, но петь уже не получается.",
  "Не держись за поручни: так тратится меньше калорий, а часы недосчитают шаги. Поручни — только чтобы поменять скорость или если теряешь равновесие.",
  "Наклон на этих дорожках меняется вручную, поэтому выставляй его до старта и не трогай до конца сессии.",
  "Если тяжело, снизь скорость на 0,5 км/ч, но не сокращай время. Время важнее скорости.",
  "Шаги считай телефоном в кармане или часами. Ещё 2–3 тысячи наберутся дома за день.",
  "Если тянет или болит внизу живота, сбавь темп и сделай день полегче."
];
const wkLvl = w => w <= 2 ? { base: 5, fast: 5.5, inc: "без наклона" } : w <= 4 ? { base: 5.3, fast: 6, inc: "нижний уровень" } : w <= 6 ? { base: 5.5, fast: 6.2, inc: "средний уровень" } : { base: 5.5, fast: 6.5, inc: "средний уровень" };
const wkSeg = (m, v, t, w) => ({ m, v, t, w: !!w });
function wkSessions(w, d) {
  const L = wkLvl(w), rest = !WK_STRENGTH.includes(d), long = d >= 5;
  const morn = { name: "Утро", when: "06:15", inc: "без наклона", segs: [
    wkSeg(15, 4.5, "Медитация на ходу: спокойно, внимание на дыхании и шагах"),
    wkSeg(rest ? 25 : 20, L.base, "Рабочий темп", 1),
    wkSeg(5, 4, "Заминка")] };
  if (!rest) return [morn];
  const iv = [];
  for (let i = 0; i < (long ? 6 : 5); i++) { iv.push(wkSeg(3, L.base, "Рабочий темп", 1)); iv.push(wkSeg(2, L.fast, "Бодро, ускорение", 1)); }
  return [morn, { name: long ? "Днём" : "Вечер", when: long ? "12:00" : "18:15", inc: L.inc, segs: [wkSeg(5, 4, "Разминка"), ...iv, wkSeg(5, 4, "Заминка")] }];
}
const wkMins = s => sum(s.segs.map(x => x.m));
const wkSteps = s => Math.round(sum(s.segs.map(x => x.v * x.m / 60 * 1000 / 0.7)) / 100) * 100;
const wkKey = (w, d, si) => `w${w}-d${d}-${si}`;
const wkDayOf = k => (parseKey(k).getDay() + 6) % 7;
const wkToday = () => { const n = Math.round((parseKey(todayKey()) - parseKey(TR_START)) / 864e5); return n < 0 || n >= TR_WEEKS * 7 ? null : { w: Math.floor(n / 7) + 1, d: n % 7 }; };
const wkDone = key => !!(getTraining().walk || {})[key];
const fmtN = n => n.toLocaleString("ru-RU");
// «Сделано» on a session writes a «Ходьба» workout into today's «Спорт»; unticking removes it again.
function wkToggle(w, d, si, on) {
  const key = wkKey(w, d, si), s = wkSessions(w, d)[si];
  const t = clone(getTraining()); t.walk = { ...(t.walk || {}) };
  if (on) t.walk[key] = todayKey(); else delete t.walk[key];
  const k = (getTraining().walk || {})[key] || todayKey(), dateK = typeof k === "string" && k.length === 10 ? k : todayKey();
  put("training/main", t);
  if (on) {
    if (!getDay(todayKey()).workouts.some(x => x.tr === key)) {
      const kg = lastWeight() || 65, min = wkMins(s);
      mutDay(todayKey(), dd => dd.workouts.push({ id: uid(), type: "Ходьба", min, kcal: SPORTS["Ходьба"] * kg * min / 60, tr: key }));
      toast(`Записала в «Спорт»: ходьба, ${min} мин`);
    }
  } else if (getDay(dateK).workouts.some(x => x.tr === key)) mutDay(dateK, dd => dd.workouts = dd.workouts.filter(x => x.tr !== key));
}
function vWalk() {
  if (ui.wkW == null) { const t = wkToday(); ui.wkW = t ? t.w : trWeekOf(todayKey()); ui.wkD = t ? t.d : wkDayOf(todayKey()); }
  const w = ui.wkW, d = ui.wkD, S2 = wkSessions(w, d), tm = sum(S2.map(wkMins)), st = sum(S2.map(wkSteps));
  const t = wkToday(), isToday = t && t.w === w && t.d === d;
  return `
  <div class="stack" style="gap:8px">
    <div class="eyebrow">Неделя</div>
    <div class="tr-weeks">${Array.from({ length: TR_WEEKS }, (_, i) => `<button data-act="wkw" data-n="${i + 1}" class="${i + 1 === w ? "on" : ""}" aria-pressed="${i + 1 === w}">${i + 1}${Object.keys(getTraining().walk || {}).some(x => x.startsWith("w" + (i + 1) + "-")) ? "<i></i>" : ""}</button>`).join("")}</div>
    <div class="seg tr-days7">${WK_DN.map((n, i) => `<button data-act="wkd" data-n="${i}" class="${i === d ? "on" : ""}" aria-pressed="${i === d}">${n}${wkSessions(w, i).every((_, si) => wkDone(wkKey(w, i, si))) ? "✓" : ""}</button>`).join("")}</div>
  </div>
  <div class="card">
    <div class="card-h"><div><div class="eyebrow">Неделя ${w} · ${WK_STRENGTH.includes(d) ? "день силовой: ходьба покороче" : "день без силовой: основная ходьба"}</div><h2>${WK_DN[d]}, ${prettyDay(addDays(TR_START, (w - 1) * 7 + d))}${isToday ? " · сегодня" : ""}</h2></div></div>
    <div class="grid3">
      <div class="tile"><span class="v">${tm} мин</span><span class="k">на дорожке</span></div>
      <div class="tile"><span class="v">≈ ${fmtN(st)}</span><span class="k">шагов на дорожке</span></div>
      <div class="tile"><span class="v">≈ ${fmtN(st + 2500)}</span><span class="k">за день с домашними</span></div>
    </div>
  </div>
  ${S2.map((s, si) => { let acc = 0; const key = wkKey(w, d, si), running = wkRun && wkRun.key === key; return `
  <div class="card">
    <div class="card-h"><h2>${s.name}, ${s.when}</h2><span class="meta">${wkMins(s)} мин · наклон: ${s.inc} · ≈ ${fmtN(wkSteps(s))} шагов</span></div>
    <div class="wk-strip" aria-hidden="true">${s.segs.map((x, i) => `<i class="${x.w ? "w" : ""}" data-wks="${key}-${i}" style="flex:${x.m}"></i>`).join("")}</div>
    <div class="list">${s.segs.map(x => { const a = acc; acc += x.m; return `<div class="li"><span class="muted small" style="width:46px">${a}–${acc}</span><span class="num" style="width:74px">${x.v.toFixed(1)} км/ч</span><span class="grow small">${esc(x.t)}</span></div>`; }).join("")}</div>
    <div class="row" style="justify-content:space-between">
      <button class="btn ${running ? "" : "pri"}" data-act="wkstart" data-si="${si}">${running ? "Заново" : "Старт"}</button>
      <label class="check"><input type="checkbox" data-act="wkdone" data-si="${si}" ${wkDone(key) ? "checked" : ""}> Сделано</label>
    </div>
  </div>`; }).join("")}
  ${d >= 5 ? `<div class="note">В выходные вторую сессию можно перенести на любое удобное время.</div>` : ""}
  <div class="card">
    <h2>Правила ходьбы</h2>
    <ul class="tr-rules">${WK_RULES.map(r => `<li>${esc(r)}</li>`).join("")}</ul>
    <div class="small muted">Шаги посчитаны примерно: шаг около 70 см при росте 169 см.</div>
  </div>`;
}
/* Timer lives outside #main so re-renders don't reset it; it walks through segments by wall clock. */
let wkRun = null, wkLock = null;
function wkTimerEl() {
  let el = document.getElementById("wk-timer");
  if (!el) { el = document.createElement("div"); el.id = "wk-timer"; el.className = "wk-timer"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite"); el.hidden = true;
    el.innerHTML = `<div><div class="now"></div><div class="nx"></div></div><div class="left">0:00</div><div class="row" style="flex-wrap:nowrap"><button class="btn sm" data-act="wkpause">Пауза</button><button class="btn sm" data-act="wkstop">Стоп</button></div>`;
    document.body.appendChild(el); }
  return el;
}
function wkTick() {
  if (!wkRun) return;
  const el = wkTimerEl(), ms = wkRun.paused ? wkRun.el : wkRun.el + (Date.now() - wkRun.t0);
  let t = ms / 1000, i = 0;
  while (i < wkRun.segs.length && t >= wkRun.segs[i].m * 60) { t -= wkRun.segs[i].m * 60; i++; }
  document.querySelectorAll(".wk-strip i.on").forEach(x => x.classList.remove("on"));
  if (i >= wkRun.segs.length) {
    el.querySelector(".now").textContent = "Готово! Отметь «Сделано»"; el.querySelector(".nx").textContent = ""; el.querySelector(".left").textContent = "0:00";
    try { navigator.vibrate && navigator.vibrate(300); } catch (e) {}
    clearInterval(wkRun.iv); wkRun.done = true; wkRelease(); return;
  }
  if (wkRun.last !== undefined && wkRun.last !== i) try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {}
  wkRun.last = i;
  const s = wkRun.segs[i], left = Math.ceil(s.m * 60 - t), n = wkRun.segs[i + 1];
  el.querySelector(".now").textContent = `${s.v.toFixed(1)} км/ч — ${s.t}`;
  el.querySelector(".nx").textContent = n ? `Дальше: ${n.v.toFixed(1)} км/ч` : "Последний отрезок";
  el.querySelector(".left").textContent = Math.floor(left / 60) + ":" + z(left % 60);
  const b = document.querySelector(`[data-wks="${wkRun.key}-${i}"]`); if (b) b.classList.add("on");
}
async function wkHold() { try { if ("wakeLock" in navigator && !wkLock) { wkLock = await navigator.wakeLock.request("screen"); wkLock.addEventListener("release", () => wkLock = null); } } catch (e) {} }
function wkRelease() { try { wkLock && wkLock.release(); } catch (e) {} wkLock = null; }
function wkStart(si) {
  if (wkRun) clearInterval(wkRun.iv);
  const s = wkSessions(ui.wkW, ui.wkD)[si];
  wkRun = { key: wkKey(ui.wkW, ui.wkD, si), segs: s.segs, el: 0, t0: Date.now(), paused: false };
  wkRun.iv = setInterval(wkTick, 500); wkHold();
  const el = wkTimerEl(); el.hidden = false; el.querySelector("[data-act=wkpause]").textContent = "Пауза";
  render(); wkTick();
}
function wkStop() { if (wkRun) clearInterval(wkRun.iv); wkRun = null; wkRelease(); wkTimerEl().hidden = true; document.querySelectorAll(".wk-strip i.on").forEach(x => x.classList.remove("on")); render(); }
function wkPause(b) {
  if (!wkRun || wkRun.done) return;
  if (wkRun.paused) { wkRun.t0 = Date.now(); wkRun.paused = false; b.textContent = "Пауза"; wkHold(); }
  else { wkRun.el += Date.now() - wkRun.t0; wkRun.paused = true; b.textContent = "Дальше"; wkRelease(); }
  wkTick();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && wkRun && !wkRun.paused && !wkRun.done) wkHold(); });
function wkTodayRows() {
  const t = wkToday(); if (!t) return "";
  return wkSessions(t.w, t.d).map((s, si) => `<label class="check"><input type="checkbox" data-act="wkdonet" data-w="${t.w}" data-d="${t.d}" data-si="${si}" ${wkDone(wkKey(t.w, t.d, si)) ? "checked" : ""}> <span class="grow">Дорожка: ${s.name.toLowerCase()}, ${wkMins(s)} мин</span></label>`).join("");
}

/* ---------- render ---------- */
const VIEWS = { today: vToday, train: vTrain, chat: vChat, food: vFood, money: vMoney, goals: vGoals, stats: vStats, setup: vSetup };
function render() {
  if (!user) return;
  const main = $("#main");
  const keep = {};
  main.querySelectorAll("form [id], textarea[id]").forEach(el => { if (el.type !== "checkbox" && el.type !== "file") keep[el.id] = el.value; });
  const ae = document.activeElement, focusId = ae && main.contains(ae) ? ae.id : null;
  if (focusId && ae.value != null) keep[focusId] = ae.value;
  const sel = focusId && ae.selectionStart != null ? [ae.selectionStart, ae.selectionEnd] : null;
  const photo = $("#food-photo") && $("#food-photo").files[0];
  main.innerHTML = VIEWS[ui.view]();
  for (const id in keep) { const el = document.getElementById(id); if (el && main.contains(el) && el.value !== keep[id]) el.value = keep[id]; }
  if (focusId) { const el = document.getElementById(focusId); if (el) { el.focus({ preventScroll: true }); if (sel) try { el.setSelectionRange(sel[0], sel[1]); } catch (e) {} } }
  if (photo && $("#food-photo")) { try { const dt = new DataTransfer(); dt.items.add(photo); $("#food-photo").files = dt.files; $("#photo-name").textContent = photo.name; } catch (e) {} }
  renderTabs();
  // Chat opens at the latest message: on entering the tab and whenever new messages arrive.
  const n = ui.view === "chat" ? getChat().msgs.length : -1;
  if (n >= 0 && (lastChat.view !== "chat" || n !== lastChat.n)) scrollChat();
  lastChat = { view: ui.view, n };
}
let lastChat = { view: null, n: -1 };
let toastT;
function toast(msg, ms = 3500) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, ms); }

/* ---------- actions ---------- */
function setPath(obj, path, val) { const ks = path.split("."); let o = obj; ks.slice(0, -1).forEach(k => { o[k] = o[k] || {}; o = o[k]; }); o[ks[ks.length - 1]] = val; }
function buildPlan() {
  const k = ui.date, s = settings(), y = getDay(addDays(k, -1)), p = getPlan(ymOf(k));
  mutDay(k, d => {
    const has = t => d.tasks.some(x => x.text.trim().toLowerCase() === t.trim().toLowerCase());
    let added = 0;
    s.habits.forEach(h => { if (!d.tasks.some(x => x.habitId === h.id)) { d.tasks.push({ id: uid(), text: h.text, done: false, kind: "habit", habitId: h.id }); added++; } });
    (y.tasks || []).filter(t => !t.done && t.kind !== "habit" && t.kind !== "goal").forEach(t => { if (!has(t.text)) { d.tasks.push({ id: uid(), text: t.text, done: false, carried: true }); added++; } });
    p.goals.filter(g => g.kind === "count" && g.progress < g.target).slice(0, 3).forEach(g => { if (!d.tasks.some(x => x.goalId === g.id)) { d.tasks.push({ id: uid(), text: g.text.replace(/^\d+\s*/, "") + " (шаг к цели)", done: false, kind: "goal", goalId: g.id }); added++; } });
    toast(added ? `Добавлено задач: ${added}` : "План уже собран");
  });
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b || b.tagName === "INPUT" || b.tagName === "SELECT") return;
  const a = b.dataset.act, k = ui.date;
  if (a === "view") { ui.view = b.dataset.v; try { history.replaceState(null, "", "#" + ui.view); } catch (er) {} window.scrollTo(0, 0); render(); }
  else if (a === "day") { const nk = addDays(ui.date, +b.dataset.n); if (nk <= todayKey()) { ui.date = nk; ui.month = ymOf(nk); render(); } }
  else if (a === "month") { ui.month = addMonths(ui.month, +b.dataset.n); render(); }
  else if (a === "deltask") mutDay(k, d => d.tasks = d.tasks.filter(t => t.id !== b.dataset.id));
  else if (a === "buildplan") buildPlan();
  else if (a === "scale") mutDay(k, d => { const cur = b.dataset.field.split(".").reduce((o, x) => o && o[x], d); setPath(d, b.dataset.field, cur === +b.dataset.n ? null : +b.dataset.n); });
  else if (a === "water") mutDay(k, d => d.water = Math.max(0, (d.water || 0) + +b.dataset.n));
  else if (a === "trw") { ui.trW = +b.dataset.n; render(); }
  else if (a === "trd") { ui.trD = b.dataset.d; render(); }
  else if (a === "trmode") { ui.trMode = b.dataset.v; render(); }
  else if (a === "wkw") { ui.wkW = +b.dataset.n; render(); }
  else if (a === "wkd") { ui.wkD = +b.dataset.n; render(); }
  else if (a === "wkstart") wkStart(+b.dataset.si);
  else if (a === "wkpause") wkPause(b);
  else if (a === "wkstop") wkStop();
  else if (a === "tropen") { if (b.dataset.w) { ui.trW = +b.dataset.w; ui.trD = b.dataset.d; ui.trMode = "gym"; } else ui.trMode = "walk"; ui.view = "train"; try { history.replaceState(null, "", "#train"); } catch (er) {} window.scrollTo(0, 0); render(); }
  else if (a === "delwork") mutDay(k, d => d.workouts = d.workouts.filter(w => w.id !== b.dataset.id));
  else if (a === "meal") { ui.meal = b.dataset.m; render(); }
  else if (a === "addfood") {
    const f = allFoods().find(x => x.n === b.dataset.n), g = num($("#food-g").value) || 100, m = g / 100;
    mutDay(k, d => d.meals.push({ id: uid(), meal: ui.meal, name: f.n, g, k: f.k * m, p: f.p * m, f: f.f * m, c: f.c * m }));
    toast(`${f.n}, ${g} г → ${ui.meal}`);
  }
  else if (a === "delmeal") mutDay(k, d => d.meals = d.meals.filter(x => x.id !== b.dataset.id));
  else if (a === "parsefood") parseFood();
  else if (a === "dropparsed") { ui.parsed.splice(+b.dataset.i, 1); if (!ui.parsed.length) ui.parsed = null; render(); }
  else if (a === "clearparsed") { ui.parsed = null; render(); }
  else if (a === "addparsed") {
    const items = ui.parsed; ui.parsed = null; const ta = $("#ai-food"); if (ta) ta.value = "";
    const ph = $("#food-photo"); if (ph) ph.value = "";
    mutDay(k, d => items.forEach(x => d.meals.push({ id: uid(), meal: ui.meal, name: x.name, g: x.grams || null, k: x.kcal, p: x.p, f: x.f, c: x.c })));
    toast("Добавлено в «" + ui.meal + "»");
  }
  else if (a === "txtype") { ui.txType = b.dataset.t; render(); }
  else if (a === "deltx") mutMonth(ui.month, m => {
    const tx = m.tx.find(x => x.id === b.dataset.id);
    if (tx && tx.t === "save" && tx.goalId) mutSavings(s => { const g = s.goals.find(g => g.id === tx.goalId); if (g) g.saved = Math.max(0, g.saved - tx.amt); });
    m.tx = m.tx.filter(x => x.id !== b.dataset.id);
  });
  else if (a === "delsave") mutSavings(s => s.goals = s.goals.filter(g => g.id !== b.dataset.id));
  else if (a === "gstep") mutPlan(ui.month, p => { const g = p.goals.find(x => x.id === b.dataset.id); if (g) g.progress = Math.max(0, g.progress + +b.dataset.n); });
  else if (a === "delgoal") mutPlan(ui.month, p => p.goals = p.goals.filter(x => x.id !== b.dataset.id));
  else if (a === "delhabit") mutSettings(s => s.habits = s.habits.filter(h => h.id !== b.dataset.id));
  else if (a === "period") { ui.period = +b.dataset.n; ui.aiText = ""; render(); }
  else if (a === "ai") aiReview();
  else if (a === "delrem") mutSettings(s => s.reminders = s.reminders.filter(r => r.id !== b.dataset.id));
  else if (a === "clearmanual") mutSettings(s => s.manual = null);
  else if (a === "export") exportData();
  else if (a === "chatex") sendChat(b.dataset.t);
  else if (a === "chatphotox") { const draft = $("#chat-t") ? $("#chat-t").value : ""; ui.chatPhotos.splice(Number(b.dataset.i), 1); render(); const t = $("#chat-t"); if (t) t.value = draft; }
  else if (a === "chatmic") toggleMic(b);
  else if (a === "chatclear") put("chat/main", { msgs: [] });
  else if (a === "pushon") enablePush();
  else if (a === "pushoff") disablePush();
  else if (a === "logout") logout();
});
document.addEventListener("change", e => {
  const el = e.target, k = ui.date;
  if (el.id === "imp-file") { if (el.files[0]) importData(el.files[0]); el.value = ""; return; }
  if (el.id === "chat-photo") {
    const draft = $("#chat-t") ? $("#chat-t").value : "";
    ui.chatPhotos = [...(ui.chatPhotos || []), ...el.files]; el.value = ""; render();
    const t = $("#chat-t"); if (t) { t.value = draft; t.focus(); }
    return;
  }
  if (el.id === "food-photo") { $("#photo-name").textContent = el.files[0] ? el.files[0].name : ""; return; }
  if (el.dataset.act === "task") {
    const id = el.dataset.id, d0 = getDay(k), t0 = d0.tasks.find(t => t.id === id);
    mutDay(k, d => { const t = d.tasks.find(x => x.id === id); if (t) t.done = el.checked; });
    if (t0 && t0.goalId) mutPlan(ymOf(k), p => { const g = p.goals.find(x => x.id === t0.goalId); if (g) g.progress = Math.max(0, g.progress + (el.checked ? 1 : -1)); });
  }
  else if (el.dataset.act === "wkdone") wkToggle(ui.wkW, ui.wkD, +el.dataset.si, el.checked);
  else if (el.dataset.act === "wkdonet") wkToggle(+el.dataset.w, +el.dataset.d, +el.dataset.si, el.checked);
  else if (el.dataset.act === "trset") trToggle(ui.trW, ui.trD, el.dataset.id, el.checked);
  else if (el.dataset.act === "vit") mutDay(k, d => d.health.vit = el.checked);
  else if (el.dataset.act === "gdone") mutPlan(ui.month, p => { const g = p.goals.find(x => x.id === el.dataset.id); if (g) g.done = el.checked; });
  else if (el.dataset.act === "budget") mutSettings(s => { const v = num(el.value); if (v) s.budgets[el.dataset.c] = v; else delete s.budgets[el.dataset.c]; });
  else if (el.dataset.field) { const v = el.type === "number" ? num(el.value) : el.value; mutDay(k, d => setPath(d, el.dataset.field, v)); }
  else if (el.dataset.set) { const v = el.type === "number" || el.tagName === "SELECT" && el.id !== "p-sex" ? (num(el.value) ?? "") : el.value; mutSettings(s => setPath(s, el.dataset.set, v)); }
  else if (el.dataset.plan) mutPlan(ui.month, p => p[el.dataset.plan] = el.value);
});
document.addEventListener("input", e => { if (e.target.id === "food-q") { ui.foodQ = e.target.value; $("#food-res").innerHTML = foodResults(); } });
document.addEventListener("submit", e => {
  const f = e.target.closest("form[data-form]"); if (!f) return; e.preventDefault();
  const v = Object.fromEntries(new FormData(f)), k = ui.date, name = f.dataset.form;
  if (name === "chat") { sendChat(v.text); return; }
  if (name === "addtask") { if (!v.text.trim()) return; mutDay(k, d => d.tasks.push({ id: uid(), text: v.text.trim(), done: false })); }
  else if (name === "addwork") {
    const min = num(v.min); if (!min) return; const w = lastWeight(k) || 65;
    mutDay(k, d => d.workouts.push({ id: uid(), type: v.type, min, kcal: SPORTS[v.type] * w * min / 60 }));
  }
  else if (name === "addmanual") {
    const it = { name: v.name.trim(), k: num(v.k) || 0, p: num(v.p) || 0, f: num(v.f) || 0, c: num(v.c) || 0 };
    mutDay(k, d => d.meals.push({ id: uid(), meal: ui.meal, ...it, g: null }));
    if (v.save) mutSettings(s => s.foods = [{ n: it.name, k: it.k, p: it.p, f: it.f, c: it.c }, ...s.foods.filter(x => x.n !== it.name)].slice(0, 200));
  }
  else if (name === "addtx") {
    const amt = num(v.amt); if (!amt || amt <= 0) return;
    const date = v.date || todayKey(), ym = ymOf(date), sv = getSavings();
    const goal = ui.txType === "save" ? sv.goals.find(g => g.name === v.cat) : null;
    mutMonth(ym, m => m.tx.push({ id: uid(), d: date, t: ui.txType, cat: v.cat, amt, note: (v.note || "").trim(), goalId: goal ? goal.id : null }));
    if (goal) mutSavings(s => { const g = s.goals.find(x => x.id === goal.id); g.saved += amt; });
    toast((ui.txType === "in" ? "Доход " : ui.txType === "save" ? "Отложено " : "Расход ") + tg(amt));
  }
  else if (name === "addsave") { const target = num(v.target); if (!target) return; mutSavings(s => s.goals.push({ id: uid(), name: v.name.trim(), target, saved: num(v.saved) || 0, deadline: v.deadline || null })); }
  else if (name === "addgoal") mutPlan(ui.month, p => p.goals.push({ id: uid(), text: v.text.trim(), kind: v.kind, target: Math.max(1, num(v.target) || 1), progress: 0, done: false }));
  else if (name === "addhabit") mutSettings(s => s.habits.push({ id: uid(), text: v.text.trim() }));
  else if (name === "addrem") mutSettings(s => { pruneRems(s); s.reminders.push({ id: uid(), time: v.time, text: v.text.trim(), date: v.date && v.date >= todayKey() ? v.date : null }); });
  else if (name === "manual") { const kc = num(v.kcal); mutSettings(s => s.manual = kc ? { kcal: kc, p: num(v.p) || 0, f: num(v.f) || 0, c: num(v.c) || 0 } : null); return; }
  f.reset(); render();
});

/* ---------- AI (Supabase edge function "ai" → Claude API) ---------- */
async function callAI(body) {
  const { data, error } = await sb.functions.invoke("ai", { body });
  if (error) {
    let code = "error";
    try { const j = await error.context.json(); code = j.error || code; } catch (e) {}
    throw { code };
  }
  return data;
}
const aiErr = c => ({ no_key: "ИИ не подключён: в Supabase не задан ключ Anthropic.", rate_limited: "Слишком много запросов, попробуй через минуту.", refused: "ИИ не смог обработать запрос, переформулируй.", bad_json: "ИИ ответил неразборчиво, попробуй ещё раз." }[c] || (navigator.onLine ? "Не получилось, попробуй ещё раз." : "Нет интернета."));
function shrinkImage(file, max = 1280) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      res(c.toDataURL("image/jpeg", 0.85).split(",")[1]);
    };
    img.onerror = rej; img.src = url;
  });
}
async function parseFood() {
  const text = ($("#ai-food").value || "").trim(), file = $("#food-photo") && $("#food-photo").files[0];
  if (!text && !file) { toast("Опиши еду или прикрепи фото"); return; }
  ui.parseBusy = true; render();
  try {
    const image = file ? await shrinkImage(file) : null;
    const res = await callAI({ kind: "food", text, image });
    const arr = (Array.isArray(res.items) ? res.items : []).map(x => ({ name: String(x.name || "Блюдо"), grams: num(x.grams), kcal: num(x.kcal) || 0, p: num(x.p) || 0, f: num(x.f) || 0, c: num(x.c) || 0 }));
    ui.parsed = arr.length ? arr : null; if (!arr.length) toast("Не удалось распознать еду");
  } catch (e) { toast(aiErr(e && e.code)); }
  ui.parseBusy = false; render();
}
function summaryFor(n) {
  const s = settings(), T = targets();
  const days = periodKeys(n).map(k => { const d = getDay(k), e = eaten(d), t = taskStats(d);
    return { date: k, sleep_h: sleepH(d) && r1(sleepH(d)), bed: d.sleep.bed || null, sleep_q: d.sleep.q || null, kcal: d.meals.length ? Math.round(e.k) : null, protein: d.meals.length ? Math.round(e.p) : null,
      water_ml: d.water || null, weight: d.weight, steps: d.steps, workout_min: sum(d.workouts.map(w => w.min)) || null, mood: d.health.mood || null, energy: d.health.energy || null,
      note: d.health.note || null, tasks: t.total ? t.done + "/" + t.total : null,
      spend: sum(getMonth(ymOf(k)).tx.filter(x => x.t === "out" && x.d === k).map(x => x.amt)) || null }; });
  const m = monthTotals(ymOf(todayKey()));
  return { targets: T && { kcal: T.kcal, protein: T.p, fat: T.f, carbs: T.c }, sleep_target_h: s.sleepHours, bedtime_target: s.bedtime, weight_goal: num(s.profile.target),
    month_goals: getPlan(ymOf(todayKey())).goals.map(g => ({ goal: g.text, progress: g.kind === "count" ? g.progress + "/" + g.target : g.done ? "done" : "open" })),
    finance_month: { income: m.inc, spent: m.out, saved: m.sav, by_category: m.byCat, budgets: s.budgets }, savings: getSavings().goals.map(g => ({ name: g.name, saved: g.saved, target: g.target })), days };
}
async function aiReview() {
  ui.aiBusy = true; ui.aiText = ""; render();
  const o = $("#ai-out"); if (o) { o.hidden = false; o.textContent = "Анализирую, это займёт до минуты…"; }
  try { const res = await callAI({ kind: "review", period: ui.period, data: summaryFor(ui.period) }); ui.aiText = res.text || ""; }
  catch (e) { toast(aiErr(e && e.code)); }
  ui.aiBusy = false; render();
}

/* ---------- backup ---------- */
function exportData() {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "assistant-backup-" + todayKey() + ".json";
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
async function importData(file) {
  try {
    const d = JSON.parse(await file.text());
    const rows = [];
    if (d.settings) rows.push(["settings/main", d.settings]);
    if (d.savings) rows.push(["savings/main", d.savings]);
    if (d.training) rows.push(["training/main", d.training]);
    ["days", "money", "plans"].forEach(c => Object.entries(d[c] || {}).forEach(([id, v]) => rows.push([c + "/" + id, v])));
    if (!rows.length) { toast("В файле нет данных ассистента"); return; }
    rows.forEach(([p, v]) => { applyLocal(p, v); queue[p] = { data: v, v: uid() }; });
    persistQueue(); saveLocal(); render(); await flushQueue();
    toast(`Перенесено записей: ${rows.length}`);
  } catch (e) { toast("Не получилось прочитать файл"); }
}

/* ---------- push notifications ---------- */
const pushSupported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
let pushState = "unknown";
async function refreshPushState() {
  if (!pushSupported()) { pushState = isIOS() && !isStandalone() ? "ios-install" : "unsupported"; return; }
  try { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription(); pushState = sub && Notification.permission === "granted" ? "on" : Notification.permission === "denied" ? "denied" : "off"; }
  catch (e) { pushState = "off"; }
}
function b64ToBytes(s) { const p = "=".repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(b, c => c.charCodeAt(0)); }
async function enablePush() {
  try {
    const perm = await Notification.requestPermission();
    if (perm !== "granted") { pushState = "denied"; render(); return; }
    const reg = await navigator.serviceWorker.ready;
    const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(CFG.vapidPublicKey) });
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Almaty";
    const { error } = await sb.from("push_subs").upsert({ endpoint: sub.endpoint, user_id: user.id, sub: sub.toJSON(), tz }, { onConflict: "endpoint" });
    if (error) throw error;
    pushState = "on"; render(); toast("Уведомления включены на этом устройстве");
  } catch (e) { toast("Не удалось включить уведомления"); }
}
async function disablePush() {
  try { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription();
    if (sub) { await sb.from("push_subs").delete().eq("endpoint", sub.endpoint); await sub.unsubscribe(); } } catch (e) {}
  pushState = "off"; render();
}
function pushCard() {
  const body = {
    "on": `<div class="row"><span class="tag habit">включены</span><span class="small muted">Напоминания из списка выше приходят на это устройство, даже когда приложение закрыто.</span></div><button class="btn sm" data-act="pushoff">Выключить на этом устройстве</button>`,
    "off": `<div class="small muted">Включи на каждом устройстве, где хочешь получать напоминания.</div><button class="btn pri" data-act="pushon">Включить уведомления</button>`,
    "denied": `<div class="note">Уведомления запрещены в настройках браузера. Разреши их для этого сайта и обнови страницу.</div>`,
    "ios-install": `<div class="note">На iPhone уведомления работают только в установленном приложении: нажми «Поделиться» → «На экран Домой», открой ассистента с иконки и включи уведомления здесь.</div>`,
    "unsupported": `<div class="note">Этот браузер не поддерживает уведомления. Открой приложение в Chrome, Edge или Safari.</div>`,
    "unknown": `<div class="small muted">Проверяю…</div>`
  }[pushState];
  return `<div class="card"><div class="card-h"><h2>Push-уведомления</h2></div>${body}</div>`;
}

/* ---------- assistant chat ---------- */
function getChat() { return { msgs: [], ...(S.chat || {}) }; }
// Daily note on the Today screen: one per calendar day, cycles through the list.
const DAILY_NOTES = [
  "Ты не обязана быть идеальной сегодня. Достаточно быть чуть лучше, чем вчера.",
  "Тело слышит всё, что ты о нём думаешь. Говори с ним по-доброму.",
  "Маленький шаг, сделанный сегодня, весит больше большого плана на понедельник.",
  "Ты уже прошла дни, которые казались невозможными. Этот тоже пройдёшь.",
  "Деньги любят внимание. Одна записанная трата сегодня это уже контроль.",
  "Отдых не награда за продуктивность. Это её условие.",
  "Ты не начинаешь с нуля. Ты начинаешь с опыта.",
  "Сравнивай себя только с собой месяц назад.",
  "Сегодня можно выбрать одно дело и сделать его хорошо. Этого хватит.",
  "Дисциплина это забота о той, кем ты будешь через полгода.",
  "Не жди мотивации. Начни, и она догонит.",
  "Твоя ценность не измеряется весами.",
  "Хороший день складывается из маленьких «да» самой себе.",
  "Сделанное лучше идеального.",
  "Ты имеешь право на медленный прогресс. Он тоже прогресс.",
  "Каждый отложенный тенге голосует за твою свободу.",
  "Сегодня похвали себя за то, что обычно не замечаешь.",
  "Ошибка вчера не отменяет сегодняшний выбор.",
  "Ты сильнее своих оправданий.",
  "Пей воду, дыши глубже, держи плечи ниже ушей.",
  "Ты строишь жизнь, в которой тебе спокойно. Это стоит усилий.",
  "Красота в постоянстве, а не в рывках.",
  "Не всё нужно успеть. Нужно успеть важное.",
  "Твои цели не убегут. Иди к ним своим шагом.",
  "Иногда лучший план на день это просто не сдаваться.",
  "Ты заслуживаешь той же заботы, которую даришь другим.",
  "Привычка это голос, который ты повторяешь каждый день. Выбери добрый.",
  "Тишина в голове начинается с одного выключенного уведомления.",
  "Сегодня отличный день, чтобы гордиться собой без повода.",
  "Мечты сбываются у тех, кто записывает их в план.",
  "Ты не отстаёшь. Ты идёшь по своему расписанию.",
  "Сильная женщина тоже устаёт. И это нормально.",
  "Один честный день лучше недели красивых обещаний.",
  "Еда это топливо и удовольствие, а не повод для вины.",
  "Ты можешь начать заново в любой момент дня.",
  "Чем проще шаг, тем вероятнее ты его сделаешь.",
  "Успех любит скучное повторение.",
  "Ты уже делаешь больше, чем вчера думала, что сможешь.",
  "Мягкость к себе не слабость. Это стратегия на длинную дистанцию.",
  "Сегодня выбери то, за что завтрашняя ты скажет спасибо.",
  "Не бойся маленьких цифр. Все большие начинались с них.",
  "Твой ритм принадлежит тебе.",
  "Улыбнись себе в зеркале. Это бесплатно и работает.",
  "Сначала кислородную маску на себя.",
  "Сегодня не нужно быть сильной всё время. Нужно быть честной.",
  "Порядок в цифрах приносит порядок в голове.",
  "Ты не проект, который надо исправить. Ты человек, который растёт.",
  "Каждое утро это чистый лист. Пиши крупно.",
  "Дела подождут пять минут. Сделай вдох.",
  "Твоя энергия ценна. Трать её на то, что важно.",
  "Великое складывается из обычных вторников.",
  "Ты можешь хотеть большего и благодарить за то, что есть.",
  "Устала? Отдохни. Не сдавайся.",
  "Сегодня ты на шаг ближе, даже если этого не видно.",
  "Самые ценные инвестиции в здоровье и знания.",
  "Слушай себя внимательнее, чем чужие советы.",
  "Не путай паузу с остановкой.",
  "Ты имеешь право сказать «нет» и не объяснять почему.",
  "Одна прогулка может изменить настроение всего дня.",
  "Твоё будущее строится из сегодняшних мелочей.",
  "Сделай сегодня что-то только для себя.",
  "Ты справляешься лучше, чем тебе кажется.",
  "Сначала главное, потом срочное.",
  "Деньги это инструмент. Ты решаешь, что им строить.",
  "Береги сон. Утром он вернёт тебе силы с процентами.",
  "Сегодня можно гордиться даже тем, что ты не сдалась.",
  "Неважно, как медленно ты идёшь, пока ты не стоишь.",
  "Ты уже та, кто способен на перемены. Ты их начала.",
  "Хорошие решения не всегда приятные. Но всегда твои.",
  "Прогресс любит записи. Отметь сегодня хотя бы одно.",
  "Дай себе разрешение быть новичком.",
  "Счастье часто прячется в рутине, которую ты выбрала сама.",
  "Сегодняшняя усталость завтра станет силой.",
  "Не обесценивай свои маленькие победы.",
  "Ты не обязана нравиться всем. Начни с себя.",
  "Ясность приходит, когда записываешь.",
  "Каждый «нет» лишнему это «да» важному.",
  "Ты главная героиня своей истории. Пиши её смело.",
  "Здоровое тело любит предсказуемость: сон, вода, движение.",
  "Сегодня отличный день, чтобы сделать то, что откладывала.",
  "Цель без срока остаётся мечтой. Поставь дату.",
  "Не жди понедельника. Сегодня тоже подходит.",
  "Ты можешь замедлиться и всё равно прийти первой к своей цели.",
  "Будь к себе так же терпелива, как к лучшей подруге.",
  "Сегодня ты вкладываешь в ту, кем станешь.",
  "Маленькие траты незаметны по одной и огромны за месяц.",
  "Что бы ни было вчера, сегодня новый счёт.",
  "Твоё спокойствие важнее чужого мнения.",
  "Делай меньше, но доводи до конца.",
  "Ты достойна всего, к чему идёшь."
  ];
const dailyNote = k => { const t = parseKey(k), n = Math.floor((t - new Date(t.getFullYear(), 0, 0)) / 864e5) + t.getFullYear() * 366; return DAILY_NOTES[n % DAILY_NOTES.length]; };
const CHAT_EXAMPLES = [
  "Легла в 23:40, встала в 7:10, выспалась на 4",
  "На обед бешбармак и чай с сахаром",
  "Потратила 4500 на такси и 12000 на продукты",
  "Добавь задачу: позвонить маме, и отметь чтение выполненным",
  "Сколько калорий мне осталось сегодня?",
  "Отложила 50 000 на подушку"
];
function vChat() {
  const c = getChat();
  return `
  <div class="row" style="justify-content:space-between"><h1>Ассистент</h1>${c.msgs.length ? `<button class="btn sm" data-act="chatclear">Очистить</button>` : ""}</div>
  <div class="chat-log" id="chat-log">
    ${c.msgs.length ? c.msgs.map(m => `<div class="bubble ${m.role === "user" ? "me" : "bot"}">${esc(m.text)}${m.acts && m.acts.length ? `<div class="acts">${m.acts.map(a => `<span>${esc(a)}</span>`).join("")}</div>` : ""}</div>`).join("")
      : `<div class="card"><h2>Пиши как подруге</h2><div class="small muted">Что съела, сколько спала, на что потратила, какие задачи добавить или отметить. Я разложу всё по разделам и отвечу на вопросы по твоим данным.</div>
        <div class="chips">${CHAT_EXAMPLES.map(x => `<button class="chip" data-act="chatex" data-t="${esc(x)}">${esc(x)}</button>`).join("")}</div></div>`}
    ${ui.chatBusy ? `<div class="bubble bot muted">Записываю…</div>` : ""}
  </div>
  <form class="chat-in" data-form="chat">
    ${(ui.chatPhotos || []).length ? `<div class="chat-ph">${ui.chatPhotos.map((f, i) => `<span class="ph"><img src="${thumbUrl(f)}" alt=""><button class="x" type="button" data-act="chatphotox" data-i="${i}" aria-label="Убрать фото">×</button></span>`).join("")}<span class="small muted">${ui.chatPhotos.length} фото</span></div>` : ""}
    <label class="btn" for="chat-photo" style="cursor:pointer;padding-inline:12px" aria-label="Прикрепить фото" title="Фото из галереи или камеры"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/></svg></label>
    <input type="file" id="chat-photo" accept="image/*" multiple hidden>
    <button class="btn mic" type="button" data-act="chatmic" aria-label="Надиктовать голосом" title="Надиктовать голосом"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
    <textarea id="chat-t" name="text" rows="2" placeholder="Например: съела 2 яйца и тост, потратила 3000 на кофе" autocomplete="off"></textarea>
    <button class="btn pri" ${ui.chatBusy ? "disabled" : ""} aria-label="Отправить">Отправить</button>
  </form>`;
}
// Photo previews: one object URL per File, kept for the life of the page.
const thumbs = new WeakMap();
const thumbUrl = f => { if (!thumbs.has(f)) thumbs.set(f, URL.createObjectURL(f)); return thumbs.get(f); };

/* ---------- voice input (browser speech recognition, Russian) ---------- */
let rec = null;
function toggleMic(btn) {
  if (rec) { rec.stop(); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast("Здесь голосовой ввод недоступен. Нажми микрофон на клавиатуре телефона, он тоже пишет текст голосом.", 7000); return; }
  const ta = $("#chat-t"), base = ta ? ta.value.trim() : "";
  let said = "";
  rec = new SR(); rec.lang = "ru-RU"; rec.continuous = true; rec.interimResults = true;
  rec.onresult = ev => {
    let interim = ""; said = "";
    for (const r of ev.results) (r.isFinal ? (said += r[0].transcript + " ") : (interim += r[0].transcript));
    const t = $("#chat-t"); if (t) t.value = [base, (said + interim).trim()].filter(Boolean).join(" ");
  };
  rec.onerror = ev => { if (ev.error === "not-allowed" || ev.error === "service-not-allowed") toast("Разреши доступ к микрофону в настройках или нажми микрофон на клавиатуре.", 7000); };
  rec.onend = () => { rec = null; const b = $(".btn.mic"); if (b) b.classList.remove("on"); };
  try { rec.start(); btn.classList.add("on"); toast("Говори, я записываю. Нажми ещё раз, чтобы остановить."); }
  catch (e) { rec = null; toast("Не получилось включить микрофон."); }
}

function chatPrompt(text, history, nPhotos, part) {
  const k = todayKey(), d = getDay(k), T = targets(), e = eaten(d), m = monthTotals(ymOf(k)), s = settings(), now = new Date();
  const ctx = {
    now: `${k} ${z(now.getHours())}:${z(now.getMinutes())}, ${weekday(k)}`,
    today: { tasks: (d.tasks || []).map(t => ({ text: t.text, done: t.done })), eaten_kcal: Math.round(e.k), protein_g: Math.round(e.p), water_ml: d.water, sleep: d.sleep, weight: d.weight },
    targets: T && { kcal: T.kcal, protein: T.p, fat: T.f, carbs: T.c, kcal_left: Math.round(T.kcal - e.k) },
    month_money: { income: m.inc, spent: m.out, saved: m.sav, by_category: m.byCat },
    expense_categories: OUT_CATS, income_categories: IN_CATS, savings_goals: getSavings().goals.map(g => ({ name: g.name, saved: g.saved, target: g.target })),
    month_goals: getPlan(ymOf(k)).goals.map(g => ({ text: g.text, kind: g.kind, progress: g.progress, target: g.target, done: g.done })),
    sports: Object.keys(SPORTS), meals: MEALS, reminders: s.reminders.filter(r => !r.date || r.date >= k).map(r => (r.date ? r.date + " " : "каждый день ") + r.time + " " + r.text)
  };
  return `Ты личный ассистент внутри приложения-трекера (сон, питание, задачи, спорт, здоровье, финансы в тенге). Цель хозяйки: похудеть, наладить сон, ничего не забывать, копить деньги.
Она пишет, что сделать или записать. Разбери сообщение на действия и ответь коротко по-русски, на «ты». На вопросы отвечай по данным из контекста. Не выдумывай: если не хватает важного (например, суммы), спроси и не добавляй это действие.

Если сейчас ночь (до 05:00), она ещё не ложилась: «завтра» и «утром» значат сегодняшнюю дату из now, а не следующую; не переспрашивай об этом.
Верни только JSON: {"reply": "текст ответа", "actions": [ ... ]}. Допустимые действия (date по умолчанию сегодня, «вчера» = предыдущий день; будущая дата допустима только для add_task и add_reminder):
{"type":"add_meal","date":"YYYY-MM-DD","meal":"Завтрак|Обед|Ужин|Перекус","name":"...","grams":число|null,"kcal":число,"p":число,"f":число,"c":число}  оцени КБЖУ сама, учитывай кухню Казахстана и СНГ; каждое блюдо отдельным действием
{"type":"set_sleep","date":"...","bed":"HH:MM","wake":"HH:MM","quality":1-5|null}  date = день, когда проснулась
{"type":"add_water","date":"...","ml":число}
{"type":"set_weight","date":"...","kg":число}
{"type":"set_steps","date":"...","steps":число}
{"type":"add_workout","date":"...","sport":"одно из sports","min":число}
{"type":"set_health","date":"...","mood":1-5|null,"energy":1-5|null,"note":"..."|null,"vit":true|null}
{"type":"add_task","date":"...","text":"..."}
{"type":"done_task","date":"...","text":"точный текст задачи из today.tasks"}
{"type":"add_tx","date":"...","kind":"out|in|save","amount":число,"category":"для out из expense_categories, для in из income_categories, для save имя из savings_goals","note":"..."}
{"type":"add_goal","text":"...","kind":"count|check","target":число}
{"type":"goal_progress","text":"точный текст цели из month_goals","delta":число}
{"type":"add_reminder","time":"HH:MM","text":"...","date":"YYYY-MM-DD"|null}  date = разовое напоминание в этот день («напомни завтра в 13:00»); null = каждый день («напоминай каждый день»)
Если просят записать дело и напомнить о нём, сделай два действия: add_task на нужную дату и add_reminder с той же датой.
В reply коротко скажи, что записала. Полезную подсказку (например, сколько ккал осталось) добавляй, только если она к месту.

Контекст: ${JSON.stringify(ctx)}
${history.length ? "Предыдущие сообщения:\n" + history.map(m => (m.role === "user" ? "Она: " : "Ты: ") + m.text).join("\n") + "\n" : ""}
${nPhotos ? `К сообщению приложено фото: ${nPhotos}${part ? ` (это часть ${part}, остальные фото обрабатываются отдельно, записывай только то, что видишь на этих)` : ""}. Каждое фото разбери отдельно. Еда: оцени блюда, вес и КБЖУ, добавь add_meal. Чек, скрин перевода или выписки: добавь add_tx с суммой и категорией. Скрин списка дел или заметки: добавь задачи. Если неясно, что сделать с фото, опиши, что видишь, и спроси.\n` : ""}Новое сообщение: ${text || "(только фото)"}`;
}
function applyActions(list) {
  const done = [], t = todayKey();
  const isDate = x => /^\d{4}-\d{2}-\d{2}$/.test(x || "");
  const dateOf = a => (isDate(a.date) && (a.date <= t || a.type === "add_task") ? a.date : t);
  const lc = s => String(s || "").trim().toLowerCase();
  for (const a of list) {
    try {
      const k = dateOf(a), when = k === t ? "" : ` (${prettyDay(k)})`;
      if (a.type === "add_meal") {
        const meal = MEALS.includes(a.meal) ? a.meal : guessMeal();
        mutDay(k, d => d.meals.push({ id: uid(), meal, name: String(a.name || "Блюдо"), g: num(a.grams), k: num(a.kcal) || 0, p: num(a.p) || 0, f: num(a.f) || 0, c: num(a.c) || 0 }));
        done.push(`${meal}: ${a.name}, ${Math.round(num(a.kcal) || 0)} ккал${when}`);
      } else if (a.type === "set_sleep") {
        mutDay(k, d => { if (a.bed) d.sleep.bed = a.bed; if (a.wake) d.sleep.wake = a.wake; if (num(a.quality)) d.sleep.q = num(a.quality); });
        done.push(`Сон: ${a.bed || "?"}–${a.wake || "?"}${when}`);
      } else if (a.type === "add_water" && num(a.ml)) {
        mutDay(k, d => d.water = Math.max(0, (d.water || 0) + num(a.ml))); done.push(`Вода +${num(a.ml)} мл${when}`);
      } else if (a.type === "set_weight" && num(a.kg)) {
        mutDay(k, d => d.weight = num(a.kg)); done.push(`Вес ${num(a.kg)} кг${when}`);
      } else if (a.type === "set_steps" && num(a.steps)) {
        mutDay(k, d => d.steps = num(a.steps)); done.push(`Шаги: ${num(a.steps)}${when}`);
      } else if (a.type === "add_workout" && num(a.min)) {
        const type = SPORTS[a.sport] ? a.sport : "Другое", w = lastWeight(k) || 65;
        mutDay(k, d => d.workouts.push({ id: uid(), type, min: num(a.min), kcal: SPORTS[type] * w * num(a.min) / 60 }));
        done.push(`Спорт: ${type}, ${num(a.min)} мин${when}`);
      } else if (a.type === "set_health") {
        mutDay(k, d => { if (num(a.mood)) d.health.mood = num(a.mood); if (num(a.energy)) d.health.energy = num(a.energy); if (a.note) d.health.note = [d.health.note, a.note].filter(Boolean).join("; "); if (a.vit === true) d.health.vit = true; });
        done.push(`Самочувствие отмечено${when}`);
      } else if (a.type === "add_task" && a.text) {
        mutDay(k, d => d.tasks.push({ id: uid(), text: String(a.text).trim(), done: false })); done.push(`Задача: ${a.text}${when}`);
      } else if (a.type === "done_task") {
        const d0 = getDay(k), task = d0.tasks.find(x => lc(x.text) === lc(a.text)) || d0.tasks.find(x => lc(x.text).includes(lc(a.text)) || lc(a.text).includes(lc(x.text)));
        if (task && !task.done) {
          mutDay(k, d => { const x = d.tasks.find(y => y.id === task.id); if (x) x.done = true; });
          if (task.goalId) mutPlan(ymOf(k), p => { const g = p.goals.find(x => x.id === task.goalId); if (g) g.progress += 1; });
          done.push(`Выполнено: ${task.text}`);
        }
      } else if (a.type === "add_tx" && num(a.amount) > 0) {
        const kind = ["out", "in", "save"].includes(a.kind) ? a.kind : "out", amt = num(a.amount);
        let cat = a.category, goal = null;
        if (kind === "out" && !OUT_CATS.includes(cat)) cat = "Другое";
        if (kind === "in" && !IN_CATS.includes(cat)) cat = "Другое";
        if (kind === "save") { goal = getSavings().goals.find(g => lc(g.name) === lc(cat)) || null; cat = goal ? goal.name : "Накопления"; }
        mutMonth(ymOf(k), m => m.tx.push({ id: uid(), d: k, t: kind, cat, amt, note: String(a.note || "").trim(), goalId: goal ? goal.id : null }));
        if (goal) mutSavings(s => { const g = s.goals.find(x => x.id === goal.id); if (g) g.saved += amt; });
        done.push(`${kind === "in" ? "Доход" : kind === "save" ? "Отложено" : "Расход"}: ${tg(amt)}, ${cat}${when}`);
      } else if (a.type === "add_goal" && a.text) {
        mutPlan(ymOf(t), p => p.goals.push({ id: uid(), text: String(a.text).trim(), kind: a.kind === "check" ? "check" : "count", target: Math.max(1, num(a.target) || 1), progress: 0, done: false }));
        done.push(`Цель месяца: ${a.text}`);
      } else if (a.type === "goal_progress") {
        const g0 = getPlan(ymOf(t)).goals.find(g => lc(g.text) === lc(a.text)) || getPlan(ymOf(t)).goals.find(g => lc(g.text).includes(lc(a.text)));
        if (g0) { mutPlan(ymOf(t), p => { const g = p.goals.find(x => x.id === g0.id); if (g.kind === "check") g.done = true; else g.progress = Math.max(0, g.progress + (num(a.delta) || 1)); }); done.push(`Прогресс цели: ${g0.text}`); }
      } else if (a.type === "add_reminder" && /^\d{1,2}:\d{2}$/.test(a.time || "") && a.text) {
        const time = a.time.padStart(5, "0");
        const date = isDate(a.date) && a.date >= t ? a.date : null;
        mutSettings(s => { pruneRems(s); s.reminders.push({ id: uid(), time, text: String(a.text).trim(), date }); });
        done.push(`Напоминание ${date ? prettyDay(date) + " " : "каждый день "}${time}: ${a.text}`);
      }
    } catch (e) { /* skip a malformed action, keep the rest */ }
  }
  return done;
}
async function sendChat(text) {
  if (rec) rec.stop();
  text = String(text || "").trim(); const photos = ui.chatPhotos || [];
  if ((!text && !photos.length) || ui.chatBusy) return;
  const ta = $("#chat-t"); if (ta) ta.value = "";
  ui.chatPhotos = [];
  const history = getChat().msgs.slice(-6);
  put("chat/main", { msgs: [...getChat().msgs, { id: uid(), role: "user", text: (photos.length ? `📷 Фото: ${photos.length}` + (text ? "\n" : "") : "") + text, ts: Date.now() }].slice(-40) });
  ui.chatBusy = true; render(); scrollChat();
  let reply, acts = [];
  try {
    // Photos go in batches of 6 per request so a large album stays within request size limits.
    const size = photos.length > 12 ? 900 : photos.length > 4 ? 1100 : 1280, batches = [];
    for (let i = 0; i < photos.length; i += 6) batches.push(photos.slice(i, i + 6));
    if (!batches.length) batches.push([]);
    const replies = [];
    for (let i = 0; i < batches.length; i++) {
      const images = await Promise.all(batches[i].map(f => shrinkImage(f, size)));
      const part = batches.length > 1 ? `${i + 1} из ${batches.length}` : "";
      const res = await askJSON(chatPrompt(text, history, images.length, part), images);
      acts.push(...applyActions(Array.isArray(res && res.actions) ? res.actions : []));
      if (res && res.reply) replies.push(String(res.reply));
    }
    reply = replies.join("\n\n") || (acts.length ? "Готово." : "Не поняла, напиши по-другому.");
  } catch (e) { reply = aiErr(e && e.code); }
  put("chat/main", { msgs: [...getChat().msgs, { id: uid(), role: "assistant", text: reply, acts, ts: Date.now() }].slice(-40) });
  ui.chatBusy = false; render(); scrollChat();
}
function scrollChat() { if (ui.view === "chat") requestAnimationFrame(() => window.scrollTo(0, document.body.scrollHeight)); }
document.addEventListener("keydown", e => {
  if (e.target.id === "chat-t" && e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); e.target.form.requestSubmit(); }
});
// `image` keeps photos working with the older ai function that reads only one picture.
async function askJSON(prompt, images) { images = images || []; const res = await callAI({ kind: "chat", prompt, images, image: images[0] || null }); return res.json; }

/* ---------- in-app reminders ---------- */
/* ---------- evening theme: dark from 18:00 to 06:00 ---------- */
function applyTheme() {
  const h = new Date().getHours(), dark = h >= 18 || h < 6, root = document.documentElement;
  if ((root.dataset.theme === "dark") === dark) return;
  if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? "#0A0A0B" : "#FFFFFF";
}
applyTheme();

let lastMin = new Date().getHours() * 60 + new Date().getMinutes();
setInterval(() => {
  const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
  if (m === lastMin) return;
  const hit = settings().reminders.filter(r => { const t = toMin(r.time); return remActive(r) && t > lastMin && t <= m; });
  lastMin = m;
  if (hit.length && !document.hidden) toast("Напоминание: " + hit.map(r => r.text).join(" · "), 12000);
  applyTheme();
  if (ui.view === "today") render();
}, 20000);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
    refreshPushState().then(render);
    // Look for a new version every time the app comes back to the screen.
    document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
  // A new service worker took over: reload once so the new app.js is running.
  const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !reloaded && !wkRun) { reloaded = true; location.reload(); } });
}
if (!("serviceWorker" in navigator)) refreshPushState();
initDb();
