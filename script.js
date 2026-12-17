"use strict";

// ========================================
// CONFIGURAÇÕES DA HAMBURGUERIA
// ========================================

// Coloque os endereços e números reais das unidades.

const UNIDADES = [
  {
    id: "sul",
    nome: "Zona Sul",
    endereco: "",
    whatsapp: ""
  },
  {
    id: "norte",
    nome: "Zona Norte",
    endereco: "",
    whatsapp: ""
  }
];

// Taxas de entrega demonstrativas.

const FRETE = {
  sul: 8,
  norte: 10
};

// Coloque o número comercial com DDI e DDD.
// Exemplo de formato: 55 + 51 + número.

const WHATSAPP_PADRAO = "";

// ========================================
// INGREDIENTES
// ========================================

const INGREDIENTES = [
  "Pão brioche",
  "Blend bovino duplo",
  "Cheddar",
  "Bacon",
  "Alface",
  "Tomate",
  "Cebola roxa",
  "Molho da casa"
];

// ========================================
// ADICIONAIS
// ========================================

const EXTRAS = [
  { nome: "Blend bovino extra", preco: 9 },
  { nome: "Bacon extra", preco: 5 },
  { nome: "Cheddar extra", preco: 4 },
  { nome: "Cebola caramelizada", preco: 3 },
  { nome: "Anéis de cebola", preco: 5 },
  { nome: "Alface", preco: 2 },
  { nome: "Tomate", preco: 2 },
  { nome: "Molho da casa", preco: 2 }
];

const EXTRAS_VEGANOS = [
  { nome: "Burger vegetal extra", preco: 10 },
  { nome: "Abacate", preco: 5 },
  { nome: "Alface", preco: 2 },
  { nome: "Tomate", preco: 2 },
  { nome: "Cebola roxa", preco: 2 },
  { nome: "Molho vegetal", preco: 3 }
];

// ========================================
// CARDÁPIO COMPLETO
// ========================================

