// Mohamed Refaei site worker: /admin, /articles, /videos, /api/*
import { handleBookingApi, accountPage, bookingPage, authPages, managePage, sessionUser, bookingSettings } from "./booking.js";
// Generated file - edit template.js in the build folder and rebuild.

const PASS_HASH = "73f4d2a1bee636f8f5e90cf1613c35601b0fb66e12966f136ac67301bfd7929d";
const SITE_CSS = `*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Arial,sans-serif;background:#faf8f1;color:#26342e;line-height:1.7}
.brand-row{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
.head-soc{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
header{background:#092b24;color:white;padding:20px 6%;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:15px}
.logo{display:flex;align-items:center;gap:12px;color:#d6ad58;font-size:22px;font-weight:bold;text-decoration:none;line-height:1}
.logo-text{display:flex;flex-direction:column;align-items:flex-start;line-height:1.02;gap:2px}
.logo-text .lg-academy{font-size:.80em;letter-spacing:.16em;font-weight:800;text-transform:uppercase}
.logo-text .lg-name{font-family:"Great Vibes","Segoe Script","Brush Script MT",cursive;font-size:1.12em;font-weight:400;letter-spacing:0;color:#d6ad58;direction:ltr;margin-top:-2px}
@media(max-width:650px){
  .logo{gap:8px;font-size:15px}
  .logo-text{gap:1px}
  .logo-text .lg-academy{font-size:11px;letter-spacing:.09em;white-space:nowrap}
  .logo-text .lg-name{font-size:15px;white-space:nowrap;margin-top:0}
  .logo-mark{height:38px;width:38px;flex:0 0 38px}
}

nav{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
nav a{color:white;text-decoration:none}
button{background:#d6ad58;border:0;padding:10px 16px;border-radius:5px;cursor:pointer}
.hero{background:linear-gradient(120deg,#092b24,#185443);color:white;text-align:center;padding:90px 6%}
.hero h1{font-size:clamp(34px,6vw,56px);line-height:1.2;margin:20px 0}
.hero p{max-width:700px;margin:0 auto 25px;font-size:18px;color:#e3eee8}
.small-title{color:#d6ad58;letter-spacing:3px}
.buttons{display:flex;justify-content:center;align-items:center;gap:14px;flex-wrap:wrap;margin-top:25px}
.btn{display:inline-block;padding:14px 23px;border-radius:6px;text-decoration:none;font-weight:bold}
.gold{background:#d6ad58;color:#092b24}
.whatsapp{background:#20c56b;color:white;font-size:17px}
.outline{border:1px solid #d6ad58;color:#d6ad58}
section{padding:70px 7%}
.section-title{text-align:center;margin-bottom:35px}
.section-title h2{font-size:32px;color:#103d32;margin-bottom:10px}
.about{max-width:850px;text-align:center;margin:auto;font-size:17px}
.academy{background:#f0eee5}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:22px}
.card{background:white;padding:28px 22px;border-radius:10px;border-bottom:4px solid #d6ad58;text-align:center;box-shadow:0 5px 20px #0000000d}
.card .symbol{font-size:35px}
.card h3{color:#103d32;margin:10px 0}
.cta{background:#103d32;color:white;text-align:center}
.cta h2{color:#d6ad58;font-size:32px;margin-bottom:15px}
footer{background:#092b24;color:white;text-align:center;padding:25px}
header{position:sticky;top:0;z-index:900;background:#092b24;box-shadow:0 6px 20px #0000002e}
html{scroll-padding-top:150px}
@media(max-width:900px){html{scroll-padding-top:210px}}
.floating-whatsapp{position:fixed;bottom:20px;right:18px;z-index:99999;background:#20c56b;color:white;padding:15px 20px;border-radius:50px;text-decoration:none;font-weight:bold;box-shadow:0 4px 15px #0005}
[dir=rtl] body{text-align:right}
[dir=rtl] .floating-whatsapp{right:auto;left:18px}
@media(max-width:650px){header{justify-content:center}nav{justify-content:center}.hero{padding:65px 6%}section{padding:50px 6%}}

.reviews-teaser{background:#f0eee5;padding:26px 7%}
.teaser-inner{display:flex;justify-content:center;align-items:center;gap:18px;flex-wrap:wrap;text-align:center}
.teaser-text{font-size:19px;color:#103d32;margin:0}
.stars{color:#d6ad58;font-weight:bold}
.hero-photo{width:134px;height:134px;border-radius:50%;object-fit:cover;border:3px solid #d6ad58;box-shadow:0 8px 24px #0006;margin:0 auto 20px;display:block;background:#fff}
.hero-seal{width:232px;height:232px;display:block;margin:0 auto 18px}
@media(max-width:650px){.hero-seal{width:172px;height:172px}}
.hero-proof{color:#d6ad58;font-size:15px;margin:0 0 18px}
@media(max-width:650px){.hero-photo{width:110px;height:110px}}

.socials{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.soc{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9px;background:#ffffff14;color:#d6ad58;transition:background .2s,color .2s,transform .2s}
.soc:hover{background:#d6ad58;color:#092b24;transform:translateY(-1px)}
.soc svg{width:21px;height:21px;display:block;fill:currentColor}



footer .socials{justify-content:center;margin:16px auto 12px}

.card{border-radius:14px;box-shadow:0 6px 22px #00000012}
.btn,button{border-radius:10px}
.search{border-radius:12px}
section{padding:clamp(44px,6vw,72px) 7%}
.section-title h2{font-size:clamp(26px,3.4vw,34px);line-height:1.3}
.vcard{border-radius:14px;box-shadow:0 6px 22px #00000012}
.search{width:100%;max-width:460px;display:block;margin:0 auto 14px;padding:13px 15px;border:1px solid #d8d4c6;border-radius:10px;font-family:Arial,sans-serif;font-size:17px;background:#fff;color:#26342e}
.chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:0 auto 24px;max-width:900px}
.chip{background:#fff;border:1px solid #d6ad58;color:#103d32;border-radius:20px;padding:7px 14px;font-size:15px;cursor:pointer}
.chip.on{background:#d6ad58;color:#092b24}

/* readable type */
body{font-size:19px;line-height:1.8}
nav a{font-size:18px}
.section-title h2{font-size:34px}
footer{font-size:15px}
@media(max-width:650px){body{font-size:18px}nav a{font-size:17px}.section-title h2{font-size:28px}}
@media(max-width:980px){header .socials{display:none}}



.logo:hover{color:#faf8f1}
.logo-mark{height:56px;width:56px;display:block;flex:0 0 56px}
footer .brand-seal{height:116px;width:116px;display:block;margin:0 auto 14px}
@media(max-width:650px){footer{padding-bottom:96px}.logo-mark{height:46px;width:46px;flex:0 0 46px}.logo{font-size:19px;gap:9px}footer .brand-seal{height:112px;width:112px}}
/* polish layer: one spacing + alignment system */
section{padding:76px 7%}
.section-title{margin-bottom:34px}
.section-title h2{line-height:1.25;margin:0 0 12px}
.section-title p{margin:0 auto;max-width:62ch;color:#5b6b63}
.cards,.card-grid,.pkgs,.top-row{gap:26px;align-items:stretch}
.card,.pkg-card,.trow-card{height:100%}
.card{display:flex;flex-direction:column;justify-content:flex-start;padding:26px 22px}
.card h3{margin:8px 0 6px}
.buttons{gap:16px;margin-top:28px}
header{padding:16px 6%}
nav{gap:18px}
footer{padding:36px 6% 34px}
footer p{margin:6px auto}
footer .socials{margin:18px auto 14px}
.foot-mail a{color:#d6ad58;text-decoration:none;font-weight:bold}
.foot-mail a:hover{text-decoration:underline}
.foot-mailbtn{display:inline-block;margin:4px auto 14px;padding:13px 26px;border-radius:10px;background:#faf8f1;color:#092b24;border:2px solid #d6ad58;text-decoration:none;font-weight:bold;font-size:16px}
.foot-mailbtn:hover{background:#d6ad58;color:#092b24;text-decoration:none}
.btn.btn-mail{background:#faf8f1;color:#092b24;border:2px solid #d6ad58}
.btn.btn-mail:hover{background:#d6ad58;color:#092b24}
@media(max-width:650px){.buttons{flex-direction:column;align-items:stretch}.buttons .btn{width:100%;text-align:center;padding:16px 20px}}
img{max-width:100%}
@media(max-width:900px){section{padding:60px 6%}}
@media(max-width:650px){section{padding:52px 6%}.cards,.card-grid,.pkgs,.top-row{gap:16px}.section-title{margin-bottom:26px}.hero{padding:58px 6%}}
@media(max-width:650px){footer{padding-bottom:118px}.foot-mail{margin-top:10px}}
`;
const HEADER = `<header>
<div class="brand-row">
<a class="logo" href="/#home" aria-label="ELREFAEI ACADEMY - home"><img class="logo-mark" src="/assets/logo-mark.webp" alt="" width="512" height="512"><span class="logo-text"><span class="lg-academy">ELREFAEI ACADEMY</span><span class="lg-name">Imam Mohamed Refaei</span></span></a>
<div class="socials head-soc" aria-label="ELREFAEI ACADEMY on other platforms"><a class="soc acc-soc" href="account" aria-label="My account" title="My account"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z"/></svg></a><a class="soc" href="https://wa.me/201111941145" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a><a class="soc soc-mail" href="mailto:contact@mohamedrefaei.com" aria-label="Email" title="contact@mohamedrefaei.com"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Zm2.3-.5L12 9.9 18.7 5H5.3ZM19 7.1l-6.4 4.7a1 1 0 0 1-1.2 0L5 7.1v11.4c0 .28.22.5.5.5h13c.28 0 .5-.22.5-.5V7.1Z"/></svg></a><a class="soc soc-board" href="/board" aria-label="السبورة التفاعلية" title="السبورة التفاعلية"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M5.2 2h13.6A2.6 2.6 0 0 1 21.4 4.6v8.3a2.6 2.6 0 0 1-2.6 2.6h-4v1.1h2.9v1.9h-2.3L12 22l-3.4-3.5H6.3v-1.9h2.9v-1.1h-4A2.6 2.6 0 0 1 2.6 12.9V4.6A2.6 2.6 0 0 1 5.2 2Zm0 2.1a.5.5 0 0 0-.5.5v8.3c0 .28.22.5.5.5h13.6a.5.5 0 0 0 .5-.5V4.6a.5.5 0 0 0-.5-.5H5.2Z"/><path d="M6.4 5.9h6v1.7h-6zM6.4 9.2h8.8v1.7H6.4z"/></svg></a><a class="soc" href="https://www.youtube.com/channel/UCci3gM1QxKK3iSbJjwLoOfQ" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a><a class="soc" href="https://www.instagram.com/imammohamedrefaei/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg></a><a class="soc" href="https://www.tiktok.com/@imam.mohamed.refa" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></a><a class="soc" href="https://x.com/mohamedrefaei94" target="_blank" rel="noopener" aria-label="X" title="X"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg></a></div>
</div>
<nav>
<a href="/#home" data-en="Home" data-ar="الرئيسية">Home</a>
<a href="/#about" data-en="About" data-ar="من أنا">About</a>
<a href="/#academy" data-en="Academy" data-ar="الأكاديمية">Academy</a>
<a href="/#library" data-en="Library" data-ar="المكتبة">Library</a>
<a href="/board" data-en="Board" data-ar="السبورة">Board</a>
<a href="/reviews" data-en="Reviews" data-ar="التقييمات">Reviews</a>
<a href="/credentials" data-en="Credentials" data-ar="الإجازات">Credentials</a>
<a href="/faq" data-en="FAQ" data-ar="أسئلة شائعة">FAQ</a>
<a href="/account" data-en="My account" data-ar="حسابي">My account</a>
<a href="/#contact" data-en="Contact" data-ar="تواصل معنا">Contact</a>
<button id="langBtn" type="button">العربية</button>
</nav>
</header>`;
const FOOTER = `<footer>
<img class="brand-seal" src="/assets/logo-seal.webp" alt="Imam Mohamed Refaei" width="512" height="512">
<div class="socials" aria-label="Mohamed Refaei on other platforms"><a class="soc" href="https://wa.me/201111941145" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a><a class="soc soc-mail" href="mailto:contact@mohamedrefaei.com" aria-label="Email" title="contact@mohamedrefaei.com"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Zm2.3-.5L12 9.9 18.7 5H5.3ZM19 7.1l-6.4 4.7a1 1 0 0 1-1.2 0L5 7.1v11.4c0 .28.22.5.5.5h13c.28 0 .5-.22.5-.5V7.1Z"/></svg></a><a class="soc" href="https://www.youtube.com/channel/UCci3gM1QxKK3iSbJjwLoOfQ" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a><a class="soc" href="https://www.instagram.com/imammohamedrefaei/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg></a><a class="soc" href="https://www.tiktok.com/@imam.mohamed.refa" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></a><a class="soc" href="https://x.com/mohamedrefaei94" target="_blank" rel="noopener" aria-label="X" title="X"><svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg></a></div>
<a class="foot-mailbtn" href="mailto:contact@mohamedrefaei.com"><span data-en="Email – Contact the Sheikh" data-ar="إيميل – تواصل مع الشيخ">Email – Contact the Sheikh</span></a>
<p class="nl-foot"><span data-en="Get new lessons by email." data-ar="خد الدروس الجديدة على إيميلك.">Get new lessons by email.</span> <a href="#" id="nlOpen" style="color:#d6ad58;font-weight:bold;text-decoration:none" data-en="Subscribe" data-ar="اشترك">Subscribe</a></p>
<p>© 2026 ELREFAEI ACADEMY. All Rights Reserved.</p>
<p>Imam Mohamed Refaei · Islamic Knowledge &amp; Education</p>
<p class="foot-mail"><a href="mailto:contact@mohamedrefaei.com">contact@mohamedrefaei.com</a></p>
</footer>`;

