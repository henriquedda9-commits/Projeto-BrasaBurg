const moeda = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = id => document.getElementById(id);

let categoriaAtual = "todos";
let carrinho = {};
try { carrinho = JSON.parse(localStorage.getItem("carrinho")) || {}; } catch (e) { carrinho = {}; }

function salvar() {
  try { localStorage.setItem("carrinho", JSON.stringify(carrinho)); } catch (e) {}
}

function desenharCategorias() {
  $("categorias").innerHTML = CATEGORIAS.map(c =>
    `<button class="chip ${c.id === categoriaAtual ? "ativa" : ""}" data-cat="${c.id}">${c.nome}</button>`
  ).join("");
}

function desenharCardapio() {
  const lista = categoriaAtual === "todos" ? CARDAPIO : CARDAPIO.filter(i => i.categoria === categoriaAtual);
  $("grade").innerHTML = lista.map((i, n) => `
    <article class="card" style="--i:${n}">
      <div class="midia">
        <span class="emoji">${i.emoji}</span>
        ${i.imagem ? `<img src="${i.imagem}" alt="${i.nome}" loading="lazy" onerror="this.remove()">` : ""}
      </div>
      <div class="corpo">
        <h3>${i.nome}</h3>
        <p class="ingr">${i.ingredientes.join(", ")}</p>
        <div class="rodape-card">
          <strong class="preco">${moeda(i.preco)}</strong>
          <button class="btn btn-pequeno" data-add="${i.id}">Adicionar</button>
        </div>
      </div>
    </article>`).join("");
}

function desenharCarrinho() {
  const ids = Object.keys(carrinho);
  let total = 0, qtd = 0;
  $("itens").innerHTML = ids.length ? ids.map(id => {
    const item = CARDAPIO.find(i => i.id == id);
    const n = carrinho[id];
    total += item.preco * n; qtd += n;
    return `<div class="linha">
      <div><strong>${item.nome}</strong><br><span>${moeda(item.preco * n)}</span></div>
      <div class="qtd">
        <button data-menos="${id}" aria-label="Diminuir">-</button>
        <span>${n}</span>
        <button data-mais="${id}" aria-label="Aumentar">+</button>
      </div>
    </div>`;
  }).join("") : `<p class="vazio">Seu pedido está vazio. Adicione um lanche do cardápio.</p>`;
  $("total").textContent = moeda(total);
  $("contador").textContent = qtd;
  $("enviar").disabled = !ids.length;
}

function mudar(id, delta) {
  carrinho[id] = (carrinho[id] || 0) + delta;
  if (carrinho[id] <= 0) delete carrinho[id];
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
  const linhas = Object.keys(carrinho).map(id => {
    const item = CARDAPIO.find(i => i.id == id);
    total += item.preco * carrinho[id];
    return `${carrinho[id]}x ${item.nome} - ${moeda(item.preco * carrinho[id])}`;
  });
  const texto = `Olá! Quero fazer um pedido:\n${linhas.join("\n")}\nTotal: ${moeda(total)}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
}

document.addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.cat) { categoriaAtual = t.dataset.cat; desenharCategorias(); desenharCardapio(); }
  if (t.dataset.add) {
    mudar(t.dataset.add, 1);
    feedbackAdd(t);
    aviso(`${CARDAPIO.find(i => i.id == t.dataset.add).nome} adicionado ao pedido`);
    pulsar();
  }
  if (t.id === "ver-pedido") { abrir(true); $("toast").classList.remove("visivel"); }
  if (t.dataset.mais) mudar(t.dataset.mais, 1);
  if (t.dataset.menos) mudar(t.dataset.menos, -1);
});
$("abrir-carrinho").onclick = () => abrir(true);
$("fechar-carrinho").onclick = () => abrir(false);
$("fundo").onclick = () => abrir(false);
$("enviar").onclick = enviarPedido;
document.addEventListener("keydown", e => { if (e.key === "Escape") abrir(false); });

desenharCategorias(); desenharCardapio(); desenharCarrinho();
