// Accounts, packages, slots, bookings and PayPal-ready payments.
// Self-contained: own page shell (palette), own APIs under /api/*.

const C = { dark: "#092b24", mid: "#103d32", gold: "#d6ad58", cream: "#faf8f1", sand: "#f0eee5" };

export const DEFAULT_SETTINGS = {
  pricePerLesson: 15,
  currency: "USD",
  packages: [4, 8, 12, 16, 20],
  lessonMinutes: 45,
  cancelHours: 12,
  timezone: "Africa/Cairo",
  paypalMode: "live",
  paymentEnabled: false,
  whatsappNumber: "201111941145",
  singleLessonEnabled: true,
  heroVideo: "",
  featuredVideo: "",
  arabicTitles: {},
  hiddenVideos: [],
  adminEmails: ["mouhamedaborefei561@gmail.com"],
  categories: [],
  certificates: [],
  msgPackage: "Assalamu alaikum wa rahmatullahi wa barakatuh. I would like to book the {n}-lesson package (${amount}).",
  msgSingle: "Assalamu alaikum wa rahmatullahi wa barakatuh. I would like to book one single lesson (${amount}).",
};

const CSS = `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Arial,sans-serif;background:${C.cream};color:#26342e;line-height:1.7}
header{background:${C.dark};color:#fff;padding:16px 6%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;position:sticky;top:0;z-index:900;box-shadow:0 6px 20px #0000002e}
html{scroll-padding-top:110px}
@media(max-width:700px){html{scroll-padding-top:170px}}
header a{color:#fff;text-decoration:none}
.logo{display:flex;align-items:center;gap:10px;color:${C.gold};font-weight:bold;font-size:19px}
.logo img{height:44px;width:44px;display:block}
nav{display:flex;gap:14px;flex-wrap:wrap;font-size:15px}
.wrap{max-width:860px;margin:0 auto;padding:26px 6% 60px}
h1{font-size:26px;color:${C.dark};margin-bottom:6px}
h2{font-size:20px;color:${C.mid};margin:26px 0 10px}
.lead{color:#5b6b63;margin-bottom:18px}
.card{background:#fff;border-radius:14px;padding:20px;box-shadow:0 6px 22px #00000012;margin-bottom:16px;border-bottom:3px solid ${C.gold}}
label{display:block;font-weight:bold;font-size:14px;margin:12px 0 5px;color:${C.mid}}
input,select,textarea{width:100%;padding:12px;border:1px solid #d8d4c6;border-radius:8px;font-family:inherit;font-size:16px;background:#fff;color:#26342e}
textarea{min-height:110px}
button,.btn{background:${C.gold};color:${C.dark};border:0;padding:13px 22px;border-radius:10px;font-weight:bold;font-size:16px;cursor:pointer;text-decoration:none;display:inline-block}
button:disabled{opacity:.55}
.ghost{background:transparent;border:1px solid ${C.gold};color:${C.gold}}
.danger{background:#b23a3a;color:#fff}
.msg{margin-top:14px;padding:10px 12px;border-radius:8px;display:none;font-size:15px}
.msg.ok{display:block;background:#e5f2e9;color:#1c5c34}
.msg.err{display:block;background:#fbe9e9;color:#8c2222}
.pill{display:inline-block;background:${C.sand};color:${C.mid};border-radius:20px;padding:4px 12px;font-size:14px;margin:0 4px 4px 0}
.pill b{color:${C.dark}}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.pkg{background:#fff;border:1px solid #e6e2d5;border-radius:12px;padding:14px;text-align:center}
.pkg .n{font-size:24px;font-weight:bold;color:${C.dark}}
.pkg .p{color:#5b6b63;font-size:14px;margin:2px 0 10px}
.slot{display:inline-block;margin:0 6px 8px 0}
.slot button{padding:9px 14px;font-size:15px}
.row{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;border-bottom:1px solid #eee9da;padding:10px 0}
.row:last-child{border-bottom:0}
.muted{color:#7b8880;font-size:14px}
.empty{background:${C.sand};border-radius:10px;padding:16px;color:#5b6b63;text-align:center}
footer{background:${C.dark};color:#cfe0d8;text-align:center;padding:20px;font-size:13px}
@media(max-width:600px){h1{font-size:22px}.wrap{padding:18px 5% 50px}}`;

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

const T = (en, ar) => `<span data-en="${esc(en)}" data-ar="${esc(ar)}">${esc(en)}</span>`;

