/* Imam Mohamed Refaei — pictures for the games and the reading lessons.
   Every picture is drawn here as SVG: objects, plants, sky and geometry only.
   No animate being of any kind is drawn anywhere in this file. */
window.AG_ART = (function () {
  var C = {
    green: "#092b24", green2: "#0f6b52", leaf: "#1e8f5f", gold: "#d6ad58", gold2: "#c99f45",
    cream: "#fdf9ee", paper: "#ffffff", ink: "#26342e", line: "#e6dfc9", sky: "#d6ebf7",
    water: "#9fd3e8", sand: "#f2e4bd", wood: "#b98a4e", stone: "#cfc6ae", rose: "#e39aa4"
  };
  function svg(inner, label) {
    return '<svg viewBox="0 0 120 120" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="120" height="120" rx="18" fill="' + C.cream + '"/>' + inner + "</svg>";
  }
  var ART = {
    book: function () {
      return svg('<rect x="24" y="26" width="58" height="68" rx="5" fill="' + C.green2 + '"/>' +
        '<rect x="30" y="30" width="52" height="60" rx="4" fill="' + C.paper + '"/>' +
        '<path d="M30 30h52v60H30z" fill="none" stroke="' + C.line + '" stroke-width="2"/>' +
        '<path d="M40 44h32M40 54h32M40 64h22" stroke="' + C.gold + '" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="82" y="26" width="10" height="68" rx="4" fill="' + C.green + '"/>', "book");
    },
    pen: function () {
      return svg('<g transform="rotate(-35 60 60)">' +
        '<rect x="52" y="18" width="16" height="62" rx="6" fill="' + C.green2 + '"/>' +
        '<rect x="52" y="18" width="16" height="16" rx="6" fill="' + C.gold + '"/>' +
        '<path d="M52 80h16l-8 16z" fill="' + C.ink + '"/></g>' +
        '<path d="M28 100h64" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "pen");
    },
    door: function () {
      return svg('<path d="M32 100V44a28 28 0 0 1 56 0v56z" fill="' + C.green2 + '"/>' +
        '<path d="M40 100V46a20 20 0 0 1 40 0v54z" fill="' + C.wood + '"/>' +
        '<path d="M46 100V48a14 14 0 0 1 28 0v52z" fill="' + C.sand + '"/>' +
        '<circle cx="72" cy="74" r="4" fill="' + C.gold + '"/>' +
        '<path d="M24 102h72" stroke="' + C.gold + '" stroke-width="5" stroke-linecap="round"/>', "door");
    },
    house: function () {
      return svg('<path d="M22 58 60 26l38 32z" fill="' + C.green2 + '"/>' +
        '<rect x="30" y="58" width="60" height="42" rx="4" fill="' + C.sand + '"/>' +
        '<rect x="52" y="72" width="16" height="28" rx="3" fill="' + C.wood + '"/>' +
        '<rect x="38" y="66" width="10" height="10" rx="2" fill="' + C.sky + '"/>' +
        '<rect x="72" y="66" width="10" height="10" rx="2" fill="' + C.sky + '"/>' +
        '<path d="M18 102h84" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "house");
    },
    mosque: function () {
      return svg('<rect x="26" y="56" width="68" height="44" rx="4" fill="' + C.green2 + '"/>' +
        '<path d="M26 56a34 34 0 0 1 68 0z" fill="' + C.green + '"/>' +
        '<path d="M52 100V74a8 8 0 0 1 16 0v26z" fill="' + C.sand + '"/>' +
        '<rect x="22" y="40" width="8" height="60" rx="4" fill="' + C.gold + '"/>' +
        '<rect x="90" y="40" width="8" height="60" rx="4" fill="' + C.gold + '"/>' +
        '<circle cx="60" cy="28" r="5" fill="' + C.gold + '"/>', "mosque");
    },
    lamp: function () {
      return svg('<path d="M60 18v10" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M40 34h40l-8 10H48z" fill="' + C.gold + '"/>' +
        '<rect x="42" y="44" width="36" height="44" rx="8" fill="' + C.green2 + '"/>' +
        '<rect x="50" y="52" width="20" height="28" rx="6" fill="' + C.gold + '" opacity=".85"/>' +
        '<path d="M44 88h32l-4 8H48z" fill="' + C.gold + '"/>' +
        '<g stroke="' + C.gold + '" stroke-width="3" stroke-linecap="round" opacity=".7">' +
        '<path d="M28 50l-8-4M28 62l-9 0M92 50l8-4M92 62l9 0"/></g>', "lamp");
    },
    water: function () {
      return svg('<path d="M60 22c14 18 24 28 24 40a24 24 0 0 1-48 0c0-12 10-22 24-40z" fill="' + C.water + '"/>' +
        '<path d="M50 62a10 10 0 0 0 12 14" fill="none" stroke="' + C.paper + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M24 104h72" stroke="' + C.water + '" stroke-width="5" stroke-linecap="round"/>', "water");
    },
    sea: function () {
      return svg('<rect x="20" y="58" width="80" height="42" rx="8" fill="' + C.water + '"/>' +
        '<path d="M28 70c6-6 12-6 18 0s12 6 18 0 12-6 18 0 12 6 18 0" fill="none" stroke="' + C.paper + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M28 84c6-6 12-6 18 0s12 6 18 0 12-6 18 0 12 6 18 0" fill="none" stroke="' + C.paper + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>' +
        '<circle cx="86" cy="36" r="10" fill="' + C.gold + '" opacity=".9"/>', "sea");
    },
    sun: function () {
      return svg('<circle cx="60" cy="60" r="20" fill="' + C.gold + '"/>' +
        '<g stroke="' + C.gold2 + '" stroke-width="4" stroke-linecap="round">' +
        '<path d="M60 24v-8M60 104v-8M24 60h-8M104 60h-8M34 34l-6-6M92 92l-6-6M86 34l6-6M28 92l6-6"/></g>', "sun");
    },
    moon: function () {
      return svg('<path d="M74 24a38 38 0 1 0 0 72 30 30 0 0 1 0-72z" fill="' + C.gold + '"/>' +
        '<circle cx="34" cy="34" r="3" fill="' + C.gold2 + '"/><circle cx="26" cy="60" r="2.4" fill="' + C.gold2 + '"/>' +
        '<circle cx="40" cy="88" r="2.6" fill="' + C.gold2 + '"/>', "moon");
    },
    cloud: function () {
      return svg('<path d="M36 66a14 14 0 0 1 2-28 20 20 0 0 1 38-4 15 15 0 0 1 8 32z" fill="' + C.sky + '"/>' +
        '<g stroke="' + C.water + '" stroke-width="4" stroke-linecap="round"><path d="M44 78l-4 12M60 78l-4 12M76 78l-4 12"/></g>' +
        '<path d="M20 102h80" stroke="' + C.line + '" stroke-width="4" stroke-linecap="round"/>', "cloud and rain");
    },
    mountain: function () {
      return svg('<path d="M18 96 48 40l22 34 12-18 20 40z" fill="' + C.green2 + '"/>' +
        '<path d="M48 40 60 62l-8 6z" fill="' + C.paper + '" opacity=".85"/>' +
        '<path d="M18 100h84" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "mountain");
    },
    earth: function () {
      return svg('<rect x="18" y="86" width="84" height="16" rx="6" fill="' + C.wood + '"/>' +
        '<path d="M24 86c8-16 24-24 36-24s28 8 36 24z" fill="' + C.leaf + '"/>' +
        '<circle cx="60" cy="30" r="9" fill="' + C.gold + '"/>', "earth");
    },
    tree: function () {
      return svg('<rect x="54" y="62" width="12" height="40" rx="4" fill="' + C.wood + '"/>' +
        '<circle cx="60" cy="48" r="22" fill="' + C.leaf + '"/>' +
        '<circle cx="42" cy="58" r="14" fill="' + C.green2 + '"/>' +
        '<circle cx="78" cy="58" r="14" fill="' + C.green2 + '"/>' +
        '<path d="M24 104h72" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "tree");
    },
    flower: function () {
      return svg('<g fill="' + C.rose + '"><circle cx="60" cy="38" r="12"/><circle cx="40" cy="56" r="12"/>' +
        '<circle cx="80" cy="56" r="12"/><circle cx="52" cy="74" r="12"/><circle cx="68" cy="74" r="12"/></g>' +
        '<circle cx="60" cy="58" r="9" fill="' + C.gold + '"/>' +
        '<path d="M60 84v20" stroke="' + C.leaf + '" stroke-width="5" stroke-linecap="round"/>', "flower");
    },
    star: function () {
      return svg('<path d="M60 20 74 46 102 52 82 72 88 100 60 86 32 100 38 72 18 52 46 46z" fill="' + C.gold + '"/>', "star");
    },
    heart: function () {
      return svg('<path d="M60 96S26 74 26 52a18 18 0 0 1 34-9 18 18 0 0 1 34 9c0 22-34 44-34 44z" fill="' + C.rose + '"/>', "heart");
    },
    scroll: function () {
      return svg('<rect x="26" y="34" width="68" height="52" rx="8" fill="' + C.paper + '" stroke="' + C.gold + '" stroke-width="3"/>' +
        '<path d="M40 50h40M40 62h40M40 74h24" stroke="' + C.green2 + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="26" cy="34" r="6" fill="' + C.gold + '"/><circle cx="94" cy="34" r="6" fill="' + C.gold + '"/>', "scroll");
    },
    coins: function () {
      return svg('<ellipse cx="60" cy="84" rx="30" ry="10" fill="' + C.gold2 + '"/>' +
        '<ellipse cx="60" cy="74" rx="30" ry="10" fill="' + C.gold + '"/>' +
        '<ellipse cx="60" cy="64" rx="30" ry="10" fill="' + C.gold2 + '"/>' +
        '<ellipse cx="60" cy="54" rx="30" ry="10" fill="' + C.gold + '"/>' +
        '<path d="M60 50v-8" stroke="' + C.gold2 + '" stroke-width="4"/>', "coins");
    },
    market: function () {
      return svg('<path d="M24 44h72l-6 14H30z" fill="' + C.green2 + '"/>' +
        '<path d="M30 44v12M46 44v12M62 44v12M78 44v12M94 44v12" stroke="' + C.paper + '" stroke-width="6"/>' +
        '<rect x="30" y="58" width="60" height="40" rx="4" fill="' + C.sand + '"/>' +
        '<rect x="38" y="70" width="18" height="14" rx="3" fill="' + C.gold + '"/>' +
        '<rect x="64" y="70" width="18" height="14" rx="3" fill="' + C.leaf + '"/>' +
        '<path d="M22 100h76" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "market stall");
    },
    fire: function () {
      return svg('<path d="M60 22c14 16 8 22 16 30 6 6 10 12 10 22a26 26 0 0 1-52 0c0-12 8-18 12-26 6-10 6-16 14-26z" fill="' + C.gold + '"/>' +
        '<path d="M60 58c8 8 6 12 10 16 3 4 4 6 4 10a14 14 0 0 1-28 0c0-8 6-12 8-16 4-6 2-6 6-10z" fill="' + C.rose + '"/>', "fire");
    },
    globe: function () {
      return svg('<circle cx="60" cy="60" r="32" fill="' + C.sky + '" stroke="' + C.green2 + '" stroke-width="3"/>' +
        '<path d="M28 60h64M60 28a44 44 0 0 1 0 64M60 28a44 44 0 0 0 0 64" fill="none" stroke="' + C.green2 + '" stroke-width="2.5"/>' +
        '<path d="M36 44c10 4 20 4 30 0M54 78c10-2 18-2 28 2" fill="none" stroke="' + C.leaf + '" stroke-width="5" stroke-linecap="round"/>', "globe");
    },
    bread: function () {
      return svg('<path d="M24 74c0-16 16-28 36-28s36 12 36 28-16 20-36 20-36-4-36-20z" fill="' + C.sand + '"/>' +
        '<path d="M38 62c8 4 14 4 22 0M56 56c8 4 14 4 22 0" fill="none" stroke="' + C.wood + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M22 98h76" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "bread");
    },

    apple: function () {
      return svg('<path d="M60 34c-16 0-30 12-30 32 0 20 12 32 30 32s30-12 30-32c0-20-14-32-30-32z" fill="' + C.rose + '"/>' +
        '<path d="M60 34c0-8 4-12 10-14" stroke="' + C.wood + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M66 30c8-6 16-4 18 2-8 4-14 4-18-2z" fill="' + C.leaf + '"/>' +
        '<path d="M50 48c-6 4-8 10-8 16" stroke="' + C.paper + '" stroke-width="4" stroke-linecap="round" opacity=".7"/>', "apple");
    },
    dates: function () {
      return svg('<path d="M60 26c-6 8-10 14-10 22" stroke="' + C.wood + '" stroke-width="5" stroke-linecap="round"/>' +
        '<g fill="' + C.gold2 + '"><ellipse cx="46" cy="62" rx="11" ry="16"/><ellipse cx="74" cy="62" rx="11" ry="16"/>' +
        '<ellipse cx="60" cy="82" rx="11" ry="16"/></g>' +
        '<path d="M24 104h72" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "dates");
    },
    garment: function () {
      return svg('<path d="M60 28 34 44l-8 20 14 8v30h40V72l14-8-8-20z" fill="' + C.paper + '" stroke="' + C.gold + '" stroke-width="3"/>' +
        '<path d="M60 28v74" stroke="' + C.line + '" stroke-width="3"/>' +
        '<circle cx="60" cy="46" r="3" fill="' + C.green2 + '"/>', "garment");
    },
    stone: function () {
      return svg('<path d="M30 82 44 44l30-8 22 26-10 28z" fill="' + C.stone + '"/>' +
        '<path d="M44 44 58 60l-8 22" fill="none" stroke="' + C.paper + '" stroke-width="3" opacity=".7"/>' +
        '<path d="M24 100h72" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "stone");
    },
    bucket: function () {
      return svg('<path d="M38 44h44l-6 50a6 6 0 0 1-6 5H50a6 6 0 0 1-6-5z" fill="' + C.wood + '"/>' +
        '<path d="M40 58h40M42 72h36" stroke="' + C.gold + '" stroke-width="4"/>' +
        '<path d="M40 44c0-14 40-14 40 0" fill="none" stroke="' + C.green2 + '" stroke-width="4"/>' +
        '<path d="M34 104c8-6 16-6 24 0s16 6 24 0" fill="none" stroke="' + C.water + '" stroke-width="5" stroke-linecap="round"/>', "bucket");
    },
    pomegranate: function () {
      return svg('<circle cx="60" cy="68" r="30" fill="' + C.rose + '"/>' +
        '<path d="M60 38c-2-8 2-12 8-14-2 8-4 12-8 14z" fill="' + C.leaf + '"/>' +
        '<g fill="' + C.paper + '" opacity=".55"><circle cx="50" cy="62" r="4"/><circle cx="62" cy="58" r="4"/>' +
        '<circle cx="72" cy="66" r="4"/><circle cx="56" cy="74" r="4"/><circle cx="68" cy="78" r="4"/></g>', "pomegranate");
    },
    box: function () {
      return svg('<rect x="26" y="52" width="68" height="44" rx="6" fill="' + C.sand + '"/>' +
        '<path d="M26 52h68l-8-18H34z" fill="' + C.gold + '"/>' +
        '<path d="M60 34v62" stroke="' + C.gold2 + '" stroke-width="5"/>' +
        '<circle cx="60" cy="72" r="5" fill="' + C.green2 + '"/>', "box");
    },
    plate: function () {
      return svg('<circle cx="60" cy="66" r="34" fill="' + C.paper + '" stroke="' + C.gold + '" stroke-width="4"/>' +
        '<circle cx="60" cy="66" r="22" fill="none" stroke="' + C.line + '" stroke-width="3"/>' +
        '<circle cx="60" cy="66" r="8" fill="' + C.leaf + '" opacity=".7"/>', "plate");
    },
    envelope: function () {
      return svg('<rect x="22" y="40" width="76" height="52" rx="6" fill="' + C.paper + '" stroke="' + C.gold + '" stroke-width="3"/>' +
        '<path d="M22 44l38 28 38-28" fill="none" stroke="' + C.gold + '" stroke-width="3"/>' +
        '<circle cx="60" cy="72" r="5" fill="' + C.rose + '"/>', "envelope");
    },
    grapes: function () {
      return svg('<path d="M60 30c0-6 6-10 12-10" fill="none" stroke="' + C.wood + '" stroke-width="5" stroke-linecap="round"/>' +
        '<g fill="' + C.green2 + '"><circle cx="48" cy="52" r="10"/><circle cx="72" cy="52" r="10"/>' +
        '<circle cx="60" cy="62" r="10"/><circle cx="46" cy="74" r="10"/><circle cx="74" cy="74" r="10"/>' +
        '<circle cx="60" cy="86" r="10"/></g>', "grapes");
    },
    cup: function () {
      return svg('<path d="M38 40h44v26a22 22 0 0 1-44 0z" fill="' + C.paper + '" stroke="' + C.gold + '" stroke-width="4"/>' +
        '<path d="M82 46h8a8 8 0 0 1 0 16h-8" fill="none" stroke="' + C.gold + '" stroke-width="4"/>' +
        '<path d="M44 100h32" stroke="' + C.gold + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M60 84v10" stroke="' + C.gold + '" stroke-width="4"/>' +
        '<path d="M44 52h32" stroke="' + C.wood + '" stroke-width="4" opacity=".6"/>', "cup");
    },
    ball: function () {
      return svg('<circle cx="60" cy="60" r="32" fill="' + C.paper + '" stroke="' + C.green2 + '" stroke-width="4"/>' +
        '<path d="M60 28c-12 10-12 54 0 64M60 28c12 10 12 54 0 64M28 60h64" fill="none" stroke="' + C.gold + '" stroke-width="4"/>', "ball");
    },
    lemon: function () {
      return svg('<ellipse cx="60" cy="64" rx="30" ry="24" fill="' + C.gold + '"/>' +
        '<path d="M90 64c6-2 10 0 10 4s-6 6-10 2" fill="' + C.gold + '"/>' +
        '<path d="M60 40c0-8 6-12 12-14-2 8-6 12-12 14z" fill="' + C.leaf + '"/>', "lemon");
    },
    key: function () {
      return svg('<circle cx="42" cy="56" r="14" fill="none" stroke="' + C.gold + '" stroke-width="8"/>' +
        '<path d="M54 64l34 30M74 82l8-8M82 90l8-8" stroke="' + C.gold + '" stroke-width="8" stroke-linecap="round"/>', "key");
    },
    pyramid: function () {
      return svg('<path d="M60 28 100 92H20z" fill="' + C.sand + '" stroke="' + C.gold + '" stroke-width="3"/>' +
        '<path d="M60 28v64" stroke="' + C.gold + '" stroke-width="2" opacity=".7"/>' +
        '<path d="M14 96h92" stroke="' + C.gold + '" stroke-width="4" stroke-linecap="round"/>', "pyramid");
    },
    gem: function () {
      return svg('<path d="M60 26 88 50 60 98 32 50z" fill="' + C.green2 + '"/>' +
        '<path d="M32 50h56M60 26v72M44 50 60 98 76 50" fill="none" stroke="' + C.paper + '" stroke-width="2.5" opacity=".7"/>', "gem");
    },
    /* the guide: a boy in a thobe and a cap, drawn simply and modestly.
       No women or girls are drawn anywhere in this file. */
    boy: function () {
      return svg(
        '<ellipse cx="60" cy="106" rx="26" ry="5" fill="' + C.line + '"/>' +
        /* body: a thobe */
        '<path d="M46 66h28l8 40H38z" fill="' + C.green2 + '"/>' +
        '<path d="M52 66h16v10a8 8 0 0 1-16 0z" fill="' + C.paper + '"/>' +
        /* arms */
        '<rect x="38" y="70" width="8" height="26" rx="4" fill="' + C.green + '"/>' +
        '<rect x="74" y="70" width="8" height="26" rx="4" fill="' + C.green + '"/>' +
        /* feet */
        '<rect x="44" y="104" width="12" height="6" rx="3" fill="' + C.ink + '"/>' +
        '<rect x="64" y="104" width="12" height="6" rx="3" fill="' + C.ink + '"/>' +
        /* head */
        '<circle cx="60" cy="44" r="17" fill="' + C.sand + '"/>' +
        '<path d="M43 40a17 17 0 0 1 34 0z" fill="' + C.ink + '" opacity=".85"/>' +
        /* cap */
        '<path d="M45 32a15 15 0 0 1 30 0z" fill="' + C.paper + '" stroke="' + C.gold + '" stroke-width="2"/>' +
        '<path d="M45 32h30" stroke="' + C.gold + '" stroke-width="2"/>' +
        '<circle cx="54" cy="46" r="2.2" fill="' + C.ink + '"/><circle cx="66" cy="46" r="2.2" fill="' + C.ink + '"/>' +
        '<path d="M56 53c2.5 2.5 5.5 2.5 8 0" fill="none" stroke="' + C.ink + '" stroke-width="1.8" stroke-linecap="round"/>',
        "guide");
    },
    /* a small bird, for the words that name one */
    bird: function () {
      return svg('<ellipse cx="58" cy="66" rx="22" ry="16" fill="' + C.green2 + '"/>' +
        '<circle cx="76" cy="50" r="11" fill="' + C.leaf + '"/>' +
        '<circle cx="80" cy="48" r="2.2" fill="' + C.ink + '"/>' +
        '<path d="M86 52l10 3-10 4z" fill="' + C.gold + '"/>' +
        '<path d="M46 62c-10 2-16 8-18 14 10 2 16-2 20-8z" fill="' + C.gold + '"/>' +
        '<path d="M52 82v10M66 82v10" stroke="' + C.gold + '" stroke-width="3" stroke-linecap="round"/>', "bird");
    },
    ornament: function () {
      return svg('<g fill="none" stroke="' + C.gold + '" stroke-width="3">' +
        '<path d="M60 22 78 44 96 60 78 76 60 98 42 76 24 60 42 44z"/>' +
        '<path d="M60 38 72 52 60 74 48 52z"/><circle cx="60" cy="60" r="5" fill="' + C.green2 + '" stroke="none"/></g>', "ornament");
    }
  };

  /* a framed letter, used when a letter has no object of its own */
  function glyphArt(letter) {
    return svg('<circle cx="60" cy="60" r="34" fill="none" stroke="' + C.gold + '" stroke-width="3"/>' +
      '<path d="M60 16 74 30 60 44 46 30z" fill="' + C.gold + '" opacity=".8"/>' +
      '<text x="60" y="78" text-anchor="middle" font-family="Scheherazade New, Amiri, Traditional Arabic, Times New Roman, serif" font-size="52" fill="' + C.green + '">' + letter + "</text>", "letter " + letter);
  }

  /* which picture belongs to which word (the letters and marks are stripped first) */
  var BY_WORD = {
    "كتاب": "book", "قلم": "pen", "باب": "door", "بيت": "house", "مسجد": "mosque",
    "نور": "lamp", "ماء": "water", "بحر": "sea", "سماء": "cloud", "جبل": "mountain",
    "أرض": "earth", "شمس": "sun", "يوم": "sun", "قمر": "moon", "مال": "coins",
    "سوق": "market", "نار": "fire", "طعام": "bread", "عالم": "globe", "جن": "tree",
    "شجر": "tree", "وردة": "flower", "نجمة": "star", "قلب": "heart", "علم": "scroll",
    "دين": "scroll", "رسول": "scroll", "رب": "ornament", "صبر": "tree", "عين": "ornament",
    "يد": "ornament", "رحيم": "ornament", "كريم": "ornament", "عجيب": "ornament",
    "سعيد": "ornament", "مسكين": "ornament", "كان": "ornament", "قال": "ornament",
    "يقول": "ornament", "من": "ornament", "عن": "ornament", "قم": "ornament",
    "كن": "ornament", "أن": "ornament", "لم": "ornament", "عم": "ornament",
    "مد": "ornament", "ربنا": "ornament", "محمد": "ornament"
  };
  function bare(s) {
    return String(s || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u0653-\u0655]/g, "");
  }
  function keyFor(ar) {
    var w = bare(ar);
    if (BY_WORD[w]) return BY_WORD[w];
    var keys = Object.keys(BY_WORD);
    for (var i = 0; i < keys.length; i++) if (w.indexOf(keys[i]) >= 0) return BY_WORD[keys[i]];
    return "ornament";
  }
  function forWord(ar) { return ART[keyFor(ar)](); }
  return { svg: ART, forWord: forWord, keyFor: keyFor, glyph: glyphArt, has: function (k) { return !!ART[k]; } };
})();
