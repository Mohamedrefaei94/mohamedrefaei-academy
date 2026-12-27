import io

p = 'quran/assets/quran.js'
s = io.open(p, encoding='utf-8').read()

# 1) the indicator goes INSIDE the recitation range box, beside the Repeat button
old = '''      var host = document.getElementById("rrange") || document.querySelector(".rcbar");
      (host ? host.parentNode : document.body).appendChild(el);'''
new = '''      var host = document.getElementById("rrange") || document.querySelector(".rcbar");
      (host || document.body).appendChild(el);'''
assert old in s
s = s.replace(old, new, 1)

# 2) iOS/Safari: unlock the audio element on the first real touch so a later
#    programmatic play() (after a fetch) is allowed
anchor = '  function mediaSetup() {'
unlock = '''  /* iOS Safari only lets a sound start from a real tap. The first tap anywhere
     plays a silent tick, which unlocks the element for the plays that follow a
     network fetch (the ayah data). */
  var audioUnlocked = false;
  function unlockAudio() {
    if (audioUnlocked || !audioEl) return;
    audioUnlocked = true;
    try {
      var keep = audioEl.src;
      audioEl.muted = true;
      var pr = audioEl.play();
      if (pr && pr.then) pr.then(function () { audioEl.pause(); audioEl.muted = false; if (keep) audioEl.src = keep; },
                                 function () { audioEl.muted = false; if (keep) audioEl.src = keep; });
      else { audioEl.pause(); audioEl.muted = false; if (keep) audioEl.src = keep; }
    } catch (e) {}
  }
  document.addEventListener("touchend", unlockAudio, { once: true, passive: true });
  document.addEventListener("click", unlockAudio, { once: true });

'''
assert anchor in s
s = s.replace(anchor, unlock + anchor, 1)
io.open(p, 'w', encoding='utf-8').write(s)
print('js ok')

# 3) CSS: the pill sits in the bar, so it may wrap under the label
c = 'quran/assets/quran.css'
t = io.open(c, encoding='utf-8').read()
i = t.index('.rep-ind{')
j = t.index('}', i) + 1
t = t[:i] + ('.rep-ind{position:static;display:inline-flex;align-items:center;justify-content:center;'
             'max-width:100%;margin:4px auto 0;padding:5px 12px;border-radius:999px;background:var(--gold);'
             'color:#092b24;font-weight:800;font-size:12.5px;text-align:center;white-space:nowrap}') + t[j:]
io.open(c, 'w', encoding='utf-8').write(t)
print('css ok')
