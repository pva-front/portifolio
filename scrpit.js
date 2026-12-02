// =========================================================
// pva. portfólio · animações
// (rodam sempre, mesmo com "reduzir movimento" ligado no sistema — escolha do Pedro)
// =========================================================
const root = document.documentElement;
const temMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

// refração do vidro líquido (só no Chrome/Edge; os outros ficam com o desfoque)
if (navigator.userAgentData && CSS.supports("backdrop-filter", "url(#lgf)")) root.classList.add("refrata");

// ---------------------------------------------------------
// TEMA: claro por padrão; só fica escuro se a pessoa escolheu (lembra a escolha)
// ---------------------------------------------------------
const botaoTema = document.querySelector(".theme");
let temaSalvo = null;
try { temaSalvo = localStorage.getItem("tema"); } catch (e) {}
root.classList.toggle("claro", temaSalvo !== "escuro");
function rotularTema() {
  botaoTema.setAttribute("aria-label", root.classList.contains("claro") ? "Mudar para o tema escuro" : "Mudar para o tema claro");
}
rotularTema();
botaoTema.addEventListener("click", () => {
  root.classList.toggle("claro");
  rotularTema();
  try { localStorage.setItem("tema", root.classList.contains("claro") ? "claro" : "escuro"); } catch (e) {}
});

// ---------------------------------------------------------
// FAIXA LIMÃO (carrossel infinito por requestAnimationFrame)
// O conteúdo é duplicado e o movimento vai de 0 a -50%, então não aparece emenda.
// ---------------------------------------------------------
const palavras = ["JavaScript", "Node.js", "HTML", "CSS", "MongoDB", "MySQL", "Git", "Figma", "Front-end", "Disponível para estágio"];
const trilho = document.querySelector(".faixa-trilho");
const umaVolta = palavras.map((p) => `<span>${p}</span>`).join("");
const metade = umaVolta + umaVolta; // cada metade mais larga que telas grandes
trilho.innerHTML = metade + metade;

let impulsoFaixa = 0; // sobe quando a pessoa rola a página (ver aoRolar) e volta a 0 sozinho
(function rolarFaixa() {
  const faixaEl = trilho.parentElement;
  const segundosPorVolta = 35;
  let x = 0, ultimo = performance.now(), pausada = false, visivel = true, rodando = false;
  let larguraTotal = 0; // medida só quando muda, nunca dentro do quadro
  const medir = () => { larguraTotal = trilho.scrollWidth; };
  medir();
  addEventListener("resize", medir);
  if (document.fonts) document.fonts.ready.then(medir);

  faixaEl.addEventListener("pointerenter", () => (pausada = true));
  faixaEl.addEventListener("pointerleave", () => (pausada = false));
  // só anima quando a faixa está na tela e a aba está visível
  new IntersectionObserver((e) => { visivel = e[0].isIntersecting; ligar(); }).observe(faixaEl);
  document.addEventListener("visibilitychange", ligar);

  function ligar() {
    const deveRodar = visivel && !document.hidden;
    if (deveRodar && !rodando) { rodando = true; ultimo = performance.now(); requestAnimationFrame(quadro); }
    if (!deveRodar) rodando = false;
  }
  function quadro(agora) {
    if (!rodando) return;
    const dt = Math.min(agora - ultimo, 100) / 1000;
    ultimo = agora;
    const metadeLargura = larguraTotal / 2, larguraVolta = larguraTotal / 4; // o trilho tem 4 cópias da lista
    if (!pausada && metadeLargura > 0) {
      impulsoFaixa *= Math.pow(0.15, dt); // acelera enquanto rola e volta suave à velocidade normal
      x -= (larguraVolta / segundosPorVolta) * (1 + impulsoFaixa) * dt;
      if (x <= -metadeLargura) x += metadeLargura;
      trilho.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    }
    requestAnimationFrame(quadro);
  }
  ligar();
})();

// granulação: pausa quando a aba está escondida
document.addEventListener("visibilitychange", () => {
  const g = document.querySelector(".grao");
  if (g) g.style.animationPlayState = document.hidden ? "paused" : "running";
});

// ---------------------------------------------------------
// ANIMAÇÕES DE ENTRADA (lentas, com escalonamento de 0.18s entre irmãos)
// a classe "anima" já é ligada no <head>, antes do primeiro desenho
// ---------------------------------------------------------
const ANIM = ["anim-fade-up", "anim-fade-left", "anim-fade-right"];
const PASSO = 0.18; // segundos entre um item e o próximo

// grupos: cada filho entra em sequência, em vez do grupo inteiro de uma vez
const grupos = [".tags", ".icones", ".card_contanier", ".linha-tempo", ".rodape-colunas"];
grupos.forEach((sel) => {
  document.querySelectorAll(sel).forEach((grupo) => {
    grupo.classList.remove(...ANIM);
    [...grupo.children].forEach((filho, i) => {
      if (!ANIM.some((c) => filho.classList.contains(c))) filho.classList.add("anim-fade-up");
      filho.style.setProperty("--d", (i * PASSO).toFixed(2) + "s");
    });
  });
});

