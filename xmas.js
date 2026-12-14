/* ============================================================
   Пекарна Еклерия — коледна украса + подарък с пожелание за деня
   Active 14.12.2026 – 04.01.2027 (switches itself off on 05.01).
   <body data-xmas="1..5"> picks the decoration style.
   ============================================================ */
(function () {
  "use strict";
  var body = document.body;
  var variant = body && body.getAttribute("data-xmas");
  if (!variant) return;

  var START = new Date(2026, 11, 14);   // 14 Dec 2026
  var END = new Date(2027, 0, 5);       // first day WITHOUT decorations
  var preview = body.hasAttribute("data-xmas-preview");

  /* ---------- date (a ?day=24.12 parameter lets you preview another day) ---------- */
  var today = new Date();
  var dayParam = null;
  try { dayParam = new URLSearchParams(location.search).get("day"); } catch (e) {}
  function parseDay(s) {
    var m = /^(\d{1,2})\.(\d{1,2})$/.exec(s || "");
    if (!m) return null;
    var d = +m[1], mo = +m[2];
    return new Date(mo === 1 ? 2027 : 2026, mo - 1, d);
  }
  if (preview && parseDay(dayParam)) today = parseDay(dayParam);
  var inSeason = today >= START && today < END;
  if (!inSeason && !preview) return;
  if (!inSeason) today = new Date(START);

  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  root.classList.add("xmas", "xmas-v" + variant);

  /* ---------- wishes ---------- */
  var WISHES = {
    "12-14": { bg: "Нека седмицата ви има вкус на [шоколад] и започне с усмивка, която стига за целия ден.", en: "May your week taste of [chocolate] and begin with a smile that lasts all day.", link: "#service-delivery" },
    "12-15": { bg: "Кажете днес едно сърдечно „благодаря“ — най-сладкото нещо, което не струва нищо.", en: "Say a heartfelt “thank you” today — the sweetest thing that costs nothing." },
    "12-16": { bg: "Малките радости правят големите дни. Позволете си поне една днес.", en: "Small joys make big days. Allow yourself at least one today." },
    "12-17": { bg: "Нека домът ви се изпълни с топлина, смях и хората, които обичате.", en: "May your home be filled with warmth, laughter and the people you love." },
    "12-18": { bg: "Петък е — време за топъл чай, хубав разговор и нещо сладко за душата.", en: "It’s Friday — time for warm tea, good conversation and something sweet for the soul." },
    "12-19": { bg: "Подарете си време само за себе си. Заслужавате го.", en: "Give yourself some time that is only yours. You deserve it." },
    "12-20": { bg: "Нека неделята ви бъде бавна, уютна и пълна с хубави мисли.", en: "May your Sunday be slow, cosy and full of good thoughts." },
    "12-21": { bg: "От днес дните стават по-дълги — нека и радостта ви расте с всеки изминал ден.", en: "From today the days grow longer — may your joy grow with every one of them." },
    "12-22": { bg: "Добротата е като топъл хляб — колкото повече я споделяте, толкова повече я има.", en: "Kindness is like warm bread — the more you share it, the more there is." },
    "12-23": { bg: "Нека суетнята утихне и остане само най-важното — хората до вас.", en: "May the rush fade away and leave only what matters most — the people beside you." },
    "12-24": { hbg: "Светла Бъдни вечер!", hen: "A peaceful Christmas Eve!", bg: "Нека трапезата ви е богата, а сърцата — пълни с обич и мир.", en: "May your table be generous and your hearts full of love and peace." },
    "12-25": { hbg: "Весела Коледа!", hen: "Merry Christmas!", bg: "Нека чудото на празника остане в дома ви през цялата година.", en: "May the magic of Christmas stay in your home all year long." },
    "12-26": { bg: "Нека празничното настроение продължи — с още смях, прегръдки и споделени сладки мигове.", en: "May the festive mood carry on — with more laughter, hugs and sweet moments shared." },
    "12-27": { bg: "Благодарете на годината за всичко, на което ви научи, и посрещнете следващата с усмивка.", en: "Thank this year for everything it taught you, and greet the next one with a smile." },
    "12-28": { bg: "Вярвайте в хубавото — то вече е на път към вас.", en: "Believe in good things — they are already on their way to you." },
    "12-29": { bg: "Нека всяка мечта, която носите в сърцето си, намери своя път към сбъдване.", en: "May every dream you carry in your heart find its way to coming true." },
    "12-30": { bg: "Една година свършва, но най-хубавите ви страници тепърва предстоят.", en: "One year is ending, but your best pages are still to be written." },
    "12-31": { hbg: "Наздраве за новата година!", hen: "Cheers to the new year!", bg: "Изпратете старата година с благодарност и посрещнете новата с отворено сърце.", en: "See the old year off with gratitude and welcome the new one with an open heart." },
    "01-01": { hbg: "Честита Нова година!", hen: "Happy New Year!", bg: "Нека 2027-а ви донесе здраве, любов и много сладки поводи за радост.", en: "May 2027 bring you health, love and plenty of sweet reasons to smile." },
    "01-02": { hbg: "Честита Нова година!", hen: "Happy New Year!", bg: "Нека всеки нов ден е като чиста страница — изпишете я с усмивки.", en: "May every new day be a blank page — fill it with smiles." },
    "01-03": { hbg: "Честита Нова година!", hen: "Happy New Year!", bg: "Пожелаваме ви смелост за новите начала и сили за всичко, което обичате.", en: "We wish you courage for new beginnings and strength for everything you love." },
    "01-04": { hbg: "Честита Нова година!", hen: "Happy New Year!", bg: "Нека първата работна седмица на годината ви донесе успех, вдъхновение и сладки мигове.", en: "May the first working week of the year bring you success, inspiration and sweet moments." }
  };
  var TXT = {
    bg: { wishFor: "Пожелание за", months: ["януари", "", "", "", "", "", "", "", "", "", "", "декември"], sign: "Весели празници", team: "от екипа на Пекарна Еклерия", open: "Отвори коледното пожелание за деня", hint: "Пожелание за деня", close: "Затвори" },
    en: { wishFor: "Wish for", months: ["January", "", "", "", "", "", "", "", "", "", "", "December"], sign: "Happy Holidays", team: "from the Ekleria Bakery team", open: "Open today’s holiday wish", hint: "Today’s wish", close: "Close" }
  };
  function lang() { return root.lang === "en" ? "en" : "bg"; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function key(d) { return pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

  /* ---------- small helpers ---------- */
  var SVGNS = "http://www.w3.org/2000/svg";
  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function f(n) { return Math.round(n * 10) / 10; }
  function qpt(s, t) { var u = 1 - t; return { x: u * u * s.x0 + 2 * u * t * s.cx + t * t * s.x1, y: u * u * s.y0 + 2 * u * t * s.cy + t * t * s.y0 }; }
  function swags(W, n, sag, y0, inset) {
    var out = [], span = (W - 2 * inset) / n;
    for (var i = 0; i < n; i++) {
      var x0 = inset + i * span, x1 = x0 + span;
      out.push({ x0: x0, x1: x1, y0: y0, cx: (x0 + x1) / 2, cy: y0 + sag * 2 });
    }
    return out;
  }
  var header = document.querySelector(".site-header");
  function headerBox() {
    if (!header) return { top: 0, bottom: 90, left: 10, width: innerWidth - 20 };
    var top = parseFloat(getComputedStyle(header).top) || 0;
    return { top: top, bottom: top + header.offsetHeight, left: header.offsetLeft, width: header.offsetWidth };
  }
  var hero = document.querySelector(".hero");

  /* A layer that hangs from the bottom of the header at the top of the page
     (it scrolls away with the hero, so it never covers the content). */
  function hangLayer(cls) {
    var layer = el("div", "xm-hang " + cls, body);
    layer.setAttribute("aria-hidden", "true");
    function place() {
      var hb = headerBox();
      layer.style.top = (hb.bottom - 2) + "px";
      layer.style.left = hb.left + "px";
      layer.style.width = hb.width + "px";
    }
    place();
    return { layer: layer, place: place };
  }
  function onWidthChange(fn) {
    var lastW = innerWidth, t;
    addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(function () { if (innerWidth !== lastW) { lastW = innerWidth; fn(); } }, 180);
    });
  }
  function svgEl(W, H) {
    var s = document.createElementNS(SVGNS, "svg");
    s.setAttribute("viewBox", "0 0 " + f(W) + " " + f(H));
    s.setAttribute("width", f(W)); s.setAttribute("height", f(H));
    s.setAttribute("aria-hidden", "true"); s.setAttribute("focusable", "false");
    return s;
  }
  var GOLD_DEFS =
    '<defs>' +
    '<linearGradient id="xmGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5a28"/><stop offset=".45" stop-color="#f3d9a4"/><stop offset=".7" stop-color="#e8b563"/><stop offset="1" stop-color="#a06b24"/></linearGradient>' +
    '<radialGradient id="xmGlow"><stop offset="0" stop-color="#fff3d1" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd98a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="xmBallGold" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff1c9"/><stop offset=".35" stop-color="#e8b563"/><stop offset=".8" stop-color="#9b6a2a"/><stop offset="1" stop-color="#5e3d17"/></radialGradient>' +
    '<radialGradient id="xmBallRed" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#f3a7a0"/><stop offset=".35" stop-color="#a8282c"/><stop offset="1" stop-color="#4a0d10"/></radialGradient>' +
    '<radialGradient id="xmBallCream" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fffaf0"/><stop offset=".5" stop-color="#ead9b6"/><stop offset="1" stop-color="#a88a5c"/></radialGradient>' +
    '<radialGradient id="xmBallBlack" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#6b5a49"/><stop offset=".4" stop-color="#21160d"/><stop offset="1" stop-color="#050302"/></radialGradient>' +
    '</defs>';
  var STAR = "M0 -7 L1.9 -2.4 L6.7 -2.2 L3 0.9 L4.2 5.7 L0 3 L-4.2 5.7 L-3 0.9 L-6.7 -2.2 L-1.9 -2.4Z";
  function bow(x, y, s) {
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')">' +
      '<path d="M-1 1 L-6 15 L-3 14 L-1 17 L1 3Z M1 1 L6 15 L3 14 L1 17 L-1 3Z" fill="#1a110a" stroke="#e8b563" stroke-width=".7"/>' +
      '<path d="M0 0 C-5 -9 -15 -8 -13 -1 C-12 4 -5 3 0 0Z M0 0 C5 -9 15 -8 13 -1 C12 4 5 3 0 0Z" fill="#1a110a" stroke="#e8b563" stroke-width=".8"/>' +
      '<circle r="2.6" fill="url(#xmGold)"/></g>';
  }
  function ball(x, y, r, kind, cls, delay) {
    var fill = { gold: "url(#xmBallGold)", red: "url(#xmBallRed)", cream: "url(#xmBallCream)", black: "url(#xmBallBlack)" }[kind];
    var extra = "";
    if (kind === "cream") extra = '<rect x="' + f(-r) + '" y="' + f(-r * .22) + '" width="' + f(2 * r) + '" height="' + f(r * .44) + '" fill="#1a110a"/><rect x="' + f(-r) + '" y="' + f(-r * .26) + '" width="' + f(2 * r) + '" height="' + f(r * .08) + '" fill="#e8b563"/><rect x="' + f(-r) + '" y="' + f(r * .18) + '" width="' + f(2 * r) + '" height="' + f(r * .08) + '" fill="#e8b563"/>';
    if (kind === "black") extra = '<circle cx="' + f(-r * .3) + '" cy="' + f(r * .25) + '" r="' + f(r * .09) + '" fill="#e8b563"/><circle cx="' + f(r * .35) + '" cy="' + f(-r * .1) + '" r="' + f(r * .07) + '" fill="#e8b563"/><circle cx="' + f(r * .05) + '" cy="' + f(r * .55) + '" r="' + f(r * .06) + '" fill="#f3d9a4"/><circle cx="' + f(-r * .55) + '" cy="' + f(-r * .25) + '" r="' + f(r * .05) + '" fill="#f3d9a4"/>';
    return '<g class="' + (cls || "") + '" transform="translate(' + f(x) + ' ' + f(y) + ')"' + (delay != null ? ' style="animation-delay:' + delay + 's"' : "") + '>' +
      '<clipPath id="xmc' + Math.round(x * 10) + '_' + Math.round(y * 10) + '"><circle r="' + f(r) + '"/></clipPath>' +
      '<circle r="' + f(r) + '" fill="' + fill + '"/>' +
      (extra ? '<g clip-path="url(#xmc' + Math.round(x * 10) + '_' + Math.round(y * 10) + ')">' + extra + '</g>' : "") +
      '<ellipse cx="' + f(-r * .35) + '" cy="' + f(-r * .4) + '" rx="' + f(r * .28) + '" ry="' + f(r * .16) + '" fill="#fff" opacity=".55" transform="rotate(-30 ' + f(-r * .35) + ' ' + f(-r * .4) + ')"/>' +
      '<rect x="' + f(-r * .28) + '" y="' + f(-r - r * .28) + '" width="' + f(r * .56) + '" height="' + f(r * .34) + '" rx="1" fill="url(#xmGold)"/>' +
      '</g>';
  }

  /* ---------- falling snow made of DOM dots (light; used by style 1) ---------- */
  function cssSnow(count) {
    if (reduceMotion || !hero) return;
    var layer = el("div", "xm-snow", body);
    layer.setAttribute("aria-hidden", "true");
    var r = rng(7);
    function size() { layer.style.height = hero.offsetHeight + "px"; layer.style.setProperty("--fall", (hero.offsetHeight + 30) + "px"); }
    size(); onWidthChange(size);
    for (var i = 0; i < count; i++) {
      var s = el("span", "", layer);
      var d = 9 + r() * 10;
      s.style.cssText = "left:" + f(r() * 100) + "%;--s:" + f(2 + r() * 4) + "px;--dx:" + f(-40 + r() * 80) + "px;--o:" + f(.35 + r() * .5) + ";animation-duration:" + f(d) + "s;animation-delay:-" + f(r() * d) + "s";
    }
  }

  /* ============================================================
     STYLE 1 — Златен гирлянд с лампички (и лек сняг)
     ============================================================ */
  function styleGoldGarland() {
    var h = hangLayer("xm-garland-gold");
    function draw() {
      h.place();
      var W = h.layer.offsetWidth, small = W < 700;
      var n = W < 520 ? 3 : W < 1000 ? 4 : 5, sag = small ? 9 : 15, H = sag * 2 + 40;
      var r = rng(11), out = GOLD_DEFS, sw = swags(W, n, sag, 3, small ? 18 : 34);
      sw.forEach(function (s, i) {
        var d = "M" + f(s.x0) + " " + f(s.y0) + " Q" + f(s.cx) + " " + f(s.cy) + " " + f(s.x1) + " " + f(s.y0);
        out += '<path d="' + d + '" fill="none" stroke="#6b4a22" stroke-width="1.1" opacity=".8"/>';
        out += '<path d="' + d + '" fill="none" stroke="url(#xmGold)" stroke-width="' + (small ? 3.4 : 4.4) + '" stroke-linecap="round" stroke-dasharray="0.01 ' + (small ? 6 : 7.5) + '"/>';
        var len = s.x1 - s.x0, step = small ? 34 : 44, cnt = Math.max(3, Math.round(len / step));
        for (var k = 1; k < cnt; k++) {
          var p = qpt(s, k / cnt), del = f(-r() * 3.2);
          out += '<circle class="xm-tw" cx="' + f(p.x) + '" cy="' + f(p.y + 4) + '" r="' + (small ? 9 : 12) + '" fill="url(#xmGlow)" style="animation-delay:' + del + 's"/>';
          out += '<circle cx="' + f(p.x) + '" cy="' + f(p.y + 4) + '" r="' + (small ? 2.2 : 2.8) + '" fill="#fff6dc"/>';
        }
        if (i > 0) {
          var len2 = small ? 7 : 11;
          out += '<g class="xm-swing" style="transform-origin:' + f(s.x0) + 'px ' + f(s.y0) + 'px;animation-delay:-' + f(r() * 4) + 's">' +
            '<line x1="' + f(s.x0) + '" y1="' + f(s.y0) + '" x2="' + f(s.x0) + '" y2="' + f(s.y0 + len2) + '" stroke="#c9973f" stroke-width=".8"/>' +
            '<path d="' + STAR + '" transform="translate(' + f(s.x0) + ' ' + f(s.y0 + len2 + 6) + ') scale(' + (small ? 1 : 1.35) + ')" fill="url(#xmGold)" stroke="#6b4a22" stroke-width=".4"/></g>';
        }
      });
      var svg = svgEl(W, H); svg.innerHTML = out;
      h.layer.textContent = ""; h.layer.appendChild(svg);
    }
    draw(); onWidthChange(draw);
    snowfall();
  }

  /* ============================================================
     STYLE 2 — Коледни лампички по долния ръб на менюто
     ============================================================ */
  function styleStringLights() {
    if (!header) return;
    var wrap = el("div", "xm-lights", header);
    wrap.setAttribute("aria-hidden", "true");
    var colors = ["#ffc44d", "#fff1c9", "#d8434a", "#e8b563", "#4caf7a"];
    function draw() {
      var W = wrap.offsetWidth, small = W < 700, P = small ? 42 : 58, sag = small ? 6 : 8, H = 34;
      var n = Math.max(4, Math.round(W / P)), span = W / n, out = GOLD_DEFS, wire = "M0 3";
      out += "<defs>" + colors.map(function (c, i) { return '<radialGradient id="xmL' + i + '"><stop offset="0" stop-color="' + c + '" stop-opacity=".75"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".28"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }).join("") + "</defs>";
      for (var i = 0; i < n; i++) {
        var x0 = i * span, x1 = x0 + span;
        wire += " Q" + f((x0 + x1) / 2) + " " + f(3 + sag * 2) + " " + f(x1) + " 3";
      }
      out += '<path d="' + wire + '" fill="none" stroke="#0d0805" stroke-width="1.6"/><path d="' + wire + '" fill="none" stroke="#8a5a28" stroke-width=".5" opacity=".7"/>';
      for (var j = 0; j < n; j++) {
        var x = f(j * span + span / 2), y = f(3 + sag), c = colors[j % colors.length], rot = (j % 2 ? 7 : -7), s = small ? .82 : 1;
        out += '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
          '<circle class="xm-tw xm-tw--chase" cy="11" r="15" fill="url(#xmL' + (j % colors.length) + ')" style="animation-delay:' + f(-(j % 10) * .32) + 's"/>' +
          '<rect x="-2.6" y="-1" width="5.2" height="5" rx="1" fill="#2a190d" stroke="#c9973f" stroke-width=".5"/>' +
          '<path class="xm-bulb" d="M0 3.5 C4.6 4.6 5.4 10 3.6 14 C2.6 16.3 1.2 18 0 18.6 C-1.2 18 -2.6 16.3 -3.6 14 C-5.4 10 -4.6 4.6 0 3.5Z" fill="' + c + '" style="animation-delay:' + f(-(j % 10) * .32) + 's"/>' +
          '<ellipse cx="-1.4" cy="8.6" rx=".9" ry="2.4" fill="#fff" opacity=".6"/></g>';
      }
      var svg = svgEl(W, H); svg.innerHTML = out;
      wrap.textContent = ""; wrap.appendChild(svg);
    }
    draw(); onWidthChange(draw);
  }

  /* ============================================================
     STYLE 3 — Снежна нощ (сняг върху цялата страница + сняг по менюто)
     ============================================================ */
  function styleSnowNight() {
    if (header) {
      var cap = el("div", "xm-snowcap", header);
      cap.setAttribute("aria-hidden", "true");
      var drawCap = function () {
        var W = cap.offsetWidth, H = 22, r = rng(5), base = 12, d = "M0 " + base, x = 0;
        while (x < W) {
          var w2 = 26 + r() * 34, hgt = 3 + r() * 6, nx = Math.min(W, x + w2);
          d += " C" + f(x + w2 * .25) + " " + f(base - hgt) + " " + f(x + w2 * .75) + " " + f(base - hgt) + " " + f(nx) + " " + f(base - 1 + r() * 2);
          x = nx;
        }
        d += " L" + f(W) + " 15";
        for (var x2 = W - 20; x2 > 20; x2 -= 40 + r() * 70) {
          var dw = 5 + r() * 6, dh = 17 + r() * 4;
          d += " L" + f(x2) + " 15 C" + f(x2 - dw * .1) + " " + f(dh) + " " + f(x2 - dw * .9) + " " + f(dh) + " " + f(x2 - dw) + " 15";
        }
        d += " L0 15Z";
        var svg = svgEl(W, H);
        svg.innerHTML = '<defs><linearGradient id="xmSnowG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#f5f2ec"/><stop offset="1" stop-color="#d6d1c6"/></linearGradient></defs><path d="' + d + '" fill="url(#xmSnowG)"/>';
        cap.textContent = ""; cap.appendChild(svg);
      };
      drawCap(); onWidthChange(drawCap);
    }
    snowfall();
  }

  /* falling snow with a few crystal snowflakes (canvas, pauses in background tabs) */
  function snowfall() {
    if (reduceMotion) return;

    var cv = el("canvas", "xm-snowfall", body);
    cv.setAttribute("aria-hidden", "true");
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 1.5), W, H, flakes = [], r = rng(3);
    function sprite(size, gold, crystal) {
      var c = document.createElement("canvas"), px = Math.ceil(size * 2 * dpr);
      c.width = c.height = px;
      var g = c.getContext("2d"); g.scale(dpr, dpr); g.translate(size, size);
      if (crystal) {
        g.strokeStyle = gold ? "rgba(243,217,164,.95)" : "rgba(255,255,255,.95)"; g.lineWidth = Math.max(1, size / 9); g.lineCap = "round";
        for (var a = 0; a < 6; a++) {
          g.save(); g.rotate(a * Math.PI / 3);
          g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -size * .9);
          g.moveTo(0, -size * .5); g.lineTo(-size * .22, -size * .7); g.moveTo(0, -size * .5); g.lineTo(size * .22, -size * .7);
          g.stroke(); g.restore();
        }
      } else {
        var grd = g.createRadialGradient(0, 0, 0, 0, 0, size);
        grd.addColorStop(0, gold ? "rgba(255,236,190,1)" : "rgba(255,255,255,1)");
        grd.addColorStop(.45, gold ? "rgba(243,217,164,.7)" : "rgba(255,255,255,.65)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd; g.beginPath(); g.arc(0, 0, size, 0, Math.PI * 2); g.fill();
      }
      return c;
    }
    function resize() {
      W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + "px"; cv.style.height = H + "px";
      var want = Math.max(26, Math.min(80, Math.round(W * H / 20000)));
      while (flakes.length < want) flakes.push(make(true));
      flakes.length = want;
    }
    function make(anywhere) {
      var crystal = r() < .12, size = crystal ? 6 + r() * 6 : 1.4 + r() * 3.2, gold = r() < .18;
      return { x: r() * W, y: anywhere ? r() * H : -20, s: size, vy: (crystal ? 14 : 18) + r() * 30, vx: -6 + r() * 12, ph: r() * 6.28, rot: r() * 6.28, vr: (-.4 + r() * .8), a: crystal ? .75 : .45 + r() * .5, img: sprite(size, gold, crystal) };
    }
    resize(); addEventListener("resize", resize);
    var last = performance.now(), running = true, soft = false;
    function frame(t) {
      if (!running) return;
      if (soft && t - last < 31) { requestAnimationFrame(frame); return; }
      var dt = Math.min(.05, (t - last) / 1000); last = t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var p = flakes[i];
        p.ph += dt * .8; p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.ph) * 10) * dt; p.rot += p.vr * dt;
        if (p.y > H + 20 || p.x < -30 || p.x > W + 30) { flakes[i] = make(false); continue; }
        ctx.globalAlpha = p.a;
        if (p.vr && p.s > 5) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.drawImage(p.img, -p.s, -p.s, p.s * 2, p.s * 2); ctx.restore(); }
        else ctx.drawImage(p.img, p.x - p.s, p.y - p.s, p.s * 2, p.s * 2);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) { last = performance.now(); requestAnimationFrame(frame); }
    });
    /* softer over the content, full strength over the hero */
    var fade = function () { soft = scrollY > (hero ? hero.offsetHeight * .7 : 600); cv.classList.toggle("is-soft", soft); };
    addEventListener("scroll", fade, { passive: true }); fade();
  }

  /* ============================================================
     STYLE 4 — Елхов венец с топки, лампички и черно-златни панделки
     ============================================================ */
  function styleEvergreen(combo) {
    var h = hangLayer("xm-garland-pine");
    function draw() {
      h.place();
      var W = h.layer.offsetWidth, small = W < 700;
      var n = W < 520 ? 3 : W < 1000 ? 4 : 5, sag = small ? 8 : 14, thick = small ? 9 : 14, H = sag * 2 + thick + 34;
      var inset = small ? 16 : 30, sw = swags(W, n, sag, thick / 2 + 2, inset), r = rng(21);
      var greens = ["#183223", "#24452f", "#30593b", "#467452"], paths = ["", "", "", ""], lights = "", balls = "", bows = "", beads = "", stars = "", glows = [], starList = [];
      sw.forEach(function (s, i) {
        var len = s.x1 - s.x0, steps = Math.round(len / 2.2);
        for (var k = 0; k <= steps; k++) {
          var t = k / steps, p = qpt(s, t), q = qpt(s, Math.min(1, t + .01));
          var ang = Math.atan2(q.y - p.y, q.x - p.x);
          for (var m = 0; m < 3; m++) {
            var off = (r() - .5) * thick * .55, a = ang + (r() < .5 ? 1 : -1) * (.5 + r() * 1.1), l = thick * (.32 + r() * .3);
            var bx = p.x - Math.sin(ang) * off, by = p.y + Math.cos(ang) * off;
            paths[Math.floor(r() * 4)] += "M" + f(bx) + " " + f(by) + "l" + f(Math.cos(a) * l) + " " + f(Math.sin(a) * l);
          }
        }
        var lc = Math.round(len / (small ? 26 : 30));
        for (var j = 1; j < lc; j++) {
          var lp = qpt(s, j / lc), oy = (r() - .5) * thick * .5;
          glows.push([lp.x, lp.y + oy, small ? 6 : 8, -r() * 3]);
          lights += '<circle cx="' + f(lp.x) + '" cy="' + f(lp.y + oy) + '" r="' + (small ? 1.5 : 1.9) + '" fill="#fff6dc"/>';
        }
        if (combo) {
          /* style 1's golden bead strand, draped a little lower than the greenery */
          var bs = { x0: s.x0, x1: s.x1, y0: s.y0, cx: s.cx, cy: s.y0 + sag * 2 * 1.45 };
          var bd = "M" + f(bs.x0) + " " + f(bs.y0) + " Q" + f(bs.cx) + " " + f(bs.cy) + " " + f(bs.x1) + " " + f(bs.y0);
          beads += '<path d="' + bd + '" fill="none" stroke="#6b4a22" stroke-width=".9" opacity=".8"/><path d="' + bd + '" fill="none" stroke="url(#xmGold)" stroke-width="' + (small ? 3.2 : 4.2) + '" stroke-linecap="round" stroke-dasharray="0.01 ' + (small ? 6 : 7.5) + '"/>';
          if (i > 0) {
            var sl = small ? 9 : 14;
            starList.push([s.x0, s.y0 + 4, sl, small ? 1 : 1.3, -r() * 4]);
          }
        }
        var kinds = ["gold", "red", "cream", "gold", "black"], bc = combo ? (small ? 1 : 2) : (small ? 2 : 3);
        for (var b = 1; b <= bc; b++) {
          var bp = qpt(s, b / (bc + 1)), br = (small ? 4.5 : 6.5) + r() * (small ? 1.5 : 2.5), drop = thick * .35 + br + 2;
          balls += '<line x1="' + f(bp.x) + '" y1="' + f(bp.y) + '" x2="' + f(bp.x) + '" y2="' + f(bp.y + drop - br) + '" stroke="#c9973f" stroke-width=".7"/>' + ball(bp.x, bp.y + drop, br, kinds[(i * 3 + b) % kinds.length]);
        }
        bows += bow(s.x0, s.y0 + 1, small ? .62 : .9);
        if (i === sw.length - 1) bows += bow(s.x1, s.y0 + 1, small ? .62 : .9);
      });
      var out = GOLD_DEFS;
      paths.forEach(function (d, i) { out += '<path d="' + d + '" stroke="' + greens[i] + '" stroke-width="' + (small ? 1.1 : 1.4) + '" stroke-linecap="round" fill="none"/>'; });
      out += beads + lights + balls + stars + bows;
      var svg = svgEl(W, H); svg.innerHTML = out;
      h.layer.textContent = ""; h.layer.appendChild(svg);
      var fx = el("div", "xm-fx", h.layer);
      glows.forEach(function (g) {
        var sp = el("span", "xm-glow", fx);
        sp.style.cssText = "left:" + f(g[0] - g[2]) + "px;top:" + f(g[1] - g[2]) + "px;width:" + f(g[2] * 2) + "px;height:" + f(g[2] * 2) + "px;animation-delay:" + f(g[3]) + "s";
      });
      starList.forEach(function (st) {
        var d = el("div", "xm-star", fx), len = st[2], sc = st[3];
        d.style.cssText = "left:" + f(st[0]) + "px;top:" + f(st[1]) + "px;animation-delay:" + f(st[4]) + "s";
        var sv = svgEl(16 * sc, len + 16 * sc);
        sv.style.marginLeft = f(-8 * sc) + "px";
        sv.innerHTML = GOLD_DEFS + '<line x1="' + f(8 * sc) + '" y1="0" x2="' + f(8 * sc) + '" y2="' + f(len) + '" stroke="#c9973f" stroke-width=".8"/>' +
          '<path d="' + STAR + '" transform="translate(' + f(8 * sc) + ' ' + f(len + 6) + ') scale(' + sc + ')" fill="url(#xmGold)" stroke="#6b4a22" stroke-width=".4"/>';
        d.appendChild(sv);
      });
    }
    draw(); onWidthChange(draw);
    snowfall();
  }

  /* ============================================================
     STYLE 5 — Висящи коледни играчки (минималистично, луксозно)
     ============================================================ */
  function styleOrnaments() {
    var h = hangLayer("xm-ornaments");
    function draw() {
      h.place();
      var W = h.layer.offsetWidth, small = W < 700;
      var set = small
        ? [[.035, 12, "gold", 10], [.13, 66, "star", 9], [.87, 70, "cream", 10], [.965, 12, "flake", 9]]
        : [[.03, 40, "gold", 19], [.085, 96, "cream", 17], [.14, 60, "star", 14], [.2, 128, "black", 16], [.24, 30, "flake", 12],
           [.76, 34, "flake", 12], [.8, 116, "gold", 17], [.86, 52, "star", 14], [.915, 90, "black", 18], [.97, 36, "cream", 15]];
      h.layer.textContent = "";
      var r = rng(9);
      set.forEach(function (o) {
        var x = o[0] * W, len = o[1], kind = o[2], R = o[3];
        var g = el("div", "xm-orn", h.layer);
        g.style.left = f(x) + "px";
        g.style.animationDuration = f(3.6 + r() * 2.4) + "s";
        g.style.animationDelay = "-" + f(r() * 4) + "s";
        var Wd = R * 2 + 8, Hd = len + R * 2 + 8, cx = Wd / 2, cy = len + R + 2, inner = GOLD_DEFS;
        inner += '<line x1="' + cx + '" y1="0" x2="' + cx + '" y2="' + f(len - (kind === "star" || kind === "flake" ? R * .6 : R + R * .3)) + '" stroke="#c9973f" stroke-width=".8"/>';
        if (kind === "star") inner += '<path d="' + STAR + '" transform="translate(' + cx + ' ' + f(cy - R * .3) + ') scale(' + f(R / 7) + ')" fill="url(#xmGold)" stroke="#6b4a22" stroke-width=".3"/>';
        else if (kind === "flake") {
          var fl = "";
          for (var a = 0; a < 6; a++) fl += '<g transform="rotate(' + a * 60 + ')"><line y2="' + f(-R) + '"/><path d="M0 ' + f(-R * .55) + ' L' + f(-R * .25) + ' ' + f(-R * .78) + ' M0 ' + f(-R * .55) + ' L' + f(R * .25) + ' ' + f(-R * .78) + '" fill="none"/></g>';
          inner += '<g transform="translate(' + cx + ' ' + f(cy - R * .3) + ')" stroke="#e8b563" stroke-width="1.3" stroke-linecap="round">' + fl + '</g>';
        } else inner += ball(cx, cy, R, kind);
        var svg = svgEl(Wd, Hd); svg.innerHTML = inner;
        svg.style.marginLeft = f(-Wd / 2) + "px";
        g.appendChild(svg);
        if (kind !== "flake" && kind !== "star") {
          var sp = el("span", "xm-glint", g);
          sp.style.cssText = "top:" + f(cy - R * .55) + "px;left:" + f(-R * .4) + "px;animation-delay:-" + f(r() * 6) + "s";
        }
      });
    }
    draw(); onWidthChange(draw);
  }

  var styles = { "1": styleGoldGarland, "2": styleStringLights, "3": styleSnowNight, "4": function () { styleEvergreen(false); }, "5": styleOrnaments, "6": function () { styleEvergreen(true); } };
  try { (styles[variant] || styleGoldGarland)(); } catch (e) { /* decoration is optional */ }

  /* ============================================================
     Подарък + коледен свитък с пожеланието за деня
     ============================================================ */
  var giftSVG =
    '<svg class="xw-gift-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<linearGradient id="xwBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ead2"/><stop offset=".55" stop-color="#e6d5b3"/><stop offset="1" stop-color="#c9b089"/></linearGradient>' +
    '<linearGradient id="xwLid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf4e7"/><stop offset="1" stop-color="#dcc7a0"/></linearGradient>' +
    '<linearGradient id="xwGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a06b24"/><stop offset=".45" stop-color="#f3d9a4"/><stop offset="1" stop-color="#c9973f"/></linearGradient>' +
    '</defs>' +
    '<ellipse cx="50" cy="94" rx="34" ry="4" fill="#000" opacity=".28"/>' +
    '<g class="xw-box">' +
    '<rect x="17" y="46" width="66" height="46" rx="3" fill="url(#xwBox)" stroke="#a88a5c" stroke-width=".8"/>' +
    '<rect x="17" y="46" width="66" height="6" fill="#000" opacity=".08"/>' +
    '<rect x="43.5" y="46" width="13" height="46" fill="#17100a"/>' +
    '<rect x="43.5" y="46" width="1.3" height="46" fill="url(#xwGold)"/><rect x="55.2" y="46" width="1.3" height="46" fill="url(#xwGold)"/>' +
    '<rect x="17" y="63" width="66" height="11" fill="#17100a"/>' +
    '<rect x="17" y="63" width="66" height="1.2" fill="url(#xwGold)"/><rect x="17" y="72.8" width="66" height="1.2" fill="url(#xwGold)"/>' +
    '</g>' +
    '<g class="xw-lid">' +
    '<rect x="12" y="34" width="76" height="14" rx="3" fill="url(#xwLid)" stroke="#a88a5c" stroke-width=".8"/>' +
    '<rect x="43.5" y="34" width="13" height="14" fill="#17100a"/>' +
    '<rect x="43.5" y="34" width="1.3" height="14" fill="url(#xwGold)"/><rect x="55.2" y="34" width="1.3" height="14" fill="url(#xwGold)"/>' +
    '<path d="M50 34 C40 16 22 18 26 28 C29 35 42 35 50 34Z" fill="#17100a" stroke="url(#xwGold)" stroke-width="1.4"/>' +
    '<path d="M50 34 C60 16 78 18 74 28 C71 35 58 35 50 34Z" fill="#17100a" stroke="url(#xwGold)" stroke-width="1.4"/>' +
    '<path d="M36 25 C40 24 45 28 48 32 M64 25 C60 24 55 28 52 32" fill="none" stroke="#e8b563" stroke-width=".7" opacity=".7"/>' +
    '<ellipse cx="50" cy="33" rx="5" ry="4.2" fill="url(#xwGold)" stroke="#6b4a22" stroke-width=".5"/>' +
    '</g>' +
    '</svg>';

  var ornament = '<svg viewBox="0 0 120 12" aria-hidden="true"><path d="M2 6 H48 M72 6 H118" stroke="currentColor" stroke-width=".8"/><path d="M60 0.5 L61.6 4.4 L65.5 6 L61.6 7.6 L60 11.5 L58.4 7.6 L54.5 6 L58.4 4.4Z" fill="currentColor"/><circle cx="52" cy="6" r="1.1" fill="currentColor"/><circle cx="68" cy="6" r="1.1" fill="currentColor"/></svg>';

  var w = el("div", "xw", body);
  w.innerHTML =
    '<div class="xw-scroll" id="xw-scroll" role="dialog" aria-labelledby="xw-text" hidden>' +
    '  <div class="xw-roll xw-roll--top"><i></i></div>' +
    '  <div class="xw-paper"><div class="xw-inner">' +
    '    <button class="xw-close" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '    <p class="xw-date"></p>' +
    '    <p class="xw-head"></p>' +
    '    <p class="xw-text" id="xw-text"></p>' +
    '    <div class="xw-orn">' + ornament + '</div>' +
    '    <p class="xw-sign"></p>' +
    '    <p class="xw-team"></p>' +
    '  </div></div>' +
    '  <div class="xw-roll xw-roll--bottom"><i></i></div>' +
    '</div>' +
    '<button class="xw-gift" type="button" aria-expanded="false" aria-controls="xw-scroll">' + giftSVG + '<span class="xw-hint"></span></button>';

  var gift = w.querySelector(".xw-gift"), scroll = w.querySelector(".xw-scroll"), paper = w.querySelector(".xw-paper"), inner = w.querySelector(".xw-inner");
  var hint = w.querySelector(".xw-hint"), closeBtn = w.querySelector(".xw-close");

  function fill() {
    var L = lang(), t = TXT[L], wish = WISHES[key(today)] || WISHES["12-14"];
    w.querySelector(".xw-date").textContent = t.wishFor + " " + today.getDate() + " " + t.months[today.getMonth()];
    var head = wish["h" + L] || "";
    var hEl = w.querySelector(".xw-head"); hEl.textContent = head; hEl.hidden = !head;
    /* a word in [brackets] becomes a link (e.g. "шоколад" → "Доставка до адрес") */
    var textEl = w.querySelector(".xw-text");
    textEl.textContent = "";
    wish[L].split(/\[(.+?)\]/).forEach(function (part, i) {
      if (i % 2 && wish.link) {
        var a = document.createElement("a");
        a.className = "xw-link";
        a.href = wish.link;
        a.textContent = part;
        a.addEventListener("click", function () {
          close(false);
          if (window.ekleriaHighlightService) window.ekleriaHighlightService(wish.link.slice(1));
        });
        textEl.appendChild(a);
      } else if (part) textEl.appendChild(document.createTextNode(part));
    });
    w.querySelector(".xw-sign").textContent = t.sign;
    w.querySelector(".xw-team").textContent = t.team;
    gift.setAttribute("aria-label", t.open);
    closeBtn.setAttribute("aria-label", t.close);
    hint.textContent = t.hint;
  }
  fill();
  new MutationObserver(function () { fill(); if (isOpen) paper.style.height = "auto"; }).observe(root, { attributes: true, attributeFilter: ["lang"] });

  var isOpen = false, busy = false;
  function giftDelta() {
    var g = gift.getBoundingClientRect(), s = scroll.getBoundingClientRect();
    return { x: (g.left + g.width / 2) - (s.left + s.width / 2), y: (g.top + g.height * .45) - (s.top + s.height / 2) };
  }
  function anim(elm, frames, opts) {
    if (reduceMotion || !elm.animate) return { finished: Promise.resolve() };
    return elm.animate(frames, opts);
  }
  function sparkle() {
    if (reduceMotion) return;
    for (var i = 0; i < 10; i++) {
      var s = el("span", "xw-spark", w), a = (i / 10) * Math.PI * 2 - Math.PI / 2, d = 34 + (i % 3) * 14;
      s.style.setProperty("--tx", f(Math.cos(a) * d) + "px");
      s.style.setProperty("--ty", f(Math.sin(a) * d - 20) + "px");
      s.addEventListener("animationend", function () { this.remove(); });
    }
  }
  function open(byUser) {
    if (isOpen || busy) return;
    busy = true; isOpen = true;
    fill();
    w.classList.add("is-open");
    gift.setAttribute("aria-expanded", "true");
    sparkle();
    scroll.hidden = false;
    paper.style.height = "0px";
    inner.style.opacity = "0";
    var d = giftDelta();
    anim(scroll, [
      { transform: "translate(" + f(d.x) + "px," + f(d.y) + "px) scale(.18) rotate(-10deg)", opacity: 0 },
      { opacity: 1, offset: .35 },
      { transform: "none", opacity: 1 }
    ], { duration: 560, delay: 160, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }).finished.then(function () {
      var H = Math.min(inner.scrollHeight, window.innerHeight - 190);
      return anim(paper, [{ height: "0px" }, { height: H + "px" }], { duration: 950, easing: "cubic-bezier(.3,.9,.3,1)" }).finished.then(function () { paper.style.height = "auto"; });
    }).then(function () {
      paper.style.height = "auto";
      inner.style.opacity = "";
      anim(inner, [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "ease-out" });
      busy = false;
      if (byUser) try { closeBtn.focus({ preventScroll: true }); } catch (e) {}
    });
  }
  function close(returnFocus) {
    if (!isOpen || busy) return;
    busy = true;
    var H = paper.offsetHeight;
    anim(inner, [{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" });
    anim(paper, [{ height: H + "px" }, { height: "0px" }], { duration: 480, easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards" }).finished.then(function () {
      paper.style.height = "0px";
      w.classList.add("is-closing");
      var d = giftDelta();
      return anim(scroll, [{ transform: "none", opacity: 1 }, { transform: "translate(" + f(d.x) + "px," + f(d.y) + "px) scale(.18) rotate(-10deg)", opacity: 0 }], { duration: 420, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" }).finished;
    }).then(function () {
      scroll.hidden = true;
      scroll.getAnimations && scroll.getAnimations().forEach(function (a) { a.cancel(); });
      paper.getAnimations && paper.getAnimations().forEach(function (a) { a.cancel(); });
      inner.getAnimations && inner.getAnimations().forEach(function (a) { a.cancel(); });
      w.classList.remove("is-open", "is-closing");
      gift.setAttribute("aria-expanded", "false");
      isOpen = false; busy = false;
      if (returnFocus) try { gift.focus({ preventScroll: true }); } catch (e) {}
    });
  }
  var phoneMQ = window.matchMedia("(max-width: 640px)");
  var stamp = key(today), openedToday = false;
  try { openedToday = !preview && localStorage.getItem("ekleria-xmas-wish") === stamp; } catch (e) {}
  function markOpened() {
    openedToday = true;
    w.classList.remove("is-calling");
    try { localStorage.setItem("ekleria-xmas-wish", stamp); } catch (e) {}
    place();
  }
  var heroCopy = document.querySelector(".hero-copy"), heroActions = document.querySelector(".hero-actions");
  /* phones: bottom-right corner, but while the hero text and buttons occupy the bottom of
     the screen the gift waits just above them; after today's wish was opened it is shown
     on the first screen only */
  function place() {
    if (!phoneMQ.matches) { w.style.removeProperty("--xw-lift"); w.classList.remove("is-away"); return; }
    var lift = 0, base = 14, gh = gift.offsetHeight || 52, cornerTop = innerHeight - base - gh - 8;
    if (heroCopy && heroActions) {
      var a = heroActions.getBoundingClientRect(), c = heroCopy.getBoundingClientRect();
      if (a.bottom > cornerTop && c.top < innerHeight) lift = Math.max(0, innerHeight - c.top + 10 - base);
    }
    w.style.setProperty("--xw-lift", Math.round(lift) + "px");
    w.classList.toggle("is-away", openedToday && !isOpen && !!hero && scrollY > hero.offsetHeight * .55);
  }
  addEventListener("scroll", place, { passive: true }); addEventListener("resize", place);
  if (phoneMQ.addEventListener) phoneMQ.addEventListener("change", place);
  place(); setTimeout(place, 800);

  gift.addEventListener("click", function (e) { if (isOpen) close(e.detail === 0); else { open(true); markOpened(); } });
  /* focus goes back to the gift only for keyboard users (no frame after a mouse click) */
  closeBtn.addEventListener("click", function (e) { close(e.detail === 0); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(true); });
  document.addEventListener("pointerdown", function (e) { if (isOpen && !w.contains(e.target)) close(false); });

  if (!openedToday) {
    if (phoneMQ.matches) w.classList.add("is-calling");
    else setTimeout(function () {
      if (body.classList.contains("menu-open") || phoneMQ.matches || isOpen) return;
      open(); markOpened();
    }, 2600);
  }

  /* ---------- preview helper: switch style / day (only in index-xmas-*.html) ---------- */
  if (preview) {
    var names = { "1": "Златен гирлянд", "2": "Лампички по менюто", "3": "Снежна нощ", "4": "Елхов венец", "5": "Висящи играчки", "6": "Комбинация 1 + 4" };
    var bar = el("div", "xm-preview", body), links = "";
    for (var v = 1; v <= 6; v++) links += '<a href="index-xmas-' + v + '.html' + (dayParam ? "?day=" + dayParam : "") + '"' + (String(v) === variant ? ' class="is-on"' : "") + ' title="' + names[v] + '">' + v + '</a>';
    bar.innerHTML = '<span class="xm-preview-name">' + variant + ' · ' + names[variant] + '</span><span class="xm-preview-links">' + links + '</span>' +
      '<span class="xm-preview-day"><button type="button" data-d="-1" aria-label="Предишен ден">‹</button><b></b><button type="button" data-d="1" aria-label="Следващ ден">›</button></span>';
    var dayLabel = bar.querySelector("b");
    var showDay = function () { dayLabel.textContent = pad(today.getDate()) + "." + pad(today.getMonth() + 1); };
    showDay();
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-d]"); if (!b) return;
      var nd = new Date(today); nd.setDate(nd.getDate() + (+b.getAttribute("data-d")));
      if (nd < START || nd >= END) return;
      today = nd; showDay(); fill();
      if (isOpen) paper.style.height = "auto"; else open();
    });
  }
})();