const MENU = [

  {
    id: "solo",
    categoria: "burgers",
    nome: "Brasa Duplo",
    desc: "Dois blends, cheddar, bacon, salada e molho da casa.",
    preco: 32,
    img: "burger.webp",
    ingredientes: INGREDIENTES
  },

  {
    id: "bacon",
    categoria: "burgers",
    nome: "Brasa Bacon",
    desc: "Duplo blend, cheddar e bacon crocante. Sem salada.",
    preco: 34,
    img: "bacon.webp",
    ingredientes: [
      "Pão brioche",
      "Blend bovino duplo",
      "Cheddar",
      "Bacon",
      "Molho da casa"
    ]
  },

  {
    id: "cebola",
    categoria: "burgers",
    nome: "Brasa Cebola",
    desc: "Duplo blend, cheddar, bacon e cebola caramelizada. Sem salada.",
    preco: 36,
    img: "cebola.webp",
    ingredientes: [
      "Pão brioche",
      "Blend bovino duplo",
      "Cheddar",
      "Bacon",
      "Cebola caramelizada",
      "Molho da casa"
    ]
  },

  {
    id: "ringsburger",
    categoria: "burgers",
    nome: "Brasa Onion Rings",
    desc: "Duplo blend, cheddar, bacon e anéis de cebola. Sem salada.",
    preco: 38,
    img: "onion-burger.webp",
    ingredientes: [
      "Pão brioche",
      "Blend bovino duplo",
      "Cheddar",
      "Bacon",
      "Anéis de cebola",
      "Molho da casa"
    ]
  },

  // COMBOS

  {
    id: "combo",
    categoria: "combos",
    nome: "Combo Brasa + Batata",
    desc: "Brasa Duplo com porção de batata.",
    preco: 42,
    img: "combo.webp",
    ingredientes: INGREDIENTES
  },

  {
    id: "dupla",
    categoria: "combos",
    nome: "Combo Dupla",
    desc: "Dois Brasa Duplo e porção de batata para dividir.",
    preco: 74,
    img: "dupla.webp",
    ingredientes: INGREDIENTES,
    dupla: true
  },

  // KIDS

  {
    id: "kids",
    categoria: "kids",
    nome: "Brasa Kids",
    desc: "Mini cheeseburger de carne e queijo.",
    preco: 19,
    img: "kids-solo.webp",
    ingredientes: [
      "Pão mini",
      "Blend bovino",
      "Queijo"
    ]
  },

  {
    id: "kidscombo",
    categoria: "kids",
    nome: "Combo Brasa Kids",
    desc: "Mini cheeseburger e batata pequena.",
    preco: 25,
    img: "kids.webp",
    ingredientes: [
      "Pão mini",
      "Blend bovino",
      "Queijo"
    ]
  },

  // VEGANOS

  {
    id: "vegan",
    categoria: "veganos",
    nome: "Brasa Verde",
    desc: "Burger vegetal, pão vegano, alface, tomate e molho vegetal.",
    preco: 32,
    img: "vegan.webp",
    ingredientes: [
      "Pão vegano",
      "Burger vegetal",
      "Alface",
      "Tomate",
      "Molho vegetal"
    ],
    vegetal: true
  },

  {
    id: "veganavocado",
    categoria: "veganos",
    nome: "Brasa Avocado",
    desc: "Burger vegetal, abacate, alface, tomate e cebola roxa.",
    preco: 36,
    img: "vegan-avocado.webp",
    ingredientes: [
      "Pão vegano",
      "Burger vegetal",
      "Abacate",
      "Alface",
      "Tomate",
      "Cebola roxa",
      "Molho vegetal"
    ],
    vegetal: true
  },

  // PORÇÕES

  {
    id: "fries",
    categoria: "porcoes",
    nome: "Batata frita",
    desc: "Batata dourada e crocante.",
    img: "fries.webp",
    tamanhos: [
      { nome: "P — 150 g", preco: 12 },
      { nome: "M — 250 g", preco: 18 },
      { nome: "G — 400 g", preco: 26 }
    ]
  },

  {
    id: "rings",
    categoria: "porcoes",
    nome: "Anéis de cebola",
    desc: "Anéis empanados e crocantes.",
    img: "rings.webp",
    tamanhos: [
      { nome: "P — 6 unidades", preco: 14 },
      { nome: "M — 10 unidades", preco: 21 },
      { nome: "G — 16 unidades", preco: 30 }
    ]
  },

  // BEBIDAS

  {
    id: "soda",
    categoria: "bebidas",
    nome: "Refrigerante",
    desc: "Escolha o tamanho e informe o sabor nas observações.",
    img: "soda.webp",
    tamanhos: [
      { nome: "Lata — 350 ml", preco: 6 },
      { nome: "Garrafa — 600 ml", preco: 9 },
      { nome: "Garrafa — 2 L", preco: 15 }
    ]
  },

  {
    id: "juice",
    categoria: "bebidas",
    nome: "Suco de laranja",
    desc: "Suco de laranja.",
    img: "juice.webp",
    tamanhos: [
      { nome: "300 ml", preco: 9 },
      { nome: "500 ml", preco: 13 }
    ]
  },

  {
    id: "water",
    categoria: "bebidas",
    nome: "Água mineral",
    desc: "Garrafa de 500 ml.",
    img: "water.webp",
    tamanhos: [
      { nome: "Sem gás — 500 ml", preco: 4 },
      { nome: "Com gás — 500 ml", preco: 5 }
    ]
  }

];

// ========================================
// CATEGORIAS E FUNÇÕES AUXILIARES
// ========================================

const CATEGORIAS = {
  todos: "Todos",
  burgers: "Burgers",
  combos: "Combos",
  kids: "Kids",
  veganos: "Veganos",
  porcoes: "Porções",
  bebidas: "Bebidas"
};

const $ = id => document.getElementById(id);

const moeda = valor => Number(valor).toLocaleString(
  "pt-BR",
  {
    style: "currency",
    currency: "BRL"
  }
);

const normalizar = texto => String(texto)
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "");

const esc = texto => String(texto).replace(
  /[&<>"']/g,
  caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[caractere])
);

const imagem = nome => "./images/" + nome;

const STORAGE = "brasa-burguer-cart-v2";

let categoria = "todos";
let itemAtual = null;
let carrinho = [];

const unidade = $("unit");

const dialog = $("product-dialog");
const form = $("product-form");

const cartDialog = $("cart-dialog");
const checkoutForm = $("checkout-form");

// ========================================
// SALVAR CARRINHO
// ========================================

