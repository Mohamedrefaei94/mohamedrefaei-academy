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
  certificates: [],
  msgPackage: "Assalamu alaikum wa rahmatullahi wa barakatuh. I would like to book the {n}-lesson package (${amount}).",
  msgSingle: "Assalamu alaikum wa rahmatullahi wa barakatuh. I would like to book one single lesson (${amount}).",
};

const CSS = `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Arial,sans-serif;background:${C.cream};color:#26342e;line-height:1.7}
header{background:${C.dark};color:#fff;padding:16px 6%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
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

function page({ title, body, user }) {
  const nav = user
    ? `<nav><a href="/account">حسابي</a><a href="/articles">المقالات</a><a href="/">الرئيسية</a><a href="#" id="logout">خروج</a></nav>`
    : `<nav><a href="/login">دخول</a><a href="/signup">حساب جديد</a><a href="/articles">المقالات</a><a href="/">الرئيسية</a></nav>`;
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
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
<a class="logo" href="/"><img src="/assets/logo-mark.svg" alt="" width="512" height="512"><span>MOHAMED REFAEI</span></a>
${nav}
</header>
<main class="wrap">
${body}
</main>
<footer>© 2026 Mohamed Refaei · الأكاديمية</footer>
<script>
var lo=document.getElementById('logout');
if(lo){lo.addEventListener('click',function(e){e.preventDefault();fetch('/api/auth/logout',{method:'POST'}).then(function(){location.href='/login';});});}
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
    createdAt: u.createdAt, bookings: u.bookings || [], lastPackage: u.lastPackage || null,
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
      title: "حساب جديد",
      body: `<h1>افتح حساب طالب</h1>
<p class="lead">التسجيل مجاني، وبمجرد ما تعمل حساب تبقى طالب في الأكاديمية.</p>
<div class="card">
<label for="name">الاسم</label><input id="name" type="text" autocomplete="name">
<label for="email">البريد الإلكتروني</label><input id="email" type="email" autocomplete="email">
<label for="password">كلمة السر</label><input id="password" type="password" autocomplete="new-password">
<button id="go" style="margin-top:16px">إنشاء الحساب</button>
<div id="msg" class="msg"></div>
</div>
<p class="muted">عندك حساب؟ <a href="/login">دخول</a></p>
<script>
var $=function(i){return document.getElementById(i)};
function show(t,ok){var m=$('msg');m.textContent=t;m.className='msg '+(ok?'ok':'err');}
$('go').addEventListener('click',function(){
  var b=this;b.disabled=true;
  fetch('/api/auth/signup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:$('name').value,email:$('email').value,password:$('password').value})})
   .then(function(r){return r.json()}).then(function(d){b.disabled=false;if(d.ok){location.href='/account';}else{show(d.error||'حصل خطأ',false);}})
   .catch(function(){b.disabled=false;show('مشكلة في الاتصال',false);});
});
</script>`,
    }),
    login: page({
      title: "دخول",
      body: `<h1>تسجيل الدخول</h1>
<p class="lead">ادخل على حسابك عشان تحجز مواعيدك.</p>
<div class="card">
<label for="email">البريد الإلكتروني</label><input id="email" type="email" autocomplete="email">
<label for="password">كلمة السر</label><input id="password" type="password" autocomplete="current-password">
<button id="go" style="margin-top:16px">دخول</button>
<div id="msg" class="msg"></div>
</div>
<p class="muted">معندكش حساب؟ <a href="/signup">افتح حساب جديد</a></p>
<script>
var $=function(i){return document.getElementById(i)};
function show(t,ok){var m=$('msg');m.textContent=t;m.className='msg '+(ok?'ok':'err');}
$('go').addEventListener('click',function(){
  var b=this;b.disabled=true;
  fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:$('email').value,password:$('password').value})})
   .then(function(r){return r.json()}).then(function(d){b.disabled=false;if(d.ok){location.href='/account';}else{show(d.error||'حصل خطأ',false);}})
   .catch(function(){b.disabled=false;show('مشكلة في الاتصال',false);});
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
    return `<div class="pkg"><div class="n">${n}</div><div class="p">حصة شهريًا</div><div class="p">${money(n * price, settings.currency)}</div><a class="btn" href="${esc(waLink(settings, msg))}" target="_blank" rel="noopener">اطلب الباقة</a></div>`;
  }).join("");
  const singleMsg = String(settings.msgSingle || "").replace(/\{amount\}/g, price);
  const single = settings.singleLessonEnabled === false ? "" :
    `<div class="pkg"><div class="n">1</div><div class="p">درس واحد</div><div class="p">${money(price, settings.currency)}</div><a class="btn" href="${esc(waLink(settings, singleMsg))}" target="_blank" rel="noopener">اطلب درس</a></div>`;
  return page({
    title: "حسابي",
    user,
    body: `<h1>أهلاً ${esc(user.name)}</h1>
<p class="lead">رصيدك: <b>${user.credits || 0}</b> حصة · مدة الحصة ${settings.lessonMinutes} دقيقة</p>
<div id="msg" class="msg"></div>

<h2>الباقات</h2>
<p class="muted">سعر الحصة ${money(settings.pricePerLesson, settings.currency)} · الباقات بتتجدد شهريًا. اختار الباقة وهتفتح واتساب برسالة جاهزة للشيخ، وبعد ما يأكد الدفع يفعّل رصيدك ويظهر هنا.</p>
<div class="grid" id="pkgs">${single}${packages}</div>

<h2>المواعيد المتاحة</h2>
<div id="slots"><p class="muted">جارٍ التحميل…</p></div>

<h2>حجوزاتي</h2>
<div id="bookings"><p class="muted">جارٍ التحميل…</p></div>
<script>
var $=function(i){return document.getElementById(i)};
function show(t,ok){var m=$('msg');m.textContent=t;m.className='msg '+(ok?'ok':'err');}
function loadSlots(){
  fetch('/api/slots').then(function(r){return r.json()}).then(function(d){
    var box=$('slots');
    if(!d.slots||!d.slots.length){box.innerHTML='<div class="empty">مفيش مواعيد متاحة حاليًا. افتح الباقات وانتظر الشيخ يفتح مواعيد جديدة.</div>';return;}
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
            if(d.ok){location.href='/booking/'+d.bookingId;}else{b.disabled=false;show(d.error||'تعذر الحجز',false);}
          });
      });
    });
  });
}
function loadBookings(){
  fetch('/api/me').then(function(r){return r.json()}).then(function(d){
    var box=$('bookings');
    if(!d.bookings||!d.bookings.length){box.innerHTML='<div class="empty">مفيش حجوزات لسه.</div>';return;}
    box.innerHTML=d.bookings.map(function(b){
      var st=b.status==='confirmed'?'مؤكد':(b.status==='cancelled'?'ملغي':'بانتظار الدفع');
      return '<div class="row"><span><b>'+b.date+' · '+b.time+'</b><br><span class="muted">'+b.minutes+' دقيقة · '+st+'</span></span>'+
        (b.status==='confirmed'?'<button class="ghost" data-cancel="'+b.id+'">إلغاء</button>':'')+'</div>';
    }).join('');
    box.querySelectorAll('[data-cancel]').forEach(function(b){
      b.addEventListener('click',function(){
        if(!confirm('تأكيد الإلغاء؟'))return;
        fetch('/api/cancel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bookingId:b.dataset.cancel})})
          .then(function(r){return r.json()}).then(function(d){show(d.ok?d.note:(d.error||'تعذر الإلغاء'),d.ok);loadBookings();});
      });
    });
  });
}
loadSlots();loadBookings();
</script>`,
  });
}

