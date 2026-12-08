/* Fonte de Letra Unicode core (shared). Plain factory, no module syntax:
   wrapped by each package build. createCore(data) -> API object. */
function createCore(data) {
  'use strict';
  var STYLES = data.styles;
  var FRAMES = data.frames || [];
  var A = 65, a = 97, ZERO = 48;
  var COMBINING = /[\u0300-\u036f]/;

  function findStyle(id) {
    for (var i = 0; i < STYLES.length; i++) if (STYLES[i].id === id) return STYLES[i];
    throw new Error('Estilo desconhecido: ' + id + '. Use listStyles() para ver os ids.');
  }

  function mapChar(ch, style) {
    var c = ch.codePointAt(0);
    if (c >= A && c <= A + 25) return style.upper[c - A];
    if (c >= a && c <= a + 25) return style.lower[c - a];
    if (style.digits && c >= ZERO && c <= ZERO + 9) return style.digits[c - ZERO];
    return ch;
  }

  /** Converts plain text to one Unicode style. Accents (ç, ã, é) stay on their letters. */
  function stylize(text, styleId) {
    if (text == null || text === '') return '';
    var style = typeof styleId === 'object' ? styleId : findStyle(styleId || 'negrito');
    var chars = Array.from(String(text).normalize('NFD'));
    var out = chars.map(function (ch) { return COMBINING.test(ch) ? ch : mapChar(ch, style); });
    if (style.reverse) {
      // keep each combining mark after its base letter when reversing
      var clusters = [];
      out.forEach(function (ch) {
        if (COMBINING.test(ch) && clusters.length) clusters[clusters.length - 1] += ch;
        else clusters.push(ch);
      });
      return clusters.reverse().join('').normalize('NFC');
    }
    return out.join('').normalize('NFC');
  }

  /** Returns the text in every style: [{id, name, category, text}]. */
  function allStyles(text, category) {
    return STYLES.filter(function (s) { return !category || s.category === category; })
      .map(function (s) { return { id: s.id, name: s.name, category: s.category, text: stylize(text, s) }; });
  }

  var REVERSE = null;
  function reverseMap() {
    if (REVERSE) return REVERSE;
    REVERSE = new Map();
    STYLES.forEach(function (s) {
      if (s.id === 'pequenas') { s.lower.forEach(function (g, i) { if (!REVERSE.has(g)) REVERSE.set(g, String.fromCharCode(a + i)); }); return; }
      s.upper.forEach(function (g, i) { if (g !== String.fromCharCode(A + i) && !REVERSE.has(g)) REVERSE.set(g, String.fromCharCode(A + i)); });
      s.lower.forEach(function (g, i) { if (g !== String.fromCharCode(a + i) && !REVERSE.has(g)) REVERSE.set(g, String.fromCharCode(a + i)); });
      (s.digits || []).forEach(function (g, i) { if (!REVERSE.has(g)) REVERSE.set(g, String(i)); });
    });
    return REVERSE;
  }

  /** Turns styled text back into plain letters. Optionally strips leftover symbols/emoji. */
  function normalize(text, opts) {
    if (!text) return '';
    var map = reverseMap();
    var plain = Array.from(String(text).normalize('NFD')).map(function (ch) { return map.has(ch) ? map.get(ch) : ch; }).join('');
    plain = plain.normalize('NFC');
    if (opts && opts.stripSymbols) {
      plain = plain.replace(/[^\p{L}\p{N}\p{M}\s.,!?@#&'"()\-_:;]/gu, '').replace(/\s{2,}/g, ' ').trim();
    }
    return plain;
  }

  /** Counts like apps do: code points and UTF-16 units (Instagram counts UTF-16, so 𝓐 = 2). */
  function countChars(text) {
    var s = String(text || '');
    return { codePoints: Array.from(s).length, utf16: s.length };
  }

  /** Wraps text in a decorative frame such as ꧁ ꧂. */
  function frame(text, frameId) {
    var f = null;
    for (var i = 0; i < FRAMES.length; i++) if (FRAMES[i].id === frameId) f = FRAMES[i];
    if (!f) throw new Error('Moldura desconhecida: ' + frameId);
    return f.left + text + f.right;
  }

  function listStyles() { return STYLES.map(function (s) { return { id: s.id, name: s.name, category: s.category }; }); }
  function listFrames() { return FRAMES.map(function (f) { return { id: f.id, name: f.name, left: f.left, right: f.right }; }); }

  return {
    version: data.version,
    stylize: stylize, estilizar: stylize,
    allStyles: allStyles, todosEstilos: allStyles,
    normalize: normalize, normalizar: normalize,
    countChars: countChars, contarCaracteres: countChars,
    frame: frame, moldura: frame,
    listStyles: listStyles, listarEstilos: listStyles,
    listFrames: listFrames, listarMolduras: listFrames,
  };
}