try {

  const salvo = JSON.parse(
    localStorage.getItem(STORAGE) || "[]"
  );

  if (Array.isArray(salvo)) {

    carrinho = salvo.filter(item =>
      item &&
      typeof item.nome === "string" &&
      Number.isFinite(item.preco) &&
      item.preco >= 0 &&
      Number.isInteger(item.qtd) &&
      item.qtd > 0 &&
      item.qtd <= 99 &&
      Array.isArray(item.retirados) &&
      Array.isArray(item.extras)
    );

  }

} catch {
  carrinho = [];
}

function salvar() {

  try {

    localStorage.setItem(
      STORAGE,
      JSON.stringify(carrinho)
    );

  } catch {}

}

// ========================================
// FILTROS DO CARDÁPIO
// ========================================

function renderFiltros() {

  $("filters").innerHTML = Object.entries(CATEGORIAS)
    .map(([id, nome]) => `

      <button
        type="button"
        class="filter"
        data-category="${id}"
        aria-pressed="${id === categoria}">

        ${nome}

      </button>

    `).join("");

}

function renderMenu() {

  const termo = normalizar(
    $("search").value.trim()
  );

  const lista = MENU.filter(produto =>

    (
      categoria === "todos" ||
      produto.categoria === categoria
    ) &&

    normalizar(
      produto.nome + " " +
      produto.desc + " " +
      CATEGORIAS[produto.categoria]
    ).includes(termo)

  );

  $("menu").innerHTML = lista.map(produto => {

    const preco = produto.tamanhos
      ? Math.min(...produto.tamanhos.map(t => t.preco))
      : produto.preco;

    const acao = produto.ingredientes
      ? "Personalizar"
      : produto.tamanhos
        ? "Escolher tamanho"
        : "Adicionar";

    return `

      <article class="product">

        <img src="${imagem(produto.img)}"
             alt="${esc(produto.nome)}"
             loading="lazy">

        <div class="item-body">

          <span class="product-category">
            ${CATEGORIAS[produto.categoria]}
          </span>

          <strong class="item-name">
            ${esc(produto.nome)}
          </strong>

          <p class="item-desc">
            ${esc(produto.desc)}
          </p>

          <div class="item-bottom">

            <div>

              ${produto.tamanhos
                ? '<span class="from">A partir de</span>'
                : ""
              }

              <span class="price">
                ${moeda(preco)}
              </span>

            </div>

            <button class="btn"
                    type="button"
                    data-product="${produto.id}">

              ${acao} +

            </button>

          </div>

        </div>

      </article>

    `;

  }).join("");

  $("empty").hidden = lista.length !== 0;

  $("results-count").textContent =
    `${lista.length} ${lista.length === 1
      ? "opção"
      : "opções"}`;

}

$("filters").addEventListener("click", evento => {

  const botao = evento.target.closest(
    "[data-category]"
  );

  if (!botao) return;

  categoria = botao.dataset.category;

  renderFiltros();
  renderMenu();

});

$("search").addEventListener(
  "input",
  renderMenu
);

$("menu").addEventListener("click", evento => {

  const botao = evento.target.closest(
    "[data-product]"
  );

  if (botao) {
    abrirProduto(botao.dataset.product);
  }

});

// ========================================
// PERSONALIZAÇÃO DOS PRODUTOS
// ========================================

