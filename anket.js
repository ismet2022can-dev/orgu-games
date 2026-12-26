/* Örgü Games · oyun sonrası kısa anket / short post-game survey
   Oyuncu bir oyuna tıklar; siteye geri döndüğünde (en az 5 sn sonra) "Nasıldı?" kartı çıkar.
   Cevaplar Google Formlar'a isimsiz gider. Kişisel bilgi istenmez, çerez kullanılmaz. */
(function () {
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScdXDWGIOu2uMuoNetH65mcQ_ZkvttJLHyouWlSZVAbgPSQ8A/formResponse';
  var E = { oyun: 'entry.944310603', puan: 'entry.592960990', yorum: 'entry.1000536467', dil: 'entry.1416813038' };
  var BEK = 'orguAnketBek', CEV = 'orguAnketCevap', ENAZ = 5000, ENCOK = 6 * 3600 * 1000;
  function al(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function koy(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function dil() { return (document.documentElement.lang || 'tr').indexOf('en') === 0 ? 'en' : 'tr'; }
  var TX = {
    tr: { soru: ' nasıldı?', alt: 'Tek dokunuşla puan ver, istersen bir cümle yaz. İsimsizdir.', yer: 'Neyi sevdin, neyi değiştirelim? (isteğe bağlı)', not: 'Ad, e-posta ya da telefon yazma.', gonder: 'Gönder', gec: 'Şimdi değil', sec: 'Önce bir yüz seç', tes: 'Teşekkürler! Yorumun doğrudan bize ulaştı.', y: ['Sevmedim', 'Pek değil', 'İdare eder', 'Güzeldi', 'Bayıldım'] },
    en: { soru: ': how was it?', alt: 'Rate it with one tap and add a line if you like. It is anonymous.', yer: 'What did you like, what should we change? (optional)', not: 'Please do not write your name, e-mail or phone.', gonder: 'Send', gec: 'Not now', sec: 'Pick a face first', tes: 'Thank you! Your note reached us directly.', y: ['Did not like it', 'Not really', 'It was okay', 'Good', 'Loved it'] }
  };

  // Oyuna tıklanınca bekleyen anketi kaydet
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-anket]'); if (!a) return;
    koy(BEK, { o: a.getAttribute('data-anket'), t: Date.now() });
  }, true);

  var acik = false;
  function bak() {
    if (acik || document.visibilityState === 'hidden') return;
    var b = al(BEK); if (!b || !b.o) return;
    var gecen = Date.now() - b.t;
    if (gecen > ENCOK) { koy(BEK, null); return; }
    if (gecen < ENAZ) return;
    var cev = al(CEV) || {};
    if (cev[b.o] && Date.now() - cev[b.o] < 30 * 24 * 3600 * 1000) { koy(BEK, null); return; }
    koy(BEK, null); goster(b.o);
  }

  function stil() {
    if (document.getElementById('anketStil')) return;
    var s = document.createElement('style'); s.id = 'anketStil';
    s.textContent = '#anket{position:fixed;left:50%;bottom:16px;transform:translate(-50%,140%);z-index:90;width:min(440px,calc(100% - 24px));background:#fff;color:#0b2b2b;border-radius:22px;box-shadow:0 24px 60px -20px rgba(5,42,42,.55),0 0 0 1px #ead9c0;padding:20px 20px 16px;font:15px/1.45 Montserrat,system-ui,sans-serif;transition:transform .45s cubic-bezier(.2,.9,.25,1.15)}' +
      '#anket.gor{transform:translate(-50%,0)}#anket h3{margin:0 34px 4px 0;font:800 20px/1.25 '+"'Baloo 2'"+',system-ui,sans-serif;color:#073B3B}#anket p{margin:0 0 12px;color:#4c6866;font-size:14px}' +
      '#anket .yuz{display:flex;gap:6px;justify-content:space-between;margin-bottom:12px}#anket .yuz button{flex:1;border:2px solid #ead9c0;background:#FFF8EF;border-radius:14px;padding:8px 0 6px;font-size:26px;cursor:pointer;transition:transform .15s,border-color .15s,background .15s}' +
      '#anket .yuz button:hover{transform:translateY(-2px)}#anket .yuz button.s{border-color:#F2B134;background:#fff3d6;transform:scale(1.06)}#anket .yuz small{display:block;font-size:10.5px;color:#4c6866;margin-top:2px;line-height:1.1}' +
      '#anket textarea{width:100%;box-sizing:border-box;min-height:64px;border:1.5px solid #ead9c0;border-radius:14px;padding:10px 12px;font:inherit;resize:vertical;background:#fffdf9}#anket textarea:focus{outline:2px solid #0B6E6E;outline-offset:1px}' +
      '#anket .not{font-size:12px;color:#8a7a62;margin:6px 2px 12px}#anket .alt{display:flex;gap:8px}#anket .alt button{flex:1;border:0;border-radius:14px;padding:12px 10px;font:800 15px inherit;cursor:pointer}' +
      '#anket .gnd{background:#F2B134;color:#2a1a00;box-shadow:0 4px 0 #c58b12}#anket .gnd:active{transform:translateY(2px);box-shadow:0 2px 0 #c58b12}#anket .gec{background:#f2ece2;color:#4c6866}' +
      '#anket .x{position:absolute;right:12px;top:12px;width:32px;height:32px;border-radius:50%;border:0;background:#f2ece2;color:#4c6866;font-size:18px;cursor:pointer}#anket .uyari{color:#c0392b;font-size:13px;min-height:18px;margin:-4px 0 6px}' +
      '#anket button{text-align:center}#anket .x{display:grid;place-items:center;padding:0;width:44px;height:44px}#anket .yuz svg{width:38px;height:38px;display:block;margin:0 auto 4px;fill:#F2B134;stroke:#073B3B;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}#anket .yuz small{font-size:13px;line-height:1.15;color:#365652}#anket .not{font-size:14px}#anket p{font-size:15px}#anket .alt button{font-family:\'Baloo 2\',sans-serif;font-size:18px;min-height:48px}@media (max-width:460px){#anket .yuz{gap:4px}#anket .yuz button{padding:8px 0 6px}#anket .yuz small{font-size:12px;letter-spacing:-.03em}}@media (prefers-reduced-motion:reduce){#anket{transition:none}}';
    document.head.appendChild(s);
  }

  function goster(oyun) {
    stil(); acik = true; var T = TX[dil()], puan = 0;
    var k = document.createElement('div'); k.id = 'anket'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', oyun + T.soru);
    var yz = ['M8 17q4-5 8 0','M8.5 16q3.5-2.5 7 0','M8.5 15.5h7','M8.5 14.5q3.5 3 7 0','M7.5 13.5q4.5 6.5 9 0z'].map(function (m, j) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9 9v1.200M15 9v1.200' + m + '"/></svg>'; }).map(function (y, i) { return '<button type="button" data-p="' + (i + 1) + '" aria-label="' + T.y[i] + '">' + y + '<small>' + T.y[i] + '</small></button>'; }).join('');
    k.innerHTML = '<button class="x" type="button" aria-label="×">×</button><h3></h3><p>' + T.alt + '</p><div class="yuz">' + yz + '</div>' +
      '<textarea maxlength="500" placeholder="' + T.yer + '"></textarea><div class="not">' + T.not + '</div><div class="uyari" aria-live="polite"></div>' +
      '<div class="alt"><button class="gec" type="button">' + T.gec + '</button><button class="gnd" type="button">' + T.gonder + '</button></div>';
    k.querySelector('h3').textContent = oyun + T.soru;
    document.body.appendChild(k); requestAnimationFrame(function () { requestAnimationFrame(function () { k.classList.add('gor'); }); });
    var kap = function () { k.classList.remove('gor'); setTimeout(function () { k.remove(); acik = false; }, 450); };
    k.querySelectorAll('.yuz button').forEach(function (b) { b.onclick = function () { puan = +b.getAttribute('data-p'); k.querySelectorAll('.yuz button').forEach(function (x) { x.classList.toggle('s', x === b); }); k.querySelector('.uyari').textContent = ''; }; });
    k.querySelector('.x').onclick = kap; k.querySelector('.gec').onclick = kap;
    k.querySelector('.gnd').onclick = function () {
      if (!puan) { k.querySelector('.uyari').textContent = T.sec; return; }
      // kişisel bilgi gibi görünen kısımları gönderme / strip things that look like personal data
      var yorum = k.querySelector('textarea').value.replace(/\S+@\S+\.\S+/g, '[e-posta]').replace(/(\+?\d[\d\s().-]{8,}\d)/g, '[numara]').slice(0, 500);
      var v = new URLSearchParams(); v.append(E.oyun, oyun); v.append(E.puan, String(puan)); v.append(E.yorum, yorum); v.append(E.dil, dil());
      try { fetch(FORM, { method: 'POST', mode: 'no-cors', body: v, keepalive: true }); } catch (e) {}
      var c = al(CEV) || {}; c[oyun] = Date.now(); koy(CEV, c);
      k.innerHTML = '<h3 style="margin:0">' + T.tes + '</h3>'; setTimeout(kap, 2200);
    };
  }

  document.addEventListener('visibilitychange', bak);
  addEventListener('pageshow', function () { setTimeout(bak, 600); });
  addEventListener('focus', bak);
  setTimeout(bak, 800);
  window.orguAnketDene = goster; // elle deneme / manual test
})();
