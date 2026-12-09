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
    ingredientes: ["batata frita", "cheddar cremoso", "bacon crocante"], imagem: "img/batata-cheddar.jpg" },
  { id: 2,  categoria: "starter", nome: "Onion rings", preco: 22.90, emoji: "🧅",
    ingredientes: ["anéis de cebola empanados", "molho barbecue"], imagem: "img/onion-rings.jpg" },
  { id: 3,  categoria: "starter", nome: "Frango crocante", preco: 26.90, emoji: "🍗",
    ingredientes: ["tiras de frango empanadas", "molho de mostarda e mel"], imagem: "img/frango.jpg" },

  { id: 4,  categoria: "burgers", nome: "Clássico", preco: 28.90, emoji: "🍔",
    ingredientes: ["pão brioche", "hambúrguer 160g", "queijo prato", "alface", "tomate", "maionese da casa"], imagem: "img/classico.jpg" },
  { id: 5,  categoria: "burgers", nome: "Cheddar Bacon", preco: 34.90, emoji: "🥓",
    ingredientes: ["pão brioche", "hambúrguer 160g", "cheddar", "bacon crocante", "cebola caramelizada"], imagem: "img/cheddar-bacon.jpg" },
  { id: 6,  categoria: "burgers", nome: "Salada", preco: 30.90, emoji: "🥬",
    ingredientes: ["pão brioche", "hambúrguer 160g", "queijo prato", "alface", "tomate", "cebola roxa", "molho especial"], imagem: "img/salada.jpg" },
  { id: 7,  categoria: "burgers", nome: "Duplo Smash", preco: 39.90, emoji: "🍔",
    ingredientes: ["pão de batata", "2 smash de 90g", "queijo prato", "picles", "molho da casa"], imagem: "img/duplo-smash.jpg" },
  { id: 8,  categoria: "burgers", nome: "Veggie", preco: 33.90, emoji: "🌱",
    ingredientes: ["pão integral", "burger de grão-de-bico", "queijo", "rúcula", "tomate", "maionese verde"], imagem: "img/veggie.jpg" },

  { id: 9,  categoria: "combos",  nome: "Combo Clássico", preco: 42.90, emoji: "🍔",
    ingredientes: ["Clássico", "batata frita", "refrigerante lata"], imagem: "img/combo-classico.jpg" },
  { id: 10, categoria: "combos",  nome: "Combo Cheddar Bacon", preco: 49.90, emoji: "🥓",
    ingredientes: ["Cheddar Bacon", "batata frita", "refrigerante lata"], imagem: "img/combo-cheddar.jpg" },
  { id: 11, categoria: "combos",  nome: "Combo Duplo", preco: 54.90, emoji: "🍔",
    ingredientes: ["Duplo Smash", "batata com cheddar", "refrigerante lata"], imagem: "img/combo-duplo.jpg" },

  { id: 12, categoria: "bebidas", nome: "Refrigerante lata", preco: 6.50, emoji: "🥤",
    ingredientes: ["350ml"], imagem: "img/refri.jpg" },
  { id: 13, categoria: "bebidas", nome: "Suco natural", preco: 9.00, emoji: "🍊",
    ingredientes: ["laranja", "limão ou maracujá (consulte)"], imagem: "img/suco.jpg" },
  { id: 14, categoria: "bebidas", nome: "Milkshake", preco: 18.00, emoji: "🥛",
    ingredientes: ["chocolate, morango ou baunilha", "400ml"], imagem: "img/milkshake.jpg" }
];
