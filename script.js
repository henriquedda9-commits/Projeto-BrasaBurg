document.documentElement.classList.add("js");
const moeda = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const itemPorId = id => CARDAPIO.find(i => i.id == id);

let categoriaAtual = "todos";
// Cada linha do pedido: { id, qtd, sem: [ingredientes], extra: { ingrediente: porções }, obs: "" }
let carrinho = [];
try { carrinho = JSON.parse(localStorage.getItem("carrinho2")) || []; } catch (e) { carrinho = []; }
carrinho = carrinho.filter(l => itemPorId(l.id));

function salvar() {
  try { localStorage.setItem("carrinho2", JSON.stringify(carrinho)); } catch (e) {}
}

/* ---------- linhas do pedido ---------- */
const chave = l => JSON.stringify([l.id, [...l.sem].sort(), Object.entries(l.extra).sort(), l.obs.trim()]);
const precoUnit = l => itemPorId(l.id).preco +
  Object.entries(l.extra).reduce((s, [ing, n]) => s + precoExtra(ing) * n, 0);
const detalhes = l => [
  ...(l.sem.length ? [`Sem: ${l.sem.join(", ")}`] : []),
  ...(Object.keys(l.extra).length ? [`Extra: ${Object.entries(l.extra).map(([ing, n]) => `${ing} x${n}`).join(", ")}`] : []),
  ...(l.obs.trim() ? [`Obs: ${l.obs.trim()}`] : [])
];

function adicionarLinha(nova) {
  const existente = carrinho.find(l => chave(l) === chave(nova));
  if (existente) existente.qtd += nova.qtd; else carrinho.push(nova);
  salvar(); desenharCarrinho();
}

/* ---------- cardápio ---------- */
function desenharCategorias() {
  $("categorias").innerHTML = CATEGORIAS.map(c =>
    `<button class="chip ${c.id === categoriaAtual ? "ativa" : ""}" data-cat="${c.id}">${c.nome}</button>`
  ).join("");
}

const tagClasse = t => "tag-" + t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

function htmlCard(i, n) {
  const tag = ETIQUETAS[i.id];
  return `
    <article class="card" style="--i:${n}">
      <div class="midia" data-det="${i.id}">
        <span class="emoji">${i.emoji}</span>
        ${i.imagem ? `<img src="${i.imagem}" alt="${i.nome}" loading="lazy" onload="this.previousElementSibling.remove()" onerror="this.remove()">` : ""}
        ${tag ? `<span class="tag ${tagClasse(tag)}">${tag}</span>` : ""}
      </div>
      <div class="corpo">
        <h3><button class="titulo-btn" data-det="${i.id}">${i.nome}</button></h3>
        <p class="ingr">${i.ingredientes.join(", ")}</p>
        <div class="rodape-card">
          <strong class="preco">${moeda(i.preco)}</strong>
          <div class="acoes-card">
            ${PERSONALIZAVEIS.includes(i.categoria) ? `<button class="btn btn-pequeno btn-borda" data-pz="${i.id}">Personalizar</button>` : ""}
            <button class="btn btn-pequeno" data-add="${i.id}">Adicionar</button>
          </div>
        </div>
      </div>
    </article>`;
}

function desenharCardapio() {
  const lista = categoriaAtual === "todos" ? CARDAPIO : CARDAPIO.filter(i => i.categoria === categoriaAtual);
  $("grade").innerHTML = lista.map(htmlCard).join("");
}

function desenharDestaques() {
  $("destaques-grade").innerHTML = DESTAQUES.map(itemPorId).filter(Boolean).map(htmlCard).join("");
}

/* ---------- carrinho ---------- */
function desenharCarrinho() {
  let total = 0, qtd = 0;
  $("itens").innerHTML = carrinho.length ? carrinho.map((l, idx) => {
    const sub = precoUnit(l) * l.qtd;
    total += sub; qtd += l.qtd;
    const det = detalhes(l).map(d => `<small class="det">${esc(d)}</small>`).join("");
    const pode = PERSONALIZAVEIS.includes(itemPorId(l.id).categoria);
    return `<div class="linha">
      <div><strong>${itemPorId(l.id).nome}</strong>${det}<span>${moeda(sub)}</span>
        ${pode ? `<button class="link-pz" data-pz-edit="${idx}">Personalizar</button>` : ""}</div>
      <div class="qtd">
        <button data-menos="${idx}" aria-label="Diminuir">-</button>
        <span>${l.qtd}</span>
        <button data-mais="${idx}" aria-label="Aumentar">+</button>
      </div>
    </div>`;
  }).join("") : `<p class="vazio">Seu pedido está vazio. Adicione um lanche do cardápio.</p>`;
  $("total").textContent = moeda(total);
  $("contador").textContent = qtd;
  $("enviar").disabled = !carrinho.length;
}