function page({ title, body, user }) {
  const nav = user
    ? `<nav><a href="/account">${T("My account", "حسابي")}</a><a href="/articles">${T("Articles", "المقالات")}</a><a href="/">${T("Home", "الرئيسية")}</a><a href="#" id="logout">${T("Log out", "خروج")}</a><button id="langBtn" type="button">العربية</button></nav>`
    : `<nav><a href="/login">${T("Log in", "دخول")}</a><a href="/signup">${T("Create account", "حساب جديد")}</a><a href="/articles">${T("Articles", "المقالات")}</a><a href="/">${T("Home", "الرئيسية")}</a><button id="langBtn" type="button">العربية</button></nav>`;
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} | Mohamed Refaei</title>
<meta name="theme-color" content="${C.dark}">
<link rel="icon" href="/favicon.ico" sizes="any">
<style>${CSS}</style>
</head>
<body>
<header>
<a class="logo" href="/"><img src="/assets/logo-mark.svg" alt="" width="512" height="512"><span>IMAM MOHAMED REFAEI</span></a>
${nav}
</header>
<main class="wrap">
${body}
</main>
<footer>© 2026 Imam Mohamed Refaei · Academy</footer>
<script>
(function(){
var K="mrf_lang";
function apply(l){
  document.documentElement.lang=l;
  document.documentElement.dir=(l==="ar"?"rtl":"ltr");
  document.querySelectorAll("[data-en]").forEach(function(el){el.textContent=el.getAttribute("data-"+l);});
  document.querySelectorAll("[data-ph-en]").forEach(function(el){el.placeholder=el.getAttribute("data-ph-"+l);});
  var b=document.getElementById("langBtn");if(b)b.textContent=(l==="ar"?"English":"العربية");
  window.__lang=l;
}
window.__setLang=function(l){try{localStorage.setItem(K,l);}catch(e){}apply(l);if(window.__afterLang)window.__afterLang(l);};
window.__t=function(en,ar){return window.__lang==="ar"?ar:en;};
var saved=null;try{saved=localStorage.getItem(K);}catch(e){}
apply(saved||"en");
var lb=document.getElementById("langBtn");
if(lb)lb.addEventListener("click",function(){window.__setLang(window.__lang==="ar"?"en":"ar");});
var lo=document.getElementById("logout");
if(lo){lo.addEventListener("click",function(e){e.preventDefault();fetch("/api/auth/logout",{method:"POST"}).then(function(){location.href="/login";});});}
})();
</script>
</body>
</html>`;
}

/* ---------- storage ---------- */

async function getJson(env, key, fallback) {
  const raw = await env.CONTENT.get(key);
  if (!raw) return fallback;
  try { return JSON.parse(raw); } catch (e) { return fallback; }
}

function putJson(env, key, value) {
  return env.CONTENT.put(key, JSON.stringify(value));
}

export async function getSettings(env) {
  const saved = await getJson(env, "settings", null);
  return Object.assign({}, DEFAULT_SETTINGS, saved || {});
}

function userKey(email) { return "user:" + String(email || "").trim().toLowerCase(); }

async function findUser(env, email) {
  if (!email) return null;
  return getJson(env, userKey(email), null);
}

/* ---------- auth ---------- */

function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function pbkdf2(pass, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: enc.encode(salt), iterations: 100000, hash: "SHA-256" },
    key, 256
  );
  return toHex(bits);
}

function randomId(n) {
  const bytes = crypto.getRandomValues(new Uint8Array(n || 12));
  return [...bytes].map((b) => b.toString(36).padStart(2, "0")).join("").slice(0, n * 2);
}

function b64url(str) {
  return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unb64url(str) {
  const s = str.replace(/-/g, "+").replace(/_/g, "/");
  return decodeURIComponent(escape(atob(s)));
}

async function hmac(secret, data) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return toHex(sig);
}

function sessionSecret(env) {
  return env.SESSION_SECRET || "mrf-booking-" + (env.PASS_HASH_SEED || "static-secret-v1");
}

async function makeCookie(env, uid) {
  const exp = Date.now() + 30 * 24 * 3600 * 1000;
  const payload = uid + "." + exp;
  const sig = await hmac(sessionSecret(env), payload);
  return "mrf_s=" + b64url(payload + "." + sig) + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + 30 * 24 * 3600;
}

function cookieValue(request, name) {
  const raw = request.headers.get("Cookie") || "";
  const parts = raw.split(/;\s*/);
  for (const p of parts) {
    const i = p.indexOf("=");
    if (i > 0 && p.slice(0, i) === name) return p.slice(i + 1);
  }
  return "";
}

async function currentUser(request, env) {
  const raw = cookieValue(request, "mrf_s");
  if (!raw) return null;
  let payload;
  try { payload = unb64url(raw); } catch (e) { return null; }
  const idx = payload.lastIndexOf(".");
  if (idx < 0) return null;
  const body = payload.slice(0, idx);
  const sig = payload.slice(idx + 1);
  const expected = await hmac(sessionSecret(env), body);
  if (sig !== expected) return null;
  const dot = body.lastIndexOf(".");
  const uid = body.slice(0, dot);
  const exp = parseInt(body.slice(dot + 1), 10);
  if (!exp || Date.now() > exp) return null;
  return getJson(env, "userid:" + uid, null);
}

/* ---------- slots & bookings ---------- */

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

async function listSlots(env, opts) {
  const out = [];
  let cursor;
  do {
    const res = await env.CONTENT.list({ prefix: "slot:", cursor });
    for (const k of res.keys) {
      const s = await getJson(env, k.name, null);
      if (s) out.push(s);
    }
    cursor = res.list_complete ? null : res.cursor;
  } while (cursor);
  out.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  if (opts && opts.openOnly) {
    const today = todayStr();
    return out.filter((s) => s.status === "open" && s.date >= today);
  }
  return out;
}

async function listUsers(env) {
  const out = [];
  let cursor;
  do {
    const res = await env.CONTENT.list({ prefix: "user:", cursor });
    for (const k of res.keys) {
      const u = await getJson(env, k.name, null);
      if (u) out.push(publicUser(u));
    }
    cursor = res.list_complete ? null : res.cursor;
  } while (cursor);
  return out;
}

function publicUser(u) {
  return {
    id: u.id, name: u.name, email: u.email, credits: u.credits || 0,
    createdAt: u.createdAt, bookings: u.bookings || [], lastPackage: u.lastPackage || null, role: u.role || "student",
  };
}

async function bookingsOf(env, user) {
  const out = [];
  for (const id of user.bookings || []) {
    const b = await getJson(env, "booking:" + id, null);
    if (b) out.push(b);
  }
  return out.sort((a, b) => (a.key < b.key ? 1 : -1));
}

/* ---------- paypal ---------- */

function paypalBase(env, settings) {
  return (env.PAYPAL_MODE || settings.paypalMode) === "sandbox"
    ? "https://api-m.sandbox.paypal.com"
    : "https://api-m.paypal.com";
}

export function paypalConfigured(env) {
  return Boolean(env.PAYPAL_CLIENT_ID && env.PAYPAL_CLIENT_SECRET);
}

async function paypalToken(env, settings) {
  const auth = btoa(env.PAYPAL_CLIENT_ID + ":" + env.PAYPAL_CLIENT_SECRET);
  const res = await fetch(paypalBase(env, settings) + "/v1/oauth2/token", {
    method: "POST",
    headers: { Authorization: "Basic " + auth, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  const data = await res.json();
  return data.access_token || "";
}

async function paypalCreateOrder(env, settings, { lessons, amount, currency, uid, origin }) {
  const token = await paypalToken(env, settings);
  if (!token) return { error: "تعذر الاتصال بـ PayPal" };
  const res = await fetch(paypalBase(env, settings) + "/v2/checkout/orders", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [{
        custom_id: uid + "|" + lessons,
        description: lessons + " lessons package",
        amount: { currency_code: currency, value: amount },
      }],
      application_context: {
        brand_name: "Mohamed Refaei Academy",
        user_action: "PAY_NOW",
        return_url: origin + "/api/pay/return",
        cancel_url: origin + "/account?cancel=1",
      },
    }),
  });
  const data = await res.json();
  if (!res.ok) return { error: (data && data.message) || "خطأ من PayPal" };
  const link = (data.links || []).find((l) => l.rel === "approve" || l.rel === "payer-action");
  return { id: data.id, approveUrl: link ? link.href : "" };
}

async function paypalCapture(env, settings, orderId) {
  const token = await paypalToken(env, settings);
  if (!token) return { error: "تعذر الاتصال بـ PayPal" };
  const res = await fetch(paypalBase(env, settings) + "/v2/checkout/orders/" + encodeURIComponent(orderId) + "/capture", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
  });
  const data = await res.json();
  if (!res.ok) return { error: (data && data.message) || "فشل التحصيل" };
  return { data };
}

/* ---------- pages ---------- */

function authPages() {
  return {
    signup: page({
      title: "Create account",
      body: `<h1>${T("Create a student account", "افتح حساب طالب")}</h1>
<p class="lead">${T("Signing up is free. Once you have an account you are a student in the academy.", "التسجيل مجاني، وبمجرد ما تعمل حساب تبقى طالب في الأكاديمية.")}</p>
<div class="card">
<label for="name">${T("Name", "الاسم")}</label><input id="name" type="text" autocomplete="name">
<label for="email">${T("Email", "البريد الإلكتروني")}</label><input id="email" type="email" autocomplete="email">
<label for="password">${T("Password", "كلمة السر")}</label><input id="password" type="password" autocomplete="new-password">
<button id="go" style="margin-top:16px">${T("Create account", "إنشاء الحساب")}</button>
<div id="msg" class="msg"></div>
</div>
<p style="margin-top:18px"><a class="btn ghost" href="/login">${T("Log in", "دخول")}</a></p>
<script>
var $=function(i){return document.getElementById(i)};
function show(t){var m=$('msg');m.textContent=t;m.className='msg err';}
$('go').addEventListener('click',function(){
  var b=this;b.disabled=true;
  fetch('/api/auth/signup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:$('name').value,email:$('email').value,password:$('password').value})})
   .then(function(r){return r.json()}).then(function(d){b.disabled=false;if(d.ok){location.href=d.redirect||'/account';}else{show(window.__t(d.en||d.error||'Something went wrong',d.error||'حصل خطأ'));}})
   .catch(function(){b.disabled=false;show(window.__t('Connection problem','مشكلة في الاتصال'));});
});
</script>`,
    }),
    login: page({
      title: "Log in",
      body: `<h1>${T("Log in", "تسجيل الدخول")}</h1>
<p class="lead">${T("Log in to book your lessons.", "ادخل على حسابك عشان تحجز مواعيدك.")}</p>
<div class="card">
<label for="email">${T("Email", "البريد الإلكتروني")}</label><input id="email" type="email" autocomplete="email">
<label for="password">${T("Password", "كلمة السر")}</label><input id="password" type="password" autocomplete="current-password">
<button id="go" style="margin-top:16px">${T("Log in", "دخول")}</button>
<div id="msg" class="msg"></div>
</div>
<p style="margin-top:18px"><a class="btn" href="/signup">${T("Create account", "افتح حساب جديد")}</a></p>
<script>
var $=function(i){return document.getElementById(i)};
function show(t){var m=$('msg');m.textContent=t;m.className='msg err';}
$('go').addEventListener('click',function(){
  var b=this;b.disabled=true;
  fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:$('email').value,password:$('password').value})})
   .then(function(r){return r.json()}).then(function(d){b.disabled=false;if(d.ok){location.href=d.redirect||'/account';}else{show(window.__t(d.en||d.error||'Something went wrong',d.error||'حصل خطأ'));}})
   .catch(function(){b.disabled=false;show(window.__t('Connection problem','مشكلة في الاتصال'));});
});
</script>`,
    }),
  };
}

function money(amount, currency) {
  return (currency === "USD" ? "$" : "") + amount + (currency === "USD" ? "" : " " + currency);
}

function waLink(settings, text) {
  const num = String(settings.whatsappNumber || "").replace(/[^0-9]/g, "");
  return "https://wa.me/" + num + "?text=" + encodeURIComponent(text);
}

function accountPage(user, settings) {
  const price = settings.pricePerLesson;
  const packages = (settings.packages || []).map((n) => {
    const msg = String(settings.msgPackage || "").replace(/\{n\}/g, n).replace(/\{amount\}/g, n * price);
    return `<div class="pkg"><div class="n">${n}</div><div class="p">${T("lessons / month", "حصة شهريًا")}</div><div class="p">${money(n * price, settings.currency)}</div><a class="btn" href="${esc(waLink(settings, msg))}" target="_blank" rel="noopener">${T("Request package", "اطلب الباقة")}</a></div>`;
  }).join("");
  const singleMsg = String(settings.msgSingle || "").replace(/\{amount\}/g, price);
  const single = settings.singleLessonEnabled === false ? "" :
    `<div class="pkg"><div class="n">1</div><div class="p">${T("Single lesson", "درس واحد")}</div><div class="p">${money(price, settings.currency)}</div><a class="btn" href="${esc(waLink(settings, singleMsg))}" target="_blank" rel="noopener">${T("Request lesson", "اطلب درس")}</a></div>`;
  return page({
    title: "My account",
    user,
    body: `<h1>${T("Welcome, ", "أهلاً ")}${esc(user.name)}</h1>
