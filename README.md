# Projeto-BrasaBurg
🍔 BrasaBurg — Sistema de Lancheria

Seu desejo, nosso sabor!

📌 Sobre o projeto

O BrasaBurg é um projeto de desenvolvimento de um sistema para uma lancheria fictícia, criado com o objetivo de oferecer uma experiência moderna, intuitiva e prática para clientes que desejam conhecer o cardápio e realizar pedidos.

O sistema será desenvolvido para funcionar tanto em dispositivos mobile quanto em computadores (desktop), proporcionando uma interface responsiva e adaptável a diferentes tamanhos de tela.

A proposta é criar uma plataforma onde os clientes possam visualizar os produtos disponíveis, conhecer os detalhes dos lanches e ter uma experiência agradável durante a navegação.

🚀 Funcionalidades previstas
🏠 Página inicial com apresentação da lancheria.
🍔 Cardápio digital com diferentes opções de lanches.
🥓 Exibição de imagens, nomes, descrições e preços dos produtos.
🛒 Carrinho de compras.
➕ Adição e remoção de produtos do carrinho.
💰 Cálculo automático do valor total dos pedidos.
📱 Interface responsiva para dispositivos mobile e desktop.
🎨 Layout moderno e intuitivo.
🛠️ Tecnologias utilizadas

O projeto será desenvolvido utilizando as seguintes tecnologias:

HTML5: estruturação das páginas e dos elementos do sistema.
CSS3: estilização, identidade visual, layouts e responsividade.
JavaScript: implementação das funcionalidades e interatividade do sistema.
🎯 Objetivo

O principal objetivo do BrasaBurg é desenvolver um sistema de lancheria que simule uma experiência real de pedidos online, aplicando conhecimentos de desenvolvimento web, lógica de programação, manipulação do DOM e design responsivo.

📱 Plataformas

O sistema será projetado para funcionar em:

Computadores (Desktop).
Notebooks.
Smartphones (Android e iOS).
Tablets.

📌 Status do projeto

🚧 Em desenvolvimento.

Novas funcionalidades e melhorias serão implementadas ao longo do desenvolvimento.

BrasaBurg 🍔 — Seu desejo, nosso sabor!

## Conectar ao Firebase

1. No Console do Firebase, registre um app Web no projeto e copie o objeto de configuração.
2. Cole os valores em `firebase.js`, substituindo os textos `COLE_AQUI_...`.
3. Crie o banco Cloud Firestore no mesmo projeto. Ao enviar um pedido, o site grava um documento na coleção `pedidos` e também abre o WhatsApp.
4. Sirva o site por um servidor local (por exemplo, Live Server no VS Code) ou publique-o no Firebase Hosting; não abra o HTML diretamente como arquivo.

As regras padrão do Firestore bloqueiam gravações até que você configure as regras de segurança. Não publique o banco em modo de teste ou com leitura e gravação liberadas para todos. Como o pedido é gravado pelo navegador, valide os dados e os preços em um servidor antes de usar esses valores para cobrança ou preparo.
