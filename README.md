# Feminine Style — Divas

Protótipo responsivo de catálogo de roupas e acessórios.

## Como abrir
Abra `index.html` no navegador. A navegação principal é:
- `index.html`: apresentação;
- `cadastro.html`: cadastro demonstrativo;
- `login.html`: entrada demonstrativa;
- `telainicial.html`: página inicial da loja;
- `catalogo.html`: busca, categorias e ordenação;
- `favoritos.html`: produtos salvos.

## Funcionalidades
- Layout responsivo para celular e computador.
- Imagens locais da pasta `assets`.
- Busca por nome/categoria, filtros e ordenação do catálogo.
- Favoritos salvos no armazenamento local do navegador.
- Cadastro de demonstração e validação da confirmação de senha.

## Importante
Este projeto é um protótipo front-end. Não possui backend, pagamentos, estoque, pedidos, autenticação segura ou login real. O cadastro guarda apenas nome e e-mail localmente; a senha não é armazenada. Antes de publicar, conecte um backend seguro e revise os textos legais.


## Páginas adicionadas
- `sacola.html`: sacola e resumo dos itens.
- `checkout.html`: revisão e finalização do pedido.
- `pagamento.html`: gerenciamento demonstrativo de formas de pagamento.
- `compra-sucesso.html`: confirmação do pedido.
- `pedidos.html`: histórico de pedidos.
- `conta.html`, `enderecos.html` e `dados.html`: área da conta e dados da cliente.

O fluxo de compra é demonstrativo e utiliza `localStorage` no navegador. Não realiza cobrança nem processa dados reais de pagamento.

## Páginas adicionadas
- `produto.html`: detalhes do produto, seleção de cor e tamanho, quantidade, favoritos e adicionar à sacola.
- `sacola.html`: revisão dos itens e cupom.
- `checkout.html`: revisão final do pedido.
- `pagamento.html`: gerenciamento demonstrativo das formas de pagamento.
- `compra-sucesso.html`: confirmação do pedido.
- `conta.html`, `dados.html`, `enderecos.html` e `pedidos.html`: área da cliente.

A página `index.html` continua sendo a apresentação inicial do projeto. As compras são demonstrativas e não processam pagamentos reais.


### Sacola e finalização da compra
- `sacola.html`: página Minha Sacola, com itens, quantidades, remoção, cupom e resumo.
- `checkout.html`: revisão final, endereço de entrega, forma de pagamento e botão Finalizar Pedido.
- `pagamento.html`: gerenciamento demonstrativo das formas de pagamento.
- `compra-sucesso.html`: confirmação após finalizar o pedido.
A Sacola está disponível na navegação inferior das páginas principais e o botão de finalizar leva ao checkout. O fluxo é demonstrativo e não realiza cobranças reais.