function abrirProduto(id) {

  itemAtual = MENU.find(
    produto => produto.id === id
  );

  if (!itemAtual) return;

  const produto = itemAtual;

  $("dialog-title").textContent = produto.nome;

  $("dialog-image").src = imagem(produto.img);

  $("dialog-image").alt = produto.nome;

  $("dialog-desc").textContent =
    produto.desc +
    (
      produto.dupla
        ? " A personalização é aplicada aos dois burgers e os extras são cobrados para os dois."
        : ""
    );

  $("sizes-section").hidden = !produto.tamanhos;

  $("remove-section").hidden = !produto.ingredientes;

  $("extras-section").hidden = !produto.ingredientes;

  $("vegan-note").hidden = !produto.vegetal;

  // TAMANHOS

  $("size-options").innerHTML =
    (produto.tamanhos || []).map((tamanho, index) => `

      <label class="option-row">

        <span>
          <input type="radio"
                 name="size"
                 value="${index}"
                 ${index === 0 ? "checked" : ""}>

          ${esc(tamanho.nome)}
        </span>

        <strong>${moeda(tamanho.preco)}</strong>

      </label>

    `).join("");

  // RETIRAR INGREDIENTES

  $("remove-options").innerHTML =
    (produto.ingredientes || []).map((ingrediente, index) => `

      <label class="option-row">

        <span>

          <input type="checkbox"
                 name="remove"
                 value="${index}">

          ${esc(ingrediente)}

        </span>

      </label>

    `).join("");

  // ADICIONAIS

  const extras = produto.ingredientes
    ? produto.vegetal
      ? EXTRAS_VEGANOS
      : EXTRAS
    : [];

  $("extra-options").innerHTML =
    extras.map((extra, index) => `

      <label class="option-row">

        <span>

          <input type="checkbox"
                 name="extra"
                 value="${index}">

          ${esc(extra.nome)}

        </span>

        <strong>
          +${moeda(
            extra.preco * (produto.dupla ? 2 : 1)
          )}
        </strong>

      </label>

    `).join("");

  $("item-quantity").value = 1;

  $("item-note").value = "";

  atualizarProduto();

  if (!dialog.open) {
    dialog.showModal();
  }

  $("close-dialog").focus();

}

// ========================================
// CALCULAR PERSONALIZAÇÃO
// ========================================

function selecaoProduto() {

  if (!itemAtual) return null;

  const produto = itemAtual;

  const dados = new FormData(form);

  const tamanho = produto.tamanhos
    ? produto.tamanhos[
        Number(dados.get("size") || 0)
      ]
    : null;

  const extrasDisponiveis = produto.vegetal
    ? EXTRAS_VEGANOS
    : EXTRAS;

  const extras = dados.getAll("extra")
    .map(index => extrasDisponiveis[Number(index)])
    .filter(Boolean)
    .map(extra => ({
      ...extra,
      preco: extra.preco * (produto.dupla ? 2 : 1)
    }));

  const retirados = dados.getAll("remove")
    .map(index =>
      (produto.ingredientes || [])[Number(index)]
    )
    .filter(Boolean);

  const precoBase = tamanho
    ? tamanho.preco
    : produto.preco;

  const preco = precoBase +
    extras.reduce(
      (soma, extra) => soma + extra.preco,
      0
    );

  const quantidade = Math.max(
    1,
    Math.min(
      99,
      Math.floor(
        Number($("item-quantity").value) || 1
      )
    )
  );

  return {

    id: produto.id,

    nome: produto.nome,

    tamanho: tamanho?.nome || "",

    retirados,

    extras,

    preco,

    qtd: quantidade,

    nota: $("item-note").value.trim(),

    dupla: !!produto.dupla

  };

}

function atualizarProduto() {

  const produto = selecaoProduto();

  if (!produto) return;

  $("add-product").textContent =
    "Adicionar • " +
    moeda(produto.preco * produto.qtd);

}

form.addEventListener(
  "input",
  atualizarProduto
);

form.addEventListener(
  "change",
  atualizarProduto
);

// ========================================
// ADICIONAR AO CARRINHO
// ========================================

function adicionarAoCarrinho() {

  if (!itemAtual) return;

  const quantidade = Number(
    $("item-quantity").value
  );

  if (
    !Number.isInteger(quantidade) ||
    quantidade < 1 ||
    quantidade > 99
  ) {

    $("item-quantity").reportValidity();

    return;

  }

  const produto = selecaoProduto();

  if (!produto) return;

  carrinho.push(produto);

  salvar();

  renderCart();

  if (dialog.open) {
    dialog.close();
  }

  itemAtual = null;

  $("cart-added").textContent =
    `${produto.qtd}x ${produto.nome} adicionado ao carrinho!`;

  $("cart-added").hidden = false;

  abrirCarrinho();

}

// OS DOIS BOTÕES ABREM O CARRINHO

$("add-product").addEventListener(
  "click",
  adicionarAoCarrinho
);

$("add-view-cart").addEventListener(
  "click",
  adicionarAoCarrinho
);

form.addEventListener("submit", evento => {

  evento.preventDefault();

  adicionarAoCarrinho();

});

$("close-dialog").addEventListener(
  "click",
  () => dialog.close()
);

dialog.addEventListener("click", evento => {

  if (evento.target === dialog) {
    dialog.close();
  }

});