function bookingPage(user, booking) {
  const cancelled = booking.status === "cancelled";
  return page({
    title: "تأكيد الحجز",
    user,
    body: `<h1>${cancelled ? "الحجز ملغي" : "تم تأكيد حجزك"}</h1>
<p class="lead">${cancelled ? "الحجز ده اتلغى." : "الموعد محفوظ باسمك."}</p>
<div class="card">
<div class="row"><span>التاريخ</span><b>${esc(booking.date)}</b></div>
<div class="row"><span>الوقت</span><b>${esc(booking.time)}</b></div>
<div class="row"><span>المدة</span><b>${booking.minutes} دقيقة</b></div>
<div class="row"><span>الحالة</span><b>${cancelled ? "ملغي" : "مؤكد"}</b></div>
</div>
<p class="muted">رقم الحجز: ${esc(booking.id)}</p>
<p><a class="btn" href="/account">رجوع لحسابي</a></p>`,
  });
}

export function managePage() {
  return page({
    title: "المواعيد والإعدادات",
    body: `<h1>المواعيد والإعدادات</h1>
<p class="lead">افتح المواعيد اللي الطلاب يحجزوا فيها، وظبط السعر والمدة وسياسة الإلغاء.</p>
<div class="card">
<label for="pass">كلمة سر اللوحة</label><input id="pass" type="password" autocomplete="current-password">
<button id="load" style="margin-top:14px">تحميل</button>
<div id="msg" class="msg"></div>
</div>

<div id="panel" style="display:none">
<h2>فتح مواعيد</h2>
<div class="card">
<label for="date">التاريخ</label><input id="date" type="date">
<label for="times">المواعيد (سطر لكل موعد، مثال 16:00)</label><textarea id="times" placeholder="16:00&#10;17:00&#10;18:30"></textarea>
<button id="open" style="margin-top:12px">افتح المواعيد</button>
</div>

<h2>المواعيد</h2>
<div id="slots" class="card"><p class="muted">—</p></div>

<h2>الإعدادات</h2>
<div class="card">
<label for="price">سعر الحصة (دولار)</label><input id="price" type="number" min="1" step="1">
<label for="minutes">مدة الحصة (دقيقة)</label><input id="minutes" type="number" min="15" step="5">
<label for="cancelHours">سياسة الإلغاء: عدد الساعات قبل الموعد</label><input id="cancelHours" type="number" min="0" step="1">
<label for="packages">الباقات (أرقام مفصولة بفاصلة)</label><input id="packages" type="text">
<label for="whatsapp">رقم واتساب (بكود الدولة بدون +)</label><input id="whatsapp" type="text" inputmode="tel">
<label for="msgPackage">رسالة الباقة (استخدم {n} و{amount})</label><textarea id="msgPackage" style="min-height:80px"></textarea>
<label for="msgSingle">رسالة الدرس الواحد (استخدم {amount})</label><textarea id="msgSingle" style="min-height:80px"></textarea>
<label for="heroVideo">لينك الفيديو التعريفي (يوتيوب — سيبه فاضي لو مفيش)</label><input id="heroVideo" type="text" placeholder="https://www.youtube.com/watch?v=...">
<label for="certs">صور الشهادات (لينك صورة في كل سطر)</label><textarea id="certs" style="min-height:80px"></textarea>
<label for="featuredVideo">لينك الفيديو المميز (يوتيوب أو شورت — لو فاضي يظهر الأكثر مشاهدة تلقائيًا)</label><input id="featuredVideo" type="text" placeholder="https://youtu.be/... او https://www.youtube.com/shorts/...">
<h2 style="margin-top:26px">عناوين عربية للفيديوهات</h2>
<p class="muted">العنوان العربي بيظهر في النسخة العربية بدل عنوان يوتيوب. سيب الخانة فاضية لو مش عايز تغيير.</p>
<div class="card" id="arTitles"><p class="muted">اضغط تحميل الأول.</p></div>
<button id="saveAr" style="margin-top:12px">حفظ العناوين العربية</button>
<button id="save" style="margin-top:12px">حفظ الإعدادات</button>
</div>

<h2>الطلاب</h2>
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
    var badge=x.status==='booked'?('محجوز · '+(x.studentName||'')):'متاح';
    return '<div class="row"><span><b>'+x.date+' · '+x.time+'</b> <span class="muted">'+badge+'</span></span>'+
      (x.status==='open'?'<button class="danger" data-remove="'+x.key+'">حذف</button>':'')+'</div>';
  }).join(''):'<div class="empty">مفيش مواعيد مفتوحة.</div>';
  $('slots').querySelectorAll('[data-remove]').forEach(function(b){
    b.addEventListener('click',function(){api('/api/admin/slots',{action:'remove',key:b.dataset.remove}).then(function(r){if(r.ok)load();});});
  });
  $('students').innerHTML=(d.students&&d.students.length)?d.students.map(function(u){
    return '<div class="row"><span><b>'+u.name+'</b><br><span class="muted">'+u.email+' · رصيد '+u.credits+'</span></span>'+
      '<span><button data-credit="'+u.email+'" data-n="4">+4</button> <button data-credit="'+u.email+'" data-n="8">+8</button></span></div>';
  }).join(''):'<div class="empty">مفيش طلاب مسجلين لسه.</div>';
  $('students').querySelectorAll('[data-credit]').forEach(function(b){
    b.addEventListener('click',function(){api('/api/admin/students',{action:'credit',email:b.dataset.credit,lessons:parseInt(b.dataset.n,10)}).then(function(r){if(r.ok)load();});});
  });
  $('panel').style.display='block';
}
function loadArTitles(){
  fetch('/api/videos-feed').then(function(r){return r.json()}).then(function(f){
    var seen={},list=[];
    [f.featured,f.latest].concat(f.top||[]).forEach(function(v){if(v&&v.id&&!seen[v.id]){seen[v.id]=1;list.push(v);}});
    var box=$('arTitles');
    if(!list.length){box.innerHTML='<div class="empty">مفيش فيديوهات متاحة دلوقتي.</div>';return;}
    box.innerHTML=list.map(function(v){
      var cur=(window.__arTitles&&window.__arTitles[v.id])||v.titleAr||'';
      return '<label style="font-size:13px;color:#7b8880">'+(v.title||v.id)+'</label>'+
        '<input data-ar-id="'+v.id+'" type="text" value="'+String(cur).replace(/"/g,'&quot;')+'" placeholder="العنوان بالعربي">';
    }).join('');
  });
}
function load(){api('/api/admin/data').then(function(d){if(d.ok){window.__arTitles=d.settings.arabicTitles||{};render(d);loadArTitles();}else show(d.error||'كلمة السر غلط',false);});}
$('saveAr').addEventListener('click',function(){
  var obj={};
  document.querySelectorAll('#arTitles input[data-ar-id]').forEach(function(i){
    var v=i.value.trim();if(v)obj[i.getAttribute('data-ar-id')]=v;
  });
  api('/api/admin/settings',{settings:{arabicTitles:obj}}).then(function(d){show(d.ok?'تم حفظ العناوين':'خطأ: '+(d.error||''),d.ok);load();});
});
$('load').addEventListener('click',function(){pass=$('pass').value;load();});
$('open').addEventListener('click',function(){
  var times=$('times').value.split(/[\\n,]+/).map(function(t){return t.trim();}).filter(Boolean);
  if(!$('date').value||!times.length){show('اكتب التاريخ والمواعيد',false);return;}
  api('/api/admin/slots',{action:'open',date:$('date').value,times:times}).then(function(d){show(d.ok?'تم فتح '+d.opened+' موعد':'خطأ: '+(d.error||''),d.ok);load();});
});
$('save').addEventListener('click',function(){
  api('/api/admin/settings',{settings:{pricePerLesson:parseInt($('price').value,10)||15,lessonMinutes:parseInt($('minutes').value,10)||45,cancelHours:parseInt($('cancelHours').value,10)||0,packages:$('packages').value.split(',').map(function(x){return parseInt(x,10);}).filter(function(x){return x>0;}),whatsappNumber:$('whatsapp').value.replace(/[^0-9]/g,''),msgPackage:$('msgPackage').value,msgSingle:$('msgSingle').value,heroVideo:$('heroVideo').value.trim(),featuredVideo:$('featuredVideo').value.trim(),certificates:$('certs').value.split(/\\n+/).map(function(x){return x.trim();}).filter(Boolean)}})
    .then(function(d){show(d.ok?'تم حفظ الإعدادات':'خطأ: '+(d.error||''),d.ok);load();});
});
</script>`,
  });
}