function mudar(idx, delta) {
  const l = carrinho[idx];
  if (!l) return;
  l.qtd += delta;
  if (l.qtd <= 0) carrinho.splice(idx, 1);
  salvar(); desenharCarrinho();
}

function feedbackAdd(btn) {
  btn.textContent = "✓ Adicionado";
  btn.classList.add("ok");
  setTimeout(() => { btn.textContent = "Adicionar"; btn.classList.remove("ok"); }, 1200);
}

function pulsar() {
  const b = $("abrir-carrinho");
  b.classList.remove("pulo");
  void b.offsetWidth;
  b.classList.add("pulo");
}

let tempoAviso;
function aviso(msg) {
  const el = $("toast");
  el.innerHTML = `<span>${msg}</span><button id="ver-pedido">Ver pedido</button>`;
  el.classList.add("visivel");
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(() => el.classList.remove("visivel"), 3000);
}

function abrir(aberto) {
  $("carrinho").classList.toggle("aberto", aberto);
  $("fundo").classList.toggle("aberto", aberto);
}

function enviarPedido() {
  let total = 0;
  const linhas = carrinho.map(l => {
    const sub = precoUnit(l) * l.qtd;
    total += sub;
    const det = detalhes(l).map(d => `\n   ${d}`).join("");
    return `${l.qtd}x ${itemPorId(l.id).nome} - ${moeda(sub)}${det}`;
  });
  const texto = `Olá! Quero fazer um pedido:\n${linhas.join("\n")}\nTotal: ${moeda(total)}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");

  const pedido = {
    status: "novo",
    itens: carrinho.map(l => ({
      produtoId: l.id,
      nome: itemPorId(l.id).nome,
      quantidade: l.qtd,
      precoUnitario: precoUnit(l),
      subtotal: precoUnit(l) * l.qtd,
      sem: [...l.sem],
      extras: { ...l.extra },
      observacao: l.obs.trim()
    })),
    total
  };

  import("./firebase.js")
    .then(({ registrarPedido }) => registrarPedido(pedido))
    .catch(erro => {
      console.error("Não foi possível salvar o pedido no Firestore:", erro);
      aviso("Pedido enviado pelo WhatsApp, mas não foi possível salvar no banco. Confira a configuração do Firebase.");
    });
}

/* ---------- aba Personalizar ---------- */
let edicao = null; // { item, sem: [], extra: {}, idx } (idx = posição da linha no pedido, ou null para um lanche novo)

document.body.insertAdjacentHTML("beforeend", `
  <div class="pz-fundo" id="pz-fundo"></div>
  <section class="pz" id="pz" role="dialog" aria-modal="true" aria-labelledby="pz-titulo">
    <div class="pz-topo">
      <div><h2 id="pz-titulo">Personalizar</h2><p class="pz-nome" id="pz-nome"></p></div>
      <button class="fechar" data-pz-fechar>Fechar</button>
    </div>
    <div class="pz-lista" id="pz-lista"></div>
    <label class="pz-obs">Observação (opcional)
      <textarea id="pz-obs" maxlength="140" placeholder="Ex.: carne ao ponto, molho à parte"></textarea>
    </label>
    <div class="pz-base">
      <div><span>Total do item</span><strong id="pz-total"></strong></div>
      <button class="btn" id="pz-confirmar">Adicionar ao pedido</button>
    </div>
  </section>`);

function abrirPersonalizar(id, idx = null) {
  const l = idx === null ? null : carrinho[idx];
  edicao = { item: itemPorId(id), sem: l ? [...l.sem] : [], extra: l ? { ...l.extra } : {}, idx: l ? idx : null };
  $("pz-nome").textContent = edicao.item.nome + (l && l.qtd > 1 ? ` (vale para as ${l.qtd} unidades)` : "");
  $("pz-obs").value = l ? l.obs : "";
  $("pz-confirmar").textContent = l ? "Salvar alterações" : "Adicionar ao pedido";
  desenharPersonalizar();
  $("pz-fundo").classList.add("aberto");
  $("pz").classList.add("aberto");
}

function fecharPersonalizar() {
  edicao = null;
  $("pz-fundo").classList.remove("aberto");
  $("pz").classList.remove("aberto");
}

function desenharPersonalizar() {
  if (!edicao) return;
  $("pz-lista").innerHTML = edicao.item.ingredientes.map((ing, i) => {
    const removido = edicao.sem.includes(ing);
    const n = edicao.extra[ing] || 0;
    return `<div class="pz-linha ${removido ? "removido" : ""}">
      <div class="pz-info">
        <span class="pz-ing">${ing}</span>
        ${removido ? `<em class="pz-badge vermelho">sem</em>` : ""}
        ${n ? `<em class="pz-badge verde">+${n} extra</em>` : ""}
      </div>
      <div class="pz-acoes">
        <button class="pz-rem ${removido ? "ativo" : ""}" data-pz-rem="${i}">${removido ? "Desfazer" : "Remover"}</button>
        ${n ? `<button class="pz-menos" data-pz-menos="${i}" aria-label="Tirar um extra de ${ing}">-</button>` : ""}
        <button class="pz-mais" data-pz-mais="${i}" ${removido || n >= MAX_EXTRA ? "disabled" : ""}>+ Extra <small>+${moeda(precoExtra(ing))}</small></button>
      </div>
    </div>`;
  }).join("");
  $("pz-total").textContent = moeda(precoUnit({ id: edicao.item.id, extra: edicao.extra }));
}

function confirmarPersonalizacao() {
  const obs = $("pz-obs").value;
  if (edicao.idx === null) {
    adicionarLinha({ id: edicao.item.id, qtd: 1, sem: edicao.sem, extra: edicao.extra, obs });
    aviso(`${edicao.item.nome} adicionado ao pedido`);
    pulsar();
  } else {
    const l = carrinho[edicao.idx];
    Object.assign(l, { sem: edicao.sem, extra: edicao.extra, obs });
    // se ficou igual a outra linha do pedido, junta as duas
    const outra = carrinho.findIndex((x, i) => i !== edicao.idx && chave(x) === chave(l));
    if (outra !== -1) { carrinho[outra].qtd += l.qtd; carrinho.splice(edicao.idx, 1); }
    salvar(); desenharCarrinho();
  }
  fecharPersonalizar();
}


/* ---------- detalhe do lanche ---------- */
let detalheId = null;

document.body.insertAdjacentHTML("beforeend", `
  <div class="pz-fundo" id="dt-fundo"></div>
  <section class="dt" id="dt" role="dialog" aria-modal="true" aria-labelledby="dt-titulo">
    <button class="dt-fechar" data-dt-fechar aria-label="Fechar">&#10005;</button>
    <div class="dt-foto" id="dt-foto"></div>
    <div class="dt-corpo">
      <span class="tag" id="dt-tag" hidden></span>
      <h2 id="dt-titulo"></h2>
      <p class="dt-rotulo" id="dt-rotulo"></p>
      <ul class="dt-ingr" id="dt-ingr"></ul>
      <div class="dt-base"><strong class="preco" id="dt-preco"></strong><div class="acoes-card" id="dt-acoes"></div></div>
    </div>
  </section>`);

function abrirDetalhe(id) {
  const i = itemPorId(id);
  if (!i) return;
  detalheId = i.id;
  $("dt-foto").innerHTML = i.imagem ? `<img src="${i.imagem}" alt="${i.nome}" onerror="this.remove()">` : "";
  $("dt-foto").dataset.emoji = i.emoji;
  const tag = ETIQUETAS[i.id];
  $("dt-tag").hidden = !tag;
  $("dt-tag").textContent = tag || "";
  $("dt-tag").className = "tag" + (tag ? " " + tagClasse(tag) : "");
  $("dt-titulo").textContent = i.nome;
  $("dt-rotulo").textContent = i.categoria === "combos" ? "O combo inclui" : i.categoria === "bebidas" ? "Detalhes" : "Ingredientes";
  $("dt-ingr").innerHTML = i.ingredientes.map(x => `<li>${x}</li>`).join("");
  $("dt-preco").textContent = moeda(i.preco);
  $("dt-acoes").innerHTML =
    (PERSONALIZAVEIS.includes(i.categoria) ? `<button class="btn btn-borda" data-dt-pz>Personalizar</button>` : "") +
    `<button class="btn" data-dt-add>Adicionar ao pedido</button>`;
  $("dt-fundo").classList.add("aberto");
  $("dt").classList.add("aberto");
}

function fecharDetalhe() {
  detalheId = null;
  $("dt-fundo").classList.remove("aberto");
  $("dt").classList.remove("aberto");
}

/* ---------- efeito ao rolar a página ---------- */
const observador = "IntersectionObserver" in window
  ? new IntersectionObserver(lista => lista.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); observador.unobserve(e.target); }
    }), { threshold: .15 })
  : null;

function revelar() {
  document.querySelectorAll(".secao h2, .secao .sub, .unidade, .pagamentos li, .secao .nota").forEach(el => {
    if (el.classList.contains("revelar")) return;
    el.style.setProperty("--r", Math.min([...el.parentNode.children].indexOf(el), 5));
    el.classList.add("revelar");
    if (observador) observador.observe(el); else el.classList.add("visivel");
  });
}

/* ---------- eventos ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button") || e.target;
  const det = e.target.closest("[data-det]");
  if (det) abrirDetalhe(det.dataset.det);
  if (detalheId !== null) {
    if (t.dataset.dtAdd !== undefined) {
      adicionarLinha({ id: detalheId, qtd: 1, sem: [], extra: {}, obs: "" });
      aviso(`${itemPorId(detalheId).nome} adicionado ao pedido`);
      pulsar();
      fecharDetalhe();
      return;
    }
    if (t.dataset.dtPz !== undefined) { const id = detalheId; fecharDetalhe(); abrirPersonalizar(id); return; }
    if (t.dataset.dtFechar !== undefined || t.id === "dt-fundo") fecharDetalhe();
  }
  if (t.dataset.cat) { categoriaAtual = t.dataset.cat; desenharCategorias(); desenharCardapio(); }
  if (t.dataset.add) {
    adicionarLinha({ id: Number(t.dataset.add), qtd: 1, sem: [], extra: {}, obs: "" });
    feedbackAdd(t);
    aviso(`${itemPorId(t.dataset.add).nome} adicionado ao pedido`);
    pulsar();
  }
  if (t.dataset.pz) abrirPersonalizar(t.dataset.pz);
  if (t.dataset.pzEdit !== undefined) abrirPersonalizar(carrinho[t.dataset.pzEdit].id, Number(t.dataset.pzEdit));
  if (edicao) {
    const ing = i => edicao.item.ingredientes[i];
    if (t.dataset.pzRem !== undefined) {
      const nome = ing(t.dataset.pzRem);
      if (edicao.sem.includes(nome)) edicao.sem = edicao.sem.filter(x => x !== nome);
      else { edicao.sem.push(nome); delete edicao.extra[nome]; }
      desenharPersonalizar();
    }
    if (t.dataset.pzMais !== undefined) {
      const nome = ing(t.dataset.pzMais);
      if (edicao.sem.includes(nome)) return;
      edicao.extra[nome] = Math.min(MAX_EXTRA, (edicao.extra[nome] || 0) + 1);
      desenharPersonalizar();
    }
    if (t.dataset.pzMenos !== undefined) {
      const nome = ing(t.dataset.pzMenos);
      edicao.extra[nome] = (edicao.extra[nome] || 0) - 1;
      if (edicao.extra[nome] <= 0) delete edicao.extra[nome];
      desenharPersonalizar();
    }
    if (t.id === "pz-confirmar") confirmarPersonalizacao();
    if (t.dataset.pzFechar !== undefined || t.id === "pz-fundo") fecharPersonalizar();
  }
  if (t.id === "ver-pedido") { abrir(true); $("toast").classList.remove("visivel"); }
  if (t.dataset.mais) mudar(Number(t.dataset.mais), 1);
  if (t.dataset.menos) mudar(Number(t.dataset.menos), -1);
});
$("abrir-carrinho").onclick = () => abrir(true);
$("fechar-carrinho").onclick = () => abrir(false);
$("fundo").onclick = () => abrir(false);
$("enviar").onclick = enviarPedido;
document.addEventListener("keydown", e => { if (e.key === "Escape") { abrir(false); fecharPersonalizar(); fecharDetalhe(); } });

desenharCategorias(); desenharCardapio(); desenharDestaques(); desenharCarrinho(); revelar();