// ========================================
// ABRIR E FECHAR O CARRINHO
// ========================================

function etapa(nome) {

  $("cart-review").hidden =
    nome !== "cart";

  $("checkout-step").hidden =
    nome !== "checkout";

  $("checkout-result").hidden =
    nome !== "result";

  $("cart-title-text").textContent =
    nome === "cart"
      ? "Seu carrinho"
      : nome === "checkout"
        ? "Pagamento"
        : "Resumo do pedido";

  cartDialog.scrollTop = 0;

}

function abrirCarrinho() {

  etapa("cart");

  if (!cartDialog.open) {
    cartDialog.showModal();
  }

  $("close-cart").focus();

}

$("header-cart").addEventListener("click", evento => {

  evento.preventDefault();

  abrirCarrinho();

});

$("close-cart").addEventListener("click", () => {

  cartDialog.close();

});

$("continue-shopping").addEventListener("click", () => {

  cartDialog.close();

});

$("back-cart").addEventListener("click", () => {

  etapa("cart");

});

$("edit-checkout").addEventListener("click", () => {

  etapa("checkout");

});

// ========================================
// SUBTOTAL
// ========================================

function total() {

  return carrinho.reduce(
    (soma, produto) =>
      soma + produto.preco * produto.qtd,
    0
  );

}

// ========================================
// DETALHES DOS PRODUTOS
// ========================================

function detalhes(produto) {

  return [

    produto.tamanho,

    produto.dupla &&
    (produto.retirados.length || produto.extras.length)
      ? "Personalização nos dois burgers"
      : "",

    produto.retirados.length
      ? "Sem: " + produto.retirados.join(", ")
      : "",

    produto.extras.length

      ? "Extras: " + produto.extras.map(extra =>
          extra.nome + " (+" + moeda(extra.preco) + ")"
        ).join(", ")

      : "",

    produto.nota
      ? "Obs.: " + produto.nota
      : ""

  ].filter(Boolean);

}

// ========================================
// MOSTRAR PRODUTOS NO CARRINHO
// ========================================

function renderCart() {

  const quantidade = carrinho.reduce(
    (soma, produto) => soma + produto.qtd,
    0
  );

  $("nav-count").textContent = quantidade;

  $("cart-count").textContent = quantidade;

  $("cart-empty").hidden = carrinho.length !== 0;

  $("cart-items").innerHTML =
    carrinho.map((produto, index) => `

      <div class="cart-line">

        <strong>${esc(produto.nome)}</strong>

        ${detalhes(produto)
          .map(texto => `<small>${esc(texto)}</small>`)
          .join("")
        }

        <div class="cart-line-bottom">

          <div class="qty-controls">

            <button class="qty-btn"
                    type="button"
                    data-i="${index}"
                    data-action="minus"
                    aria-label="Diminuir quantidade">
              −
            </button>

            <span>${produto.qtd}</span>

            <button class="qty-btn"
                    type="button"
                    data-i="${index}"
                    data-action="plus"
                    aria-label="Aumentar quantidade"
                    ${produto.qtd >= 99 ? "disabled" : ""}>
              +
            </button>

          </div>

          <span class="line-price">
            ${moeda(produto.preco * produto.qtd)}
          </span>

          <button class="remove-item"
                  type="button"
                  data-i="${index}"
                  data-action="remove">

            Excluir

          </button>

        </div>

      </div>

    `).join("");

  atualizarTotais();

  $("order").disabled = carrinho.length === 0;

  $("config-message").hidden = true;

}

// ========================================
// AUMENTAR, DIMINUIR E REMOVER PRODUTOS
// ========================================

$("cart-items").addEventListener("click", evento => {

  const botao = evento.target.closest(
    "[data-action]"
  );

  if (!botao) return;

  const index = Number(botao.dataset.i);

  const produto = carrinho[index];

  if (!produto) return;

  const acao = botao.dataset.action;

  if (
    acao === "remove" ||
    (acao === "minus" && produto.qtd === 1)
  ) {

    carrinho.splice(index, 1);

  } else if (acao === "minus") {

    produto.qtd--;

  } else if (acao === "plus") {

    produto.qtd = Math.min(
      99,
      produto.qtd + 1
    );

  }

  salvar();

  renderCart();

  $("cart-added").hidden = true;

});

