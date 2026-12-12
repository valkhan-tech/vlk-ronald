/* Ronald Bosco — interações do site (JS puro, sem dependências) */
(function () {
  'use strict';

  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- cabeçalho ---------- */
  var topo = $('[data-topo]');
  var capa = $('.capa');
  var barra = $('[data-barra]');
  var contato = $('#contato');
  var contatoVisivel = false;

  function aoRolar() {
    var y = window.scrollY || window.pageYOffset;
    if (topo) topo.classList.toggle('topo--solido', y > 40);
    if (barra) {
      var limite = capa ? capa.offsetHeight * 0.7 : 200;
      barra.classList.toggle('barra-fixa--visivel', y > limite && !contatoVisivel);
    }
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  /* ---------- revelação ao rolar ---------- */
  var revelaveis = $$('.revelar');
  if (reduzMovimento || !('IntersectionObserver' in window)) {
    revelaveis.forEach(function (el) { el.classList.add('visivel'); });
  } else {
    var obsRevelar = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visivel');
          obsRevelar.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revelaveis.forEach(function (el) { obsRevelar.observe(el); });
  }

  /* ---------- trilho de capítulos e área de contato ---------- */
  if ('IntersectionObserver' in window) {
    var links = $$('[data-trilho-link]');
    var trilho = $('[data-trilho]');
    var obsCap = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.target.id === 'contato') {
          contatoVisivel = e.isIntersecting;
          aoRolar();
        }
        if (!e.isIntersecting || !links.length) return;
        links.forEach(function (a) {
          var ativo = a.getAttribute('data-trilho-link') === e.target.id;
          a.classList.toggle('ativo', ativo);
          if (ativo) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
        });
        if (trilho) {
          var escuro = e.target.classList.contains('secao--marinho') || e.target.classList.contains('capa');
          trilho.classList.toggle('trilho--claro', escuro);
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    $$('[data-capitulo]').forEach(function (s) { obsCap.observe(s); });
    if (contato && !contato.hasAttribute('data-capitulo')) obsCap.observe(contato);
  }

  /* ---------- lightbox ---------- */
  var lb = $('[data-lightbox]');
  if (lb) {
    var lbImg = $('[data-lb-img]', lb);
    var lbCap = $('[data-lb-cap]', lb);
    var lista = [];
    var atual = 0;
    var focoAnterior = null;

    var itensDaGaleria = function (nome) {
      var tpl = $('template[data-galeria-extra="' + nome + '"]');
      var fonte = tpl ? $$('[data-gallery-item]', tpl.content) : $$('img[data-gallery="' + nome + '"]');
      var vistos = {};
      return fonte.map(function (el) {
        return { src: el.getAttribute('data-full'), cap: el.getAttribute('data-caption') || '', key: el.getAttribute('data-key') || '' };
      }).filter(function (it) {
        if (vistos[it.src]) return false;
        vistos[it.src] = true;
        return true;
      });
    };

    var mostrar = function (i) {
      atual = (i + lista.length) % lista.length;
      var it = lista[atual];
      lbImg.src = it.src;
      lbImg.alt = it.cap;
      lbCap.textContent = it.cap + '  ·  ' + (atual + 1) + ' / ' + lista.length;
      // pré-carrega a próxima
      var prox = lista[(atual + 1) % lista.length];
      if (prox) { var p = new Image(); p.src = prox.src; }
    };

    var abrir = function (nome, src, key) {
      lista = itensDaGaleria(nome);
      if (!lista.length) return;
      var i = 0;
      lista.forEach(function (it, n) { if ((src && it.src === src) || (key && it.key === key)) i = n; });
      focoAnterior = document.activeElement;
      lb.hidden = false;
      document.documentElement.classList.add('sem-rolagem');
      mostrar(i);
      $('[data-lb-close]', lb).focus();
    };

    var fechar = function () {
      lb.hidden = true;
      document.documentElement.classList.remove('sem-rolagem');
      lbImg.removeAttribute('src');
      if (focoAnterior) focoAnterior.focus();
    };

    document.addEventListener('click', function (ev) {
      var abridor = ev.target.closest('[data-abrir-galeria]');
      if (abridor) {
        ev.preventDefault();
        abrir(abridor.getAttribute('data-abrir-galeria'), null, abridor.getAttribute('data-inicio'));
        return;
      }
      var alvo = ev.target.closest('.miniatura, figure, .capa__midia');
      var imagem = alvo ? $('img[data-gallery]', alvo) : null;
      if (imagem && !ev.target.closest('a')) {
        abrir(imagem.getAttribute('data-gallery'), imagem.getAttribute('data-full'));
      }
    });

    $('[data-lb-close]', lb).addEventListener('click', fechar);
    $('[data-lb-prev]', lb).addEventListener('click', function () { mostrar(atual - 1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { mostrar(atual + 1); });
    lb.addEventListener('click', function (ev) { if (ev.target === lb) fechar(); });

    document.addEventListener('keydown', function (ev) {
      if (lb.hidden) return;
      if (ev.key === 'Escape') fechar();
      else if (ev.key === 'ArrowLeft') mostrar(atual - 1);
      else if (ev.key === 'ArrowRight') mostrar(atual + 1);
      else if (ev.key === 'Tab') {
        var focaveis = $$('button', lb);
        var pri = focaveis[0], ult = focaveis[focaveis.length - 1];
        if (ev.shiftKey && document.activeElement === pri) { ev.preventDefault(); ult.focus(); }
        else if (!ev.shiftKey && document.activeElement === ult) { ev.preventDefault(); pri.focus(); }
      }
    });

    var toqueX = null;
    lb.addEventListener('touchstart', function (ev) { toqueX = ev.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (ev) {
      if (toqueX === null) return;
      var dx = ev.changedTouches[0].clientX - toqueX;
      if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
      toqueX = null;
    });
  }

  /* ---------- formulário (protótipo: não envia dados) ---------- */
  var WHATS = '5511985496715';

  var mascaraTelefone = function (v) {
    var d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d.length ? '(' + d : '';
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  };

  $$('[data-form]').forEach(function (form) {
    var tel = form.elements.telefone;
    if (tel) tel.addEventListener('input', function () { tel.value = mascaraTelefone(tel.value); });

    var marcarErro = function (campo, msg) {
      var rotulo = campo.closest('.campo');
      if (!rotulo) return;
      rotulo.classList.toggle('campo--erro', !!msg);
      var aviso = $('.campo__erro', rotulo);
      if (msg) {
        if (!aviso) { aviso = document.createElement('small'); aviso.className = 'campo__erro'; rotulo.appendChild(aviso); }
        aviso.textContent = msg;
        campo.setAttribute('aria-invalid', 'true');
      } else {
        if (aviso) aviso.remove();
        campo.removeAttribute('aria-invalid');
      }
    };

    var validar = function () {
      var primeiro = null;
      $$('[required]', form).forEach(function (c) {
        var msg = '';
        if (!c.value.trim()) msg = c.tagName === 'SELECT' ? 'Escolha uma opção.' : 'Preencha este campo.';
        else if (c.name === 'telefone' && c.value.replace(/\D/g, '').length < 10) msg = 'Informe o telefone com DDD.';
        marcarErro(c, msg);
        if (msg && !primeiro) primeiro = c;
      });
      if (primeiro) primeiro.focus();
      return !primeiro;
    };

    $$('[required]', form).forEach(function (c) {
      c.addEventListener('change', function () { if (c.closest('.campo--erro')) validar(); });
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!validar()) return;
      var f = form.elements;
      var linhas = [
        'Olá, Ronald! Tenho interesse em: ' + f.imovel.value,
        'Nome: ' + f.nome.value.trim(),
        'Prazo para compra: ' + f.prazo.value,
        'Pagamento: ' + f.pagamento.value
      ];
      if (f.visita.checked) linhas.push('Gostaria de agendar uma visita.');
      if (f.mensagem.value.trim()) linhas.push('Mensagem: ' + f.mensagem.value.trim());
      var ok = $('[data-form-ok]', form);
      $('[data-form-wa]', ok).href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(linhas.join('\n'));
      ok.hidden = false;
      form.classList.add('form--enviado');
      ok.focus();
    });
  });
})();