const NL_WIDGET = `<style>
@font-face{font-family:"Great Vibes";src:url("/assets/fonts/great-vibes.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
.nl-overlay{position:fixed;inset:0;background:rgba(9,43,36,.55);display:flex;align-items:center;justify-content:center;padding:20px;z-index:9998}
.nl-overlay[hidden]{display:none}
.nl-card{background:#fffdf6;border:1px solid #d6ad58;border-radius:16px;max-width:430px;width:100%;padding:26px 24px;position:relative;box-shadow:0 18px 50px rgba(9,43,36,.35)}
.nl-photo{display:block;margin:0 auto 12px;width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #d6ad58;box-shadow:0 4px 14px rgba(9,43,36,.18)}
.nl-card h3{margin:0 0 8px;color:#092b24;font-size:21px;line-height:1.35}
.nl-card p{margin:0 0 16px;color:#41544c;font-size:15px;line-height:1.6}
.nl-form{display:flex;gap:8px;flex-wrap:wrap}
.nl-form input{flex:1 1 190px;min-width:0;padding:12px 14px;border:1px solid #cdd5cf;border-radius:10px;font-size:15px}
.nl-form button{background:#d6ad58;color:#092b24;border:0;border-radius:10px;padding:12px 20px;font-weight:bold;font-size:15px;cursor:pointer}
.nl-close{position:absolute;top:4px;right:4px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:none;border:0;font-size:30px;line-height:1;color:#5c6b63;cursor:pointer;padding:0;border-radius:50%}
html[dir=rtl] .nl-close{right:auto;left:4px}
.nl-msg{margin:12px 0 0;font-size:14px;color:#092b24}
.nl-msg.err{color:#a33}
.nl-sign{margin:14px 0 0;padding-top:12px;border-top:1px solid rgba(214,173,88,.35);text-align:center;direction:ltr;font-family:"Great Vibes","Segoe Script","Brush Script MT",cursive;font-size:30px;line-height:1.15;color:#092b24}
.nl-foot{margin:6px 0 12px;font-size:14px}
.nl-foot a{color:#d6ad58;font-weight:bold;text-decoration:none;border-bottom:1px solid rgba(214,173,88,.6)}
.nl-foot a:hover{color:#f0cd85}
</style>
<div class="nl-overlay" id="nlOverlay" hidden>
<div class="nl-card" role="dialog" aria-modal="true" aria-labelledby="nlTitle">
<button type="button" class="nl-close" id="nlClose" aria-label="Close">&times;</button>
<img class="nl-photo" src="/assets/imam-mohamed-refaei.webp" alt="Imam Mohamed Refaei" width="72" height="72" loading="lazy" decoding="async">
<h3 id="nlTitle" data-en="Learn something new every day from the Book of Allah and the Arabic language" data-ar="تعلّم شيئًا جديدًا كل يوم من كتاب الله تعالى ومن اللغة العربية">Learn something new every day from the Book of Allah and the Arabic language</h3>
<p data-en="Leave your email and I'll send you what's new — unsubscribe anytime." data-ar="سيب إيميلك ويوصلك الجديد — وتقدر تلغي وقت ما تحب.">Leave your email and I'll send you what's new — unsubscribe anytime.</p>
<form class="nl-form" id="nlForm" novalidate>
<input id="nlEmail" type="email" name="email" required autocomplete="email" placeholder="you@example.com" aria-label="Email">
<button type="submit" data-en="Subscribe" data-ar="اشترك">Subscribe</button>
</form>
<p class="nl-msg" id="nlMsg" hidden></p>
<div class="nl-sign">Imam Mohamed Refaei</div>
</div>
</div>
<script>
(function(){
var overlay=document.getElementById("nlOverlay");
if(!overlay)return;
var form=document.getElementById("nlForm"),msg=document.getElementById("nlMsg"),email=document.getElementById("nlEmail"),btn=form.querySelector("button");
function lang(){return document.documentElement.lang==="ar"?"ar":"en";}
/* once per visit: the visitor sees this popup a single time, and closing it ends it for this tab */
var KEY="ea-nl-closed",closed=false,shown=false;
try{closed=sessionStorage.getItem(KEY)==="1";}catch(e){}
if(closed)overlay.hidden=true;
function open(){if(shown||closed)return;shown=true;overlay.hidden=false;try{email.focus();}catch(e){}}
function close(){closed=true;shown=true;overlay.hidden=true;try{sessionStorage.setItem(KEY,"1");}catch(e){}}
document.getElementById("nlClose").addEventListener("click",close);
overlay.addEventListener("click",function(e){if(e.target===overlay)close();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!overlay.hidden)close();});
var link=document.getElementById("nlOpen");
if(link)link.addEventListener("click",function(e){e.preventDefault();open();});
/* never while the finger is moving: a fire during scrolling is pushed back */
var lastT=Date.now(),settle=null;
function openQuiet(){if(shown||closed)return;if(Date.now()-lastT<1200){setTimeout(openQuiet,1200);return;}open();}
setTimeout(openQuiet,30000);
var half=function(){if(shown||closed)return;var h=document.documentElement;var p=(h.scrollTop+window.innerHeight)/h.scrollHeight;if(p>=0.5)open();};
window.addEventListener("scroll",function(){
  lastT=Date.now();
  if(settle){clearTimeout(settle);settle=null;}
  if(shown||closed)return;
  settle=setTimeout(half,900); /* only once the finger stops moving */
},{passive:true});
form.addEventListener("submit",function(e){
  e.preventDefault();
  var v=(email.value||"").trim();
  if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v)){msg.hidden=false;msg.className="nl-msg err";msg.textContent=lang()==="ar"?"اكتب إيميل صحيح.":"Please enter a valid email.";return;}
  btn.disabled=true;
  fetch("/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:v,lang:lang(),source:"popup"})})
  .then(function(r){return r.json().catch(function(){return {ok:r.ok};});})
  .then(function(d){
    if(!d||!d.ok)throw new Error("bad");
    msg.hidden=false;msg.className="nl-msg";
    msg.textContent=lang()==="ar"?"تم الاشتراك. جزاك الله خيرًا.":"You are subscribed. Thank you.";
    setTimeout(function(){overlay.hidden=true;},2200);
  })
  .catch(function(){msg.hidden=false;msg.className="nl-msg err";msg.textContent=lang()==="ar"?"حصلت مشكلة، جرّب تاني.":"Something went wrong. Please try again.";btn.disabled=false;});
});
})();
</script>`;

const TYPES = { fatwa: "فتوى", lesson: "درس", article: "مقالة", video: "فيديو" };

