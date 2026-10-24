# 🎨 Design System - Flora Urbana

Neste projeto, utilizamos um framework UI como base e aplicamos customizações para refletir a identidade visual da **Flora Urbana**, priorizando uma experiência de compra agradável, natural, moderna e intuitiva.

---

### 1. Framework Base

* **Framework escolhido:** Bootstrap v5.3.8.
* **Motivação:** O Bootstrap, além de ser o framework mais usado do mercado, também utiliza um sistema de responsividade focado em "Mobile First", além de possuir sua própria maneira de trabalhar com grids e ter componentes de design prontos, acelerando o tempo de produção.

---

### 2. Paleta de Cores (Customização)

A paleta de cores da Flora Urbana foi inspirada na natureza, principalmente em tons de verde, bege e branco. O objetivo é transmitir sensações de frescor, tranquilidade, cuidado e proximidade com as plantas.

* **Cor Primária (Verde profundo):** `#1A3826`.

  * **Uso:** Botões principais, links de destaque, elementos de navegação selecionados e ações relacionadas à compra.
  * **Objetivo:** Representar a natureza e reforçar a identidade da marca.

* **Cor Secundária (Verde folha):** `#45664E`.

  * **Uso:** Ícones, detalhes visuais, categorias, elementos secundários e estados de interação.
  * **Objetivo:** Complementar a cor primária e reforçar a temática natural.

* **Cor de Fundo (Menta muito clara):** `#F1FCF3`.

  * **Uso:** Fundo geral das páginas e áreas de conteúdo.
  * **Objetivo:** Criar uma aparência mais acolhedora e destacar os produtos sem utilizar um branco excessivamente frio.

* **Cor de Superfície (Branco):** `#FFFFFF`

  * **Uso:** Cards, formulários, menus, áreas de produtos e componentes que precisam de destaque sobre o fundo.
  * **Objetivo:** Garantir contraste e facilitar a leitura.

* **Cor de Texto Principal:** `#141E18`.

  * **Uso:** Títulos, descrições, informações dos produtos e textos de maior importância.
  * **Objetivo:** Proporcionar boa legibilidade sem utilizar o preto absoluto.

* **Cor de Texto Secundário:** `#626D64`.

  * **Uso:** Informações complementares, textos auxiliares, preços anteriores e descrições secundárias.

* **Cor de Destaque (Terracota):** `#C86D51`.

  * **Uso:** Ações secundárias, etiquetas e detalhes editoriais.

* **Cor de Sucesso:** `#388E3C`

  * **Uso:** Confirmações de compra, mensagens de sucesso, disponibilidade de produtos e operações concluídas.
  * **Exemplo:** "Produto adicionado ao carrinho."

* **Cor de Alerta:** `#E9B44C`

  * **Uso:** Avisos relacionados a estoque, informações importantes e situações que exigem atenção.
  * **Exemplo:** "Últimas unidades disponíveis."

* **Cor de Erro:** `#BA1A1A`

  * **Uso:** Erros de preenchimento, falhas de validação e mensagens de operação não concluída.
  * **Exemplo:** "Informe um endereço válido."

---

### 3. Tipografia

A tipografia deve transmitir modernidade e simplicidade, mantendo boa legibilidade em computadores, tablets e dispositivos móveis.

As fontes podem ser importadas via Google Fonts para manter uma identidade visual consistente.

* **Títulos (H1 a H6):** `Playfair Display, Georgia, serif`

  * **Peso:** 600 ou 700
  * **Uso:** Títulos de páginas, nomes de seções e chamadas de destaque.
  * **Objetivo:** Criar uma aparência moderna e amigável.

* **Textos Corridos:** `Plus Jakarta Sans, sans-serif`

  * **Peso:** 400
  * **Uso:** Descrições, textos informativos, menus e conteúdos gerais.

* **Botões e Elementos de Interface:** `Plus Jakarta Sans, sans-serif`

  * **Peso:** 600
  * **Uso:** Botões, filtros, opções de navegação e ações do usuário.

* **Preços:** `Playfair Display, Georgia, serif`

  * **Peso:** 600 ou 700
  * **Uso:** Exibição dos valores dos produtos e do total do carrinho.
  * **Objetivo:** Facilitar a identificação das informações financeiras durante a compra.

#### Layout e superfícies

* **Grid:** container Bootstrap alinhado a 12 colunas no desktop; catálogo em duas colunas no mobile.
* **Largura máxima:** `1280px`; gutter de `24px` em telas maiores e `20px` no mobile.
* **Espaçamento:** escala base de `8px`; seções com `72px` a `96px` no desktop e `32px` no mobile.
* **Raios:** `8px` nos controles, `16px` nos cartões e `24px` nas superfícies editoriais.
* **Elevação:** sombra verde difusa `0 4px 20px -2px rgba(26, 56, 38, 0.08)`.