// footer: chamada e barra inferior também entram
document.querySelectorAll(".rodape-chamada, .rodape-base").forEach((el) => el.classList.add("anim-fade-up"));

// quem ganhou a classe agora começa já invisível (sem "piscar" visível → invisível → visível)
const animatedElements = document.querySelectorAll(".anim-fade-up, .anim-fade-left, .anim-fade-right");
animatedElements.forEach((el) => (el.style.transition = "none"));
void document.body.offsetHeight;
animatedElements.forEach((el) => (el.style.transition = ""));

// topo da página: sequência lenta no primeiro carregamento
const sequenciaTopo = [".selo", ".titulo1", ".foto-wrap", ".paragrafo1", ".botoes"];
sequenciaTopo.forEach((sel, i) => {
  const el = document.querySelector(".inicio1 " + sel);
  if (el) el.style.setProperty("--d", (0.15 + i * 0.3).toFixed(2) + "s");
});
const inicioIcones = 0.15 + sequenciaTopo.length * 0.3;
document.querySelectorAll(".inicio1 .icones > *").forEach((el, i) => {
  el.style.setProperty("--d", (inicioIcones + i * PASSO).toFixed(2) + "s");
});

// quando a entrada termina, tira as classes de animação para os hovers voltarem ao normal
function finalizarEntrada(el) {
  el.classList.add("entrou");
  el.classList.remove("in-view", ...ANIM);
  el.style.removeProperty("--d");
}

animatedElements.forEach((el) => {
  el.addEventListener("transitionend", (e) => {
    if (e.target === el && e.propertyName === "opacity" && el.classList.contains("in-view")) finalizarEntrada(el);
  });
});
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("in-view");
      revealObserver.unobserve(el);
      // segurança: se o transitionend não vier, finaliza depois do tempo da entrada
      const atraso = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
      setTimeout(() => { if (el.classList.contains("in-view")) finalizarEntrada(el); }, (2.4 + atraso) * 1000 + 300);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
// as entradas só começam quando a tela de carregamento sai (ver TELA DE CARREGAMENTO)
let entradasIniciadas = false;
function iniciarEntradas() {
  if (entradasIniciadas) return;
  entradasIniciadas = true;
  animatedElements.forEach((el) => revealObserver.observe(el));
}

// ---------------------------------------------------------
// TELA DE CARREGAMENTO (mesma lógica do projeto KAWS)
// contador 00→100 com desaceleração, status que muda, barra; mínimo de 1,9s,
// espera a página carregar e tem uma trava de segurança de 4s para nunca prender a pessoa
// ---------------------------------------------------------
(function carregar() {
  const loader = document.getElementById("loader");
  if (!loader) { root.classList.remove("carregando"); iniciarEntradas(); return; }
  const barra = document.getElementById("loaderBar");
  const contador = document.getElementById("loaderCount");
  const status = document.getElementById("loaderStatus");
  const ESTADOS = ["PREPARANDO A PÁGINA", "CARREGANDO PROJETOS", "AJUSTANDO O VIDRO", "TUDO PRONTO"];
  const MINIMO = 1900;
  const inicio = performance.now();
  let paginaPronta = document.readyState === "complete";
  if (!paginaPronta) addEventListener("load", () => { paginaPronta = true; }, { once: true });

  let terminou = false;
  function terminar() {
    if (terminou) return;
    terminou = true;
    if (contador) contador.textContent = "100";
    if (barra) barra.style.width = "100%";
    setTimeout(() => {
      loader.classList.add("is-done");     // a cortina sobe
      root.classList.remove("carregando"); // destrava a rolagem
      iniciarEntradas();                   // começam as entradas do topo
      setTimeout(() => loader.setAttribute("hidden", ""), 1200);
    }, 260);
  }

  function quadro(agora) {
    if (terminou) return;
    const t = Math.min(1, (agora - inicio) / MINIMO);
    const pct = Math.round((1 - Math.pow(1 - t, 3)) * 100); // desacelera no fim, como no KAWS
    if (contador) contador.textContent = pct < 10 ? "0" + pct : String(pct);
    if (barra) barra.style.width = pct + "%";
    const s = ESTADOS[Math.min(ESTADOS.length - 1, Math.floor(t * ESTADOS.length))];
    if (status && status.textContent !== s) status.textContent = s;
    if (t < 1 || !paginaPronta) { requestAnimationFrame(quadro); return; }
    terminar();
  }
  requestAnimationFrame(quadro);
  // trava de segurança: mesmo se uma imagem falhar ou a aba estiver em segundo plano, sai em 4s
  setTimeout(terminar, 4000);
})();