/* ---------- api ---------- */

function j(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function handleBookingApi(request, env, path) {
  const url = new URL(request.url);
  const settings = await getSettings(env);
  let body = {};
  if (request.method === "POST") {
    try { body = await request.json(); } catch (e) { body = {}; }
  }

  if (path === "/api/auth/signup") {
    const name = String(body.name || "").trim().slice(0, 80);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (name.length < 2) return j({ error: "اكتب اسمك" }, 400);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return j({ error: "البريد غير صحيح" }, 400);
    if (password.length < 6) return j({ error: "كلمة السر ٦ حروف على الأقل" }, 400);
    if (await findUser(env, email)) return j({ error: "فيه حساب بالبريد ده بالفعل" }, 409);
    const salt = randomId(8);
    const user = {
      id: randomId(8), name: name, email: email, salt: salt,
      hash: await pbkdf2(password, salt), createdAt: new Date().toISOString(),
      credits: 0, bookings: [],
    };
    await putJson(env, userKey(email), user);
    await putJson(env, "userid:" + user.id, user);
    const headers = { "Set-Cookie": await makeCookie(env, user.id) };
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: Object.assign({ "Content-Type": "application/json" }, headers) });
  }

  if (path === "/api/auth/login") {
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const user = await findUser(env, email);
    if (!user) return j({ error: "البريد أو كلمة السر غلط" }, 401);
    const hash = await pbkdf2(password, user.salt);
    if (hash !== user.hash) return j({ error: "البريد أو كلمة السر غلط" }, 401);
    return new Response(JSON.stringify({ ok: true }), {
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
    if (!user) return j({ error: "مش مسجل دخول" }, 401);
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
    if (!slot) return j({ error: "الموعد غير موجود" }, 404);
    if (slot.status !== "open") return j({ error: "الموعد اتحجز بالفعل" }, 409);
    if ((user.credits || 0) < 1) return j({ error: "محتاج باقة الأول: اشترِ باقة عشان تحجز" }, 402);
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
    if (!booking || booking.studentId !== user.id) return j({ error: "الحجز غير موجود" }, 404);
    if (booking.status !== "confirmed") return j({ error: "الحجز مش مؤكد" }, 409);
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
    const ok = pass ? await checkPanelPass(env, pass) : false;
    if (!ok) return j({ error: "كلمة السر غلط" }, 401);

    if (path === "/api/admin/data") {
      return j({
        ok: true, settings: settings,
        slots: await listSlots(env, {}),
        students: await listUsers(env),
      });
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
