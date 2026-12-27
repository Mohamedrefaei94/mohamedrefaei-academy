/* Imam Mohamed Refaei — Learn to Read: the player for the reading course.
   Nine stages in the Nour al-Bayan order, every lesson open, stars kept on the device.
   Interface text is English only. Arabic appears as the lesson itself, with the
   English meaning directly under it. */
(function () {
  var R = window.AG_READ || { stages: [], lessons: [] };
  var KEY = "read-progress-v1";
  var AR = '"Scheherazade New","Amiri","Traditional Arabic","Geeza Pro","Noto Naskh Arabic","Times New Roman",serif';
  var WELL_DONE = "/assets/audio/games-well-done.mp3";

  /* ---------- small helpers ---------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function clear(n) { while (n && n.firstChild) n.removeChild(n.firstChild); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function stageOf(id) { for (var i = 0; i < R.stages.length; i++) if (R.stages[i].id === id) return R.stages[i]; return null; }
  function lessonById(id) { for (var i = 0; i < R.lessons.length; i++) if (R.lessons[i].id === id) return R.lessons[i]; return null; }

  /* ---------- stars and progress (device only) ---------- */
  function progress() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function starsOf(id) { return progress()[id] || 0; }
  function totalStars() { var p = progress(), t = 0; for (var k in p) t += p[k]; return t; }
  function giveStars(id, n) { var p = progress(); if ((p[id] || 0) < n) { p[id] = n; save(p); } }
  function doneCount(stage) { var p = progress(), n = 0; stage.lessons.forEach(function (l) { if (p[l.id]) n++; }); return n; }
  function stageStars(stage) { var p = progress(), n = 0; stage.lessons.forEach(function (l) { n += (p[l.id] || 0); }); return n; }

  /* ---------- sound: the Sheikh's own clips ---------- */
  var player = null, doneClip = null;
  function play(url) {
    if (!url) return;
    try {
      if (!player) player = new Audio();
      player.pause(); player.src = url; player.currentTime = 0; player.volume = 1;
      var p = player.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }
  /* the same clip again with a longer gap: slower for the ear, same voice */
  function slowPlay(url) {
    if (!url) return;
    play(url);
    setTimeout(function () { play(url); }, 1100);
  }
  function praise() {
    try {
      if (!doneClip) { doneClip = new Audio(WELL_DONE); doneClip.preload = "auto"; }
      doneClip.currentTime = 0; doneClip.volume = 0.95;
      var p = doneClip.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  /* ---------- the letter, drawn: a mask of the real glyph ---------- */
  function glyphCanvas(text, w, h, size) {
    var c = document.createElement("canvas");
    c.width = w; c.height = h;
    var x = c.getContext("2d");
    x.fillStyle = "#000";
    x.textAlign = "center"; x.textBaseline = "middle";
    x.font = (size || Math.round(h * 0.62)) + "px " + AR;
    x.fillText(text, w / 2, h / 2);
    return c;
  }

  /* the lesson film: the letter is written on screen from right to left, then named */
  function film(host, text, audio, opts) {
    opts = opts || {};
    clear(host);
    var wrap = el("div", "rd-film");
    var c = document.createElement("canvas");
    c.className = "rd-film-canvas";
    var W = 520, H = 300;
    c.width = W; c.height = H;
    wrap.appendChild(c);
    var row = el("div", "rd-film-row");
    var again = el("button", "ag-btn ghost", "Play again");
    again.type = "button";
    row.appendChild(again);
    wrap.appendChild(row);
    host.appendChild(wrap);

    var mask = glyphCanvas(text, W, H, Math.round(H * 0.62));
    var maskData = mask.getContext("2d").getImageData(0, 0, W, H).data;
    var ctx = c.getContext("2d");
    var raf = null, started = false;

    function draw(front) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#f3efe2";
      ctx.fillRect(0, 0, W, H);
      // the ghost of the whole letter, so the child sees the shape first
      ctx.globalAlpha = 0.18;
      ctx.drawImage(mask, 0, 0);
      ctx.globalAlpha = 1;
      // the part already written: everything right of the front
      var cut = Math.round(W * (1 - front));
      ctx.save();
      ctx.beginPath();
      ctx.rect(cut, 0, W - cut, H);
      ctx.clip();
      ctx.drawImage(mask, 0, 0);
      ctx.restore();
      // the pen
      if (front < 1) {
        ctx.fillStyle = "#d6ad58";
        ctx.beginPath();
        ctx.arc(cut, H / 2, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function run() {
      if (raf) cancelAnimationFrame(raf);
      draw(0);
      var t0 = null, dur = opts.duration || 1500;
      if (!started) { started = true; if (audio) setTimeout(function () { play(audio); }, 120); }
      else if (audio) play(audio);
      function step(ts) {
        if (t0 === null) t0 = ts;
        var f = Math.min(1, (ts - t0) / dur);
        draw(f);
        if (f < 1) raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
    }
    again.onclick = run;
    run();
    return { run: run, mask: mask, maskData: maskData, W: W, H: H };
  }

  /* ---------- tracing, with a real check against the letter's own shape ---------- */
  function tracer(host, glyph, onDone) {
    clear(host);
    var W = 520, H = 300;
    var mask = glyphCanvas(glyph, W, H, Math.round(H * 0.62));
    var md = mask.getContext("2d").getImageData(0, 0, W, H).data;
    var c = document.createElement("canvas");
    c.className = "rd-trace-canvas";
    c.width = W; c.height = H;
    var ctx = c.getContext("2d");
    var points = [], drawing = false;

    function paint() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#f3efe2";
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.22;
      ctx.drawImage(mask, 0, 0);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#092b24";
      ctx.lineWidth = 14;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      for (var i = 0; i < points.length; i++) {
        var p = points[i];
        if (i === 0 || p.newStroke) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    function at(e) {
      var r = c.getBoundingClientRect();
      var t = e.touches ? e.touches[0] : e;
      return { x: (t.clientX - r.left) * (W / r.width), y: (t.clientY - r.top) * (H / r.height) };
    }
    function start(e) { e.preventDefault(); drawing = true; var p = at(e); p.newStroke = true; points.push(p); paint(); }
    function move(e) { if (!drawing) return; e.preventDefault(); points.push(at(e)); paint(); }
    function end() { drawing = false; if (points.length) check(); }

    c.addEventListener("pointerdown", start);
    c.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    c.addEventListener("touchstart", start, { passive: false });
    c.addEventListener("touchmove", move, { passive: false });
    c.addEventListener("touchend", end);

    var row = el("div", "rd-film-row");
    var clearBtn = el("button", "ag-btn ghost", "Clear");
    clearBtn.type = "button";
    clearBtn.onclick = function () { points = []; paint(); fb.textContent = ""; fb.className = "ag-fb"; };
    row.appendChild(clearBtn);
    host.appendChild(c);
    host.appendChild(row);
    var fb = el("div", "ag-fb");
    host.appendChild(fb);

    function ink(x, y) {
      if (x < 0 || y < 0 || x >= W || y >= H) return false;
      return md[(y * W + x) * 4 + 3] > 40;
    }
    function nearInk(x, y, r) {
      for (var dx = -r; dx <= r; dx += 3) for (var dy = -r; dy <= r; dy += 3) if (ink(Math.round(x + dx), Math.round(y + dy))) return true;
      return false;
    }
    function check() {
      var inside = 0, outside = 0;
      points.forEach(function (p) { if (nearInk(p.x, p.y, 8)) inside++; else outside++; });
      var inkPixels = [], step = 4;
      for (var y = 0; y < H; y += step) for (var x = 0; x < W; x += step) if (ink(x, y)) inkPixels.push([x, y]);
      var covered = 0;
      inkPixels.forEach(function (q) {
        for (var i = 0; i < points.length; i++) {
          var dx = points[i].x - q[0], dy = points[i].y - q[1];
          if (dx * dx + dy * dy < 18 * 18) { covered++; return; }
        }
      });
      var cover = inkPixels.length ? covered / inkPixels.length : 0;
      var onLetter = (inside + outside) ? inside / (inside + outside) : 0;
      var ok = cover >= 0.3 && onLetter >= 0.45;
      fb.className = "ag-fb " + (ok ? "ok" : "no");
      fb.textContent = ok
        ? "Good tracing. You followed the letter."
        : "Nearly there. Follow the grey letter once more, slowly.";
      if (ok && onDone) onDone(cover, onLetter);
      return { cover: cover, onLetter: onLetter, ok: ok };
    }
    paint();
    return { check: check, points: function () { return points; } };
  }

  /* ---------- a question ---------- */
  function ask(host, q, onDone) {
    clear(host);
    if (q.q) host.appendChild(el("div", "ag-prompt", esc(q.q)));
    if (q.show && q.show.ar) {
      var show = el("div", "ag-ar" + (q.show.big ? " big" : ""), esc(q.show.ar));
      host.appendChild(show);
      if (q.show.en) host.appendChild(el("div", "ag-en", esc(q.show.en)));
    }
    if (q.play) {
      var acts = el("div", "ag-actions");
      var lb = el("button", "ag-btn ghost", "Listen");
      lb.type = "button";
      lb.onclick = function () { play(q.play); };
      acts.appendChild(lb);
      host.appendChild(acts);
      setTimeout(function () { play(q.play); }, 220);
    }
    var opts = el("div", "ag-opts");
    var fb = el("div", "ag-fb");
    var answered = false;
    q.opts.forEach(function (o, i) {
      var b = el("button", "ag-opt");
      b.type = "button";
      if (o.ar) b.appendChild(el("span", "ag-opt-ar" + (o.big ? " big" : ""), esc(o.ar)));
      if (o.t) b.appendChild(el("span", "ag-opt-en", esc(o.t)));
      if (o.sub) b.appendChild(el("span", "ag-opt-sub", esc(o.sub)));
      b.onclick = function () {
        if (answered) return;
        if (i === q.a) {
          answered = true;
          b.classList.add("correct");
          fb.className = "ag-fb ok";
          fb.textContent = "Correct.";
          setTimeout(function () { onDone(true); }, 500);
        } else {
          b.classList.add("wrong");
          fb.className = "ag-fb no";
          fb.textContent = q.hint || "Try again. Look at the lesson, then choose again.";
          onDone(false, true);
        }
      };
      opts.appendChild(b);
    });
    host.appendChild(opts);
    host.appendChild(fb);
  }

  /* ---------- reading a word in pieces ---------- */
  function chunkPlayer(host, opts) {
    var chunks = opts.chunks || [];
    var i = 0, whole = false;
    clear(host);
    var panel = el("div", "rd-chunks");
    host.appendChild(panel);

    var bar = el("div", "ag-bar");
    var back = el("button", "ag-back", "\u2190 Lesson");
    back.type = "button";
    back.onclick = function () { opts.onClose(); };
    bar.appendChild(back);
    bar.appendChild(el("div", "ag-meta", "Read it in pieces"));
    panel.appendChild(bar);

    var strip = el("div", "rd-whole");
    panel.appendChild(strip);
    var big = el("div", "rd-chunk-big");
    panel.appendChild(big);
    var meta = el("div", "rd-meta rd-center");
    panel.appendChild(meta);
    if (opts.en) panel.appendChild(el("div", "ag-en", esc(opts.en)));
    var acts = el("div", "ag-actions");
    panel.appendChild(acts);

    function paint() {
      clear(strip);
      chunks.forEach(function (c, k) {
        strip.appendChild(el("span", "rd-whole-part" + (!whole && k === i ? " on" : ""), esc(c)));
      });
      if (whole) {
        big.textContent = chunks.join("");
        big.classList.add("whole");
        meta.textContent = "The whole word";
      } else {
        big.textContent = chunks[i];
        big.classList.remove("whole");
        meta.textContent = "Part " + (i + 1) + " of " + chunks.length;
      }
      clear(acts);
      if (opts.audio) {
        var hear = el("button", "ag-btn", "Hear the word");
        hear.type = "button";
        hear.onclick = function () { play(opts.audio); };
        acts.appendChild(hear);
        var slow = el("button", "ag-btn ghost", "Slower");
        slow.type = "button";
        slow.onclick = function () { slowPlay(opts.audio); };
        acts.appendChild(slow);
      }
      var again = el("button", "ag-btn ghost", "Again");
      again.type = "button";
      again.onclick = function () { if (opts.audio) play(opts.audio); else { big.classList.remove("pulse"); void big.offsetWidth; big.classList.add("pulse"); } };
      acts.appendChild(again);
      if (!whole) {
        var next = el("button", "ag-btn", i + 1 < chunks.length ? "Next part" : "Read the whole word");
        next.type = "button";
        next.onclick = function () {
          if (i + 1 < chunks.length) { i++; paint(); }
          else { whole = true; paint(); if (opts.audio) play(opts.audio); }
        };
        acts.appendChild(next);
      } else {
        var start = el("button", "ag-btn ghost", "Start again");
        start.type = "button";
        start.onclick = function () { whole = false; i = 0; paint(); };
        acts.appendChild(start);
        var done = el("button", "ag-btn", "Done");
        done.type = "button";
        done.onclick = function () { opts.onClose(); };
        acts.appendChild(done);
      }
    }
    paint();
  }

  /* ---------- progress and the certificate ---------- */
  function stageDone(s) { return s.lessons.every(function (l) { return starsOf(l.id) > 0; }); }
  function childName() { try { return localStorage.getItem("read-name") || ""; } catch (e) { return ""; } }
  function setChildName(n) { try { localStorage.setItem("read-name", n); } catch (e) {} }
  function todayText() {
    try { return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return ""; }
  }

  function certificateHTML(stage, name) {
    var who = name || "The student";
    return "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><title>Certificate</title>" +
      "<style>@page{size:A4 landscape;margin:0}" +
      "body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#faf8f1;color:#26342e}" +
      ".c{width:96%;max-width:1000px;margin:16px auto;border:3px solid #d6ad58;border-radius:18px;padding:44px 40px;text-align:center;position:relative;background:#fffdf6}" +
      ".c h1{font-size:15px;letter-spacing:3px;color:#0f6b52;text-transform:uppercase;margin:0 0 18px}" +
      ".c h2{font-size:34px;color:#092b24;margin:0 0 6px}" +
      ".c .n{font-size:40px;color:#092b24;font-weight:800;margin:18px 0 6px;border-bottom:2px solid #e6dfc9;display:inline-block;padding:0 24px 6px}" +
      ".c p{font-size:17px;line-height:1.7;margin:6px 0;color:#3c4a44}" +
      ".c .s{font-size:26px;color:#0f6b52;font-weight:800;margin:10px 0}" +
      ".c .f{margin-top:26px;font-size:13px;color:#7b8a82}" +
      ".c .o{position:absolute;inset:0;opacity:.07;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><g fill='none' stroke='%23092b24' stroke-width='1.4'><path d='M60 6 74 32 100 46 74 60 60 86 46 60 20 46 46 32Z'/></g></svg>\");background-size:120px 120px}" +
      ".c>*{position:relative}" +
      "</style></head><body><div class='c'><div class='o'></div>" +
      "<h1>Imam Mohamed Refaei &middot; Learn to Read</h1>" +
      "<h2>Reading Progress Certificate</h2>" +
      "<p>This records the lessons completed in the Learn to Read section.</p>" +
      "<div class='n'>" + esc(who) + "</div>" +
      "<p>completed</p><div class='s'>" + esc(stage.title) + "</div>" +
      "<p>" + stage.lessons.length + " lessons, with practice and a test for each one.</p>" +
      "<p>" + todayText() + "</p>" +
      "<div class='f'>Teacher: Imam Mohamed Refaei &middot; mohamedrefaei.com/read</div>" +
      "</div></body></html>";
  }
  function openCertificate(stage) {
    var w = window.open("", "_blank");
    if (!w) return;
    w.document.open(); w.document.write(certificateHTML(stage, childName())); w.document.close();
    setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 400);
  }
  function saveCertificateImage(stage) {
    var W = 1400, H = 990;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d");
    x.fillStyle = "#fffdf6"; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#d6ad58"; x.lineWidth = 8; x.strokeRect(24, 24, W - 48, H - 48);
    x.textAlign = "center";
    x.fillStyle = "#0f6b52"; x.font = "600 26px Arial"; x.fillText("Imam Mohamed Refaei · LEARN TO READ", W / 2, 150);
    x.fillStyle = "#092b24"; x.font = "800 52px Arial"; x.fillText("Reading Progress Certificate", W / 2, 230);
    x.fillStyle = "#3c4a44"; x.font = "400 24px Arial";
    x.fillText("This records the lessons completed in the Learn to Read section.", W / 2, 290);
    x.fillStyle = "#092b24"; x.font = "800 56px Arial";
    x.fillText(childName() || "The student", W / 2, 400);
    x.strokeStyle = "#e6dfc9"; x.lineWidth = 2;
    x.beginPath(); x.moveTo(W / 2 - 260, 430); x.lineTo(W / 2 + 260, 430); x.stroke();
    x.fillStyle = "#3c4a44"; x.font = "400 24px Arial"; x.fillText("completed", W / 2, 480);
    x.fillStyle = "#0f6b52"; x.font = "800 44px Arial"; x.fillText(stage.title, W / 2, 540);
    x.fillStyle = "#3c4a44"; x.font = "400 22px Arial";
    x.fillText(stage.lessons.length + " lessons, with practice and a test for each one.", W / 2, 590);
    x.fillText(todayText(), W / 2, 640);
    x.fillStyle = "#7b8a82"; x.font = "400 18px Arial";
    x.fillText("Teacher: Imam Mohamed Refaei · mohamedrefaei.com/read", W / 2, H - 80);
    try {
      var a = document.createElement("a");
      a.download = "learn-to-read-" + stage.id + ".png";
      a.href = c.toDataURL("image/png");
      a.click();
    } catch (e) {}
  }

  function progressScreen(root, opts) {
    opts = opts || {};
    clear(root);
    var wrap = el("div", "ag rd");
    root.appendChild(wrap);
    var bar = el("div", "ag-bar");
    var back = el("button", "ag-back", "\u2190 Learn to Read");
    back.type = "button";
    back.onclick = function () { mount(root, opts); };
    bar.appendChild(back);
    bar.appendChild(el("div", "ag-meta", "My progress"));
    wrap.appendChild(bar);

    var head = el("div", "ag-head");
    var left = el("div");
    left.appendChild(el("div", "ag-title", "My progress"));
    left.appendChild(el("div", "ag-sub", "Kept on this device. No account and no sign-up."));
    head.appendChild(left);
    head.appendChild(el("div", "ag-score", "Stars <b>" + totalStars() + "</b>"));
    wrap.appendChild(head);

    var nameRow = el("div", "rd-name");
    nameRow.appendChild(el("label", "", "Name on the certificate"));
    var inp = document.createElement("input");
    inp.type = "text"; inp.value = childName(); inp.placeholder = "Your name";
    inp.className = "ag-search rd-name-input";
    inp.oninput = function () { setChildName(inp.value.trim()); };
    nameRow.appendChild(inp);
    wrap.appendChild(nameRow);

    var list = el("div", "rd-stages");
    wrap.appendChild(list);
    R.stages.forEach(function (s) {
      var done = doneCount(s), all = stageDone(s);
      var card = el("div", "rd-stage" + (all ? " done" : ""));
      card.appendChild(el("div", "rd-num", String(s.n)));
      var body = el("div", "rd-body");
      body.appendChild(el("div", "rd-title", esc(s.title) + ' <span class="rd-ar">' + esc(s.ar) + "</span>"));
      var p = el("div", "ag-progress");
      var fill = el("i");
      fill.style.width = Math.round(done / s.lessons.length * 100) + "%";
      p.appendChild(fill);
      body.appendChild(p);
      body.appendChild(el("div", "rd-meta", done + " of " + s.lessons.length + " lessons done · " + (s.lessons.length - done) + " left · " + stageStars(s) + " stars"));
      if (all) {
        var acts = el("div", "ag-actions");
        var pr = el("button", "ag-btn", "Print the certificate");
        pr.type = "button";
        pr.onclick = function () { openCertificate(s); };
        acts.appendChild(pr);
        var sv = el("button", "ag-btn ghost", "Save as image");
        sv.type = "button";
        sv.onclick = function () { saveCertificateImage(s); };
        acts.appendChild(sv);
        body.appendChild(acts);
        body.appendChild(el("div", "rd-done", "You finished " + esc(s.title) + "."));
      }
      card.appendChild(body);
      list.appendChild(card);
    });
  }

  /* ---------- the picture of a lesson ---------- */
  function artFor(pic) {
    if (!pic || !window.AG_ART) return "";
    if (pic.key && window.AG_ART.svg[pic.key]) return window.AG_ART.svg[pic.key]();
    return window.AG_ART.forWord(pic.ar);
  }
  function artBlock(pic, cls) {
    var d = el("div", cls || "rd-art");
    d.innerHTML = artFor(pic);
    return d;
  }

  /* ---------- the hub ---------- */
  function mount(root, opts) {
    opts = opts || {};
    clear(root);
    var wrap = el("div", "ag rd" + (opts.inSheet ? " in-sheet" : ""));
    root.appendChild(wrap);

    var head = el("div", "ag-head");
    var left = el("div");
    if (!opts.hideTitle) {
      left.appendChild(el("div", "ag-title", "Learn to Read"));
      left.appendChild(el("div", "ag-sub", "Nine stages in the Nour al-Bayan order. Every lesson is open: watch it, practise it, then take the short test."));
    }
    head.appendChild(left);
    var score = el("div", "ag-score", "Stars <b>" + totalStars() + "</b>");
    head.appendChild(score);
    wrap.appendChild(head);
    var topRow = el("div", "ag-actions rd-toprow");
    var prg = el("button", "ag-btn ghost", "My progress");
    prg.type = "button";
    prg.onclick = function () { progressScreen(root, opts); };
    topRow.appendChild(prg);
    wrap.appendChild(topRow);

    if (!opts.hideGuide && window.AG_ART) {
      var guide = el("div", "rd-guide");
      var face = el("div", "rd-guide-face");
      face.innerHTML = window.AG_ART.svg.boy();
      guide.appendChild(face);
      guide.appendChild(el("div", "rd-guide-say", "Assalamu alaikum. Let us read together, one letter at a time."));
      wrap.appendChild(guide);
    }

    var list = el("div", "rd-stages");
    wrap.appendChild(list);
    R.stages.forEach(function (s) {
      var done = doneCount(s), stars = stageStars(s), max = s.lessons.length * 3;
      var card = el("button", "rd-stage");
      card.type = "button";
      var num = el("div", "rd-num", String(s.n));
      card.appendChild(num);
      var body = el("div", "rd-body");
      body.appendChild(el("div", "rd-title", esc(s.title) + ' <span class="rd-ar">' + esc(s.ar) + "</span>"));
      body.appendChild(el("div", "rd-sub", esc(s.sub)));
      var bar = el("div", "ag-progress");
      var fill = el("i");
      fill.style.width = (s.lessons.length ? Math.round(done / s.lessons.length * 100) : 0) + "%";
      bar.appendChild(fill);
      body.appendChild(bar);
      body.appendChild(el("div", "rd-meta", done + " of " + s.lessons.length + " lessons · " + stars + " of " + max + " stars"));
      var strip = el("div", "rd-strip");
      s.lessons.filter(function (l) { return l.picture || l.glyph; }).slice(0, 4).forEach(function (l) {
        var t = el("div", "rd-thumb");
        t.innerHTML = l.picture ? artFor(l.picture) : (window.AG_ART ? window.AG_ART.glyph(l.glyph) : "");
        strip.appendChild(t);
      });
      if (strip.children.length) body.appendChild(strip);
      card.appendChild(body);
      card.onclick = function () { openStage(root, s.id, opts); };
      list.appendChild(card);
    });
    if (opts.onBack) {
      var back = el("div", "ag-actions");
      var b = el("button", "ag-btn ghost", "\u2190 Games");
      b.type = "button";
      b.onclick = function () { opts.onBack(root, opts); };
      back.appendChild(b);
      wrap.appendChild(back);
    }
  }

  /* ---------- one stage ---------- */
  function openStage(root, id, opts) {
    var s = stageOf(id);
    if (!s) return mount(root, opts);
    opts = opts || {};
    clear(root);
    var wrap = el("div", "ag rd" + (opts.inSheet ? " in-sheet" : ""));
    root.appendChild(wrap);

    var bar = el("div", "ag-bar");
    var back = el("button", "ag-back", "\u2190 Stages");
    back.type = "button";
    back.onclick = function () { mount(root, opts); };
    bar.appendChild(back);
    bar.appendChild(el("div", "ag-meta", "Stage " + s.n + " of " + R.stages.length));
    wrap.appendChild(bar);

    var head = el("div", "ag-head");
    var left = el("div");
    left.appendChild(el("div", "ag-title", esc(s.title) + ' <span class="rd-ar">' + esc(s.ar) + "</span>"));
    left.appendChild(el("div", "ag-sub", esc(s.sub)));
    head.appendChild(left);
    head.appendChild(el("div", "ag-score", "Stars <b>" + stageStars(s) + "</b>"));
    wrap.appendChild(head);

    var bar2 = el("div", "ag-progress rd-stage-progress");
    var fill = el("i");
    fill.style.width = Math.round(doneCount(s) / s.lessons.length * 100) + "%";
    bar2.appendChild(fill);
    wrap.appendChild(bar2);
    wrap.appendChild(el("div", "rd-meta", doneCount(s) + " of " + s.lessons.length + " lessons done"));

    var rows = el("div", "rd-lessons");
    s.lessons.forEach(function (l) {
      var st = starsOf(l.id);
      var row = el("button", "rd-lesson" + (st ? " done" : ""));
      row.type = "button";
      row.appendChild(el("div", "rd-lnum", String(l.n)));
      var body = el("div", "rd-body");
      body.appendChild(el("div", "rd-ltitle", esc(l.title)));
      body.appendChild(el("div", "rd-lsub", esc(l.sub)));
      row.appendChild(body);
      row.appendChild(el("div", "rd-stars", st ? "\u2605".repeat(st) : ""));
      row.onclick = function () { openLesson(root, l.id, opts); };
      rows.appendChild(row);
    });
    wrap.appendChild(rows);
  }

  /* ---------- one lesson ---------- */
  function openLesson(root, id, opts) {
    var L = lessonById(id);
    if (!L) return mount(root, opts);
    opts = opts || {};
    var s = stageOf(L.stage);
    clear(root);
    var wrap = el("div", "ag rd" + (opts.inSheet ? " in-sheet" : ""));
    root.appendChild(wrap);

    var bar = el("div", "ag-bar");
    var back = el("button", "ag-back", "\u2190 Lessons");
    back.type = "button";
    back.onclick = function () { openStage(root, s.id, opts); };
    bar.appendChild(back);
    bar.appendChild(el("div", "ag-meta", "Stage " + s.n + " · Lesson " + L.n + " of " + s.lessons.length));
    if (L.audio) {
      var lb = el("button", "ag-btn ghost", L.audioLabel || "Listen");
      lb.type = "button";
      lb.onclick = function () { play(L.audio); };
      bar.appendChild(lb);
    }
    wrap.appendChild(bar);

    var steps = el("div", "rd-steps");
    var dots = ["Teach", "Practise", "Test"].map(function (t) {
      var d = el("span", "rd-dot", t);
      steps.appendChild(d);
      return d;
    });
    wrap.appendChild(steps);

    var body = el("div", "ag-stage");
    wrap.appendChild(body);
    var mistakes = 0;

    function mark(step) {
      dots.forEach(function (d, i) { d.className = "rd-dot" + (i < step ? " done" : (i === step ? " on" : "")); });
    }

    function teach() {
      mark(0);
      clear(body);
      body.appendChild(el("div", "ag-title rd-lesson-title", esc(L.title)));
      if (L.sub) body.appendChild(el("div", "ag-sub", esc(L.sub)));
      var filmHost = el("div");
      if (L.words && L.words.length) filmHost.className = "ag-ayah-wrap";
      body.appendChild(filmHost);
      film(filmHost, L.teach.ar, L.audio);
      if (L.teach.en) body.appendChild(el("div", "ag-en rd-meaning", esc(L.teach.en)));
      if (L.picture) {
        var withGuide = el("div", "rd-withguide");
        if (window.AG_ART) { var gd = el("div", "rd-guide-small"); gd.innerHTML = window.AG_ART.svg.boy(); withGuide.appendChild(gd); }
        /* the word first, then its picture, then the English meaning */
        body.appendChild(el("div", "rd-art-cap rd-art-cap-top", '<span class="rd-art-ar">' + esc(L.picture.ar) + "</span>"));
        var artWrap = el("div", "rd-art-inline");
        artWrap.appendChild(artBlock(L.picture));
        withGuide.appendChild(artWrap);
        body.appendChild(withGuide);
        body.appendChild(el("div", "rd-art-cap", '<span class="rd-art-en">' + esc(L.picture.en) + "</span>"));
      } else if (L.glyph && window.AG_ART) {
        var g = el("div", "rd-art");
        g.innerHTML = window.AG_ART.glyph(L.glyph);
        body.appendChild(g);
      }
      (L.teach.lines || []).forEach(function (t) { body.appendChild(el("p", "rd-line", esc(t))); });

      if (L.chunks && L.chunks.length > 1) {
        var pieceRow = el("div", "ag-actions");
        var pb2 = el("button", "ag-btn", "Read it in pieces");
        pb2.type = "button";
        pb2.onclick = function () {
          chunkPlayer(body, {
            chunks: L.chunks, audio: L.audio, en: L.sub,
            onClose: function () { teach(); }
          });
        };
        pieceRow.appendChild(pb2);
        body.appendChild(pieceRow);
      }
      if (L.words && L.words.length) {
        body.appendChild(el("div", "rd-label", "Tap any word to read it in pieces"));
        var wrow = el("div", "rd-words");
        L.words.forEach(function (w) {
          var wb = el("button", "rd-word", esc(w.ar));
          wb.type = "button";
          wb.onclick = function () {
            chunkPlayer(body, {
              chunks: w.chunks, audio: null, en: "",
              onClose: function () { teach(); }
            });
          };
          wrow.appendChild(wb);
        });
        body.appendChild(wrow);
      }
      if (L.trace) {
        body.appendChild(el("div", "rd-label", "Trace the letter with your finger"));
        var traceHost = el("div");
        body.appendChild(traceHost);
        tracer(traceHost, L.trace);
      }
      var acts = el("div", "ag-actions");
      var next = el("button", "ag-btn", "Practise");
      next.type = "button";
      next.onclick = practice;
      acts.appendChild(next);
      body.appendChild(acts);
      try { wrap.scrollIntoView({ block: "start", behavior: "smooth" }); } catch (e) {}
    }

    function runList(list, done) {
      var i = 0;
      function one() {
        if (i >= list.length) return done();
        var q = list[i];
        ask(body, q, function (ok, retry) {
          if (ok) { i++; setTimeout(one, 120); }
          else if (retry) { mistakes++; }
        });
      }
      one();
    }

    function practice() {
      mark(1);
      clear(body);
      body.appendChild(el("div", "ag-prompt", "Practise: " + esc(L.title)));
      var host = el("div");
      body.appendChild(host);
      var i = 0;
      function one() {
        if (i >= L.practice.length) return test();
        ask(host, L.practice[i], function (ok, retry) {
          if (ok) { i++; setTimeout(one, 120); } else if (retry) { mistakes++; }
        });
      }
      one();
    }

    function test() {
      mark(2);
      clear(body);
      body.appendChild(el("div", "ag-prompt", "Short test"));
      var host = el("div");
      body.appendChild(host);
      var i = 0, right = 0;
      function one() {
        if (i >= L.test.length) return result(right);
        ask(host, L.test[i], function (ok, retry) {
          if (ok) { i++; right++; setTimeout(one, 120); } else if (retry) { mistakes++; }
        });
      }
      one();
    }

    function result(right) {
      mark(3);
      clear(body);
      var stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
      giveStars(L.id, stars);
      body.appendChild(el("div", "ag-big", right + " of " + L.test.length));
      body.appendChild(el("p", "", stars === 3 ? "Excellent. You finished the lesson." : "Good work. Try the lesson again for three stars."));
      var st = el("div", "ag-stars");
      for (var i = 0; i < stars; i++) st.appendChild(el("span", "", "\u2605"));
      body.appendChild(st);
      praise();

      var acts = el("div", "ag-actions");
      var idx = s.lessons.indexOf(L);
      var nextL = s.lessons[idx + 1];
      if (nextL) {
        var nb = el("button", "ag-btn", "Next lesson");
        nb.type = "button";
        nb.onclick = function () { openLesson(root, nextL.id, opts); };
        acts.appendChild(nb);
      }
      var again = el("button", "ag-btn ghost", "Repeat the lesson");
      again.type = "button";
      again.onclick = function () { openLesson(root, L.id, opts); };
      acts.appendChild(again);
      var backS = el("button", "ag-btn ghost", "All lessons");
      backS.type = "button";
      backS.onclick = function () { openStage(root, s.id, opts); };
      acts.appendChild(backS);
      body.appendChild(acts);

      if (stageDone(s)) {
        var fin = el("div", "rd-finished");
        fin.appendChild(el("div", "rd-finished-t", "You finished " + esc(s.title) + "."));
        var cbtn = el("button", "ag-btn", "Certificate");
        cbtn.type = "button";
        cbtn.onclick = function () { progressScreen(root, opts); };
        fin.appendChild(cbtn);
        body.appendChild(fin);
      }
      /* the Sheikh decided no lesson PDFs on the site for now - the row stays out until he asks for it */
      if (false && L.pdf) {
        var pdfRow = el("div", "rd-pdf");
        var a = el("a", "ag-btn ghost", "Full lesson file");
        a.href = L.pdf;
        a.target = "_blank";
        a.rel = "noopener";
        pdfRow.appendChild(a);
        pdfRow.appendChild(el("div", "rd-pdf-note", "The full written lesson that covers this one, from the How to Read the Quran series."));
        body.appendChild(pdfRow);
      }
      try { wrap.scrollIntoView({ block: "start", behavior: "smooth" }); } catch (e) {}
    }

    teach();
  }

  window.RefaeiRead = {
    mount: mount,
    progress: progressScreen,
    openStage: openStage,
    openLesson: openLesson,
    stages: R.stages,
    lessons: R.lessons,
    count: R.count,
    stars: totalStars,
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} }
  };
})();