const CATEGORIES = [
  { slug: "how-to-read-quran", en: "How to Read the Quran", ar: "كيف أقرأ القرآن", series: ["كيف أقرأ القرآن"], kw: ["how to read quran", "how to read the quran", "how to recite", "read quran correctly", "قراءة القرآن"] },
  { slug: "arabic-quran", en: "Arabic through the Quran", ar: "تعلّم العربية من خلال القرآن", series: ["تعلم اللغة العربية من خلال القرآن", "تعلّم اللغة العربية من خلال القرآن"], kw: ["arabic through the quran", "اللغة العربية من خلال القرآن", "quranic arabic"] },
  { slug: "adab", en: "Adab & Akhlaq", ar: "آداب وأخلاق", series: ["موسوعة الآداب"], kw: ["adab", "akhlaq", "أدب", "أخلاق"] },
  { slug: "hadith", en: "Hadith", ar: "حديث", series: ["حديث"], kw: ["hadith", "حديث"] },
  { slug: "tafsir", en: "Tafsir & Reflection", ar: "تفسير وتدبر", series: [], kw: ["tafsir", "تفسير", "reflection", "تدبر", "تدبير"] },
  { slug: "aqeedah", en: "Aqeedah", ar: "عقيدة", series: ["عقيدة المسلم"], kw: ["aqeedah", "aqidah", "عقيدة", "belief", "توحيد"] },
  { slug: "tajweed", en: "Tajweed", ar: "تجويد", series: [], kw: ["tajweed", "تجويد", "pronounce", "pronunciation", "recitation", "تلاوة", "tilawah", "surah", "سورة"] },
  { slug: "stories", en: "Stories of the Prophets", ar: "قصص الأنبياء", series: ["قصص الأنبياء"], kw: ["stories of the prophets", "قصص", "story of"] },
  { slug: "educational-stories", en: "Educational Stories", ar: "قصص تربوية", series: [], kw: ["educational stories", "قصص تربوية", "تربوية"] },
  { slug: "righteous-stories", en: "Stories of the Righteous", ar: "قصص الصالحين", series: [], kw: ["stories of the righteous", "قصص الصالحين", "الصالحين"] },
  { slug: "companions", en: "Lives of the Companions", ar: "حياة الصحابة", series: [], kw: ["companions", "sahaba", "الصحابة", "صحابة"] },
  { slug: "seerah", en: "The Prophet\u2019s Biography", ar: "سيرة الرسول", series: ["حبيب الله", "سيرة الرسول"], kw: ["seerah", "sirah", "سيرة", "prophet muhammad", "النبي"] },
  { slug: "sermons", en: "Friday Sermons", ar: "خطب", series: ["خطبه", "خطبة"], kw: ["sermon", "khutbah", "خطبة", "جمعة"] },
  { slug: "fiqh", en: "Fiqh", ar: "فقه", series: [], kw: ["fiqh", "فقه", "ruling", "أحكام"] },
  { slug: "duas", en: "Duas & Dhikr", ar: "أذكار وأدعية", series: ["أذكار"], kw: ["dua", "duaa", "dhikr", "دعاء", "أذكار", "ذكر"] },
  { slug: "ramadan", en: "Ramadan & Seasons", ar: "رمضان والمواسم", series: [], kw: ["ramadan", "رمضان", "eid", "عيد", "hajj", "حج"] },
  { slug: "arabic-language", en: "Arabic Language", ar: "اللغة العربية", series: [], kw: ["arabic language", "اللغة العربية"] },
  { slug: "grammar", en: "Arabic Grammar", ar: "النحو العربي", series: [], kw: ["grammar", "نحو", "إعراب", "syntax"] },
  { slug: "hifz", en: "Hifz & Revision", ar: "الحفظ والمراجعة", series: ["حفظ"], kw: ["hifz", "memorize", "memorisation", "حفظ", "مراجعة", "revision"] },
  { slug: "history", en: "Islamic History", ar: "التاريخ الإسلامي", series: [], kw: ["history", "تاريخ", "caliphate", "خلافة"] },
  { slug: "new-muslim", en: "New Muslim Basics", ar: "أساسيات للمسلم الجديد", series: [], kw: ["new muslim", "basics", "أساسيات", "شهادة", "shahada", "convert"] },
  { slug: "family", en: "Family & Manners", ar: "الأسرة والآداب", series: [], kw: ["family", "أسرة", "children", "أطفال", "marriage", "زواج"] },
];

