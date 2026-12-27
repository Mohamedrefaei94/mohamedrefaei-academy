import io

p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()

# 1) per-ayah audio folders for the reciters that have them
anchor = '  /* ------------------------------------------------------------- repeat --- */'
block = '''  /* Repeat plays one file per ayah instead of moving a playhead inside the
     surah file: no seeking, so it behaves the same on every device. Only the
     reciters below publish a file per ayah; the rest fall back to the seek. */
  var AYAH_AUDIO = {
    123: "Alafasy_128kbps",
    53: "Abdul_Basit_Murattal_192kbps",
    51: "Abdul_Basit_Mujawwad_128kbps",
    112: "Minshawy_Murattal_128kbps",
    113: "Minshawy_Mujawwad_192kbps",
    118: "Husary_128kbps",
    74: "Hudhaify_128kbps",
    92: "Yasser_Ad-Dussary_128kbps",
    109: "Muhammad_Ayyoub_128kbps",
    30: "Ghamadi_40kbps",
    4: "Abu_Bakr_Ash-Shaatree_128kbps",
    54: "Abdurrahmaan_As-Sudais_192kbps"
  };
  function ayahAudioUrl(key) {
    var folder = AYAH_AUDIO[settings.reciter];
    if (!folder) return null;
    var q = String(key).split(":");
    if (!q[0] || !q[1]) return null;
    return "https://everyayah.com/data/" + folder + "/" +
      ("00" + q[0]).slice(-3) + ("00" + q[1]).slice(-3) + ".mp3";
  }
'''
assert anchor in s
s = s.replace(anchor, block + anchor, 1)

# 2) repeat state gains a position inside the range, and the indicator follows it
old_start = '''  function startRepeat() {
    var keys = repKeys();
    if (!keys.length) return;'''
new_start = '''  function playRepeatAyah() {
    var st = repeatState;
    if (!st) return;
    var key = st.keys[st.idx];
    showRepInd(key);
    var url = st.perAyah ? ayahAudioUrl(key) : null;
    if (!url) { playVerse(key, { scroll: true }); return; }
    $$(".ayah.playing").forEach(function (a) { a.classList.remove("playing"); });
    var el = verseByKey(key);
    if (el) {
      el.classList.add("playing");
      try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
    }
    playingKey = key;
    continuous = false;
    segEnd = 0;
    audioEl.dataset.src = url;
    audioEl.src = url;
    var pr = audioEl.play();
    if (pr && pr.catch) pr.catch(function () { toast(t("tapPlay")); });
  }
  function repAdvance() {
    var st = repeatState;
    if (!st) return;
    st.idx++;
    if (st.idx >= st.keys.length) { st.idx = 0; st.pass++; }
    if (st.pass > st.total) { hideRepInd(); repeatState = null; stopRepTimer(); stopAudio(); return; }
    repLockUntil = nowMs() + 300;
    playRepeatAyah();
  }
  function startRepeat() {
    var keys = repKeys();
    if (!keys.length) return;'''
assert old_start in s
s = s.replace(old_start, new_start, 1)

# 3) startRepeat body: use the per-ayah engine when it is available
old_body = '''    repeatState = { keys: keys, total: total, left: total - 1 };'''
new_body = '''    repeatState = { keys: keys, total: total, left: total - 1, pass: 1, idx: 0,
                    perAyah: !!ayahAudioUrl(keys[0]) };'''
assert old_body in s
s = s.replace(old_body, new_body, 1)

old_play = '''    showRepInd(keys[0]);
    playVerse(keys[0], { scroll: true });'''
new_play = '''    if (repeatState.perAyah) { playRepeatAyah(); return; }
    showRepInd(keys[0]);
    playVerse(keys[0], { scroll: true });'''
assert old_play in s
s = s.replace(old_play, new_play, 1)

# 4) the ended event advances the per-ayah repeat
old_ended = '''    audioEl.addEventListener("ended", function () {
      segEnd = 0;
      if (repeatState) { repTick(true); return; }'''
new_ended = '''    audioEl.addEventListener("ended", function () {
      segEnd = 0;
      if (repeatState && repeatState.perAyah) { repAdvance(); return; }
      if (repeatState) { repTick(true); return; }'''
assert old_ended in s
s = s.replace(old_ended, new_ended, 1)

# 5) the indicator counts passes, not remaining repeats
old_ind = '''    var done = repeatState.total - repeatState.left;'''
new_ind = '''    var done = repeatState.pass || (repeatState.total - repeatState.left);'''
assert old_ind in s
s = s.replace(old_ind, new_ind, 1)

io.open(p, 'w', encoding='utf-8').write(s)
print('ok', 'AYAH_AUDIO' in s, 'repAdvance' in s)