<p class="lead">${T("Your balance: ", "رصيدك: ")}<b>${user.credits || 0}</b> ${T("lessons", "حصة")} · ${T("lesson length ", "مدة الحصة ")}${settings.lessonMinutes} ${T("minutes", "دقيقة")}</p>
<div id="msg" class="msg"></div>

<h2>${T("Packages", "الباقات")}</h2>
<p class="muted">${T("Price per lesson " + money(settings.pricePerLesson, settings.currency) + ". Pick a package and WhatsApp opens with a ready message for the teacher; your balance appears here once he confirms the payment.", "سعر الحصة " + money(settings.pricePerLesson, settings.currency) + " · الباقات بتتجدد شهريًا. اختار الباقة وهتفتح واتساب برسالة جاهزة للشيخ، وبعد ما يأكد الدفع يفعّل رصيدك ويظهر هنا.")}</p>
<div class="grid" id="pkgs">${single}${packages}</div>

<h2>${T("Available times", "المواعيد المتاحة")}</h2>
<div id="slots"><p class="muted">${T("Loading…", "جارٍ التحميل…")}</p></div>

<h2>${T("My bookings", "حجوزاتي")}</h2>
<div id="bookings"><p class="muted">${T("Loading…", "جارٍ التحميل…")}</p></div>
<script>
var $=function(i){return document.getElementById(i)};
function show(t,ok){var m=$('msg');m.textContent=t;m.className='msg '+(ok?'ok':'err');}
function loadSlots(){
  fetch('/api/slots').then(function(r){return r.json()}).then(function(d){
    var box=$('slots');
    if(!d.slots||!d.slots.length){box.innerHTML='<div class="empty">'+window.__t('No times open right now. Your balance stays until new times are opened.','مفيش مواعيد متاحة حاليًا. رصيدك محفوظ لحد ما تتفتح مواعيد جديدة.')+'</div>';return;}
    var byDate={},order=[];
    d.slots.forEach(function(s){if(!byDate[s.date]){byDate[s.date]=[];order.push(s.date);}byDate[s.date].push(s);});
    box.innerHTML=order.map(function(dt){
      return '<div class="card"><div class="row" style="border:0;padding:0 0 6px"><b>'+dt+'</b></div>'+
        byDate[dt].map(function(s){return '<span class="slot"><button data-key="'+s.key+'">'+s.time+'</button></span>';}).join('')+'</div>';
    }).join('');
    box.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click',function(){
        b.disabled=true;
        fetch('/api/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slotKey:b.dataset.key})})
          .then(function(r){return r.json()}).then(function(d){
            if(d.ok){location.href='/booking/'+d.bookingId;}else{b.disabled=false;show(window.__t(d.en||d.error||'Could not book',d.error||'تعذر الحجز'),false);}
          });
      });
    });
  });
}
function loadBookings(){
  fetch('/api/me').then(function(r){return r.json()}).then(function(d){
    var box=$('bookings');
    if(!d.bookings||!d.bookings.length){box.innerHTML='<div class="empty">'+window.__t('No bookings yet.','مفيش حجوزات لسه.')+'</div>';return;}
    box.innerHTML=d.bookings.map(function(b){
      var st=b.status==='confirmed'?window.__t('Confirmed','مؤكد'):(b.status==='cancelled'?window.__t('Cancelled','ملغي'):window.__t('Pending','بانتظار الدفع'));
      return '<div class="row"><span><b>'+b.date+' · '+b.time+'</b><br><span class="muted">'+b.minutes+' '+window.__t('min','دقيقة')+' · '+st+'</span></span>'+
        (b.status==='confirmed'?'<button class="ghost" data-cancel="'+b.id+'">'+window.__t('Cancel','إلغاء')+'</button>':'')+'</div>';
    }).join('');
    box.querySelectorAll('[data-cancel]').forEach(function(b){
      b.addEventListener('click',function(){
        if(!confirm(window.__t('Cancel this booking?','تأكيد الإلغاء؟')))return;
        fetch('/api/cancel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bookingId:b.dataset.cancel})})
          .then(function(r){return r.json()}).then(function(d){show(d.ok?window.__t(d.noteEn||d.note,d.note):window.__t(d.en||d.error||'Could not cancel',d.error||'تعذر الإلغاء'),d.ok);loadBookings();});
      });
    });
  });
}
window.__afterLang=function(){loadSlots();loadBookings();};
loadSlots();loadBookings();
</script>`,
  });
}

function bookingPage(user, booking) {
  const cancelled = booking.status === "cancelled";
  return page({
    title: "Booking",
    user,
    body: `<h1>${cancelled ? T("Booking cancelled", "الحجز ملغي") : T("Your booking is confirmed", "تم تأكيد حجزك")}</h1>
<p class="lead">${cancelled ? T("This booking was cancelled.", "الحجز ده اتلغى.") : T("The time is saved under your name.", "الموعد محفوظ باسمك.")}</p>
<div class="card">
<div class="row"><span>${T("Date", "التاريخ")}</span><b>${esc(booking.date)}</b></div>
<div class="row"><span>${T("Time", "الوقت")}</span><b>${esc(booking.time)}</b></div>
<div class="row"><span>${T("Length", "المدة")}</span><b>${booking.minutes} ${T("minutes", "دقيقة")}</b></div>
<div class="row"><span>${T("Status", "الحالة")}</span><b>${cancelled ? T("Cancelled", "ملغي") : T("Confirmed", "مؤكد")}</b></div>
</div>
<p class="muted">${T("Booking number: ", "رقم الحجز: ")}${esc(booking.id)}</p>
<p><a class="btn" href="/account">${T("Back to my account", "رجوع لحسابي")}</a></p>`,
  });
}

export function managePage() {
  return page({
    title: "Times & settings",
    body: `<h1>${T("Times and settings", "المواعيد والإعدادات")}</h1>
<p class="lead">${T("Open the times students can book, and set the price, lesson length and cancellation policy.", "افتح المواعيد اللي الطلاب يحجزوا فيها، وظبط السعر والمدة وسياسة الإلغاء.")}</p>
<div class="card">
<label for="pass">${T("Panel password", "كلمة سر اللوحة")}</label><input id="pass" type="password" autocomplete="current-password">
<button id="load" style="margin-top:14px">${T("Load", "تحميل")}</button>
<div id="msg" class="msg"></div>
</div>

<div id="panel" style="display:none">
<h2>${T("Library PDFs", "ملفات المكتبة (PDF)")}</h2>
<div class="card">
<p class="muted">${T("Choose the section, pick one or more PDF files from your phone, then upload.", "اختار القسم، واختار ملف أو أكتر PDF من موبايلك، وبعدين اضغط ارفع.")}</p>
<label for="pdfCat">${T("Section", "القسم")}</label>
<select id="pdfCat"></select>
<label for="pdfFiles">${T("PDF files", "ملفات PDF")}</label>
<input id="pdfFiles" type="file" accept="application/pdf,application/octet-stream" multiple>
<div id="pdfQueue"></div>
<button id="pdfUpload" style="margin-top:12px">${T("Upload", "ارفع")}</button>
<div id="pdfMsg" class="msg"></div>
<div id="pdfSpace" class="muted" style="margin-top:10px"></div>
</div>
<h2>${T("Uploaded PDFs", "الملفات المرفوعة")}</h2>
<div id="pdfList" class="card"><p class="muted">—</p></div>

<h2>${T("Open times", "فتح مواعيد")}</h2>
<div class="card">
<label for="date">${T("Date", "التاريخ")}</label><input id="date" type="date">
<label for="times">${T("Times (one per line, e.g. 16:00)", "المواعيد (سطر لكل موعد، مثال 16:00)")}</label><textarea id="times" placeholder="16:00&#10;17:00&#10;18:30"></textarea>
<button id="open" style="margin-top:12px">${T("Open times", "افتح المواعيد")}</button>
</div>

<h2>${T("Times", "المواعيد")}</h2>
<div id="slots" class="card"><p class="muted">—</p></div>

<h2>${T("Settings", "الإعدادات")}</h2>
<div class="card">
<label for="price">${T("Price per lesson (USD)", "سعر الحصة (دولار)")}</label><input id="price" type="number" min="1" step="1">
<label for="minutes">${T("Lesson length (minutes)", "مدة الحصة (دقيقة)")}</label><input id="minutes" type="number" min="15" step="5">
<label for="cancelHours">${T("Free cancellation window (hours before the lesson)", "سياسة الإلغاء: عدد الساعات قبل الموعد")}</label><input id="cancelHours" type="number" min="0" step="1">
<label for="packages">${T("Packages (numbers separated by commas)", "الباقات (أرقام مفصولة بفاصلة)")}</label><input id="packages" type="text">
<label for="whatsapp">${T("WhatsApp number (country code, no +)", "رقم واتساب (بكود الدولة بدون +)")}</label><input id="whatsapp" type="text" inputmode="tel">
<label for="msgPackage">${T("Package message (use {n} and {amount})", "رسالة الباقة (استخدم {n} و{amount})")}</label><textarea id="msgPackage" style="min-height:80px"></textarea>
<label for="msgSingle">${T("Single lesson message (use {amount})", "رسالة الدرس الواحد (استخدم {amount})")}</label><textarea id="msgSingle" style="min-height:80px"></textarea>
<label for="heroVideo">${T("Intro video link (YouTube, leave empty if none)", "لينك الفيديو التعريفي (يوتيوب — سيبه فاضي لو مفيش)")}</label><input id="heroVideo" type="text" placeholder="https://www.youtube.com/watch?v=...">
<label for="certs">${T("Certificate images (one link per line)", "صور الشهادات (لينك صورة في كل سطر)")}</label><textarea id="certs" style="min-height:80px"></textarea>
<label for="featuredVideo">${T("Featured video link (YouTube or Shorts; if empty the latest video shows)", "لينك الفيديو المميز (يوتيوب أو شورت — لو فاضي يظهر آخر فيديو)")}</label><input id="featuredVideo" type="text" placeholder="https://youtu.be/...">
<button id="save" style="margin-top:12px">${T("Save settings", "حفظ الإعدادات")}</button>
</div>

<h2>${T("Arabic titles for videos", "عناوين عربية للفيديوهات")}</h2>
<p class="muted">${T("Shown in the Arabic version instead of the YouTube title. Leave empty to keep the original.", "العنوان العربي بيظهر في النسخة العربية بدل عنوان يوتيوب. سيب الخانة فاضية لو مش عايز تغيير.")}</p>
<div class="card" id="arTitles"><p class="muted">${T("Press Load first.", "اضغط تحميل الأول.")}</p></div>
<button id="saveAr" style="margin-top:12px">${T("Save Arabic titles", "حفظ العناوين العربية")}</button>

<h2>${T("Library categories", "أقسام المكتبة")}</h2>
<p class="muted">${T("A category appears on the site only when something matches it.", "القسم بيظهر في الموقع بس لما يبقى فيه محتوى مطابق.")}</p>
<div class="card">
<label for="catEn">${T("English name", "الاسم بالإنجليزي")}</label><input id="catEn" type="text" placeholder="Islamic History">
<label for="catAr">${T("Arabic name", "الاسم بالعربي")}</label><input id="catAr" type="text" placeholder="التاريخ الإسلامي">
<label for="catKw">${T("Keywords (comma separated)", "كلمات مفتاحية (مفصولة بفاصلة)")}</label><input id="catKw" type="text" placeholder="history, تاريخ">
<button id="addCat" style="margin-top:12px">${T("Add category", "إضافة قسم")}</button>
</div>
<div id="catList" class="card"><p class="muted">—</p></div>

<h2>${T("Students", "الطلاب")}</h2>
<div id="students" class="card"><p class="muted">—</p></div>
</div>
<script>
var $=function(i){return document.getElementById(i)};
var pass='';
function show(t,ok){var m=$('msg');m.textContent=t;m.className='msg '+(ok?'ok':'err');}
function api(path,payload){
  payload=payload||{};payload.pass=pass;
  return fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}).then(function(r){return r.json()});
}
function render(d){
  var s=d.settings;
  $('price').value=s.pricePerLesson;$('minutes').value=s.lessonMinutes;$('cancelHours').value=s.cancelHours;$('packages').value=(s.packages||[]).join(', ');
  $('whatsapp').value=s.whatsappNumber||'';$('msgPackage').value=s.msgPackage||'';$('msgSingle').value=s.msgSingle||'';
  $('heroVideo').value=s.heroVideo||'';$('certs').value=(s.certificates||[]).join('\\n');$('featuredVideo').value=s.featuredVideo||'';
  var today=new Date().toISOString().slice(0,10);
  var upcoming=(d.slots||[]).filter(function(x){return x.date>=today;});
  $('slots').innerHTML=upcoming.length?upcoming.map(function(x){
    var badge=x.status==='booked'?(window.__t('Booked · ','محجوز · ')+(x.studentName||'')):window.__t('Open','متاح');
    return '<div class="row"><span><b>'+x.date+' · '+x.time+'</b> <span class="muted">'+badge+'</span></span>'+
      (x.status==='open'?'<button class="danger" data-remove="'+x.key+'">'+window.__t('Delete','حذف')+'</button>':'')+'</div>';
  }).join(''):'<div class="empty">'+window.__t('No open times.','مفيش مواعيد مفتوحة.')+'</div>';
  $('slots').querySelectorAll('[data-remove]').forEach(function(b){
    b.addEventListener('click',function(){api('/api/admin/slots',{action:'remove',key:b.dataset.remove}).then(function(r){if(r.ok)load();});});
  });
  $('students').innerHTML=(d.students&&d.students.length)?d.students.map(function(u){
    return '<div class="row"><span><b>'+u.name+'</b><br><span class="muted">'+u.email+' · '+window.__t('balance ','رصيد ')+u.credits+'</span></span>'+
      '<span><button data-credit="'+u.email+'" data-n="4">+4</button> <button data-credit="'+u.email+'" data-n="8">+8</button>'+(u.role==='admin'?'':' <button data-admin="'+u.email+'">'+window.__t('Make admin','ترقية admin')+'</button>')+'</span></div>';
  }).join(''):'<div class="empty">'+window.__t('No students yet.','مفيش طلاب مسجلين لسه.')+'</div>';
  $('students').querySelectorAll('[data-credit]').forEach(function(b){
    b.addEventListener('click',function(){api('/api/admin/students',{action:'credit',email:b.dataset.credit,lessons:parseInt(b.dataset.n,10)}).then(function(r){if(r.ok)load();});});
  });
  $('students').querySelectorAll('[data-admin]').forEach(function(b){
    b.addEventListener('click',function(){api('/api/admin/students',{action:'promote',email:b.dataset.admin}).then(function(r){show(r.ok?window.__t('Admin access granted','تم ترقية الحساب'):window.__t('Error','خطأ'),r.ok);load();});});
  });
  renderCats(s.categories||[]);
  $('panel').style.display='block';
}
function renderCats(list){
  var box=$('catList');
  if(!list.length){box.innerHTML='<p class="muted">'+window.__t('No custom categories yet.','مفيش أقسام مضافة لسه.')+'</p>';return;}
  box.innerHTML=list.map(function(c,i){
    return '<div class="row"><span><b>'+c.en+'</b> <span class="muted">'+(c.ar||'')+'</span></span>'+
      '<button class="danger" data-delcat="'+i+'">'+window.__t('Delete','حذف')+'</button></div>';
  }).join('');
  box.querySelectorAll('[data-delcat]').forEach(function(b){
    b.addEventListener('click',function(){
      var idx=parseInt(b.dataset.delcat,10);
      var next=list.slice();next.splice(idx,1);
      api('/api/admin/settings',{settings:{categories:next}}).then(function(){load();});
    });
  });
}
$('addCat').addEventListener('click',function(){
  var en=$('catEn').value.trim();if(!en){show(window.__t('Enter a name','اكتب الاسم'),false);return;}
  var kw=$('catKw').value.split(',').map(function(x){return x.trim();}).filter(Boolean);
  var cur=(window.__cats||[]).slice();
  cur.push({en:en,ar:$('catAr').value.trim(),kw:kw});
  api('/api/admin/settings',{settings:{categories:cur}}).then(function(d){
    show(d.ok?window.__t('Category added','تم إضافة القسم'):window.__t('Error','خطأ'),d.ok);
    if(d.ok){window.__cats=cur;$('catEn').value='';$('catAr').value='';$('catKw').value='';}
    load();
  });
});
function loadArTitles(){
  fetch('/api/videos-feed').then(function(r){return r.json()}).then(function(f){
    var seen={},list=[];
    [f.featured,f.latest].concat(f.top||[]).forEach(function(v){if(v&&v.id&&!seen[v.id]){seen[v.id]=1;list.push(v);}});
    var box=$('arTitles');
    if(!list.length){box.innerHTML='<div class="empty">'+window.__t('No videos available right now.','مفيش فيديوهات متاحة دلوقتي.')+'</div>';return;}
    box.innerHTML=list.map(function(v){
      var cur=(window.__arTitles&&window.__arTitles[v.id])||v.titleAr||'';
      return '<label style="font-size:13px;color:#7b8880">'+(v.title||v.id)+'</label>'+
        '<input data-ar-id="'+v.id+'" type="text" value="'+String(cur).replace(/"/g,'&quot;')+'" placeholder="'+window.__t('Arabic title','العنوان بالعربي')+'">';
    }).join('');
  });
}
function load(){api('/api/admin/data').then(function(d){if(d.ok){window.__arTitles=d.settings.arabicTitles||{};window.__cats=d.settings.categories||[];render(d);loadArTitles();if(window.renderPdfs)window.renderPdfs(d.pdfs||[]);if(window.renderSpace)window.renderSpace(d.used,d.capacity,d.maxFileMB);}else show(window.__t('Wrong password','كلمة السر غلط'),false);});}
$('load').addEventListener('click',function(){pass=$('pass').value;load();});
/* ---- library PDFs ---- */
var LIBCATS=[];
function pdfMsg(t,ok){var m=$('pdfMsg');if(!m)return;m.textContent=t;m.className='msg '+(ok?'ok':'err');}
function catName(slug){var c=LIBCATS.filter(function(x){return x.slug===slug;})[0];return c?(c.en):slug;}
function loadLibCats(){
  return fetch('/api/library').then(function(r){return r.json()}).then(function(d){
    LIBCATS=(d&&d.categories)||[];
    var sel=$('pdfCat');
    if(sel&&!sel.options.length){
      sel.innerHTML=LIBCATS.map(function(c){return '<option value="'+c.slug+'">'+c.en+(c.ar?' — '+c.ar:'')+'</option>';}).join('');
    }
  }).catch(function(){});
}
function renderSpace(used,cap,maxMB){
  var el=$('pdfSpace');if(!el)return;
  if(typeof used!=='number'){el.textContent='';return;}
  var mb=used/1048576, capMb=(cap||1073741824)/1048576;
  var pct=Math.round((used/(cap||1073741824))*100);
  var txt=window.__t('Used ','المستخدم ')+mb.toFixed(1)+' MB '+window.__t('of ','من ')+Math.round(capMb)+' MB ('+pct+'%)';
  if(maxMB)txt+=' · '+window.__t('max ','أقصى حجم للملف ')+maxMB+' MB';
  el.textContent=txt;
  el.style.color=pct>=80?'#b23b3b':'';
}
window.renderSpace=renderSpace;
function renderPdfs(list){
  var box=$('pdfList');if(!box)return;
  list=list||[];
  if(!list.length){box.innerHTML='<p class="muted">'+window.__t('No PDFs uploaded yet.','مفيش ملفات مرفوعة لسه.')+'</p>';return;}
  var by={};list.forEach(function(f){(by[f.category]=by[f.category]||[]).push(f);});
  box.innerHTML=Object.keys(by).map(function(k){
    return '<h3 style="margin:14px 0 8px;font-size:16px;color:#103d32">'+catName(k)+'</h3>'+by[k].map(function(f){
      return '<div class="row" style="flex-direction:column;align-items:stretch;gap:8px">'
        +'<div class="muted" style="font-size:13px">'+f.filename+' · '+Math.round((f.size||0)/1024)+' KB</div>'
        +'<input data-pen="'+f.id+'" type="text" value="'+String(f.titleEn||'').replace(/"/g,'&quot;')+'" placeholder="English title">'
        +'<input data-par="'+f.id+'" type="text" value="'+String(f.titleAr||'').replace(/"/g,'&quot;')+'" placeholder="العنوان بالعربي">'
        +'<div style="display:flex;gap:6px;flex-wrap:wrap">'
        +'<button data-save="'+f.id+'">'+window.__t('Save','حفظ')+'</button>'
        +'<button data-move="'+f.id+'" data-dir="up">↑</button>'
        +'<button data-move="'+f.id+'" data-dir="down">↓</button>'
        +'<a class="btn" style="text-decoration:none" target="_blank" rel="noopener" href="/pdf/'+f.id+'">'+window.__t('Open','فتح')+'</a>'
        +'<button class="danger" data-del="'+f.id+'">'+window.__t('Delete','حذف')+'</button></div></div>';
    }).join('');
  }).join('');
  box.querySelectorAll('[data-save]').forEach(function(b){b.addEventListener('click',function(){
    var id=b.dataset.save;
    var en=box.querySelector('[data-pen="'+id+'"]').value;
    var ar=box.querySelector('[data-par="'+id+'"]').value;
    api('/api/admin/pdf',{action:'update',id:id,titleEn:en,titleAr:ar}).then(function(d){pdfMsg(d.ok?window.__t('Saved','تم الحفظ'):window.__t('Error','خطأ'),d.ok);refreshPdfs();loadLibCats();});
  });});
  box.querySelectorAll('[data-move]').forEach(function(b){b.addEventListener('click',function(){
    api('/api/admin/pdf',{action:'move',id:b.dataset.move,dir:b.dataset.dir}).then(refreshPdfs);
  });});
  box.querySelectorAll('[data-del]').forEach(function(b){b.addEventListener('click',function(){
    if(!confirm(window.__t('Delete this file?','تأكيد حذف الملف؟')))return;
    api('/api/admin/pdf',{action:'delete',id:b.dataset.del}).then(function(d){pdfMsg(d.ok?window.__t('Deleted','تم الحذف'):window.__t('Error','خطأ'),d.ok);refreshPdfs();loadLibCats();});
  });});
}
window.renderPdfs=renderPdfs;
var PDFLAST='';
function refreshPdfs(tries){
  tries=tries||0;
  return api('/api/admin/pdfs',{}).then(function(d){
    if(!d.ok)return;
    var files=d.files||[];
    renderPdfs(files);
    renderSpace(d.used,d.capacity,d.maxFileMB);
    var missing=PDFLAST&&!files.some(function(f){return f.id===PDFLAST;});
    if(missing&&tries<4){return new Promise(function(r){setTimeout(r,2500);}).then(function(){return refreshPdfs(tries+1);});}
  });
}
var PDFQ=[];
function queueFiles(){
  var inp=$('pdfFiles');var files=inp&&inp.files?Array.prototype.slice.call(inp.files):[];
  PDFQ=files;
  var box=$('pdfQueue');
  if(!files.length){box.innerHTML='';return;}
  box.innerHTML=files.map(function(f,i){
    var base=f.name.replace(/\.pdf$/i,'');
    return '<div style="margin:10px 0"><div class="muted" style="font-size:13px">'+f.name+' · '+Math.round(f.size/1024)+' KB</div>'
      +'<input data-qen="'+i+'" type="text" value="'+base.replace(/"/g,'&quot;')+'" placeholder="English title">'
      +'<input data-qar="'+i+'" type="text" value="" placeholder="العنوان بالعربي (اختياري)"></div>';
  }).join('');
}
function uploadAll(){
  if(!PDFQ.length){pdfMsg(window.__t('Pick PDF files first.','اختار ملفات PDF الأول.'),false);return;}
  var cat=$('pdfCat').value;
  if(!cat){pdfMsg(window.__t('Choose a section.','اختار القسم.'),false);return;}
  var btn=$('pdfUpload');btn.disabled=true;
  var CHUNK=10*1024*1024;
  var i=0;
  function sendFile(f,en,ar,done){
    var total=Math.max(1,Math.ceil(f.size/CHUNK));
    var uid='u'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
    var k=0;
    function part(){
      var blob=f.slice(k*CHUNK,Math.min(f.size,(k+1)*CHUNK));
      var headers={'Content-Type':'application/octet-stream','x-panel-pass':pass,'x-upload-id':uid,
        'x-chunk-index':String(k),'x-chunk-count':String(total),'x-size':String(f.size),'x-chunk-size':String(CHUNK),
        'x-category':cat,'x-title-en':encodeURIComponent(en),'x-title-ar':encodeURIComponent(ar),
        'x-filename':encodeURIComponent(f.name)};
      fetch('/api/admin/pdf-upload',{method:'POST',headers:headers,body:blob}).then(function(r){return r.json()}).then(function(d){
        if(!d.ok){pdfMsg(window.__t('Error: ','خطأ: ')+(d.en||d.error||''),false);done(false);return;}
        k++;
        if(k<total){
          pdfMsg(window.__t('Uploading ','جارٍ الرفع ')+(i+1)+' / '+PDFQ.length+' — '+(Math.round((k/total)*100))+'%',true);
          part();
        } else { PDFLAST=uid; done(true,d.file); }
      }).catch(function(){pdfMsg(window.__t('Connection problem.','مشكلة في الاتصال.'),false);done(false);});
    }
    part();
  }
  function next(){
    if(i>=PDFQ.length){btn.disabled=false;PDFQ=[];var inp=$('pdfFiles');if(inp)inp.value='';$('pdfQueue').innerHTML='';pdfMsg(window.__t('Uploaded.','تم الرفع.'),true);refreshPdfs();loadLibCats();return;}
    var f=PDFQ[i];
    var enEl=document.querySelector('[data-qen="'+i+'"]');
    var arEl=document.querySelector('[data-qar="'+i+'"]');
    var en=enEl&&enEl.value?enEl.value:f.name.replace(/\.pdf$/i,'');
    var ar=arEl?arEl.value:'';
    pdfMsg(window.__t('Uploading ','جارٍ الرفع ')+(i+1)+' / '+PDFQ.length+' …',true);
    sendFile(f,en,ar,function(ok){ if(!ok){btn.disabled=false;return;} i++; next(); });
  }
  next();
}
if($('pdfFiles')){$('pdfFiles').addEventListener('change',queueFiles);$('pdfUpload').addEventListener('click',uploadAll);}
loadLibCats();
fetch('/api/admin/data',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({})}).then(function(r){return r.json()}).then(function(d){if(d&&d.ok){window.__arTitles=d.settings.arabicTitles||{};render(d);loadArTitles();if(window.renderPdfs)window.renderPdfs(d.pdfs||[]);}}).catch(function(){});
$('open').addEventListener('click',function(){
  var times=$('times').value.split(/[\\n,]+/).map(function(t){return t.trim();}).filter(Boolean);
  if(!$('date').value||!times.length){show(window.__t('Enter a date and times','اكتب التاريخ والمواعيد'),false);return;}
  api('/api/admin/slots',{action:'open',date:$('date').value,times:times}).then(function(d){show(d.ok?window.__t('Opened ','تم فتح ')+d.opened+window.__t(' time(s)',' موعد'):window.__t('Error','خطأ'),d.ok);load();});
});
$('save').addEventListener('click',function(){
  api('/api/admin/settings',{settings:{pricePerLesson:parseInt($('price').value,10)||15,lessonMinutes:parseInt($('minutes').value,10)||45,cancelHours:parseInt($('cancelHours').value,10)||0,packages:$('packages').value.split(',').map(function(x){return parseInt(x,10);}).filter(function(x){return x>0;}),whatsappNumber:$('whatsapp').value.replace(/[^0-9]/g,''),msgPackage:$('msgPackage').value,msgSingle:$('msgSingle').value,heroVideo:$('heroVideo').value.trim(),featuredVideo:$('featuredVideo').value.trim(),certificates:$('certs').value.split(/\\n+/).map(function(x){return x.trim();}).filter(Boolean)}})
    .then(function(d){show(d.ok?window.__t('Settings saved','تم حفظ الإعدادات'):window.__t('Error','خطأ'),d.ok);load();});
});
$('saveAr').addEventListener('click',function(){
  var obj={};
  document.querySelectorAll('#arTitles input[data-ar-id]').forEach(function(i){
    var v=i.value.trim();if(v)obj[i.getAttribute('data-ar-id')]=v;
  });
  api('/api/admin/settings',{settings:{arabicTitles:obj}}).then(function(d){show(d.ok?window.__t('Titles saved','تم حفظ العناوين'):window.__t('Error','خطأ'),d.ok);load();});
});
window.__afterLang=function(){if(pass)load();};
</script>`,
  });
}

/* ---------- api ---------- */

/* ---- panel session cookie + PDF library storage ---- */
async function panelToken(env) { return await hmac(sessionSecret(env), "panel-v1"); }
async function panelCookieHeader(env) {
  return "mrf_p=" + (await panelToken(env)) + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + (180 * 24 * 3600);
}
async function panelCookieOk(request, env) {
  const v = cookieValue(request, "mrf_p");
  if (!v) return false;
  return v === (await panelToken(env));
}
async function adminOk(request, env, pass) {
  if (pass && (await checkPanelPass(env, pass))) return true;
  if (await panelCookieOk(request, env)) return true;
  const u = await currentUser(request, env);
  return Boolean(u && u.role === "admin");
}
const PDF_MAX_BYTES = 20 * 1024 * 1024;
const PDF_CHUNK_BYTES = 10 * 1024 * 1024;
const PDF_MAX_UPLOAD = 100 * 1024 * 1024;
const PDF_CAPACITY = 1024 * 1024 * 1024;
async function listPdfs(env) {
  const out = [];
  let cursor = null;
  do {
    const res = await env.CONTENT.list({ prefix: "pdf:", cursor: cursor });
    for (const k of res.keys) {
      const raw = await env.CONTENT.get(k.name);
      if (!raw) continue;
      try { const m = JSON.parse(raw); if (m && m.id) out.push(m); } catch (e) {}
    }
    cursor = res.list_complete ? null : res.cursor;
  } while (cursor);
  out.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  return out;
}
async function putPdfMeta(env, meta) { await env.CONTENT.put("pdf:" + meta.id, JSON.stringify(meta)); }

function j(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function handleBookingApi(request, env, path) {
  const url = new URL(request.url);
  const settings = await getSettings(env);

  /* PDF upload: the browser sends the file in chunks (10 MB each) so files over the 25 MB KV value cap work */
  if (path === "/api/admin/pdf-upload" && request.method === "POST") {
    const pass0 = String(request.headers.get("x-panel-pass") || "");
    if (!(await adminOk(request, env, pass0))) return j({ error: "كلمة السر غلط", en: "Wrong password" }, 401);
    const upId = String(request.headers.get("x-upload-id") || "").replace(/[^A-Za-z0-9]/g, "");
    if (!upId) return j({ error: "الرفع مش مظبوط", en: "Bad upload" }, 400);
    const idx = parseInt(request.headers.get("x-chunk-index") || "0", 10);
    const count = parseInt(request.headers.get("x-chunk-count") || "1", 10);
    const size = parseInt(request.headers.get("x-size") || "0", 10);
    const chunkBytes = parseInt(request.headers.get("x-chunk-size") || "0", 10) || PDF_CHUNK_BYTES;
    if (!(count > 0) || idx < 0 || idx >= count) return j({ error: "الرفع مش مظبوط", en: "Bad upload" }, 400);
    if (size > PDF_MAX_UPLOAD) return j({ error: "الملف أكبر من ١٠٠ ميجا", en: "File is over 100 MB" }, 413);
    const buf = await request.arrayBuffer();
    if (!buf.byteLength) return j({ error: "الجزء فاضي", en: "Empty chunk" }, 400);
    await env.CONTENT.put("pdfc:" + upId + ":" + idx, buf);
    if (idx + 1 < count) return j({ ok: true, partial: true, id: upId, next: idx + 1 });
    const category = decodeURIComponent(String(request.headers.get("x-category") || "")).trim();
    if (!category) return j({ error: "اختار القسم", en: "Choose a section" }, 400);
    const titleEn = decodeURIComponent(String(request.headers.get("x-title-en") || "")).trim();
    const titleAr = decodeURIComponent(String(request.headers.get("x-title-ar") || "")).trim();
    const filename = decodeURIComponent(String(request.headers.get("x-filename") || "")).trim() || "file.pdf";
    const existing = await listPdfs(env);
    const maxOrder = existing.length ? Math.max.apply(null, existing.map(function (x) { return x.order || 0; })) : 0;
    const meta = {
      id: upId, category: category, titleEn: titleEn || filename.replace(/\.pdf$/i, ""), titleAr: titleAr,
      filename: filename, size: size || buf.byteLength, chunks: count, chunkSize: chunkBytes,
      createdAt: new Date().toISOString(), order: maxOrder + 1,
    };
    await putPdfMeta(env, meta);
    const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
    if (pass0) headers["Set-Cookie"] = await panelCookieHeader(env);
    return new Response(JSON.stringify({ ok: true, file: meta }), { status: 200, headers: headers });
  }

  let body = {};
  if (request.method === "POST") {
    try { body = await request.json(); } catch (e) { body = {}; }
  }

  if (path === "/api/auth/signup") {
    const name = String(body.name || "").trim().slice(0, 80);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (name.length < 2) return j({ error: "اكتب اسمك", en: "Enter your name" }, 400);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return j({ error: "البريد غير صحيح", en: "That email is not valid" }, 400);
    if (password.length < 6) return j({ error: "كلمة السر ٦ حروف على الأقل", en: "Password must be at least 6 characters" }, 400);
    if (await findUser(env, email)) return j({ error: "فيه حساب بالبريد ده بالفعل", en: "An account with this email already exists" }, 409);
    const salt = randomId(8);
    const admins = (settings.adminEmails || []).map(function (e) { return String(e).toLowerCase(); });
    const role = admins.indexOf(email) >= 0 ? "admin" : "student";
    const user = {
      id: randomId(8), name: name, email: email, salt: salt, role: role,
      hash: await pbkdf2(password, salt), createdAt: new Date().toISOString(),
      credits: 0, bookings: [],
    };
    await putJson(env, userKey(email), user);
    await putJson(env, "userid:" + user.id, user);
    const headers = { "Set-Cookie": await makeCookie(env, user.id) };
    return new Response(JSON.stringify({ ok: true, redirect: role === "admin" ? "/manage" : "/account" }), { status: 200, headers: Object.assign({ "Content-Type": "application/json" }, headers) });
  }

  if (path === "/api/auth/login") {
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const user = await findUser(env, email);
    if (!user) return j({ error: "البريد أو كلمة السر غلط", en: "Wrong email or password" }, 401);
    const hash = await pbkdf2(password, user.salt);
    if (hash !== user.hash) return j({ error: "البريد أو كلمة السر غلط", en: "Wrong email or password" }, 401);
    return new Response(JSON.stringify({ ok: true, redirect: (user.role === "admin") ? "/manage" : "/account" }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Set-Cookie": await makeCookie(env, user.id) },
    });
  }

  if (path === "/api/auth/logout") {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Set-Cookie": "mrf_s=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0" },
    });
  }

  const user = await currentUser(request, env);

  if (path === "/api/me") {
    if (!user) return j({ error: "مش مسجل دخول", en: "Please log in first" }, 401);
    return j({
      user: publicUser(user), settings: {
        pricePerLesson: settings.pricePerLesson, currency: settings.currency,
        packages: settings.packages, lessonMinutes: settings.lessonMinutes, cancelHours: settings.cancelHours,
      },
      bookings: await bookingsOf(env, user),
    });
  }

  if (path === "/api/slots") {
    const slots = await listSlots(env, { openOnly: true });
    return j({ slots: slots.map((s) => ({ key: s.key, date: s.date, time: s.time })) });
  }

  if (path === "/api/book") {
    if (!user) return j({ error: "سجّل دخول الأول" }, 401);
    const key = String(body.slotKey || "");
    const slot = await getJson(env, "slot:" + key, null);
    if (!slot) return j({ error: "الموعد غير موجود", en: "That time is no longer available" }, 404);
    if (slot.status !== "open") return j({ error: "الموعد اتحجز بالفعل", en: "That time was just booked" }, 409);
    if ((user.credits || 0) < 1) return j({ error: "محتاج باقة الأول: اشترِ باقة عشان تحجز", en: "You need a package first: request a package, then book" }, 402);
    const id = randomId(6);
    const booking = {
      id: id, key: key, studentId: user.id, studentName: user.name, email: user.email,
      date: slot.date, time: slot.time, minutes: settings.lessonMinutes,
      price: settings.pricePerLesson, currency: settings.currency,
      status: "confirmed", createdAt: new Date().toISOString(),
    };
    await putJson(env, "booking:" + id, booking);
    slot.status = "booked"; slot.studentId = user.id; slot.studentName = user.name; slot.bookingId = id;
    await putJson(env, "slot:" + key, slot);
    user.credits = (user.credits || 0) - 1;
    user.bookings = (user.bookings || []).concat([id]);
    await putJson(env, userKey(user.email), user);
    await putJson(env, "userid:" + user.id, user);
    return j({ ok: true, bookingId: id });
  }

  if (path === "/api/cancel") {
    if (!user) return j({ error: "سجّل دخول الأول" }, 401);
    const booking = await getJson(env, "booking:" + String(body.bookingId || ""), null);
    if (!booking || booking.studentId !== user.id) return j({ error: "الحجز غير موجود", en: "Booking not found" }, 404);
    if (booking.status !== "confirmed") return j({ error: "الحجز مش مؤكد", en: "This booking is not confirmed" }, 409);
    const start = new Date(booking.date + "T" + booking.time + ":00+02:00").getTime();
    const hours = (start - Date.now()) / 3600000;
    const free = hours >= (settings.cancelHours || 0);
    booking.status = "cancelled";
    booking.cancelledAt = new Date().toISOString();
    booking.refunded = free;
    await putJson(env, "booking:" + booking.id, booking);
    const slot = await getJson(env, "slot:" + booking.key, null);
    if (slot) {
      slot.status = "open"; delete slot.studentId; delete slot.studentName; delete slot.bookingId;
      await putJson(env, "slot:" + booking.key, slot);
    }
    if (free) {
      user.credits = (user.credits || 0) + 1;
      await putJson(env, userKey(user.email), user);
      await putJson(env, "userid:" + user.id, user);
    }
    return j({
      ok: true, refunded: free,
      note: free ? "تم الإلغاء ورجع الرصيد." : "تم الإلغاء، والحصة بتتحسب لأن الإلغاء أقل من " + settings.cancelHours + " ساعة قبل الموعد.",
      noteEn: free ? "Cancelled and your lesson credit is back." : "Cancelled. The lesson is counted because it is within " + settings.cancelHours + " hours of the start.",
    });
  }

  if (path === "/api/pay/create") {
    if (!user) return j({ error: "سجّل دخول الأول" }, 401);
    if (!paypalConfigured(env)) return j({ error: "paypal_not_configured" }, 400);
    const lessons = parseInt(body.lessons, 10) || 0;
    if (!lessons || (settings.packages || []).indexOf(lessons) < 0) return j({ error: "الباقة غير متاحة" }, 400);
    const amount = (lessons * settings.pricePerLesson).toFixed(2);
    const order = await paypalCreateOrder(env, settings, {
      lessons: lessons, amount: amount, currency: settings.currency,
      uid: user.id, origin: url.origin,
    });
    if (order.error) return j({ error: order.error }, 502);
    return j({ approveUrl: order.approveUrl, orderId: order.id });
  }

  if (path === "/api/pay/return") {
    const orderId = url.searchParams.get("token");
    const lessons = parseInt(url.searchParams.get("lessons") || "0", 10);
    if (!orderId) return Response.redirect(url.origin + "/account?cancel=1", 302);
    const cap = await paypalCapture(env, settings, orderId);
    if (cap.error) return Response.redirect(url.origin + "/account?failed=1", 302);
    const unit = (cap.data.purchase_units || [])[0] || {};
    const custom = String((unit.payments && unit.payments.captures && unit.payments.captures[0] && unit.payments.captures[0].custom_id) || unit.custom_id || "");
    const parts = custom.split("|");
    const uid = parts[0];
    const count = parseInt(parts[1] || lessons, 10) || 0;
    const buyer = uid ? await getJson(env, "userid:" + uid, null) : null;
    if (buyer && count > 0) {
      buyer.credits = (buyer.credits || 0) + count;
      buyer.lastPackage = { lessons: count, paidAt: new Date().toISOString(), orderId: orderId };
      await putJson(env, userKey(buyer.email), buyer);
      await putJson(env, "userid:" + buyer.id, buyer);
      await putJson(env, "payment:" + orderId, { orderId: orderId, uid: uid, lessons: count, status: "captured" });
    }
    return Response.redirect(url.origin + "/account?paid=1", 302);
  }

  if (path === "/api/paypal/webhook") {
    // PayPal confirms the payment; credits are granted only here or in /api/pay/return.
    let event;
    try { event = await request.json(); } catch (e) { return j({ error: "bad json" }, 400); }
    const type = event && event.event_type;
    const resource = (event && event.resource) || {};
    const custom = String(resource.custom_id || (resource.purchase_units && resource.purchase_units[0] && resource.purchase_units[0].custom_id) || "");
    const parts = custom.split("|");
    if ((type === "PAYMENT.CAPTURE.COMPLETED" || type === "CHECKOUT.ORDER.APPROVED") && parts[0]) {
      const buyer = await getJson(env, "userid:" + parts[0], null);
      const count = parseInt(parts[1], 10) || 0;
      const seen = await getJson(env, "payment:" + (resource.id || ""), null);
      if (buyer && count > 0 && !seen) {
        buyer.credits = (buyer.credits || 0) + count;
        buyer.lastPackage = { lessons: count, paidAt: new Date().toISOString(), event: type };
        await putJson(env, userKey(buyer.email), buyer);
        await putJson(env, "userid:" + buyer.id, buyer);
        await putJson(env, "payment:" + (resource.id || randomId(6)), { type: type, uid: parts[0], lessons: count, status: "webhook" });
      }
    }
    return j({ ok: true });
  }

  /* admin (panel passcode) */
  if (path.indexOf("/api/admin/") === 0) {
    const pass = String(body.pass || "");
    const passOk = pass ? await checkPanelPass(env, pass) : false;
    const sessionAdmin = Boolean(user && user.role === "admin");
    const cookieOk = passOk || sessionAdmin ? true : await panelCookieOk(request, env);
    if (!passOk && !sessionAdmin && !cookieOk) return j({ error: "كلمة السر غلط", en: "Wrong password" }, 401);

    if (path === "/api/admin/data") {
      const pdfFiles = await listPdfs(env);
      const out = {
        ok: true, settings: settings,
        slots: await listSlots(env, {}),
        students: await listUsers(env),
        pdfs: pdfFiles,
        used: pdfFiles.reduce(function (a, f) { return a + (f.size || 0); }, 0),
        capacity: PDF_CAPACITY,
        maxFileMB: Math.round(PDF_MAX_UPLOAD / 1048576),
      };
      const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
      if (passOk) headers["Set-Cookie"] = await panelCookieHeader(env);
      return new Response(JSON.stringify(out), { status: 200, headers: headers });
    }

    if (path === "/api/admin/pdfs") {
      const files = await listPdfs(env);
      return j({ ok: true, files: files, used: files.reduce(function (a, f) { return a + (f.size || 0); }, 0), capacity: PDF_CAPACITY, maxFileMB: Math.round(PDF_MAX_UPLOAD / 1048576) });
    }

    if (path === "/api/admin/pdf") {
      const action = String(body.action || "");
      const id = String(body.id || "");
      const raw = id ? await env.CONTENT.get("pdf:" + id) : null;
      if (!raw) return j({ error: "مش موجود", en: "Not found" }, 404);
      const meta = JSON.parse(raw);
      if (action === "delete") {
        const n = meta.chunks || 1;
        for (let i = 0; i < n; i++) await env.CONTENT.delete("pdfc:" + id + ":" + i);
        await env.CONTENT.delete("pdfbin:" + id);
        await env.CONTENT.delete("pdf:" + id);
        return j({ ok: true });
      }
      if (action === "update") {
        if (typeof body.titleEn === "string") meta.titleEn = body.titleEn.trim();
        if (typeof body.titleAr === "string") meta.titleAr = body.titleAr.trim();
        if (typeof body.category === "string" && body.category) meta.category = body.category;
        await putPdfMeta(env, meta);
        return j({ ok: true, file: meta });
      }
      if (action === "move") {
        const all = await listPdfs(env);
        const same = all.filter(function (x) { return x.category === meta.category; });
        const idx = same.findIndex(function (x) { return x.id === id; });
        const to = body.dir === "up" ? idx - 1 : idx + 1;
        if (idx >= 0 && to >= 0 && to < same.length) {
          const a = same[idx], b = same[to];
          const ao = a.order || 0, bo = b.order || 0;
          a.order = bo; b.order = ao;
          if (a.order === b.order) a.order = bo - 0.5;
          await putPdfMeta(env, a);
          await putPdfMeta(env, b);
        }
        return j({ ok: true });
      }
      return j({ error: "unknown action" }, 400);
    }

    if (path === "/api/admin/settings") {
      const s = body.settings || {};
      const next = Object.assign({}, settings);
      if (s.pricePerLesson > 0) next.pricePerLesson = s.pricePerLesson;
      if (s.lessonMinutes >= 15) next.lessonMinutes = s.lessonMinutes;
      if (s.cancelHours >= 0) next.cancelHours = s.cancelHours;
      if (Array.isArray(s.packages) && s.packages.length) next.packages = s.packages.slice(0, 8);
      if (typeof s.whatsappNumber === "string") next.whatsappNumber = s.whatsappNumber.replace(/[^0-9]/g, "").slice(0, 20);
      if (typeof s.msgPackage === "string" && s.msgPackage.trim()) next.msgPackage = s.msgPackage.slice(0, 400);
      if (typeof s.msgSingle === "string" && s.msgSingle.trim()) next.msgSingle = s.msgSingle.slice(0, 400);
      if (typeof s.singleLessonEnabled === "boolean") next.singleLessonEnabled = s.singleLessonEnabled;
      if (typeof s.heroVideo === "string") {
        const m = s.heroVideo.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
        next.heroVideo = m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(s.heroVideo.trim()) ? s.heroVideo.trim() : "");
      }
      if (Array.isArray(s.certificates)) next.certificates = s.certificates.filter(Boolean).slice(0, 12);
      if (Array.isArray(s.categories)) {
        next.categories = s.categories.slice(0, 40).map(function (c) {
          const en = String(c.en || "").trim().slice(0, 60);
          const ar = String(c.ar || "").trim().slice(0, 60);
          const slug = String(c.slug || en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")).slice(0, 40);
          const kw = Array.isArray(c.kw) ? c.kw.filter(Boolean).slice(0, 12) : [];
          const series = Array.isArray(c.series) ? c.series.filter(Boolean).slice(0, 8) : [];
          return en ? { slug: slug, en: en, ar: ar || en, kw: kw, series: series } : null;
        }).filter(Boolean);
      }
      if (s.arabicTitles && typeof s.arabicTitles === "object" && !Array.isArray(s.arabicTitles)) {
        const clean = {};
        Object.keys(s.arabicTitles).forEach(function (k) {
          if (!/^[A-Za-z0-9_-]{11}$/.test(k)) return;
          const v = String(s.arabicTitles[k] || "").trim().slice(0, 160);
          if (v) clean[k] = v;
        });
        next.arabicTitles = clean;
      }
      if (typeof s.featuredVideo === "string") {
        const raw = s.featuredVideo.trim();
        const m = raw.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([A-Za-z0-9_-]{11})/);
        next.featuredVideo = m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(raw) ? raw : "");
      }
      await putJson(env, "settings", next);
      await env.CONTENT.delete("yt:feed");
      return j({ ok: true, settings: next });
    }

    if (path === "/api/admin/slots") {
      if (body.action === "open") {
        const date = String(body.date || "");
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return j({ error: "تاريخ غير صحيح" }, 400);
        let opened = 0;
        for (const t of body.times || []) {
          const time = String(t).trim();
          if (!/^\d{2}:\d{2}$/.test(time)) continue;
          const key = date + "T" + time;
          const existing = await getJson(env, "slot:" + key, null);
          if (existing) continue;
          await putJson(env, "slot:" + key, { key: key, date: date, time: time, status: "open", createdAt: new Date().toISOString() });
          opened++;
        }
        return j({ ok: true, opened: opened });
      }
      if (body.action === "remove") {
        const key = String(body.key || "");
        const slot = await getJson(env, "slot:" + key, null);
        if (!slot) return j({ error: "غير موجود" }, 404);
        if (slot.status === "booked") return j({ error: "الموعد محجوز، لازم يلغي الطالب الأول" }, 409);
        await env.CONTENT.delete("slot:" + key);
        return j({ ok: true });
      }
      return j({ error: "action غير معروف" }, 400);
    }

    if (path === "/api/admin/students") {
      if (body.action === "credit") {
        const email = String(body.email || "").trim().toLowerCase();
        const n = parseInt(body.lessons, 10) || 0;
        const u = await findUser(env, email);
        if (!u) return j({ error: "الطالب غير موجود" }, 404);
        u.credits = (u.credits || 0) + n;
        await putJson(env, userKey(email), u);
        await putJson(env, "userid:" + u.id, u);
        return j({ ok: true, credits: u.credits });
      }
      if (body.action === "promote") {
        const email = String(body.email || "").trim().toLowerCase();
        const u = await findUser(env, email);
        if (!u) return j({ error: "الطالب غير موجود", en: "Student not found" }, 404);
        u.role = "admin";
        await putJson(env, userKey(email), u);
        await putJson(env, "userid:" + u.id, u);
        return j({ ok: true, role: "admin" });
      }
      if (body.action === "delete") {
        const email = String(body.email || "").trim().toLowerCase();
        const u = await findUser(env, email);
        if (!u) return j({ error: "الطالب غير موجود" }, 404);
        for (const id of u.bookings || []) {
          const b = await getJson(env, "booking:" + id, null);
          if (!b) continue;
          await env.CONTENT.delete("booking:" + id);
          const sl = await getJson(env, "slot:" + b.key, null);
          if (sl && sl.bookingId === id) {
            sl.status = "open"; delete sl.studentId; delete sl.studentName; delete sl.bookingId;
            await putJson(env, "slot:" + sl.key, sl);
          }
        }
        await env.CONTENT.delete(userKey(email));
        await env.CONTENT.delete("userid:" + u.id);
        return j({ ok: true });
      }
      return j({ error: "action غير معروف" }, 400);
    }

    return j({ error: "not found" }, 404);
  }

  return j({ error: "not found" }, 404);
}

/* panel passcode check: same SHA-256 hash as the content panel */
async function checkPanelPass(env, pass) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(pass)));
  const hex = toHex(buf);
  const expected = env.PANEL_PASS_HASH || "73f4d2a1bee636f8f5e90cf1613c35601b0fb66e12966f136ac67301bfd7929d";
  if (hex.length !== expected.length) return false;
  let out = 0;
  for (let i = 0; i < hex.length; i++) out |= hex.charCodeAt(i) ^ expected.charCodeAt(i);
  return out === 0;
}

export { accountPage, bookingPage, authPages, managePage as managePageFn, currentUser as sessionUser, getSettings as bookingSettings };