// ========================================
// LOCALIZAÇÃO - GOOGLE MAPS
// ========================================

function mapsLink(local) {

  const pesquisa = local.endereco
    ? local.endereco + ", Porto Alegre, RS, Brasil"
    : local.nome + ", Porto Alegre, RS, Brasil";

  return "https://www.google.com/maps/search/?api=1&query="
    + encodeURIComponent(pesquisa);

}

function renderLocais() {

  $("locations").innerHTML =
    UNIDADES.map(local => `

      <article class="location-card">

        <span class="pin">⌖</span>

        <h3>
          Brasa Burguer — ${esc(local.nome)}
        </h3>

        <p>
          ${esc(
            local.endereco ||
            "Endereço da unidade a confirmar."
          )}
        </p>

        <p>Porto Alegre, Rio Grande do Sul</p>

        <a class="btn"
           href="${mapsLink(local)}"
           target="_blank"
           rel="noopener noreferrer">

          ${local.endereco
            ? "Abrir no Google Maps"
            : "Ver região no Google Maps"
          } ↗

        </a>

        <button type="button"
                class="btn ghost"
                data-unit="${local.id}">

          Escolher esta unidade

        </button>

      </article>

    `).join("");

}

$("locations").addEventListener("click", evento => {

  const botao = evento.target.closest(
    "[data-unit]"
  );

  if (!botao) return;

  unidade.value = botao.dataset.unit;

  atualizarTotais();

  configurarContato();

  abrirCarrinho();

});

// ========================================
// CÁLCULO DA ENTREGA
// ========================================

function modoEntrega() {

  return $("delivery").value === "Entrega";

}

function taxaEntrega() {

  if (!modoEntrega()) return 0;

  return FRETE[unidade.value] ?? null;

}

function totalPedido() {

  const taxa = taxaEntrega();

  return taxa === null
    ? null
    : total() + taxa;

}

// ========================================
// ATUALIZAR VALORES
// ========================================

function atualizarTotais() {

  const taxa = taxaEntrega();

  const soma = totalPedido();

  const textoTaxa = taxa === null

    ? "Selecione a unidade"

    : !modoEntrega()

      ? "Grátis"

      : moeda(taxa);

  const textoTotal = soma === null

    ? moeda(total()) + " + frete"

    : moeda(soma);

  $("cart-total").textContent = moeda(total());

  $("cart-fee").textContent = textoTaxa;

  $("cart-grand-total").textContent = textoTotal;

  $("checkout-subtotal").textContent = moeda(total());

  $("checkout-fee").textContent = textoTaxa;

  $("checkout-total").textContent = textoTotal;

}

// ========================================
// FORMAS DE PAGAMENTO
// ========================================

function pagamento() {

  const dados = new FormData(checkoutForm);

  return dados.get("payment") || "Pix";

}

function atualizarCheckout() {

  const entrega = modoEntrega();

  const tipo = pagamento();

  const dinheiro = tipo === "Dinheiro";

  $("address-fields").hidden = !entrega;

  $("address").required = entrega;

  $("cash-fields").hidden = !dinheiro;

  $("cash-value").disabled = !dinheiro;

  if (tipo === "Pix") {

    $("payment-note").textContent =
      "A chave Pix será informada pela loja. Nenhum pagamento é processado neste site.";

  } else if (tipo === "Dinheiro") {

    $("payment-note").textContent =
      "Pagamento em dinheiro combinado na entrega ou retirada.";

  } else {

    $("payment-note").textContent =
      "Pagamento com maquininha na entrega ou retirada.";

  }

  $("fee-note").hidden = !entrega;

  atualizarTotais();

  $("config-message").hidden = true;

}

// ========================================
// IR PARA PAGAMENTO
// ========================================

$("order").addEventListener("click", () => {

  if (!carrinho.length) return;

  atualizarCheckout();

  etapa("checkout");

  $("customer-name").focus();

});

checkoutForm.addEventListener(
  "change",
  atualizarCheckout
);

unidade.addEventListener(
  "change",
  atualizarCheckout
);

// ========================================
// GERAR MENSAGEM DO PEDIDO
// ========================================