---

### 4. Diretrizes de Uso de Componentes

As customizações dos componentes do Bootstrap devem seguir a identidade visual Botanical Living do projeto Stitch `17351454850456636910` e manter a experiência de compra simples e intuitiva.

#### Botões (`.btn`)

Os botões devem apresentar claramente a ação que será executada.

* **Ação principal:** utilizar a cor primária `#1A3826`.

  * Exemplos: "Adicionar ao carrinho", "Comprar agora", "Finalizar pedido".

* **Ação secundária:** utilizar `.btn-outline-primary` ou uma variação visual mais discreta.

  * Exemplos: "Continuar comprando", "Voltar".

* **Ações de confirmação:** utilizar a cor de sucesso quando necessário.

* **Ações destrutivas:** utilizar a cor de erro com moderação.

  * Exemplo: "Remover produto".

Os botões devem possuir tamanho suficiente para facilitar a interação em dispositivos móveis.

---

#### Cards (`.card`)

Os cards são utilizados como principal componente para apresentação dos produtos.

Cada card de produto deve apresentar, preferencialmente:

* Imagem do produto;
* Nome;
* Categoria;
* Preço;
* Indicador de disponibilidade;
* Botão "Adicionar ao carrinho" ou "Ver detalhes".

Os cards devem possuir:

* Fundo branco;
* Cantos levemente arredondados;
* Sombra discreta;
* Espaçamento interno adequado;
* Imagem com proporção consistente.

O objetivo é criar uma apresentação visual limpa, semelhante a lojas virtuais modernas.

---

#### Imagens de Produtos

As imagens possuem papel importante na experiência da Flora Urbana.

As imagens devem:

* Ter boa resolução;
* Utilizar proporções consistentes;
* Possuir bordas ou cantos arredondados quando apropriado;
* Ser apresentadas em destaque nos detalhes do produto;
* Possuir `alt` descritivo para acessibilidade.

Sempre que possível, deve-se evitar imagens visualmente muito diferentes entre os produtos para manter a consistência do catálogo.

---

#### Barra de Navegação (`.navbar`)

A barra de navegação deve ser simples e objetiva.

Deve conter, conforme a página:

* Logo/nome da Flora Urbana;
* Link para início;
* Link para produtos;
* Campo ou acesso à busca;
* Ícone/link do carrinho;
* Quantidade de produtos no carrinho, quando aplicável.

A navegação deve utilizar a cor primária ou uma tonalidade escura de verde, garantindo contraste adequado com os textos.

---

#### Formulários (`.form-control` e `.form-select`)

Os formulários devem possuir aparência limpa e organizada.

Devem ser utilizados para:

* Cadastro de cliente;
* Informações de contato;
* Endereço de entrega;
* Seleção da forma de pagamento;
* Seleção da forma de entrega.

Diretrizes:

* Labels sempre visíveis ou corretamente associadas aos campos;
* Campos com largura adequada;
* Mensagens de erro próximas ao campo correspondente;
* Indicação clara dos campos obrigatórios;
* Validação antes da finalização do pedido.

---

#### Filtros e Busca

A busca e os filtros devem facilitar a localização dos produtos.

Os filtros podem incluir:

* Categoria;
* Faixa de preço;
* Disponibilidade;
* Ordenação por preço ou nome.

Os controles devem ser simples e não ocupar espaço excessivo na interface.

---

#### Carrinho de Compras

O carrinho deve apresentar de maneira clara:

* Imagem do produto;
* Nome;
* Preço unitário;
* Quantidade;
* Subtotal;
* Opção para alterar quantidade;
* Opção para remover o item;
* Total da compra;
* Valor do frete;
* Total final.

O usuário deve conseguir identificar facilmente o valor total antes de prosseguir para o checkout.

---

#### Checkout

O checkout deve ser dividido em etapas ou seções visualmente organizadas:

1. Dados do cliente;
2. Endereço de entrega;
3. Forma de entrega;
4. Forma de pagamento;
5. Resumo do pedido;
6. Confirmação.

A interface deve evitar informações desnecessárias e destacar as informações essenciais para conclusão da compra.

---

#### Mensagens e Feedback

O sistema deve informar claramente o resultado das ações realizadas pelo usuário.

* **Sucesso:** verde (`#388E3C`)

  * "Produto adicionado ao carrinho."
  * "Pedido realizado com sucesso."

* **Alerta:** amarelo (`#F9A825`)

  * "Restam poucas unidades."

* **Erro:** vermelho (`#C62828`)

  * "Não foi possível adicionar o produto."
  * "Preencha os campos obrigatórios."

As mensagens devem ser objetivas e fáceis de compreender.

---
