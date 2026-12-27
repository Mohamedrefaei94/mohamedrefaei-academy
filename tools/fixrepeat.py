import io

p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()

# 1) helper: jump the running surah file back to a verse's start
anchor = '  function tryRepeat() {'
helper = '''  function seekToKey(k) {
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
  }
'''
assert anchor in s
s = s.replace(anchor, helper + anchor, 1)

# 2) surah-file mode: the recitation never "ends" per ayah, so the repeat is
#    driven by the ayah the file has moved into
old = '''      if (!segEnd) {
        // one continuous file: keep the highlight on the ayah being recited
        if (!continuous) return;
        var k = keyAt(audioEl.currentTime);'''
new = '''      if (!segEnd) {
        // one continuous file: keep the highlight on the ayah being recited
        if (!continuous) return;
        var k = keyAt(audioEl.currentTime);
        if (repeatState && k) {
          if (repeatState.keys.indexOf(k) < 0) {
            if (repeatState.left > 0) {
              repeatState.left--;
              var fk = repeatState.keys[0];
              showRepInd(fk);
              seekToKey(fk);
              return;
            }
            hideRepInd();
            repeatState = null;
            stopAudio();
            return;
          }
        }'''
assert old in s
s = s.replace(old, new, 1)

# 3) starting a repeat mid-file must reset any stale repeat state on stop
s = s.replace('''    playingKey = null;
    queue = null;
    continuous = false;''', '''    playingKey = null;
    queue = null;
    continuous = false;
    if (repeatState) { repeatState = null; hideRepInd(); }''', 1)

io.open(p, 'w', encoding='utf-8').write(s)
print('patched', 'seekToKey' in s)