function mensagem(local) {

  const linhas = carrinho.map(produto => {

    const informacoes = detalhes(produto)
      .map(detalhe => "  " + detalhe)
      .join("\n");

    return `• ${produto.qtd}x ${produto.nome} — ${moeda(
      produto.preco * produto.qtd
    )}\n${informacoes}`.trim();

  });

  const formaPagamento = pagamento();

  const dinheiro = Number(
    $("cash-value").value
  );

  return [

    "🔥 PEDIDO — BRASA BURGUER",

    "Cliente: " + $("customer-name").value.trim(),

    "Unidade: " + local.nome,

    "Recebimento: " + $("delivery").value,

    modoEntrega()

      ? "Endereço: " + $("address").value.trim() +
        (
          $("complement").value.trim()
            ? " — " + $("complement").value.trim()
            : ""
        )

      : "",

    "──────────────",

    ...linhas,

    "──────────────",

    "Subtotal: " + moeda(total()),

    "Taxa de entrega: " + moeda(taxaEntrega() ?? 0),

    "TOTAL: " + moeda(totalPedido() ?? total()),

    "Forma de pagamento: " + formaPagamento,

    formaPagamento === "Dinheiro" && dinheiro > 0
      ? "Troco para: " + moeda(dinheiro)
      : "",

    $("order-note").value.trim()
      ? "Observações: " + $("order-note").value.trim()
      : "",

    "Pedido sujeito à confirmação da loja.",

    "Pagamento ainda não realizado."

  ].filter(Boolean).join("\n");

}

// ========================================
// VALIDAR NÚMERO DO WHATSAPP
// ========================================

function numeroValido(numero) {

  return /^55\d{10,11}$/.test(numero) &&
    numero !== "5551999999999";

}

// ========================================
// FINALIZAR PEDIDO
// ========================================

function mostrarAviso(texto) {

  $("config-message").textContent = texto;

  $("config-message").hidden = false;

}

function finalizarPedido() {

  if (!carrinho.length) {

    etapa("cart");

    return;

  }

  const local = UNIDADES.find(
    item => item.id === unidade.value
  );

  if (!local) {

    mostrarAviso("Escolha a unidade.");

    unidade.focus();

    return;

  }

  if (!$("customer-name").value.trim()) {

    mostrarAviso("Informe seu nome.");

    $("customer-name").focus();

    return;

  }

  if (
    modoEntrega() &&
    !$("address").value.trim()
  ) {

    mostrarAviso(
      "Informe o endereço de entrega."
    );

    $("address").focus();

    return;

  }

  const dinheiro = Number(
    $("cash-value").value
  );

  if (

    pagamento() === "Dinheiro" &&

    $("cash-value").value.trim() &&

    dinheiro < totalPedido()

  ) {

    mostrarAviso(
      "O valor para troco precisa ser igual ou maior que o total."
    );

    $("cash-value").focus();

    return;

  }

  const resumo = mensagem(local);

  $("order-summary").value = resumo;

  $("final-total").textContent =
    moeda(totalPedido());

  const numero = local.whatsapp ||
    WHATSAPP_PADRAO;

  const valido = numeroValido(numero);

  const link = $("send-order");

  link.hidden = !valido;

  link.href = valido

    ? "https://wa.me/" +
      numero +
      "?text=" +
      encodeURIComponent(resumo)

    : "#";

  $("send-warning").hidden = valido;

  $("copy-status").hidden = true;

  etapa("result");

  $("order-summary").focus({
    preventScroll: true
  });

}

// BOTÃO FINALIZAR PEDIDO

$("finish-order").addEventListener("click", () => {

  if (checkoutForm.reportValidity()) {

    finalizarPedido();

  }

});

checkoutForm.addEventListener("submit", evento => {

  evento.preventDefault();

  if (checkoutForm.reportValidity()) {

    finalizarPedido();

  }

});

// ========================================
// COPIAR PEDIDO
// ========================================

$("copy-order").addEventListener("click", async () => {

  const campo = $("order-summary");

  const status = $("copy-status");

  try {

    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {

      await navigator.clipboard.writeText(
        campo.value
      );

    } else {

      campo.focus();

      campo.select();

      if (!document.execCommand("copy")) {
        throw new Error("Falha ao copiar");
      }

    }

    status.textContent = "Pedido copiado!";

  } catch {

    campo.focus();

    campo.select();

    status.textContent =
      "Selecione e copie o resumo usando Ctrl+C.";

  }

  status.hidden = false;

});

