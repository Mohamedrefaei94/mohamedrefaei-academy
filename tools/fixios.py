import io

p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()

# 1) position tracking that does not depend on timeupdate (iOS sends it rarely)
anchor = '  function tryRepeat() {'
timer = '''  /* iOS sends timeupdate far less often than a desktop browser, so the repeat
     watches the playhead on its own clock as well. */
  var repTimer = null;
  function stopRepTimer() { if (repTimer) { clearInterval(repTimer); repTimer = null; } }
  function startRepTimer() { stopRepTimer(); repTimer = setInterval(repTick, 250); }
  function repTick() {
    if (!repeatState || !audioEl) { stopRepTimer(); return; }
    if (audioEl.paused || !audioEl.duration) return;
    var k = keyAt(audioEl.currentTime);
    if (!k || repeatState.keys.indexOf(k) >= 0) return;
    if (repeatState.left > 0) {
      repeatState.left--;
      showRepInd(repeatState.keys[0]);
      seekToKey(repeatState.keys[0]);
      return;
    }
    hideRepInd();
    repeatState = null;
    stopRepTimer();
    stopAudio();
  }
'''
assert anchor in s
s = s.replace(anchor, timer + anchor, 1)

# 2) seeking back waits until the file can actually take a new position
old_seek = '''  function seekToKey(k) {
    var entry = timings && timings[k];
    if (!entry) return;
    try { audioEl.currentTime = (entry[0] || 0) / 1000; } catch (e) {}
    startedAt = nowMs();
    playingKey = k;
    $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
    var el = verseByKey(k);
    if (el) {
      el.classList.add("playing");
      try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
    }
  }'''
new_seek = '''  function seekToKey(k) {
    var entry = timings && timings[k];
    if (!entry) return;
    var at = (entry[0] || 0) / 1000;
    function place() {
      try { audioEl.currentTime = at; } catch (e) {}
      startedAt = nowMs();
      playingKey = k;
      $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
      var el = verseByKey(k);
      if (el) {
        el.classList.add("playing");
        try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
      }
      var pr = audioEl.play();
      if (pr && pr.catch) pr.catch(function () {});
    }
    if (audioEl.readyState >= 2) { place(); return; }
    audioEl.addEventListener("canplay", function once() {
      audioEl.removeEventListener("canplay", once);
      place();
    });
    try { audioEl.load(); } catch (e) {}
  }'''
assert old_seek in s
s = s.replace(old_seek, new_seek, 1)

# 3) the timer runs for the whole repeat and stops with it
s = s.replace('''    repeatState = { keys: keys, total: total, left: total - 1 };''',
              '''    repeatState = { keys: keys, total: total, left: total - 1 };
    startRepTimer();''', 1)
s = s.replace('''    if (repeatState) { repeatState = null; hideRepInd(); }''',
              '''    if (repeatState) { repeatState = null; hideRepInd(); stopRepTimer(); }''', 1)

# 4) never auto-advance to another surah while a repeat is running
old_next = '  function goNextSurahAudio() {'
new_next = '''  function goNextSurahAudio() {
    if (repeatState) { repTick(); return; }'''
assert old_next in s
s = s.replace(old_next, new_next, 1)

io.open(p, 'w', encoding='utf-8').write(s)
print('ok', 'repTick' in s)
