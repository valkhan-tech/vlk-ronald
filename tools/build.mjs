// Gera as páginas estáticas em site/ a partir de src/data.mjs.
// Uso: npm run build
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ronald, imoveis, processo } from '../src/data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');

// ---------- utilidades ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// [trecho] nos títulos vira destaque dourado
const realce = (s) => esc(s).replace(/\[(.+?)\]/g, '<span class="realce">$1</span>');
const waLink = (msg) => `https://wa.me/${ronald.whatsapp}?text=${encodeURIComponent(msg)}`;
const waMsgImovel = (im) => `Olá, Ronald! Vi o apartamento ${im.nomeCurto} (${im.bairro}, ${im.preco}) no seu site e gostaria de mais informações.`;
const waMsgGeral = 'Olá, Ronald! Vi a sua seleção de imóveis no site e gostaria de conversar.';
const pageUrl = (base, im) => `${base}imoveis/${im.slug}/index.html`;

function img(base, path, alt, { sizes = '100vw', cls = '', eager = false, gallery = '', caption = '', single = false } = {}) {
  const src = `${base}assets/img/${path}`;
  const attrs = gallery
    ? ` data-gallery="${esc(gallery)}" data-full="${src}-1600.webp" data-caption="${esc(caption || alt)}"`
    : '';
  const fontes = single
    ? `src="${src}-800.webp"`
    : `src="${src}-1600.webp" srcset="${src}-800.webp 800w, ${src}-1600.webp 1280w" sizes="${sizes}"`;
  return `<img${cls ? ` class="${cls}"` : ''} ${fontes} alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${attrs}>`;
}

const icon = {
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M6.6 3.5h-2a1.5 1.5 0 0 0-1.5 1.7 17 17 0 0 0 15.7 15.6 1.5 1.5 0 0 0 1.7-1.5v-2a1.5 1.5 0 0 0-1.1-1.4l-3-.9a1.5 1.5 0 0 0-1.5.4l-1.2 1.2a12 12 0 0 1-5.3-5.3L9.6 10a1.5 1.5 0 0 0 .4-1.5l-.9-3a1.5 1.5 0 0 0-1.4-1.1Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M3.5 5.5h17v13h-17zM3.5 6l8.5 7 8.5-7"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M4 12h15m-5-5 5 5-5 5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>',
};

