// Edite aqui os itens do cardápio.
// "imagem": coloque a foto na pasta img/ e escreva o nome do arquivo.
// Se a foto não existir, o site mostra o emoji no lugar.
const WHATSAPP = "5551999999999"; // troque pelo número da lanchonete (55 + DDD + número)

const CATEGORIAS = [
  { id: "todos",   nome: "Todos" },
  { id: "starter", nome: "Starter" },
  { id: "burgers", nome: "Burgers" },
  { id: "combos",  nome: "Combos" },
  { id: "bebidas", nome: "Bebidas" }
];

const CARDAPIO = [
  { id: 1,  categoria: "starter", nome: "Batata com cheddar e bacon", preco: 24.90, emoji: "🍟",
    ingredientes: ["batata frita", "cheddar cremoso", "bacon crocante"], imagem: "img/batata-cheddar.webp" },
  { id: 2,  categoria: "starter", nome: "Onion rings", preco: 22.90, emoji: "🧅",
    ingredientes: ["anéis de cebola empanados", "molho barbecue"], imagem: "img/onion-rings.webp" },
  { id: 3,  categoria: "starter", nome: "Frango crocante", preco: 26.90, emoji: "🍗",
    ingredientes: ["tiras de frango empanadas", "molho de mostarda e mel"], imagem: "img/frango.webp" },

  { id: 4,  categoria: "burgers", nome: "Clássico", preco: 28.90, emoji: "🍔",
    ingredientes: ["pão brioche", "hambúrguer 160g", "queijo prato", "alface", "tomate", "maionese da casa"], imagem: "img/classico.webp" },
  { id: 5,  categoria: "burgers", nome: "Cheddar Bacon", preco: 34.90, emoji: "🥓",
    ingredientes: ["pão brioche", "hambúrguer 160g", "cheddar", "bacon crocante", "cebola caramelizada"], imagem: "img/cheddar-bacon.webp" },
  { id: 6,  categoria: "burgers", nome: "Salada", preco: 30.90, emoji: "🥬",
    ingredientes: ["pão brioche", "hambúrguer 160g", "queijo prato", "alface", "tomate", "cebola roxa", "molho especial"], imagem: "img/salada.webp" },
  { id: 7,  categoria: "burgers", nome: "Duplo Smash", preco: 39.90, emoji: "🍔",
    ingredientes: ["pão de batata", "2 smash de 90g", "queijo prato", "picles", "molho da casa"], imagem: "img/duplo-smash.webp" },
  { id: 8,  categoria: "burgers", nome: "Veggie", preco: 33.90, emoji: "🌱",
    ingredientes: ["pão integral", "burger de grão-de-bico", "queijo", "rúcula", "tomate", "maionese verde"], imagem: "img/veggie.webp" },

  { id: 9,  categoria: "combos",  nome: "Combo Clássico", preco: 42.90, emoji: "🍔",
    ingredientes: ["Clássico", "batata frita", "refrigerante lata"], imagem: "img/combo-classico.webp" },
  { id: 10, categoria: "combos",  nome: "Combo Cheddar Bacon", preco: 49.90, emoji: "🥓",
    ingredientes: ["Cheddar Bacon", "batata frita", "refrigerante lata"], imagem: "img/combo-cheddar.webp" },
  { id: 11, categoria: "combos",  nome: "Combo Duplo", preco: 54.90, emoji: "🍔",
    ingredientes: ["Duplo Smash", "batata com cheddar", "refrigerante lata"], imagem: "img/combo-duplo.webp" },

  { id: 12, categoria: "bebidas", nome: "Refrigerante lata", preco: 6.50, emoji: "🥤",
    ingredientes: ["350ml"], imagem: "img/refri.webp" },
  { id: 13, categoria: "bebidas", nome: "Suco natural", preco: 9.00, emoji: "🍊",
    ingredientes: ["laranja", "limão ou maracujá (consulte)"], imagem: "img/suco.webp" },
  { id: 14, categoria: "bebidas", nome: "Milkshake", preco: 18.00, emoji: "🥛",
    ingredientes: ["chocolate, morango ou baunilha", "400ml"], imagem: "img/milkshake.webp" }
];

// Personalização dos lanches (aba "Personalizar").
// Quais categorias podem ser personalizadas:
const PERSONALIZAVEIS = ["starter", "burgers"];
// Máximo de porções extras de cada ingrediente:
const MAX_EXTRA = 3;
// Preço de uma porção extra. Ajuste os valores como quiser.
function precoExtra(ingrediente) {
  const n = ingrediente.toLowerCase();
  if (/hambúrguer|smash|burger de|frango/.test(n)) return 8.00;
  if (/bacon|cheddar|queijo/.test(n)) return 4.00;
  return 3.00;
}

// Etiquetas que aparecem sobre a foto do lanche (id do item: texto).
// Para tirar uma etiqueta, apague a linha. Troque "Destaque" por "Mais pedido" só quando for verdade.
const ETIQUETAS = { 4: "Destaque", 5: "Destaque", 7: "Destaque", 8: "Vegetariano", 9: "Combo", 10: "Combo", 11: "Combo" };
// Lanches da seção "Destaques da casa" (ids, na ordem em que aparecem):
const DESTAQUES = [7, 5, 4];