// ========================================
// BAIXAR PEDIDO
// ========================================

$("download-order").addEventListener("click", () => {

  const arquivo = new Blob(
    [$("order-summary").value],
    { type: "text/plain;charset=utf-8" }
  );

  const url = URL.createObjectURL(arquivo);

  const link = document.createElement("a");

  link.href = url;

  link.download = "pedido-brasa-burguer.txt";

  link.click();

  setTimeout(
    () => URL.revokeObjectURL(url),
    1000
  );

});

// ========================================
// CONTATO DIRETO PELO WHATSAPP
// ========================================

function numeroContato() {

  if (numeroValido(WHATSAPP_PADRAO)) {

    return WHATSAPP_PADRAO;

  }

  const escolhida = UNIDADES.find(
    local => local.id === unidade.value
  );

  if (
    escolhida &&
    numeroValido(escolhida.whatsapp)
  ) {

    return escolhida.whatsapp;

  }

  const numeros = [
    ...new Set(
      UNIDADES
        .map(local => local.whatsapp)
        .filter(numeroValido)
    )
  ];

  return numeros.length === 1
    ? numeros[0]
    : "";

}

function configurarContato() {

  const numero = numeroContato();

  const texto =
    "Olá, Brasa Burguer! Gostaria de saber mais sobre o cardápio.";

  const url = numero

    ? "https://wa.me/" +
      numero +
      "?text=" +
      encodeURIComponent(texto)

    : "#contato";

  [
    "whatsapp-float",
    "whatsapp-footer"
  ].forEach(id => {

    const link = $(id);

    link.href = url;

    if (numero) {

      link.target = "_blank";

      link.rel = "noopener noreferrer";

    } else {

      link.removeAttribute("target");

      link.removeAttribute("rel");

    }

  });

}

[
  "whatsapp-float",
  "whatsapp-footer"
].forEach(id => {

  $(id).addEventListener("click", () => {

    if (numeroContato()) return;

    const existemNumeros = UNIDADES.some(
      local => numeroValido(local.whatsapp)
    );

    $("contact-status").textContent =

      existemNumeros

        ? "Selecione a unidade no carrinho para falar com a hamburgueria."

        : "O número comercial ainda não foi configurado.";

    $("contact-status").hidden = false;

  });

});

unidade.addEventListener(
  "change",
  configurarContato
);

// ========================================
// ANIMAÇÃO 3D DO HAMBÚRGUER
// ========================================

function iniciarAnimacaoBurger() {

  const burger = document.querySelector(
    ".b3d-inner"
  );

  const stage = document.querySelector(
    ".burger-stage"
  );

  const sparks = document.querySelector(
    ".sparks"
  );

  if (!burger || !stage || !sparks) return;

  if (
    matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) return;

  // FAÍSCAS DE BRASA

  for (let i = 0; i < 18; i++) {

    const particula = document.createElement("span");

    const tamanho = 2 + Math.random() * 3;

    particula.style.cssText = `
      left: ${Math.random() * 100}%;

      width: ${tamanho}px;

      height: ${tamanho}px;

      --x: ${(Math.random() - 0.5) * 100}px;

      animation-duration: ${3 + Math.random() * 4}s;

      animation-delay: ${Math.random() * 5}s;
    `;

    sparks.appendChild(particula);

  }

  // MOVIMENTO COM O MOUSE

  stage.addEventListener("pointermove", evento => {

    if (evento.pointerType === "touch") return;

    const area = stage.getBoundingClientRect();

    const x = (evento.clientX - area.left) /
      area.width;

    const y = (evento.clientY - area.top) /
      area.height;

    burger.style.setProperty(
      "--ry",
      (x - 0.5) * 13 + "deg"
    );

    burger.style.setProperty(
      "--rx",
      (y - 0.5) * -10 + "deg"
    );

  });

  stage.addEventListener("pointerleave", () => {

    burger.style.setProperty("--ry", "0deg");

    burger.style.setProperty("--rx", "0deg");

  });

}

// ========================================
// INICIALIZAR SITE
// ========================================

renderFiltros();

renderMenu();

renderCart();

renderLocais();

configurarContato();

atualizarCheckout();

iniciarAnimacaoBurger();

$("year").textContent = new Date().getFullYear();