// ---------- blocos comuns ----------
function head({ base, title, description, image }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="noindex">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${base}assets/img/${image}-1600.webp">
<meta name="theme-color" content="#121A2B">
<link rel="stylesheet" href="${base}assets/css/site.css">
<script>document.documentElement.classList.add('js')</script>
</head>`;
}

function header(base, { home }) {
  const h = home ? '' : `${base}index.html`;
  return `
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="topo" data-topo>
  <div class="topo__inner">
    <a class="marca" href="${base}index.html" aria-label="Ronald Bosco — página inicial">
      <span class="marca__nome">Ronald Bosco</span>
      <span class="marca__sub">Corretor de Imóveis · ${ronald.creci}</span>
    </a>
    <nav class="topo__nav" aria-label="Principal">
      <a href="${h}#destaque">Destaque</a>
      <a href="${h}#ronald">Ronald</a>
      <a href="${h}#selecao">Seleção</a>
      <a href="#contato">Contato</a>
    </nav>
    <a class="botao botao--linha botao--pequeno topo__cta" href="${waLink(waMsgGeral)}" target="_blank" rel="noopener">${icon.whatsapp}<span>Conversar</span></a>
  </div>
</header>`;
}

function rodape(base) {
  return `
<footer class="rodape">
  <div class="rodape__inner">
    <div>
      <p class="marca marca--rodape"><span class="marca__nome">Ronald Bosco</span><span class="marca__sub">Corretor de Imóveis · ${ronald.creci}</span></p>
      <p class="rodape__texto">${esc(ronald.endereco)}</p>
    </div>
    <ul class="rodape__links">
      <li><a href="tel:+${ronald.whatsapp}">${icon.phone}${ronald.telefone}</a></li>
      <li><a href="mailto:${ronald.email}">${icon.mail}${ronald.email}</a></li>
      <li><a href="https://www.instagram.com/${ronald.instagram}/" target="_blank" rel="noopener">${icon.instagram}@${ronald.instagram}</a></li>
    </ul>
    <ul class="rodape__imoveis">
      ${imoveis.map((im) => `<li><a href="${pageUrl(base, im)}">${esc(im.nomeCurto)} — ${esc(im.bairro)}</a></li>`).join('')}
    </ul>
  </div>
  <p class="rodape__nota">Protótipo de demonstração. Valores e condições sujeitos a confirmação e alteração sem aviso. Nenhum dado de formulário é enviado nesta versão.</p>
</footer>`;
}

function lightbox() {
  return `
<div class="lightbox" data-lightbox hidden role="dialog" aria-modal="true" aria-label="Fotos">
  <button class="lightbox__fechar" type="button" data-lb-close aria-label="Fechar">×</button>
  <button class="lightbox__nav lightbox__nav--ant" type="button" data-lb-prev aria-label="Foto anterior">‹</button>
  <figure class="lightbox__fig"><img alt="" data-lb-img><figcaption data-lb-cap></figcaption></figure>
  <button class="lightbox__nav lightbox__nav--prox" type="button" data-lb-next aria-label="Próxima foto">›</button>
</div>`;
}

function formulario(base, { imovel = null } = {}) {
  const opcoesImovel = imovel
    ? `<input type="hidden" name="imovel" value="${esc(imovel.nomeCurto)} (${esc(imovel.bairro)}, ${esc(imovel.preco)})">`
    : `<label class="campo"><span>Imóvel de interesse</span>
        <select name="imovel" required>
          <option value="" disabled selected>Selecione</option>
          ${imoveis.map((im) => `<option>${esc(im.nomeCurto)} (${esc(im.bairro)}, ${esc(im.preco)})</option>`).join('')}
          <option>Ainda não encontrei — quero contar o que procuro</option>
        </select></label>`;
  return `
<form class="form" data-form novalidate>
  ${opcoesImovel}
  <div class="form__linha">
    <label class="campo"><span>Nome</span><input name="nome" autocomplete="name" required></label>
    <label class="campo"><span>WhatsApp</span><input name="telefone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(11) 90000-0000" required></label>
  </div>
  <div class="form__linha">
    <label class="campo"><span>Quando pretende comprar?</span>
      <select name="prazo" required>
        <option value="" disabled selected>Selecione</option>
        <option>Nos próximos 3 meses</option><option>De 3 a 6 meses</option><option>Em mais de 6 meses</option><option>Ainda estou pesquisando</option>
      </select></label>
    <label class="campo"><span>Forma de pagamento</span>
      <select name="pagamento" required>
        <option value="" disabled selected>Selecione</option>
        <option>À vista</option><option>Financiamento bancário</option><option>Financiamento com FGTS</option><option>Tenho um imóvel para dar na negociação</option><option>Ainda não sei</option>
      </select></label>
  </div>
  <label class="campo"><span>Mensagem <em>(opcional)</em></span><textarea name="mensagem" rows="3" placeholder="Melhor dia para visita, dúvidas, o que você procura…"></textarea></label>
  <label class="check"><input type="checkbox" name="visita" value="sim"><span>Quero agendar uma visita</span></label>
  <button class="botao botao--ouro" type="submit">Enviar para o Ronald ${icon.arrow}</button>
  <p class="form__aviso">Ronald recebe seus dados apenas para responder sobre este contato.</p>
  <div class="form__ok" data-form-ok hidden tabindex="-1">
    <p class="form__ok-titulo">Protótipo: nenhum dado foi enviado.</p>
    <p>Na versão publicada, estas respostas chegam ao Ronald para que ele retorne o contato. Para falar agora, continue pelo WhatsApp com o resumo já preenchido.</p>
    <a class="botao botao--ouro" data-form-wa href="#" target="_blank" rel="noopener">${icon.whatsapp} Continuar no WhatsApp</a>
  </div>
</form>`;
}

function ronaldBloco(base, { compacto = false } = {}) {
  return `
<div class="ronald ${compacto ? 'ronald--compacto' : ''}">
  <figure class="ronald__foto revelar">
    ${img(base, ronald.foto, 'Ronald Bosco, corretor de imóveis', { single: true })}
  </figure>
  <div class="ronald__texto revelar">
    ${compacto ? '<p class="capitulo">Quem apresenta este imóvel</p>' : '<p class="capitulo"><span>02</span>Quem apresenta</p>'}
    <h2 class="titulo-2">${compacto ? 'Atendimento direto com Ronald Bosco.' : 'Imóveis selecionados. Atendimento direto com Ronald Bosco.'}</h2>
    <p class="texto-grande">Ronald é corretor de imóveis em São Paulo, com atuação na Zona Norte. Formado em Direito, acompanha a compra além da visita: venda, regularização, inventário e leilões fazem parte do seu dia a dia.</p>
    ${compacto ? '' : '<p>Nesta seleção, a conversa sobre cada imóvel é feita diretamente com ele, do primeiro contato à assinatura.</p>'}
    <ul class="ronald__selos">
      <li>${ronald.creci}</li>
      <li>Formação em Direito</li>
      <li>Zona Norte de São Paulo</li>
    </ul>
    ${compacto ? '' : `<a class="link-seta" href="https://www.instagram.com/${ronald.instagram}/" target="_blank" rel="noopener">${icon.instagram} Acompanhe no Instagram</a>`}
  </div>
</div>`;
}

function fatosLista(im, cls = '') {
  return `<ul class="fatos ${cls}">${im.fatos.map(([v, l]) => `<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join('')}</ul>`;
}

function barraFixa(base, { im = null } = {}) {
  const msg = im ? waMsgImovel(im) : waMsgGeral;
  return `
<div class="barra-fixa" data-barra>
  ${im ? `<div class="barra-fixa__preco"><span>${esc(im.nomeCurto)}</span><strong>${esc(im.preco)}</strong></div>` : '<div class="barra-fixa__preco"><span>Ronald Bosco</span><strong>Corretor de Imóveis</strong></div>'}
  <a class="botao botao--ouro botao--pequeno" href="#contato">${im ? 'Tenho interesse' : 'Conversar'}</a>
  <a class="barra-fixa__wa" href="${waLink(msg)}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon.whatsapp}</a>
</div>`;
}

const scripts = (base) => `<script src="${base}assets/js/main.js" defer></script>`;

// ---------- página principal ----------
function home() {
  const base = '';
  const [neo, ...outros] = imoveis;
  const capitulos = [
    ['destaque', 'Destaque'], ['ronald', 'Ronald'], ['selecao', 'Seleção'], ['atendimento', 'Atendimento'], ['contato', 'Contato'],
  ];
  return `${head({ base, title: 'Ronald Bosco — Corretor de Imóveis | Imóveis selecionados', description: 'Imóveis selecionados com atendimento direto de Ronald Bosco, corretor de imóveis em São Paulo. CRECI 305.465-F.', image: `${neo.pasta}/${neo.capa}` })}
<body class="pagina-home">
${header(base, { home: true })}
<nav class="trilho" aria-label="Capítulos da apresentação" data-trilho>
  ${capitulos.map(([id, n], i) => `<a href="#${id}" data-trilho-link="${id}"><span class="trilho__num">0${i + 1}</span><span class="trilho__nome">${n}</span></a>`).join('')}
</nav>
<main id="conteudo">

  <section class="capa" id="destaque" data-capitulo>
    <div class="capa__midia">${img(base, `${neo.pasta}/${neo.capa}`, `Varanda do apartamento ${neo.nomeCurto} com vista da cidade`, { eager: true, cls: 'capa__img' })}</div>
    <div class="capa__conteudo">
      <p class="capitulo capitulo--claro revelar"><span>01</span><em class="capitulo__texto">O destaque da seleção · <strong class="realce">${esc(neo.bairro)}</strong></em></p>
      <h1 class="titulo-1 revelar">${realce(neo.titulo)}</h1>
      <p class="capa__linha revelar">${esc(neo.linha)}</p>
      <div class="capa__dados revelar">
        ${fatosLista(neo, 'fatos--claro')}
        <p class="preco preco--claro"><span>Valor</span>${esc(neo.preco)}</p>
      </div>
      <div class="capa__acoes revelar">
        <a class="botao botao--ouro" href="${pageUrl(base, neo)}">Conhecer este apartamento ${icon.arrow}</a>
        <a class="botao botao--claro" href="${waLink(waMsgImovel(neo))}" target="_blank" rel="noopener">${icon.whatsapp} Falar com Ronald</a>
      </div>
    </div>
    <a class="capa__rolar" href="#neo-detalhe" aria-label="Continuar a apresentação"><span></span></a>
  </section>

  <section class="secao secao--marfim" id="neo-detalhe">
    <div class="envelope intro-destaque">
      <div class="intro-destaque__texto revelar">
        <p class="sobretitulo">${esc(neo.condominio.nome)} · 15º andar</p>
        <h2 class="titulo-2">Reformado, amplo e pronto para receber.</h2>
        <p class="texto-grande">${esc(neo.argumento)}</p>
        <ul class="lista-ouro">
          ${neo.diferenciais.map(([t, d]) => `<li><strong>${esc(t)}</strong> ${esc(d)}</li>`).join('')}
        </ul>
        <a class="link-seta" href="${pageUrl(base, neo)}">Ver todos os ambientes ${icon.arrow}</a>
      </div>
      <div class="mosaico">
        ${neo.destaquesHome.map((f, i) => {
          const [, leg] = neo.ambientes.flatMap((a) => a.fotos).find(([n]) => n === f) || [f, ''];
          return `<figure class="mosaico__item mosaico__item--${i + 1} revelar">${img(base, `${neo.pasta}/${f}`, leg, { sizes: '(min-width: 900px) 30vw, 90vw' })}<figcaption>${esc(leg)}</figcaption></figure>`;
        }).join('')}
      </div>
    </div>
  </section>

  <section class="secao secao--marinho" id="ronald" data-capitulo>
    <div class="envelope">${ronaldBloco(base)}</div>
  </section>

  <section class="secao secao--marfim" id="selecao" data-capitulo>
    <div class="envelope">
      <header class="secao__cabeca revelar">
        <p class="capitulo"><span>03</span>Outros destaques</p>
        <h2 class="titulo-2">Na Freguesia do Ó, dois apartamentos no mesmo condomínio.</h2>
        <p class="texto-grande">Portaria 24 horas, piscina e academia no Condomínio Família. Plantas e propostas diferentes para cada momento.</p>
      </header>
      ${outros.map((im, i) => `
      <article class="destaque ${i % 2 ? 'destaque--inverso' : ''}">
        <a class="destaque__midia revelar" href="${pageUrl(base, im)}" tabindex="-1" aria-hidden="true">
          ${img(base, `${im.pasta}/${im.capa}`, `Sala do apartamento ${im.nomeCurto}`, { sizes: '(min-width: 900px) 58vw, 100vw' })}
        </a>
        <div class="destaque__texto revelar">
          <p class="destaque__num">03.${i + 1}</p>
          <p class="sobretitulo">${esc(im.rotulo)}</p>
          <h3 class="titulo-3">${esc(im.tituloCurto)}</h3>
          <p>${esc(im.argumento)}</p>
          ${fatosLista(im)}
          <p class="preco">${esc(im.preco)}<small>Condomínio R$ 550/mês</small></p>
          <a class="botao botao--escuro" href="${pageUrl(base, im)}">Conhecer o apartamento ${icon.arrow}</a>
        </div>
      </article>`).join('')}
    </div>
  </section>

  <section class="secao secao--branco" id="atendimento" data-capitulo>
    <div class="envelope">
      <header class="secao__cabeca secao__cabeca--centro revelar">
        <p class="capitulo"><span>04</span>Da apresentação à conversa</p>
        <h2 class="titulo-2">Como Ronald acompanha a sua compra.</h2>
      </header>
      <ol class="processo">
        ${processo.map(([t, d], i) => `<li class="revelar"><span class="processo__num">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  ${contatoSecao(base, { numero: '05' })}
</main>
${rodape(base)}
${barraFixa(base)}
${lightbox()}
${scripts(base)}
</body>
</html>`;
}

function contatoSecao(base, { im = null, numero = '' } = {}) {
  const titulo = im ? 'Quer conhecer este apartamento pessoalmente?' : 'Vamos conversar sobre o que você procura?';
  const texto = im
    ? 'Conte um pouco sobre o seu momento. Ronald retorna para tirar dúvidas e combinar a visita.'
    : 'Seja um destes imóveis ou outro que você ainda procura, Ronald conversa com você diretamente.';
  return `
  <section class="secao secao--marinho contato" id="contato" data-capitulo>
    <div class="envelope contato__grade">
      <div class="contato__texto revelar">
        <p class="capitulo capitulo--claro">${numero ? `<span>${numero}</span>` : ''}Conversa</p>
        <h2 class="titulo-2">${titulo}</h2>
        <p class="texto-grande">${texto}</p>
        <ul class="contato__canais">
          <li><a class="botao botao--ouro" href="${waLink(im ? waMsgImovel(im) : waMsgGeral)}" target="_blank" rel="noopener">${icon.whatsapp} WhatsApp</a></li>
          <li><a class="link-claro" href="tel:+${ronald.whatsapp}">${icon.phone} ${ronald.telefone}</a></li>
          <li><a class="link-claro" href="mailto:${ronald.email}">${icon.mail} ${ronald.email}</a></li>
        </ul>
        <p class="contato__creci">${ronald.nome} · ${ronald.titulo} · ${ronald.creci}</p>
      </div>
      <div class="contato__form revelar">
        <p class="contato__form-titulo">${im ? 'Tenho interesse' : 'Conte o que você procura'}</p>
        ${formulario(base, { imovel: im })}
      </div>
    </div>
  </section>`;
}

// ---------- página de imóvel ----------
function paginaImovel(im) {
  const base = '../../';
  const g = (f) => `${im.pasta}/${f}`;
  const fotosAmbientes = im.ambientes.flatMap((a) => a.fotos);
  const todas = fotosAmbientes.some(([n]) => n === im.capa)
    ? fotosAmbientes
    : [[im.capa, im.capaLegenda || 'Vista do apartamento'], ...fotosAmbientes];
  const outros = imoveis.filter((o) => o !== im);
  return `${head({ base, title: `${im.nomeCurto} — ${im.bairro} · ${im.preco} | Ronald Bosco`, description: `${im.linha} ${im.preco}. Atendimento direto com Ronald Bosco, ${ronald.creci}.`, image: g(im.capa) })}
<body class="pagina-imovel">
${header(base, { home: false })}
<main id="conteudo">

  <section class="capa capa--imovel" id="inicio">
    <div class="capa__midia">${img(base, g(im.capa), todas.find(([n]) => n === im.capa)?.[1] || im.nomeCurto, { eager: true, cls: 'capa__img', gallery: 'todas' })}</div>
    <div class="capa__conteudo">
      <p class="capitulo capitulo--claro revelar">${icon.pin} <em class="capitulo__texto"><strong class="realce">${esc(im.localTexto)}</strong> · ${esc(im.regiao)}</em></p>
      <h1 class="titulo-1 revelar">${realce(im.titulo)}</h1>
      <p class="capa__linha revelar">${esc(im.linha)}</p>
      <div class="capa__dados revelar">
        ${fatosLista(im, 'fatos--claro')}
        <p class="preco preco--claro"><span>Valor</span>${esc(im.preco)}</p>
      </div>
      <div class="capa__acoes revelar">
        <a class="botao botao--ouro" href="#contato">Quero agendar uma visita ${icon.arrow}</a>
        <a class="botao botao--claro" href="${waLink(waMsgImovel(im))}" target="_blank" rel="noopener">${icon.whatsapp} WhatsApp</a>
      </div>
    </div>
    <button class="capa__galeria" type="button" data-abrir-galeria="todas">${icon.grid} Ver as ${todas.length} fotos</button>
  </section>

  <section class="secao secao--marfim">
    <div class="envelope resumo">
      <div class="resumo__texto revelar">
        <p class="sobretitulo">${esc(im.condominio.nome)} · ${esc(im.bairro)}</p>
        <h2 class="titulo-2">${esc(im.tituloCurto)}.</h2>
        <p class="texto-grande">${esc(im.argumento)}</p>
      </div>
      <dl class="ficha ficha--resumo revelar">
        ${im.ficha.slice(0, 4).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
    </div>
  </section>

  <section class="secao secao--branco" id="ambientes">
    <div class="envelope">
      <header class="secao__cabeca revelar">
        <p class="capitulo"><span>01</span>Ambientes</p>
        <h2 class="titulo-2">Por dentro do apartamento.</h2>
      </header>
      ${im.ambientes.map((a, i) => {
        const [principal, ...resto] = a.fotos;
        return `
      <article class="ambiente ${i % 2 ? 'ambiente--inverso' : ''}">
        <figure class="ambiente__principal revelar">${img(base, g(principal[0]), principal[1], { sizes: '(min-width: 900px) 60vw, 100vw', gallery: 'todas', caption: principal[1] })}</figure>
        <div class="ambiente__texto revelar">
          <p class="destaque__num">01.${i + 1}</p>
          <h3 class="titulo-3">${esc(a.titulo)}</h3>
          <p>${esc(a.texto)}</p>
          <div class="miniaturas">
            ${resto.slice(0, 4).map(([f, leg]) => `<button type="button" class="miniatura">${img(base, g(f), leg, { sizes: '160px', gallery: 'todas', caption: leg })}</button>`).join('')}
            ${resto.length > 4 ? `<button type="button" class="miniatura miniatura--mais" data-abrir-galeria="todas" data-inicio="${esc(resto[4][0])}">+${resto.length - 4}</button>` : ''}
          </div>
        </div>
      </article>`;
      }).join('')}
      ${im.fotoCredito ? `<p class="credito">${esc(im.fotoCredito)} Fotos sem marca d'água serão substituídas assim que disponíveis.</p>` : ''}
    </div>
  </section>

  <section class="secao secao--marinho" id="diferenciais">
    <div class="envelope">
      <header class="secao__cabeca revelar">
        <p class="capitulo capitulo--claro"><span>02</span>O que diferencia esta unidade</p>
        <h2 class="titulo-2">Detalhes que pesam na decisão.</h2>
      </header>
      <ul class="diferenciais">
        ${im.diferenciais.map(([t, d], i) => `<li class="revelar"><span>0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="secao secao--marfim" id="condominio">
    <div class="envelope">
      <div class="condominio">
        <header class="condominio__texto revelar">
          <p class="capitulo"><span>03</span>Condomínio e entorno</p>
          <h2 class="titulo-2">${esc(im.condominio.nome)}.</h2>
          <p class="texto-grande">${esc(im.condominio.texto)}</p>
          <ul class="etiquetas">${im.condominio.itens.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
          ${im.entorno.length ? `
          <h3 class="titulo-4">No entorno</h3>
          <ul class="entorno">${im.entorno.map((e) => `<li><span>${esc(e.item)}</span><span>${esc(e.dist)}</span></li>`).join('')}</ul>
          <p class="credito">Distâncias aproximadas informadas no anúncio do imóvel.</p>` : ''}
        </header>
        ${im.condominio.fotos.length ? `
        <div class="lazer">
          ${im.condominio.fotos.map((f, i) => `<figure class="lazer__item lazer__item--${i + 1} revelar">${img(base, f.img, f.legenda, { sizes: '(min-width: 900px) 25vw, 50vw', gallery: 'lazer', caption: f.legenda })}<figcaption>${esc(f.legenda)}</figcaption></figure>`).join('')}
        </div>` : `
        <div class="lazer lazer--sem-foto revelar">
          <p>As fotos das áreas comuns do ${esc(im.condominio.nome)} serão adicionadas assim que o material for recebido.</p>
        </div>`}
      </div>
    </div>
  </section>

  <section class="secao secao--branco" id="ficha">
    <div class="envelope ficha-grade">
      <header class="revelar">
        <p class="capitulo"><span>04</span>Informações para decidir</p>
        <h2 class="titulo-2">Ficha do imóvel.</h2>
        <p>Valores informados pelo proprietário e sujeitos a confirmação na visita.</p>
        <a class="botao botao--escuro" href="#contato">Tenho interesse ${icon.arrow}</a>
      </header>
      <dl class="ficha revelar">
        ${im.ficha.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
    </div>
  </section>

  <section class="secao secao--marfim" id="ronald">
    <div class="envelope">${ronaldBloco(base, { compacto: true })}</div>
  </section>

  ${contatoSecao(base, { im })}

  <section class="secao secao--branco outros">
    <div class="envelope">
      <p class="capitulo">Também na seleção de Ronald</p>
      <div class="outros__grade">
        ${outros.map((o) => `
        <a class="outro" href="${pageUrl(base, o)}">
          <span class="outro__midia">${img(base, `${o.pasta}/${o.capa}`, o.nomeCurto, { sizes: '(min-width: 900px) 40vw, 90vw' })}</span>
          <span class="sobretitulo">${esc(o.bairro)}</span>
          <span class="titulo-3">${esc(o.tituloCurto)}</span>
          <span class="outro__preco">${esc(o.preco)} ${icon.arrow}</span>
        </a>`).join('')}
      </div>
    </div>
  </section>
</main>
${rodape(base)}
${barraFixa(base, { im })}
${lightbox()}
<template data-galeria-extra="todas">
  ${todas.map(([f, leg]) => `<i data-gallery-item="todas" data-full="${base}assets/img/${g(f)}-1600.webp" data-caption="${esc(leg)}" data-key="${esc(f)}"></i>`).join('')}
</template>
${scripts(base)}
</body>
</html>`;
}

// ---------- escrita ----------
// "m²" no texto visível vira sobrescrito ajustado (o ² da fonte de títulos fica alto demais)
function tipografia(html) {
  const i = html.indexOf('<body');
  return html.slice(0, i) + html.slice(i).replace(/m²(?=[^<>"]*<)/g, 'm<sup class="m2">2</sup>');
}

function write(rel, html) {
  html = tipografia(html);
  const file = join(SITE, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log('gerado', rel);
}

write('index.html', home());
for (const im of imoveis) write(`imoveis/${im.slug}/index.html`, paginaImovel(im));
mkdirSync(join(SITE, 'assets/js'), { recursive: true });
copyFileSync(join(ROOT, 'src/js/main.js'), join(SITE, 'assets/js/main.js'));
console.log('copiado assets/js/main.js');
