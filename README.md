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


## Ordem de navegação atualizada
1. `index.html` — tela de entrada, com opções Entrar e Criar minha conta.
2. `login.html` — login demonstrativo; após validar o e-mail cadastrado, direciona para `telainicial.html`.
3. `cadastro.html` — cadastro demonstrativo; após concluir, direciona para `login.html`.
4. `telainicial.html` — tela inicial da loja, acessada depois do login.
5. `catalogo.html` e `produto.html` — catálogo e detalhes dos produtos.
6. `favoritos.html` e `sacola.html` — favoritos e sacola.
7. `checkout.html`, `pagamento.html` e `compra-sucesso.html` — etapas da compra.
8. `conta.html`, `dados.html`, `enderecos.html` e `pedidos.html` — área da cliente.

A navegação foi organizada para que o caminho principal seja: entrada → login ou cadastro → tela inicial → loja.


## Acesso obrigatório por conta
- A primeira tela direciona a cliente para criar uma conta.
- O cadastro é obrigatório antes do primeiro acesso à loja.
- Depois do cadastro, a cliente precisa fazer login.
- As páginas internas verificam o acesso e redirecionam para cadastro/login se não houver sessão.
- Este é um protótipo front-end: nome e e-mail ficam no navegador; a senha não é armazenada e não há autenticação real em servidor.


Atualização do catálogo: cinco novos modelos foram adicionados à categoria Bolsas, mantendo as demais categorias e páginas do projeto.


## Atualização — categoria Sapatos
- Foram incluídos oito modelos de sapatos no catálogo, com imagens locais.
- A categoria **Sapatos** possui filtro no catálogo e uma página própria (`sapatos.html`).
- Os detalhes dos sapatos exibem numeração de 34 a 40; as peças de vestuário mantêm os tamanhos PP a GG.
- Os ícones das categorias foram atualizados para representar visualmente vestidos, blusas, calças, conjuntos, bolsas e sapatos.
- Os preços dos oito sapatos são valores demonstrativos e devem ser confirmados/ajustados pela loja antes da publicação.


## Atualização — vestidos e acesso
- Foram acrescentados quatro modelos à categoria Vestidos, com suas imagens no catálogo e na página de detalhes.
- Como os preços não foram informados, os novos vestidos aparecem como **Preço sob consulta** e não podem ser adicionados à sacola até a definição do valor.
- Os campos de senha no login e no cadastro agora têm um ícone dourado para mostrar/ocultar o texto digitado.


## Atualização — calças e preços
- Foram adicionados cinco modelos à categoria **Calças**, com imagens locais: alfaiataria vinho flare, pantalona vinho, pantalona preta, alfaiataria bege e alfaiataria marrom.
- Os cinco novos modelos foram cadastrados por R$ 189,90, seguindo o padrão de preço das calças já existentes.
- Os quatro vestidos que estavam sem valor receberam preços no mesmo formato do catálogo: R$ 219,90, R$ 229,90 e R$ 259,90 (dois modelos).
- Os valores adicionados são sugestões demonstrativas e devem ser confirmados pela loja antes da publicação.


## Atualização — ícones personalizados e revisão do catálogo
- O ícone da categoria **Blusas** foi substituído pela imagem enviada.
- O ícone da categoria **Bolsas** utiliza a imagem de sacola enviada.
- A imagem de pedidos realizados foi aplicada ao acesso **Meus pedidos** na conta e ao cabeçalho da página de pedidos.
- Os quatro vestidos que tinham a expressão “Preço sob consulta” na descrição, apesar de já possuírem preço cadastrado, tiveram essa informação contraditória removida.
- A revisão dos produtos confirmou que os itens cadastrados já possuem preço e descrição. Os preços existentes foram preservados.
