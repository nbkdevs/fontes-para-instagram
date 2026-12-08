/* Fontes para Bio: popup / web UI. No network, no storage. */
(function () {
  'use strict';
  var core = createCore(FDL_DATA);
  var NAME_MAX = 30, BIO_MAX = 150;
  var CATS = [
    { id: '', label: 'Todos' }, { id: 'cursiva', label: '𝓐 Cursiva' }, { id: 'classica', label: '𝐁 Negrito' },
    { id: 'gotica', label: '𝔊 Gótica' }, { id: 'decorada', label: 'Ⓐ Decorada' }, { id: 'pequenas', label: 'ᴀ Pequenas' },
    { id: 'especial', label: '✦ Especial' },
  ];
  var $ = function (id) { return document.getElementById(id); };
  var state = { cat: '' };

  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast.h);
    toast.h = setTimeout(function () { t.hidden = true; }, 1300);
  }

  function copy(text, label) {
    var done = function () { toast(label || 'Copiado!'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    } else { fallback(text); done(); }
  }
  function fallback(text) {
    var a = document.createElement('textarea');
    a.value = text; document.body.appendChild(a); a.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    a.remove();
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function renderCats() {
    var box = $('cats');
    box.replaceChildren();
    CATS.forEach(function (c) {
      var b = el('button', 'chip', c.label);
      b.type = 'button';
      b.setAttribute('aria-selected', String(c.id === state.cat));
      b.addEventListener('click', function () { state.cat = c.id; renderCats(); renderResults(); });
      box.append(b);
    });
  }

  function renderResults() {
    var v = $('inp').value;
    $('clear').hidden = !v;
    var list = $('results');
    list.replaceChildren();
    var sample = v || 'Fontes para Bio';
    core.allStyles(sample, state.cat || undefined).forEach(function (s) {
      var li = el('li', 'card');
      var head = el('div', 'card-head');
      head.append(el('span', 'style-name', s.name));
      var n = core.countChars(s.text).utf16;
      head.append(el('span', 'mini ' + (n > NAME_MAX ? 'warn' : ''), n + ' car.'));
      li.append(head);
      var out = el('div', 'out', s.text);
      out.title = 'Clique para copiar';
      out.addEventListener('click', function () { copy(s.text); });
      li.append(out);
      var row = el('div', 'actions');
      [['Copiar', function () { copy(s.text); }],
       ['→ Nome', function () { $('igName').value = s.text; updateProfile(); toast('Usado no nome'); }],
       ['→ Bio', function () { var b = $('igBio'); b.value = (b.value ? b.value + '\n' : '') + s.text; updateProfile(); toast('Adicionado à bio'); }]]
        .forEach(function (x, i) {
          var b = el('button', i ? 'ghost small' : 'small', x[0]);
          b.type = 'button';
          b.addEventListener('click', x[1]);
          row.append(b);
        });
      li.append(row);
      list.append(li);
    });
    if (!v) list.prepend(el('li', 'empty', 'Digite acima para ver seu texto em ' + core.listStyles().length + ' estilos.'));
  }

  function setCount(node, n, max) {
    node.textContent = n + '/' + max;
    node.className = 'count ' + (n > max ? 'bad' : n > max * 0.85 ? 'near' : '');
  }

  function updateProfile() {
    var name = $('igName').value, bio = $('igBio').value;
    var nn = core.countChars(name).utf16, bn = core.countChars(bio).utf16;
    setCount($('nameCount'), nn, NAME_MAX);
    setCount($('bioCount'), bn, BIO_MAX);
    $('pvName').textContent = name || 'Seu nome';
    $('pvBio').textContent = bio || 'Sua bio aparece aqui';
    var ok = nn <= NAME_MAX && bn <= BIO_MAX;
    var badge = $('fitBadge');
    badge.textContent = ok ? 'ok' : '!';
    badge.className = 'badge ' + (ok ? 'ok' : 'bad');
    var msg = $('fitMsg');
    if (ok) {
      msg.textContent = (name || bio) ? 'Cabe! Nome e bio estão dentro do limite.' : 'Letras estilizadas (cursiva, gótica, negrito) contam 2 caracteres cada.';
      msg.className = 'hint' + ((name || bio) ? ' good' : '');
    } else {
      var parts = [];
      if (nn > NAME_MAX) parts.push('o nome passou ' + (nn - NAME_MAX));
      if (bn > BIO_MAX) parts.push('a bio passou ' + (bn - BIO_MAX));
      msg.textContent = 'Não cabe: ' + parts.join(' e ') + ' caractere(s). Tente um estilo mais simples ou encurte.';
      msg.className = 'hint badtxt';
    }
  }

  function updatePlain() {
    $('plain').value = core.normalize($('styled').value, { stripSymbols: $('strip').checked });
  }

  function tabs() {
    document.querySelectorAll('[data-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[data-tab]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        document.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.id !== 'tab-' + b.dataset.tab; });
      });
    });
  }

  tabs();
  renderCats();
  renderResults();
  updateProfile();
  $('inp').addEventListener('input', renderResults);
  $('clear').addEventListener('click', function () { $('inp').value = ''; renderResults(); $('inp').focus(); });
  $('igName').addEventListener('input', updateProfile);
  $('igBio').addEventListener('input', updateProfile);
  $('copyName').addEventListener('click', function () { copy($('igName').value, 'Nome copiado'); });
  $('copyBio').addEventListener('click', function () { copy($('igBio').value, 'Bio copiada'); });
  $('styled').addEventListener('input', updatePlain);
  $('strip').addEventListener('change', updatePlain);
  $('copyPlain').addEventListener('click', function () { copy($('plain').value); });
  window.__fdl = { core: core, updateProfile: updateProfile };
})();
