/* Montador de Bio: no network, no storage. */
(function () {
  'use strict';
  var core = createCore(FDL_DATA);
  var BIO_MAX = 150;
  var $ = function (id) { return document.getElementById(id); };
  var STYLES = [['', 'Normal'], ['negrito', 'Negrito'], ['cursiva', 'Cursiva'], ['gotica', 'Gótica'], ['bolha', 'Bolha'], ['pequenas', 'Pequenas'], ['sans-negrito', 'Sans negrito'], ['monoespacada', 'Mono']];
  var BULLETS = ['', '✦', '➤', '•', '♡', '✓', '★', '→', '📍', '📩'];
  var TEMPLATES = {
    vazio: ['Em branco', []],
    criador: ['Criador de conteúdo', [['', 'Ana Souza', 'negrito'], ['✦', 'Dicas de vida e rotina', ''], ['📍', 'São Paulo', ''], ['📩', 'Contato na descrição', '']]],
    loja: ['Loja / negócio', [['', 'Loja Aurora', 'cursiva'], ['➤', 'Moda feminina com entrega para todo o Brasil', ''], ['✓', 'Frete grátis acima de R$199', ''], ['📩', 'Pedidos pelo WhatsApp', '']]],
    foto: ['Fotógrafo(a)', [['', 'Lucas Prado', 'gotica'], ['•', 'Fotografia de casamento e retrato', ''], ['📍', 'Belo Horizonte e região', ''], ['→', 'Orçamento por mensagem', '']]],
    fitness: ['Fitness', [['', 'Treino em Casa', 'negrito'], ['★', 'Treinos de 20 minutos', ''], ['✓', 'Sem equipamento', ''], ['→', 'Comece hoje', '']]],
    pessoal: ['Pessoal', [['', 'Bia', 'cursiva'], ['♡', 'Café, livros e viagens', ''], ['•', 'Ela/dela', ''], ['', 'Curitiba', 'pequenas']]],
  };
  var lines = [];

  function toast(m) { var t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; }, 1300); }
  function option(v, l, sel) { var o = document.createElement('option'); o.value = v; o.textContent = l; if (sel) o.selected = true; return o; }

  function render() {
    var host = $('lines'); host.textContent = '';
    lines.forEach(function (ln, i) {
      var row = document.createElement('div'); row.className = 'line';
      var b = document.createElement('select'); b.setAttribute('aria-label', 'Marcador da linha ' + (i + 1));
      BULLETS.forEach(function (x) { b.appendChild(option(x, x || '—', x === ln.b)); });
      b.onchange = function () { ln.b = b.value; update(); };
      var t = document.createElement('input'); t.type = 'text'; t.value = ln.t; t.maxLength = 80; t.placeholder = 'Texto da linha ' + (i + 1); t.setAttribute('aria-label', 'Texto da linha ' + (i + 1));
      t.oninput = function () { ln.t = t.value; update(); };
      var s = document.createElement('select'); s.className = 'sty'; s.setAttribute('aria-label', 'Estilo da linha ' + (i + 1));
      STYLES.forEach(function (x) { s.appendChild(option(x[0], x[1], x[0] === ln.s)); });
      s.onchange = function () { ln.s = s.value; update(); };
      var d = document.createElement('button'); d.type = 'button'; d.className = 'ghost del'; d.textContent = '×'; d.setAttribute('aria-label', 'Remover linha ' + (i + 1));
      d.onclick = function () { lines.splice(i, 1); render(); };
      row.appendChild(b); row.appendChild(t); row.appendChild(s); row.appendChild(d); host.appendChild(row);
    });
    update();
  }

  function build() {
    return lines.map(function (ln) {
      var txt = ln.t.trim(); if (!txt) return '';
      var styled = ln.s ? core.stylize(txt, ln.s) : txt;
      return (ln.b ? ln.b + ' ' : '') + styled;
    }).filter(Boolean).join('\n');
  }

  // Instagram counts UTF-16 units; styled math letters take 2 units each.
  function update() {
    var bio = build();
    var n = core.countChars(bio).utf16;
    $('preview').textContent = bio || 'Sua bio aparece aqui';
    var c = $('count'); c.textContent = n + '/' + BIO_MAX;
    c.className = 'count' + (n > BIO_MAX ? ' bad' : n > BIO_MAX - 15 ? ' near' : '');
    var m = $('msg');
    if (!bio) { m.textContent = 'Escolha um modelo ou escreva suas linhas.'; m.className = 'hint'; }
    else if (n > BIO_MAX) { m.textContent = 'Passou ' + (n - BIO_MAX) + ' caracteres. Use estilo normal nas linhas longas ou encurte o texto.'; m.className = 'hint bad'; }
    else { m.textContent = 'Cabe! Sobram ' + (BIO_MAX - n) + ' caracteres.'; m.className = 'hint good'; }
  }

  function load(id) {
    lines = TEMPLATES[id][1].map(function (x) { return { b: x[0], t: x[1], s: x[2] }; });
    render();
  }

  var tpl = $('tpl');
  Object.keys(TEMPLATES).forEach(function (k) { tpl.appendChild(option(k, TEMPLATES[k][0])); });
  tpl.value = 'criador';
  tpl.onchange = function () { load(tpl.value); };
  $('add').onclick = function () { if (lines.length < 6) { lines.push({ b: '', t: '', s: '' }); render(); } };
  $('reset').onclick = function () { lines = [{ b: '', t: '', s: '' }]; render(); };
  $('copy').onclick = function () {
    var bio = build(); if (!bio) return;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(bio).then(function () { toast('Bio copiada!'); }, function () { toast('Selecione e copie a prévia'); });
    else toast('Selecione e copie a prévia');
  };
  load('criador');
  window.__bio = { build: build, count: function () { return core.countChars(build()).utf16; } };
})();