// ---------------------------------------------------------
// NAV: links e suas seções (o link ativo é marcado em aoRolar)
// ---------------------------------------------------------
const links = [...document.querySelectorAll(".nav-bar a")];
const secoes = links.map((a) => document.querySelector(a.getAttribute("href")));

// ---------------------------------------------------------
// BRILHO DO VIDRO que segue o mouse (blocos .vidro e barras/botões .lg)
// ---------------------------------------------------------
if (temMouse) {
  document.querySelectorAll(".vidro, .lg").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  });
}

// ---------------------------------------------------------
// CLIQUE: onda (ripple) no ponto do clique + "apertar" do vidro / "afundar" do resto
// limão sobre botões escuros/vidro, rosa choque sobre botões verde-limão
// ---------------------------------------------------------
const clicaveis = document.querySelectorAll(".botao, .nav-bar a, .theme, .social");
clicaveis.forEach((el) => {
  el.classList.add("ripple-alvo");
  el.addEventListener("pointerdown", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const tam = 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)); // cobre o botão inteiro
    const onda = document.createElement("span");
    onda.className = "ripple" + (el.classList.contains("principal") ? " rosa" : "");
    onda.style.setProperty("--x", x + "px");
    onda.style.setProperty("--y", y + "px");
    onda.style.setProperty("--tam", tam + "px");
    el.appendChild(onda);
    onda.addEventListener("animationend", () => onda.remove());

    const efeito = el.classList.contains("lg") ? "apertar" : "afundar";
    el.classList.remove("afundar", "apertar"); void el.offsetWidth; el.classList.add(efeito);
  });
  el.addEventListener("animationend", (e) => {
    if (e.animationName === "afundar" || e.animationName === "apertar") el.classList.remove(e.animationName);
  });
});

// ---------------------------------------------------------
// KAWS · preenchimento que sobe nos botões (camada atrás do texto)
// ---------------------------------------------------------
document.querySelectorAll(".botao").forEach((b) => {
  const camada = document.createElement("span");
  camada.className = "preenche";
  camada.setAttribute("aria-hidden", "true");
  b.prepend(camada);
});

// ---------------------------------------------------------
// KAWS · cursor em anel (só com mouse; cresce sobre links e mostra rótulo nos cards)
// ---------------------------------------------------------
if (temMouse) {
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = '<span class="cursor__anel"></span><span class="cursor__rotulo"></span>';
  document.body.appendChild(cursor);
  const rotulo = cursor.querySelector(".cursor__rotulo");
  let alvoX = innerWidth / 2, alvoY = innerHeight / 2, x = alvoX, y = alvoY, rodando = false, ativo = false;

  function seguir() {
    x += (alvoX - x) * 0.16; y += (alvoY - y) * 0.16;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (Math.abs(alvoX - x) < 0.1 && Math.abs(alvoY - y) < 0.1) { rodando = false; return; }
    requestAnimationFrame(seguir);
  }
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    alvoX = e.clientX; alvoY = e.clientY;
    if (!ativo) { ativo = true; x = alvoX; y = alvoY; cursor.classList.add("ligado"); }
    if (!rodando) { rodando = true; requestAnimationFrame(seguir); }
  }, { passive: true });
  document.addEventListener("pointerleave", () => cursor.classList.remove("ligado"));
  document.addEventListener("pointerenter", () => { if (ativo) cursor.classList.add("ligado"); });
  document.addEventListener("pointerover", (e) => {
    const comRotulo = e.target.closest("[data-cursor]");
    const link = e.target.closest("a, button");
    rotulo.textContent = comRotulo ? comRotulo.dataset.cursor : "";
    cursor.classList.toggle("grande", !!(comRotulo || link));
  });
}

// ---------------------------------------------------------
// KAWS · títulos surgem de trás de uma máscara, linha por linha
// ---------------------------------------------------------
document.querySelectorAll(".secao-titulo, .rodape-titulo").forEach((titulo) => {
  const linhas = titulo.innerHTML.split(/<br\s*\/?>/i);
  titulo.innerHTML = linhas
    .map((l, i) => `<span class="linha"><span class="linha-in" style="--dl:${(i * 0.12).toFixed(2)}s">${l.trim()}</span></span>`)
    .join("");
});

// ---------------------------------------------------------
// VOLTAR AO TOPO (rolagem suave)
// ---------------------------------------------------------
document.querySelectorAll(".voltar-topo").forEach((b) =>
  b.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  })
);

// ---------------------------------------------------------
// SCROLL: barra de progresso, header, link ativo, parallax, títulos, manchas
// ---------------------------------------------------------
const barra = document.querySelector(".progresso");
const header = document.querySelector("header");
const manchas = [...document.querySelectorAll(".fundo i")];
const foto = document.querySelector(".foto-wrap");
let ultimoY = scrollY, velocidade = 0, agendado = false;