async function listPdfMeta(env) {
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

async function allCategories(env) {
  const st = await bookingSettings(env);
  const extra = Array.isArray(st.categories) ? st.categories : [];
  return CATEGORIES.concat(extra);
}

function categorySlugsFor(item, cats) {
  const list = cats || CATEGORIES;
  const text = ((item.title || "") + " " + (item.series || "") + " " + (item.desc || "") + " " + (item.excerpt || "")).toLowerCase();
  const out = [];
  list.forEach(function (c) {
    const seriesHit = (c.series || []).some(function (x) { return (item.series || "").trim() === x.trim(); });
    const kwHit = (c.kw || []).some(function (k) { return text.indexOf(k.toLowerCase()) >= 0; });
    if (seriesHit || kwHit) out.push(c.slug);
  });
  return out;
}

const T = (en, ar) => `<span data-en="${esc(en)}" data-ar="${esc(ar)}">${esc(en)}</span>`;

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

async function sha256hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

async function checkPass(pass) {
  if (!pass) return false;
  return safeEqual(await sha256hex(String(pass)), PASS_HASH);
}

function page({ title, body, extraHead = "", extraCss = "" }) {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} | ELREFAEI ACADEMY</title>
<meta name="theme-color" content="#092b24">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-180-v2.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="ELREFAEI">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="/manifest.json">
<style>${SITE_CSS}</style>
<style>${INNER_CSS}</style>
<style>${extraCss}</style>
${extraHead}
</head>
<body>
${HEADER}
<main>${body}</main>
${FOOTER}
${NL_WIDGET}
<script defer src="/assets/header-hide.js"></script>
<script>
(function(){var K="mrf_lang";
function apply(l){document.documentElement.lang=l;document.documentElement.dir=(l==="ar"?"rtl":"ltr");
document.querySelectorAll("[data-en]").forEach(function(e){e.textContent=e.getAttribute("data-"+l);});
document.querySelectorAll("[data-ph-en]").forEach(function(e){e.placeholder=e.getAttribute("data-ph-"+l);});
var b=document.getElementById("langBtn");if(b)b.textContent=(l==="ar"?"English":"العربية");window.__lang=l;}
window.__t=function(en,ar){return window.__lang==="ar"?ar:en;};
window.__sl=function(k){if(!k)return k;if(k==="\u0645\u0646 \u0627\u0644\u0642\u0646\u0627\u0629")return window.__t("From the channel","\u0645\u0646 \u0627\u0644\u0642\u0646\u0627\u0629");if(k==="\u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a")return window.__t("Videos","\u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a");return k;};
var s=null;try{s=localStorage.getItem(K);}catch(e){}
apply(s||"en");
var lb=document.getElementById("langBtn");
if(lb)lb.addEventListener("click",function(){var l=window.__lang==="ar"?"en":"ar";try{localStorage.setItem(K,l);}catch(e){}apply(l);if(window.__afterLang)window.__afterLang(l);});
})();
</script>
</body>
</html>`;
}

const INNER_CSS = `
.page{max-width:980px;margin:0 auto;padding:50px 6%}
.page h1{font-size:clamp(26px,4vw,40px);color:#092b24;margin-bottom:10px;line-height:1.35}
.page .lead{color:#4d5b54;margin-bottom:30px}
.badge{display:inline-block;background:#103d32;color:#faf8f1;font-size:13px;padding:3px 10px;border-radius:20px;margin-inline-start:8px;vertical-align:middle}
.card-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}
.card{background:#fff;border:1px solid #e6e2d6;border-radius:10px;padding:20px;display:flex;flex-direction:column;gap:8px}
.card h3{margin:0;font-size:20px;line-height:1.4}
.card h3 a{color:#092b24;text-decoration:none}
.card h3 a:hover{color:#d6ad58}
.card .meta{color:#6b7a72;font-size:14px}
.card .excerpt{color:#3c4a43;font-size:15px;flex:1}
.card .more{color:#d6ad58;font-weight:bold;text-decoration:none;font-size:15px}
.article-body{background:#fff;border:1px solid #e6e2d6;border-radius:10px;padding:26px;font-size:18px;line-height:1.9;color:#26342e}
.article-body p{margin:0 0 16px}
.article-body img{max-width:100%;height:auto;border-radius:8px;margin:10px 0}
.video-frame{position:relative;padding-top:56.25%;margin:20px 0;border-radius:10px;overflow:hidden;background:#000}
.video-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.series{margin-bottom:40px}
.series h2{color:#092b24;font-size:24px;margin-bottom:14px;border-bottom:2px solid #d6ad58;padding-bottom:8px;display:inline-block}
.vcard{background:#fff;border:1px solid #e6e2d6;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;text-decoration:none;color:inherit}
.vcard img{width:100%;display:block;aspect-ratio:16/9;object-fit:cover}
.vcard .vc-body{padding:14px 16px}
.vcard h3{margin:0 0 6px;font-size:17px;line-height:1.45;color:#092b24}
.vcard p{margin:0;color:#5a675f;font-size:14px}
.empty{background:#f0eee5;border-radius:10px;padding:30px;text-align:center;color:#4d5b54}
.admin{max-width:720px;margin:0 auto;padding:36px 6%}
.admin h1{color:#092b24;font-size:30px;margin-bottom:8px}
.admin label{display:block;margin:14px 0 6px;font-weight:bold;color:#092b24}
.admin input,.admin textarea,.admin select{width:100%;padding:12px;border:1px solid #cfd6d1;border-radius:8px;font-family:inherit;font-size:16px;background:#fff}
.admin textarea{min-height:220px;line-height:1.8}
.admin button{background:#092b24;color:#fff;border:0;padding:14px 22px;border-radius:8px;font-size:17px;font-weight:bold;cursor:pointer;margin-top:18px}
.admin button:disabled{opacity:.6}
.note{background:#f0eee5;border-inline-start:4px solid #d6ad58;padding:12px 16px;border-radius:6px;margin:16px 0;font-size:15px;color:#3c4a43}
.msg{margin-top:16px;padding:12px 16px;border-radius:8px;display:none;font-size:15px}
.msg.ok{display:block;background:#e4f4ea;color:#0c5c31}
.msg.err{display:block;background:#fbe9e7;color:#8c2318}
.list-item{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#fff;border:1px solid #e6e2d6;border-radius:8px;padding:12px 16px;margin-bottom:10px;font-size:15px}
.list-item button{background:#8c2318;margin:0;padding:8px 14px;font-size:14px}
@media(max-width:650px){.page{padding:34px 5%}.article-body{padding:18px;font-size:17px}}

.page{padding:56px 6% 64px}
.page h1{margin-bottom:14px}
.page .lead{margin-bottom:34px}
.card-grid{gap:26px}
@media(max-width:650px){.page{padding:40px 5% 52px}.card-grid{gap:16px}}
`;

function listPage() {
  const body = `<div class="page">
<h1>${T("Articles & fatwas", "المقالات والفتاوى")}</h1>
<p class="lead">${T("Articles, fatwas and written lessons.", "مقالات وفتاوى ودروس مكتوبة.")}</p>
<input id="q" class="search" type="search" placeholder="Search articles…" data-ph-en="Search articles…" data-ph-ar="ابحث في المقالات…" aria-label="بحث">
<div id="list" class="card-grid"><p class="meta">جارٍ التحميل…</p></div>
</div>
<script>
var all=[];
function render(){
  var box=document.getElementById('list');
  var q=(document.getElementById('q').value||'').trim().toLowerCase();
  var items=all.filter(function(it){
    if(!q)return true;
    return ((it.title||'')+' '+(it.excerpt||'')+' '+(it.kindLabel||'')).toLowerCase().indexOf(q)>=0;
  });
  if(!all.length){box.innerHTML='<div class="empty">'+window.__t('No articles published yet.','لا توجد مقالات منشورة بعد.')+'</div>';return;}
  if(!items.length){box.innerHTML='<div class="empty">'+window.__t('No results for that search.','مفيش نتايج للبحث ده.')+'</div>';return;}
  box.innerHTML=items.map(function(it){
    return '<article class="card"><div class="meta">'+it.date+' · '+(it.kindLabel||'')+'</div><h3><a href="/articles/'+it.slug+'">'+it.title+'</a></h3><div class="excerpt">'+(it.excerpt||'')+'</div><a class="more" href="/articles/'+it.slug+'">${T("Read more", "اقرأ المزيد")}>/a></article>';
  }).join('');
}
fetch('/api/items?kind=articles').then(function(r){return r.json()}).then(function(d){
  all=d.items||[];render();
  document.getElementById('q').addEventListener('input',render);
}).catch(function(){document.getElementById('list').innerHTML='<div class="empty">تعذر تحميل المقالات.</div>';});
</script>`;
  return page({ title: "المقالات والفتاوى", body });
}

function articlePage(slug) {
  const body = `<div class="page" id="article"><p class="meta">جارٍ التحميل…</p></div>
<script>
var slug=${JSON.stringify(slug)};
fetch('/api/items?kind=articles&slug='+encodeURIComponent(slug)).then(function(r){return r.json()}).then(function(d){
  var box=document.getElementById('article');
  if(!d.item){box.innerHTML='<div class="empty">'+window.__t('Article not found.','المقال غير موجود.')+'</div>';return;}
  var it=d.item;
  document.title=it.title+' | Mohamed Refaei';
  var html='<h1>'+it.title+'<span class="badge">'+it.kindLabel+'</span></h1><p class="lead">'+it.date+'</p>';
  if(it.image){html+='<img src="'+it.image+'" alt="" style="max-width:100%;border-radius:10px;margin-bottom:20px">';}
  html+='<div class="article-body">'+(it.body||'').split(/\\n{2,}/).map(function(p){return '<p>'+p.replace(/\\n/g,'<br>')+'</p>';}).join('')+'</div>';
  if(it.youtube){html+='<div class="video-frame"><iframe src="https://www.youtube.com/embed/'+it.youtube+'" title="'+it.title+'" allowfullscreen loading="lazy"></iframe></div>';}
  box.innerHTML=html;
}).catch(function(){document.getElementById('article').innerHTML='<div class="empty">تعذر تحميل المقال.</div>';});
</script>`;
  return page({ title: "مقالة", body });
}

function videosPage() {
  const body = `<div class="page">
<h1>${T("Video academy", "الأكاديمية بالفيديوهات")}</h1>
<p class="lead">${T("Recorded lessons arranged in series.", "دروس مصورة مرتبة في سلاسل.")}</p>
<input id="q" class="search" type="search" placeholder="Search videos…" data-ph-en="Search videos…" data-ph-ar="ابحث في الفيديوهات…" aria-label="بحث">
<div class="chips" id="chips"></div>
<div id="list"><p class="meta">جارٍ التحميل…</p></div>
</div>
<script>
var all=[], series='';
function render(){
  var box=document.getElementById('list');
  var q=(document.getElementById('q').value||'').trim().toLowerCase();
  var items=all.filter(function(v){
    if(series&&(v.series||'فيديوهات')!==series)return false;
    if(!q)return true;
    return ((v.title||'')+' '+(v.desc||'')+' '+(v.series||'')).toLowerCase().indexOf(q)>=0;
  });
  if(!all.length){box.innerHTML='<div class="empty">'+window.__t('No videos published yet.','لا توجد فيديوهات منشورة بعد.')+'</div>';return;}
  if(!items.length){box.innerHTML='<div class="empty">'+window.__t('No results.','مفيش نتايج.')+'</div>';return;}
  var groups={},order=[];
  items.forEach(function(v){var k=v.series||'فيديوهات';if(!groups[k]){groups[k]=[];order.push(k);}groups[k].push(v);});
  box.innerHTML=order.map(function(k){
    return '<section class="series"><h2>'+window.__sl(k)+'</h2><div class="card-grid">'+groups[k].map(function(v){
      return '<a class="vcard" href="https://www.youtube.com/watch?v='+v.youtube+'" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/'+v.youtube+'/hqdefault.jpg" alt="" loading="lazy"><div class="vc-body"><h3>'+v.title+'</h3><p>'+(v.desc||'')+'</p></div></a>';
    }).join('')+'</div></section>';
  }).join('');
}
function chips(){
  var set={},order=[];
  all.forEach(function(v){var k=v.series||'فيديوهات';if(!set[k]){set[k]=1;order.push(k);}});
  var box=document.getElementById('chips');
  box.innerHTML='<button class="chip on" data-s="">'+window.__t('All','الكل')+'</button>'+order.map(function(k){return '<button class="chip" data-s="'+k+'">'+window.__sl(k)+'</button>';}).join('');
  box.querySelectorAll('.chip').forEach(function(b){
    b.addEventListener('click',function(){
      series=b.dataset.s;
      box.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on');});
      b.classList.add('on');render();
    });
  });
}
fetch('/api/items?kind=videos').then(function(r){return r.json()}).then(function(d){
  all=d.items||[];chips();render();
  document.getElementById('q').addEventListener('input',render);
}).catch(function(){document.getElementById('list').innerHTML='<div class="empty">تعذر تحميل الفيديوهات.</div>';});
</script>`;
  return page({ title: "الأكاديمية بالفيديوهات", body });
}

function libraryIndexPage() {
  const body = `<div class="page" id="lib">
<h1>${T("Knowledge Library", "المكتبة العلمية")}</h1>
<p class="lead">${T("Browse by topic.", "اختار القسم اللي يهمك.")}</p>
<div style="margin:18px 0 22px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
<input id="libq" type="search" autocomplete="off" placeholder="Search the library…" data-ph-en="Search the library…" data-ph-ar="ابحث في المكتبة…" aria-label="Search the library" style="flex:1;min-width:240px;padding:14px 16px;font-size:18px;border:1px solid #cfc7b0;border-radius:10px;background:#fff">
<span id="libcount" class="meta"></span>
</div>
<h2 style="margin:26px 0 12px;font-size:20px">${T("Series", "السلاسل")}</h2>
<div class="card-grid" id="shelf" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))"></div>
<h2 style="margin:26px 0 12px;font-size:20px">${T("Categories", "الأقسام")}</h2>
<div class="card-grid" id="libgrid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))"><p class="meta">${T("Loading…", "جارٍ التحميل…")}</p></div>
</div>
<script>
var ICONS={
 "book":"M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5zM19 18v3H6.5",
 "quran":"M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5zM12 6.5v7M9.5 8.5h5",
 "audio":"M4 13a8 8 0 0 1 16 0M7 13a5 5 0 0 1 10 0M9.5 13a2.5 2.5 0 0 1 5 0M4 15v3M20 15v3",
 "mosque":"M12 3c2 2.5 4 3.5 4 6H8c0-2.5 2-3.5 4-6zM6 21v-6a6 6 0 0 1 12 0v6M3 21h18M10 21v-3a2 2 0 0 1 4 0v3",
 "scroll":"M6 3h11a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2zM6 3a2 2 0 0 0 0 4h2M19 19a2 2 0 0 0 0-4H9",
 "search":"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5",
 "star":"M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z",
 "hands":"M7 12V6.5a1.5 1.5 0 0 1 3 0V11M10 11V5.5a1.5 1.5 0 0 1 3 0V11M13 11V6.5a1.5 1.5 0 0 1 3 0V13M16 13v-1.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-6-6v-1",
 "moon":"M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5z",
 "balance":"M12 4v16M6 20h12M4 9h6l-3 6a3 3 0 0 0 6 0L10 9M14 9h6l-3 6a3 3 0 0 0 6 0L17 9M12 4l6 5M12 4L6 9",
 "globe":"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z",
 "people":"M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M17 14.2c2.6.5 4.5 2.7 4.5 5.8",
 "pen":"M4 20l4-1 10-10-3-3L5 16zM14.5 5.5l3 3",
 "leaf":"M20 4C10 4 4 9 4 16c0 2 1 4 1 4s2-1 4-1c7 0 11-6 11-15zM6 20c2-6 6-9 11-11",
 "cap":"M3 9l9-4 9 4-9 4zM7 11.5V17c0 1.5 2.2 2.5 5 2.5s5-1 5-2.5v-5.5M21 9v5",
 "home":"M4 11l8-6 8 6v9h-6v-5h-4v5H4z",
 "clock":"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2",
 "chart":"M4 20V9M10 20V4M16 20v-7M22 20H2"
};
var CATICON={"how-to-read-quran":"quran","arabic-quran":"pen","adab":"leaf","hadith":"scroll","tafsir":"search","aqeedah":"mosque","tajweed":"audio","stories":"book","educational-stories":"book","righteous-stories":"star","companions":"people","seerah":"moon","sermons":"home","fiqh":"balance","duas":"hands","ramadan":"moon","arabic-language":"pen","grammar":"pen","hifz":"chart","history":"clock","new-muslim":"cap","family":"people"};
function libIcon(slug){
  var k=CATICON[slug]||"book";
  var d=ICONS[k]||ICONS.book;
  return '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#092b24" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
}
var CATS=[];
function libQuery(){
  var el=document.getElementById('libq');
  return el?String(el.value||'').trim().toLowerCase():'';
}
function renderLib(){
  var box=document.getElementById('libgrid');
  if(!box)return;
  var isAr=document.documentElement.lang==='ar';
  if(!CATS.length){box.innerHTML='<p class="meta">'+window.__t('Nothing here yet.','مفيش أقسام لسه.')+'</p>';return;}
  var q=libQuery();
  var list=q?CATS.filter(function(c){
    return String(c.en||'').toLowerCase().indexOf(q)>=0||String(c.ar||'').indexOf(q)>=0||String(c.slug||'').toLowerCase().indexOf(q)>=0;
  }):CATS;
  var cnt=document.getElementById('libcount');
  if(cnt)cnt.textContent=q?(list.length+' '+window.__t('result(s)','نتيجة')):'';
  if(!list.length){box.innerHTML='<p class="meta">'+window.__t('Nothing matched your search.','مفيش نتائج مطابقة لبحثك.')+'</p>';return;}
  box.innerHTML=list.map(function(c){
    var soon=!c.count;
    var name=isAr?c.ar:c.en;
    var sub=soon?window.__t('Coming soon','قريبًا'):(c.count+' '+(c.count===1?window.__t('item','عنصر'):window.__t('items','عناصر')));
    var inner='<div class="symbol">'+libIcon(c.slug)+'</div><h3>'+name+'</h3><p>'+sub+'</p>';
    if(soon)return '<div class="card lib-card" style="opacity:.72">'+inner+'</div>';
    return '<a class="card lib-card" href="/library/'+c.slug+'" style="text-decoration:none;color:inherit">'+inner+'</a>';
  }).join('');
}
var SHELF=[
 {cat:"stories",en:"Stories of the Prophets",ar:"قصص الأنبياء",se:"The prophets' lives with their lessons",sa:"سير الأنبياء مع عبرتها",icon:"book"},
 {cat:"aqeedah",en:"Aqeedah of the Muslim",ar:"عقيدة المسلم",se:"What every Muslim believes",sa:"اللي كل مسلم يعتقده",icon:"mosque"},
 {cat:"how-to-read-quran",en:"How to Read the Quran",ar:"كيف أقرأ القرآن",se:"From the letters to fluent recitation",sa:"من الحروف للتلاوة المتقنة",icon:"quran"},
 {cat:"seerah",en:"Habibullah — The Seerah",ar:"حبيب الله — السيرة",se:"The life of the Prophet, peace be upon him",sa:"حياة النبي ﷺ",icon:"moon"},
 {cat:"adab",en:"Encyclopedia of Adab",ar:"موسوعة الآداب والأخلاق",se:"Manners for every part of life",sa:"آداب في كل جزء من الحياة",icon:"leaf"}
];
function renderShelf(){
  var box=document.getElementById('shelf');
  if(!box)return;
  var isAr=document.documentElement.lang==='ar';
  box.innerHTML=SHELF.map(function(x){
    var c=null;
    for(var i=0;i<CATS.length;i++){if(CATS[i].slug===x.cat){c=CATS[i];break;}}
    var n=c?(c.count||0):0;
    var line=n?(n+' '+(n===1?window.__t('lesson','درس'):window.__t('lessons','دروس'))):window.__t('Coming soon','قريبًا');
    var inner='<div class="symbol">'+libIcon(x.icon)+'</div><h3>'+(isAr?x.ar:x.en)+'</h3><p>'+(isAr?x.sa:x.se)+'</p><p class="meta" style="margin-top:6px">'+line+'</p>';
    if(!n)return '<div class="card lib-card" style="opacity:.78">'+inner+'</div>';
    return '<a class="card lib-card" href="/library/'+x.cat+'" style="text-decoration:none;color:inherit">'+inner+'</a>';
  }).join('');
}
window.__afterLang=function(){renderLib();renderShelf();};
var qEl=document.getElementById('libq');
if(qEl){qEl.addEventListener('input',renderLib);qEl.addEventListener('search',renderLib);}
fetch('/api/library').then(function(r){return r.json()}).then(function(d){CATS=(d&&d.categories)||[];renderLib();renderShelf();})
.catch(function(){document.getElementById('libgrid').innerHTML='<div class="empty">'+window.__t('Could not load.','تعذر التحميل.')+'</div>';});
</script>`;
  return page({ title: "Library", body });
}

function libraryPage() {
  const body = `<div class="page" id="lib"><p class="meta">${T("Loading…", "جارٍ التحميل…")}</p></div>
<script>
var slug=decodeURIComponent(location.pathname.split('/').pop());
var CAT=null,ITEMS=[],PDFS=[];
function renderCat(){
  var box=document.getElementById('lib');
  var isAr=document.documentElement.lang==='ar';
  if(!CAT){box.innerHTML='<div class="empty">'+window.__t('Nothing here yet.','مفيش محتوى هنا لسه.')+'</div>';return;}
  document.title=(isAr?CAT.ar:CAT.en)+' | ELREFAEI ACADEMY';
  var items=ITEMS||[], pdfs=PDFS||[];
  if(!items.length && !pdfs.length){
    box.innerHTML='<h1>'+(isAr?CAT.ar:CAT.en)+'</h1><p class="lead">'+window.__t('Coming soon','قريبًا')+'</p>'
      +'<div class="empty">'+window.__t('Material for this section is being prepared and will be added here soon.','بنحضّر محتوى القسم ده وهيتم إضافته هنا قريبًا.')+'</div>';
    return;
  }
  var total=items.length+pdfs.length;
  var html='<h1>'+(isAr?CAT.ar:CAT.en)+'</h1><p class="lead">'+total+' '+(total===1?window.__t('item','عنصر'):window.__t('items','عناصر'))+'</p><div class="card-grid">';
  html+=pdfs.map(function(f){
    var title=(isAr&&f.titleAr)?f.titleAr:(f.titleEn||f.filename||'PDF');
    return '<article class="card"><div class="meta">PDF · '+Math.round((f.size||0)/1024)+' KB</div><h3><a href="/pdf/'+f.id+'" target="_blank" rel="noopener">'+title+'</a></h3>'
      +'<a class="more" href="/pdf/'+f.id+'" target="_blank" rel="noopener">'+window.__t('Open PDF →','افتح الملف ←')+'</a></article>';
  }).join('');
  html+=items.map(function(it){
    var href=it.kind==='article'?('/articles/'+it.slug):('https://www.youtube.com/watch?v='+it.youtube);
    var meta=(it.date||'')+(it.series?' · '+window.__sl(it.series):'');
    var thumb=it.kind==='video'&&it.youtube?'<img src="https://i.ytimg.com/vi/'+it.youtube+'/hqdefault.jpg" alt="" loading="lazy" style="width:100%;border-radius:8px;margin-bottom:10px">':'';
    return '<article class="card">'+thumb+'<div class="meta">'+meta+'</div><h3><a href="'+href+'"'+(it.kind==='video'?' target="_blank" rel="noopener"':'')+'>'+it.title+'</a></h3></article>';
  }).join('');
  html+='</div>';
  box.innerHTML=html;
}
window.__afterLang=function(){renderCat();};
fetch('/api/library?slug='+encodeURIComponent(slug)).then(function(r){return r.json()}).then(function(d){CAT=d.category||null;ITEMS=d.items||[];PDFS=d.pdfs||[];renderCat();})
.catch(function(){document.getElementById('lib').innerHTML='<div class="empty">'+window.__t('Could not load.','تعذر التحميل.')+'</div>';});
</script>`;
  return page({ title: "Library", body });
}

function adminPage() {
  const body = `<div class="admin">
<h1>${T("Content panel", "لوحة التحكم")}</h1>
<p class="lead">${T("Write an article or paste a YouTube link, then press publish.", "اكتب المقالة أو ضع لينك فيديو يوتيوب، واضغط نشر.")}</p>
<div class="note">${T("Publishing appears on the site in under a minute.", "النشر بيظهر على الموقع في أقل من دقيقة.")}</div>
<p class="note"><a href="/manage">${T("Times, settings and students →", "المواعيد والإعدادات والطلاب ←")}</a></p>
<label for="pass">${T("Panel password", "كلمة السر")}</label>
<input id="pass" type="password" autocomplete="current-password" placeholder="Panel password" data-ph-en="Panel password" data-ph-ar="كلمة سر اللوحة">
<label for="kind">${T("Type", "النوع")}</label>
<select id="kind">
<option value="fatwa">${T("Fatwa", "فتوى")}</option>
<option value="lesson">${T("Lesson", "درس")}</option>
<option value="article">${T("Article", "مقالة")}</option>
<option value="video">${T("Video", "فيديو")}</option>
</select>
<label for="title">${T("Title", "العنوان")}</label>
<input id="title" type="text" placeholder="Article or video title" data-ph-en="Article or video title" data-ph-ar="عنوان المقالة أو الفيديو">
<div id="videoFields" style="display:none">
<label for="youtube">${T("YouTube link", "لينك يوتيوب")}</label>
<input id="youtube" type="text" placeholder="https://www.youtube.com/watch?v=...">
<label for="series">${T("Series", "السلسلة")}</label>
<input id="series" type="text" list="seriesList" placeholder="e.g. How to read the Quran" data-ph-en="e.g. How to read the Quran" data-ph-ar="مثال: كيف أقرأ القرآن">
<datalist id="seriesList"></datalist>
<label for="desc">${T("Short description", "وصف قصير")}</label>
<input id="desc" type="text" placeholder="One line about the video" data-ph-en="One line about the video" data-ph-ar="سطر واحد يوصف الفيديو">
</div>
<div id="articleFields">
<label for="text">${T("Text", "النص")}</label>
<textarea id="text" placeholder="Write the article here. Blank line between paragraphs." data-ph-en="Write the article here. Blank line between paragraphs." data-ph-ar="اكتب المقالة هنا. سطر فاضي بين الفقرات."></textarea>
<label for="image">${T("Image link (optional)", "رابط صورة (اختياري)")}</label>
<input id="image" type="url" placeholder="https://...">
</div>
<button id="publish">${T("Publish", "نشر")}</button>
<div id="msg" class="msg"></div>
<h2 style="margin-top:44px;color:#092b24;font-size:24px">${T("Published", "المنشور")}</h2>
<div id="items"><p class="meta">${T("Loading…", "جارٍ التحميل…")}</p></div>
</div>
<script>
var $=function(id){return document.getElementById(id)};
$('kind').addEventListener('change',function(){
  var isVideo=this.value==='video';
  $('videoFields').style.display=isVideo?'block':'none';
  $('articleFields').style.display=isVideo?'none':'block';
});
function show(text,ok){var m=$('msg');m.textContent=text;m.className='msg '+(ok?'ok':'err');}
function loadItems(){
  Promise.all([fetch('/api/items?kind=articles').then(function(r){return r.json()}),fetch('/api/items?kind=videos').then(function(r){return r.json()})]).then(function(res){
    var all=[].concat(res[0].items||[],res[1].items||[]);
    var box=$('items');
    if(!all.length){box.innerHTML='<div class="empty">'+window.__t('Nothing published yet.','لا يوجد محتوى منشور بعد.')+'</div>';return;}
    box.innerHTML=all.map(function(it){
      return '<div class="list-item"><span>'+(it.kindLabel||'')+' · '+it.title+' <span style="color:#6b7a72">('+it.date+')</span></span><button data-kind="'+(it.kind==='video'?'videos':'articles')+'" data-slug="'+it.slug+'">'+window.__t('Delete','حذف')+'</button></div>';
    }).join('');
    var series={};(res[1].items||[]).forEach(function(v){if(v.series)series[v.series]=1;});
    $('seriesList').innerHTML=Object.keys(series).map(function(s){return '<option value="'+s+'">';}).join('');
    box.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click',function(){
        if(!confirm(window.__t('Delete this item?','تأكيد الحذف؟')))return;
        fetch('/api/delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pass:$('pass').value,kind:b.dataset.kind,slug:b.dataset.slug})})
          .then(function(r){return r.json()}).then(function(d){show(d.ok?window.__t('Deleted','تم الحذف'):window.__t('Error: ','خطأ: ')+(d.error||''),d.ok);loadItems();});
      });
    });
  });
}
$('publish').addEventListener('click',function(){
  var btn=this;btn.disabled=true;
  var payload={pass:$('pass').value,kind:$('kind').value,title:$('title').value.trim(),body:$('text').value,image:$('image').value.trim(),youtube:$('youtube').value.trim(),series:$('series').value.trim(),desc:$('desc').value.trim()};
  fetch('/api/publish',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
    .then(function(r){return r.json()}).then(function(d){
      btn.disabled=false;
      if(d.ok){show(window.__t('Published: ','تم النشر: ')+d.url,true);$('title').value='';$('text').value='';$('youtube').value='';$('desc').value='';$('image').value='';loadItems();}
      else show(window.__t('Error: ','خطأ: ')+(d.error||''),false);
    }).catch(function(){btn.disabled=false;show(window.__t('Connection problem.','مشكلة في الاتصال.'),false);});
});
loadItems();
window.__afterLang=function(){loadItems();};
</script>`;
  return page({ title: "Content panel", body });
}

function ytId(input) {
  if (!input) return "";
  const s = String(input).trim();
  const m = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  return "";
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-store",
    },
  });
}

// ---- Indicative local currency (display only; payment stays USD) ----
const COUNTRY_CCY = {
  EG: "EGP", SA: "SAR", AE: "AED", KW: "KWD", QA: "QAR", BH: "BHD", OM: "OMR",
  JO: "JOD", MA: "MAD", DZ: "DZD", TN: "TND", LY: "LYD", SD: "SDG", IQ: "IQD",
  LB: "LBP", PS: "ILS", SY: "SYP", YE: "YER", TR: "TRY", IR: "IRR",
  PK: "PKR", IN: "INR", BD: "BDT", LK: "LKR", NP: "NPR", AF: "AFN", MV: "MVR",
  ID: "IDR", MY: "MYR", SG: "SGD", PH: "PHP", TH: "THB", VN: "VND", BN: "BND",
  CN: "CNY", HK: "HKD", TW: "TWD", JP: "JPY", KR: "KRW", MN: "MNT",
  AU: "AUD", NZ: "NZD", CA: "CAD", MX: "MXN", BR: "BRL", AR: "ARS", CL: "CLP",
  CO: "COP", PE: "PEN", UY: "UYU", VE: "VES", EC: "USD", GT: "GTQ", CR: "CRC", DO: "DOP",
  ZA: "ZAR", NG: "NGN", KE: "KES", GH: "GHS", TZ: "TZS", UG: "UGX", ET: "ETB",
  SN: "XOF", CI: "XOF", ML: "XOF", CM: "XAF", SO: "SOS", MU: "MUR", RW: "RWF",
  RU: "RUB", UA: "UAH", KZ: "KZT", UZ: "UZS", AZ: "AZN", GE: "GEL", AM: "AMD",
  PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", BG: "BGN", RS: "RSD", HR: "EUR",
  SE: "SEK", NO: "NOK", DK: "DKK", IS: "ISK", CH: "CHF", GB: "GBP",
  AT: "EUR", BE: "EUR", CY: "EUR", EE: "EUR", FI: "EUR", FR: "EUR", DE: "EUR",
  GR: "EUR", IE: "EUR", IT: "EUR", LV: "EUR", LT: "EUR", LU: "EUR", MT: "EUR",
  NL: "EUR", PT: "EUR", SI: "EUR", SK: "EUR", ES: "EUR"
};

function roundLocal(v) {
  const n = Number(v);
  if (!isFinite(n) || n <= 0) return null;
  if (n >= 1000) return Math.round(n / 10) * 10;
  if (n >= 100) return Math.round(n);
  if (n >= 10) return Math.round(n * 2) / 2;
  return Math.round(n * 100) / 100;
}

async function fxRate(env, code) {
  if (!code || code === "USD") return null;
  const day = new Date().toISOString().slice(0, 10);
  const key = "fx:usd:" + day;
  let raw = null;
  try { raw = await env.CONTENT.get(key); } catch (e) { raw = null; }
  if (!raw) {
    try {
      const r = await fetch("https://open.er-api.com/v6/latest/USD", { cf: { cacheTtl: 3600 } });
      const d = await r.json();
      if (d && d.rates && typeof d.rates[code] === "number") {
        raw = JSON.stringify(d.rates);
        await env.CONTENT.put(key, raw, { expirationTtl: 172800 });
      }
    } catch (e) { raw = null; }
  }
  if (!raw) {
    try {
      const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      raw = await env.CONTENT.get("fx:usd:" + y);
    } catch (e) { raw = null; }
  }
  if (!raw) return null;
  try {
    const rates = JSON.parse(raw);
    const r = rates[code];
    return (typeof r === "number" && r > 0) ? r : null;
  } catch (e) { return null; }
}

async function readList(env, kind) {
  const raw = await env.CONTENT.get(kind);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch (e) { return []; }
}

async function handleApi(request, env, path) {
  const url = new URL(request.url);

  if (path === "/api/items" && request.method === "GET") {
    const kind = url.searchParams.get("kind") === "videos" ? "videos" : "articles";
    const slug = url.searchParams.get("slug");
    const items = await readList(env, kind);
    if (slug) {
      const item = items.find(function (i) { return i.slug === slug; });
      if (!item) return json({ item: null }, 404);
      const bodyRaw = await env.CONTENT.get("body:" + slug);
      return json({ item: Object.assign({}, item, { body: bodyRaw || "", kindLabel: TYPES[item.kind] || "" }) });
    }
    if (kind === "videos") {
      const st = await bookingSettings(env);
      const hidden = st.hiddenVideos || [];
      const feed = await channelVideos(env);
      const manualIds = {};
      items.forEach(function (i) { if (i.youtube) manualIds[i.youtube] = true; });
      const extra = feed.filter(function (v) { return !manualIds[v.id] && hidden.indexOf(v.id) < 0; }).map(function (v) {
        return { slug: "yt-" + v.id, title: v.title, date: v.published, kind: "video", series: "من القناة", desc: "", youtube: v.id, auto: true };
      });
      const merged = items.concat(extra);
      const limit0 = parseInt(url.searchParams.get("limit") || "0", 10);
      const mapped = merged.map(function (i) {
        return {
          slug: i.slug, title: i.title, date: i.date, kind: i.kind,
          kindLabel: TYPES[i.kind] || "", excerpt: i.excerpt || "", series: i.series || "",
          youtube: i.youtube || "", desc: i.desc || "", image: i.image || "", auto: !!i.auto,
        };
      });
      return json({ items: limit0 > 0 ? mapped.slice(0, limit0) : mapped });
    }
    const limit = parseInt(url.searchParams.get("limit") || "0", 10);
    const list = items.map(function (i) {
      return {
        slug: i.slug, title: i.title, date: i.date, kind: i.kind,
        kindLabel: TYPES[i.kind] || "", excerpt: i.excerpt || "", series: i.series || "",
        youtube: i.youtube || "", desc: i.desc || "", image: i.image || "",
      };
    });
    return json({ items: limit > 0 ? list.slice(0, limit) : list });
  }

  if (path === "/api/library" && request.method === "GET") {
    const items = await allLibraryItems(env);
    const cats = await allCategories(env);
    const pdfs = await listPdfMeta(env);
    const wantSlug = url.searchParams.get("slug");
    if (wantSlug) {
      const cat = cats.filter(function (c) { return c.slug === wantSlug; })[0];
      if (!cat) return json({ category: null, items: [], pdfs: [] }, 404);
      const list = items.filter(function (it) { return categorySlugsFor(it, cats).indexOf(cat.slug) >= 0; });
      const plist = pdfs.filter(function (p) { return p.category === cat.slug; });
      return json({ category: { slug: cat.slug, en: cat.en, ar: cat.ar, count: list.length + plist.length }, items: list, pdfs: plist });
    }
    const out = [];
    cats.forEach(function (c) {
      const list = items.filter(function (it) { return categorySlugsFor(it, cats).indexOf(c.slug) >= 0; });
      const pc = pdfs.filter(function (p) { return p.category === c.slug; }).length;
      out.push({ slug: c.slug, en: c.en, ar: c.ar, count: list.length + pc });
    });
    return json({ categories: out });
  }

  if (path === "/api/site" && request.method === "GET") {
    const st = await bookingSettings(env);
    return json({ heroVideo: st.heroVideo || "", featuredVideo: st.featuredVideo || "", certificates: st.certificates || [] });
  }

  if (path === "/api/packages" && request.method === "GET") {
    const st = await bookingSettings(env);
    const price = st.pricePerLesson;
    const num = String(st.whatsappNumber || "").replace(/[^0-9]/g, "");
    const wa = function (text) { return "https://wa.me/" + num + "?text=" + encodeURIComponent(text); };
    const base = String(st.currency || "USD").toUpperCase();
    const cc = String(url.searchParams.get("country") || (request.cf && request.cf.country) || "").toUpperCase().slice(0, 2);
    const ccy = COUNTRY_CCY[cc] || "";
    let rate = null;
    if (base === "USD" && ccy && ccy !== "USD") {
      try { rate = await fxRate(env, ccy); } catch (e) { rate = null; }
    }
    const local = function (usd) {
      if (!rate) return null;
      const amount = roundLocal(usd * rate);
      return amount ? { code: ccy, amount: amount } : null;
    };
    const items = [];
    if (st.singleLessonEnabled !== false) {
      items.push({ n: 1, label: "درس واحد", labelEn: "Single lesson", btnEn: "Request lesson", amount: price, local: local(price), url: wa(String(st.msgSingle || "").replace(/\{amount\}/g, price)) });
    }
    (st.packages || []).forEach(function (n) {
      const msg = String(st.msgPackage || "").replace(/\{n\}/g, n).replace(/\{amount\}/g, n * price);
      items.push({ n: n, label: n + " حصة شهريًا", labelEn: n + " lessons / month", btnEn: "Request package", amount: n * price, local: local(n * price), url: wa(msg) });
    });
    return json({ price: price, currency: base, country: cc || null, fx: rate ? { code: ccy, rate: rate } : null, items: items });
  }

  if (path === "/api/videos-feed" && request.method === "GET") {
    const cached = await env.CONTENT.get("yt:feed", { cacheTtl: 600 });
    if (cached) {
      return new Response(cached, {
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=600" },
      });
    }
    const st = await bookingSettings(env);
    let featured = null;
    if (st.featuredVideo) featured = await fetchVideoInfo(env, st.featuredVideo);
    let latest = null;
    let top = [];
    try {
      const rssRes = await fetch("https://www.youtube.com/feeds/videos.xml?channel_id=UCci3gM1QxKK3iSbJjwLoOfQ", {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
          "Accept": "application/atom+xml,application/xml,text/xml",
        },
      });
      const xml = await rssRes.text();
      const entries = [];
      const re = /<entry>([\s\S]*?)<\/entry>/g;
      let m;
      while ((m = re.exec(xml)) !== null) {
        const block = m[1];
        const idM = block.match(/<yt:videoId>([^<]+)</);
        const tM = block.match(/<title>([\s\S]*?)<\/title>/);
        const pM = block.match(/<published>([^<]+)</);
        const vM = block.match(/<media:statistics views="(\d+)"/);
        if (!idM) continue;
        entries.push({
          id: idM[1],
          title: tM ? tM[1].replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">") : "",
          views: vM ? vM[1] : "",
          published: pM ? pM[1].slice(0, 10) : "",
          thumb: "https://i.ytimg.com/vi/" + idM[1] + "/hqdefault.jpg",
        });
      }
      if (entries.length) {
        latest = entries[0];
        top = entries.slice().sort(function (a, b) { return (parseInt(b.views, 10) || 0) - (parseInt(a.views, 10) || 0); }).slice(0, 3);
      }
    } catch (e) { /* ignore */ }
    const arMap = (st && st.arabicTitles) || {};
    if (featured && arMap[featured.id]) featured.titleAr = arMap[featured.id];
    if (latest && arMap[latest.id]) latest.titleAr = arMap[latest.id];
    top.forEach(function (v) { if (arMap[v.id]) v.titleAr = arMap[v.id]; });
    const body = JSON.stringify({ featured: featured, latest: latest, top: top });
    if (latest || featured) await env.CONTENT.put("yt:feed", body, { expirationTtl: 3600 });
    return new Response(body, {
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=600" },
    });
  }

  if (path === "/api/top-video" && request.method === "GET") {
    const cached = await env.CONTENT.get("yt:top:v2", { cacheTtl: 600 });
    if (cached) {
      return new Response(cached, {
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=600" },
      });
    }
    const CH = "UCci3gM1QxKK3iSbJjwLoOfQ";
    const out = { video: null, source: "" };
    const st = await bookingSettings(env);
    if (st.featuredVideo) {
      const fv = await fetchVideoInfo(env, st.featuredVideo);
      if (fv) return json({ video: fv, kind: "featured" });
    }
    try {
      const url = "https://www.youtube.com/channel/" + CH + "/videos?view=0&sort=p&flow=grid&hl=en&gl=US";
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
          "Accept-Language": "en-US,en;q=0.9",
          "Accept": "text/html,application/xhtml+xml",
          "Cookie": "CONSENT=YES+1; SOCS=CAI",
        },
      });
      const html = await res.text();
      out.status = res.status;
      const startIdx = html.indexOf("ytInitialData");
      if (startIdx >= 0) {
        const braceStart = html.indexOf("{", startIdx);
        let depth = 0, inStr = false, esc = false, endIdx = -1;
        for (let i = braceStart; i < html.length; i++) {
          const c = html[i];
          if (inStr) {
            if (esc) esc = false;
            else if (c === "\\") esc = true;
            else if (c === '"') inStr = false;
          } else if (c === '"') inStr = true;
          else if (c === "{") depth++;
          else if (c === "}") { depth--; if (depth === 0) { endIdx = i + 1; break; } }
        }
        if (endIdx > braceStart) {
          try {
            const data = JSON.parse(html.slice(braceStart, endIdx));
            let found = null;
            const walk = (node) => {
              if (found || !node || typeof node !== "object") return;
              if (Array.isArray(node)) { for (const n of node) { if (found) return; walk(n); } return; }
              if (node.videoRenderer && node.videoRenderer.videoId) { found = node.videoRenderer; return; }
              for (const k in node) { if (found) return; walk(node[k]); }
            };
            walk(data);
            if (found) {
              const v = found;
              const title = (v.title && (v.title.simpleText || (v.title.runs && v.title.runs[0] && v.title.runs[0].text))) || "";
              const vc = (v.viewCountText && (v.viewCountText.simpleText || (v.viewCountText.runs && v.viewCountText.runs[0] && v.viewCountText.runs[0].text))) || "";
              const thumbs = v.thumbnail && v.thumbnail.thumbnails ? v.thumbnail.thumbnails : [];
              const thumb = thumbs.length ? thumbs[thumbs.length - 1].url : "";
              out.video = { id: v.videoId, title: title, views: vc, thumb: thumb };
              out.source = "page";
            }
          } catch (e) { out.parseError = String(e).slice(0, 120); }
        }
      }
      if (!out.video) {
        const m = html.match(/"videoId":"([A-Za-z0-9_-]{11})"[\s\S]{0,3000}?"viewCountText":\{"simpleText":"([^"]+)"/);
        if (m) { out.video = { id: m[1], title: "", views: m[2], thumb: "" }; out.source = "regex"; }
      }
      if (!out.video) out.snippet = html.slice(0, 200);
    } catch (e) {
      out.error = String(e).slice(0, 160);
    }
    if (out.video) {
      out.video.kind = "top";
      const body = JSON.stringify({ video: out.video });
      await env.CONTENT.put("yt:top:v2", body, { expirationTtl: 3600 });
      return new Response(body, {
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=600" },
      });
    }
    return json({ video: null, debug: { status: out.status, source: out.source, parseError: out.parseError, error: out.error, snippet: out.snippet } });
  }

  if (path === "/api/subscribe" && request.method === "POST") {
    let b = {};
    try { b = await request.json(); } catch (e) { b = {}; }
    const em = String(b.email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(em)) return json({ ok: false, error: "invalid_email" }, 400);
    const src = String(b.source || "site").slice(0, 32);
    const lg = String(b.lang || "en").slice(0, 2);
    const day = new Date().toISOString().slice(0, 10);
    let brevoOk = false, brevoStatus = 0, brevoErr = "";
    const key = env.BREVO_API_KEY;
    if (key) {
      try {
        const r = await fetch("https://api.brevo.com/v3/contacts", {
          method: "POST",
          headers: { "api-key": key, "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            email: em,
            attributes: { SOURCE: src, SUBSCRIBED_AT: day },
            listIds: [Number(env.BREVO_LIST_ID || 3)],
            updateEnabled: true,
          }),
        });
        const txt = await r.text();
        brevoStatus = r.status;
        brevoOk = r.ok || /duplicate_parameter|already exist/i.test(txt);
        if (!brevoOk) brevoErr = txt.slice(0, 160);
      } catch (e) { brevoErr = String(e).slice(0, 120); }
    }
    try {
      const subs = await readList(env, "subscribers");
      if (!subs.some(function (x) { return x.email === em; })) {
        subs.push({ email: em, lang: lg, source: src, date: new Date().toISOString(), brevo: key ? (brevoOk ? "ok" : "fail") : "not_configured" });
        await env.CONTENT.put("subscribers", JSON.stringify(subs));
      }
    } catch (e) {}
    // KV is the primary store: a Brevo failure must never lose a subscriber
    return json({ ok: true });
  }

  if (request.method !== "POST") return json({ error: "method not allowed" }, 405);

  let body;
  try { body = await request.json(); } catch (e) { return json({ error: "bad json" }, 400); }
  if (!(await checkPass(body.pass))) return json({ error: "كلمة السر غلط" }, 401);

  if (path === "/api/publish") {
    const kind = ["fatwa", "lesson", "article", "video"].indexOf(body.kind) >= 0 ? body.kind : "article";
    const title = String(body.title || "").trim().slice(0, 200);
    if (title.length < 3) return json({ error: "العنوان قصير" }, 400);
    const date = new Date().toISOString().slice(0, 10);
    const slug = (kind === "video" ? "v-" : "a-") + date.replace(/-/g, "") + "-" + Math.random().toString(36).slice(2, 6);

    if (kind === "video") {
      const yid = ytId(body.youtube);
      if (!yid) return json({ error: "لينك يوتيوب غير صالح" }, 400);
      const videos = await readList(env, "videos");
      videos.unshift({
        slug: slug, title: title, date: date, kind: kind, youtube: yid,
        series: String(body.series || "").trim().slice(0, 80),
        desc: String(body.desc || "").trim().slice(0, 200),
      });
      await env.CONTENT.put("videos", JSON.stringify(videos));
      return json({ ok: true, url: "https://mohamedrefaei.com/videos" });
    }

    const text = String(body.body || "").trim();
    if (text.length < 20) return json({ error: "النص قصير" }, 400);
    const excerpt = text.replace(/\s+/g, " ").slice(0, 160);
    const articles = await readList(env, "articles");
    articles.unshift({
      slug: slug, title: title, date: date, kind: kind, excerpt: excerpt,
      image: String(body.image || "").trim().slice(0, 500),
    });
    await env.CONTENT.put("body:" + slug, text);
    await env.CONTENT.put("articles", JSON.stringify(articles));
    return json({ ok: true, url: "https://mohamedrefaei.com/articles/" + slug });
  }

  if (path === "/api/delete") {
    const kind = body.kind === "videos" ? "videos" : "articles";
    const slug = String(body.slug || "");
    if (kind === "videos" && slug.indexOf("yt-") === 0) {
      const st = await bookingSettings(env);
      const hidden = (st.hiddenVideos || []).slice();
      const vid = slug.slice(3);
      if (hidden.indexOf(vid) < 0) hidden.push(vid);
      await putJson(env, "settings", Object.assign({}, st, { hiddenVideos: hidden }));
      await env.CONTENT.delete("yt:feed");
      return json({ ok: true });
    }
    const items = await readList(env, kind);
    const next = items.filter(function (i) { return i.slug !== slug; });
    if (next.length === items.length) return json({ error: "غير موجود" }, 404);
    await env.CONTENT.put(kind, JSON.stringify(next));
    if (kind === "articles") await env.CONTENT.delete("body:" + slug);
    return json({ ok: true });
  }

  return json({ error: "not found" }, 404);
}


async function allLibraryItems(env) {
  const articles = await readList(env, "articles");
  const manual = await readList(env, "videos");
  const st = await bookingSettings(env);
  const hidden = st.hiddenVideos || [];
  const feed = await channelVideos(env);
  const manualIds = {};
  manual.forEach(function (v) { if (v.youtube) manualIds[v.youtube] = true; });
  const auto = feed.filter(function (v) { return !manualIds[v.id] && hidden.indexOf(v.id) < 0; }).map(function (v) {
    return { slug: "yt-" + v.id, title: v.title, date: v.published, series: "من القناة", youtube: v.id, desc: "" };
  });
  const items = [];
  articles.forEach(function (a) { items.push({ kind: "article", slug: a.slug, title: a.title, date: a.date, series: a.series || "", excerpt: a.excerpt || "", desc: "" }); });
  manual.concat(auto).forEach(function (v) { items.push({ kind: "video", slug: v.slug, title: v.title, date: v.date, series: v.series || "", youtube: v.youtube || "", desc: v.desc || "" }); });
  return items;
}

async function channelVideos(env) {
  const cached = await env.CONTENT.get("yt:rss", { cacheTtl: 600 });
  if (cached) {
    try { return JSON.parse(cached); } catch (e) { /* fall through */ }
  }
  try {
    const res = await fetch("https://www.youtube.com/feeds/videos.xml?channel_id=UCci3gM1QxKK3iSbJjwLoOfQ", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        "Accept": "application/atom+xml,application/xml,text/xml",
      },
    });
    const xml = await res.text();
    const entries = [];
    const re = /<entry>([\s\S]*?)<\/entry>/g;
    let m;
    while ((m = re.exec(xml)) !== null) {
      const block = m[1];
      const idM = block.match(/<yt:videoId>([^<]+)</);
      if (!idM) continue;
      const tM = block.match(/<title>([\s\S]*?)<\/title>/);
      const pM = block.match(/<published>([^<]+)</);
      const vM = block.match(/<media:statistics views="(\d+)"/);
      entries.push({
        id: idM[1],
        title: tM ? tM[1].replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">") : "",
        views: vM ? vM[1] : "",
        published: pM ? pM[1].slice(0, 10) : "",
        thumb: "https://i.ytimg.com/vi/" + idM[1] + "/hqdefault.jpg",
      });
    }
    if (entries.length) await env.CONTENT.put("yt:rss", JSON.stringify(entries), { expirationTtl: 3600 });
    return entries;
  } catch (e) {
    return [];
  }
}

async function fetchVideoInfo(env, id) {
  const cacheKey = "yt:vid:" + id;
  const cached = await env.CONTENT.get(cacheKey, { cacheTtl: 600 });
  if (cached) {
    try { return JSON.parse(cached); } catch (e) { /* fall through */ }
  }
  try {
    const res = await fetch("https://www.youtube.com/watch?v=" + id + "&hl=en&gl=US", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
        "Cookie": "CONSENT=YES+1; SOCS=CAI",
      },
    });
    const html = await res.text();
    let title = "";
    let views = "";
    const tm = html.match(/<meta name="title" content="([^"]+)"/) || html.match(/<title>([^<]+)<\/title>/);
    if (tm) title = tm[1].replace(/ - YouTube$/, "");
    const vm = html.match(/"viewCount":\{"simpleText":"([^"]+)"/) || html.match(/"shortViewCount":\{"simpleText":"([^"]+)"/);
    if (vm) views = vm[1];
    if (!views) {
      const vm2 = html.match(/([0-9,]+) views/);
      if (vm2) views = vm2[1] + " views";
    }
    const info = { id: id, title: title, views: views, thumb: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", kind: "featured" };
    if (title || views) await env.CONTENT.put(cacheKey, JSON.stringify(info), { expirationTtl: 3600 });
    return info;
  } catch (e) {
    return { id: id, title: "", views: "", thumb: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg", kind: "featured" };
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname.replace(/\/+$/, "") || "/";

    if (p.indexOf("/pdf/") === 0) {
      const id = decodeURIComponent(p.slice("/pdf/".length)).replace(/[^A-Za-z0-9]/g, "");
      if (!id) return new Response("Not found", { status: 404 });
      const metaRaw = await env.CONTENT.get("pdf:" + id);
      if (!metaRaw) return new Response("Not found", { status: 404 });
      const meta = JSON.parse(metaRaw);
      const total = meta.size || 0;
      const chunkSize = meta.chunkSize || (10 * 1024 * 1024);
      const chunkCount = meta.chunks || 0;
      const fname = (meta.titleEn || meta.filename || "document").replace(/[^\w\- ]+/g, "").slice(0, 60) || "document";
      const headers = {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="' + fname + '.pdf"',
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store",
      };

      /* legacy single-value files */
      if (!chunkCount) {
        const bin = await env.CONTENT.get("pdfbin:" + id, { type: "arrayBuffer" });
        if (!bin) return new Response("Not found", { status: 404 });
        headers["Content-Length"] = String(bin.byteLength);
        return new Response(request.method === "HEAD" ? null : bin, { status: 200, headers });
      }

      let startByte = 0;
      let endByte = Math.max(0, total - 1);
      let status = 200;
      const range = request.headers.get("Range");
      if (range && total) {
        const m = /bytes=(\d*)-(\d*)/.exec(range);
        if (m) {
          if (m[1] === "" && m[2] !== "") {
            startByte = Math.max(0, total - parseInt(m[2], 10));
            endByte = total - 1;
          } else {
            if (m[1] !== "") startByte = parseInt(m[1], 10);
            if (m[2] !== "") endByte = Math.min(parseInt(m[2], 10), total - 1);
          }
          if (startByte > endByte || startByte >= total) {
            return new Response("Range not satisfiable", { status: 416, headers: { "Content-Range": "bytes */" + total } });
          }
          status = 206;
          headers["Content-Range"] = "bytes " + startByte + "-" + endByte + "/" + total;
        }
      }
      headers["Content-Length"] = String(endByte - startByte + 1);
      if (request.method === "HEAD") return new Response(null, { status: status, headers: headers });

      const firstChunk = Math.floor(startByte / chunkSize);
      const lastChunk = Math.floor(endByte / chunkSize);
      let ci = firstChunk;
      const stream = new ReadableStream({
        async pull(controller) {
          if (ci > lastChunk) { controller.close(); return; }
          const raw = await env.CONTENT.get("pdfc:" + id + ":" + ci, { type: "arrayBuffer" });
          if (!raw) { controller.error(new Error("missing chunk")); return; }
          const bytes = new Uint8Array(raw);
          const chunkStart = ci * chunkSize;
          const from = Math.max(0, startByte - chunkStart);
          const to = Math.min(bytes.length, endByte - chunkStart + 1);
          controller.enqueue(bytes.slice(from, to));
          ci++;
          if (ci > lastChunk) controller.close();
        },
      });
      return new Response(stream, { status: status, headers: headers });
    }

    if (p.indexOf("/api/") === 0) {
      if (/^\/api\/(auth\/|me$|slots$|book$|cancel$|pay\/|paypal\/|admin\/)/.test(p)) {
        return handleBookingApi(request, env, p);
      }
      return handleApi(request, env, p);
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }

    let resp;
    if (p === "/admin") resp = adminPage();
    else if (p === "/manage") resp = managePage();
    else if (p === "/signup") resp = authPages().signup;
    else if (p === "/login") resp = authPages().login;
    else if (p === "/account") {
      const u = await sessionUser(request, env);
      if (!u) return Response.redirect(url.origin + "/login", 302);
      resp = accountPage(u, await bookingSettings(env));
    }
    else if (p.indexOf("/booking/") === 0) {
      const u = await sessionUser(request, env);
      const id = decodeURIComponent(p.slice("/booking/".length));
      const raw = await env.CONTENT.get("booking:" + id);
      if (!raw) resp = null;
      else {
        const b = JSON.parse(raw);
        if (!u || b.studentId !== u.id) resp = null;
        else resp = bookingPage(u, b);
      }
      if (!resp) return new Response("Not found", { status: 404 });
    }
    else if (p === "/articles") resp = listPage();
    else if (p.indexOf("/articles/") === 0) resp = articlePage(decodeURIComponent(p.slice("/articles/".length)));
    else if (p === "/videos") resp = videosPage();
    else if (p.indexOf("/arabic/lesson") === 0) {
      /* a clean /arabic/lesson/<id> URL: serve the lesson page itself, never a redirect */
      /* always the fresh copy: the lesson page changes with the content, so it is never taken from the edge cache */
      const pageUrl = new URL("/arabic-lesson/", url);
      pageUrl.searchParams.set("v", String(Date.now()));
      const pageRes = await fetch(pageUrl.toString(), { headers: { "Accept": "text/html" }, cf: { cacheTtl: 0, cacheEverything: false } });
      if (!pageRes.ok) return new Response("Not found", { status: 404 });
      return new Response(pageRes.body, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" } });
    }
    else if (p === "/library" || p === "/library/") resp = libraryIndexPage();
    else if (p.indexOf("/library/") === 0) resp = libraryPage();
    else return new Response("Not found", { status: 404 });

    return new Response(resp, {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" },
    });
  },
};

// deploy trigger: ensure Brevo secret is bound to the latest worker version