// fotos redondas ganham uma moldura, para a imagem poder andar dentro do círculo
document.querySelectorAll(".pedro, .PVA").forEach((img) => {
  const moldura = document.createElement("span");
  moldura.className = "foto-clip";
  img.replaceWith(moldura);
  moldura.appendChild(img);
});
// parallax: a imagem anda mais devagar que a página dentro da sua caixa
const parallax = [...document.querySelectorAll(".card_img, .foto-clip > img")].map((img) => ({ el: img, caixa: img.parentElement, topo: 0, altura: 0, ultimo: null }));
const titulosSecao = [...document.querySelectorAll(".secao-titulo")].map((t) => ({ el: t, caixa: t, topo: 0, altura: 0, ultimo: null }));
const secoesMedidas = secoes.map((s) => ({ el: s, topo: 0 }));
let alturaPagina = 0;

// Mede as posições só quando o layout muda: durante a rolagem nada lê o layout.
function medirPosicoes() {
  const y = scrollY;
  [...parallax, ...titulosSecao].forEach((o) => {
    const r = o.caixa.getBoundingClientRect();
    o.topo = r.top + y; o.altura = r.height;
  });
  secoesMedidas.forEach((s) => { if (s.el) s.topo = s.el.getBoundingClientRect().top + y; });
  alturaPagina = root.scrollHeight;
}

// quanto um elemento está acima (-1) ou abaixo (+1) do centro da tela (null = fora da tela)
function posicaoNaTela(o, y, H) {
  const topoNaTela = o.topo - y;
  if (topoNaTela + o.altura < -100 || topoNaTela > H + 100) return null;
  return Math.max(-1, Math.min(1, (topoNaTela + o.altura / 2 - H / 2) / H));
}

let rolouAntes = null, secaoAtual = -1;
function aoRolar() {
  agendado = false;
  const y = scrollY, H = innerHeight, max = alturaPagina - H;
  // só escritas (nenhuma leitura de layout)
  barra.style.transform = `translate3d(${((max > 0 ? Math.min(1, y / max) : 0) - 1) * 100}%,0,0)`;
  const rolou = y > 30;
  if (rolou !== rolouAntes) { header.classList.toggle("rolou", rolou); rolouAntes = rolou; }
  let atual = 0;
  secoesMedidas.forEach((s, i) => { if (s.el && s.topo - y < H * 0.4) atual = i; });
  if (atual !== secaoAtual) { links.forEach((a, i) => a.classList.toggle("ativo", i === atual)); secaoAtual = atual; }
  impulsoFaixa = Math.min(1.5, impulsoFaixa + Math.abs(y - ultimoY) * 0.01); // faixa acelera ao rolar (até 2,5x)
  velocidade = velocidade * 0.8 + (y - ultimoY) * 0.2; ultimoY = y;
  parallax.forEach((o) => {
    const p = posicaoNaTela(o, y, H);
    if (p === null) return;
    const v = Math.round(p * 16 * 2) / 2; // passos de 0,5px: só escreve quando muda
    if (v !== o.ultimo) { o.el.style.translate = `0 ${v}px`; o.ultimo = v; }
  });
  titulosSecao.forEach((o) => {
    const p = posicaoNaTela(o, y, H);
    if (p === null) return;
    const v = Math.round(p * 20 * 2) / 2; // -20px a +20px: ~40px de percurso
    if (v !== o.ultimo) { o.el.style.translate = `${v}px 0`; o.ultimo = v; }
  });
  manchas.forEach((m, i) => {
    const f = [0.25, -0.18, 0.12, -0.3][i];
    m.style.transform = `translate3d(${(Math.sin(y / 600 + i) * 40).toFixed(1)}px, ${(y * f).toFixed(1)}px, 0) scale(${(1 + Math.sin(y / 900 + i) * 0.15).toFixed(3)})`;
  });
  if (foto) foto.style.transform = `translate3d(0, ${(Math.min(y, H) * 0.15).toFixed(1)}px, 0) rotate(${(Math.min(y, H) * 0.01).toFixed(2)}deg)`;
  if (Math.abs(velocidade) > 0.3) pedir();
}
// um listener passivo que só agenda UM requestAnimationFrame
function pedir() { if (!agendado) { agendado = true; requestAnimationFrame(aoRolar); } }
addEventListener("scroll", pedir, { passive: true });
addEventListener("resize", () => { medirPosicoes(); pedir(); });
addEventListener("load", () => { medirPosicoes(); pedir(); }); // imagens carregadas mudam alturas
if (document.fonts) document.fonts.ready.then(() => { medirPosicoes(); pedir(); });
new ResizeObserver(() => { medirPosicoes(); pedir(); }).observe(document.body);
medirPosicoes();
aoRolar();
