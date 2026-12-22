# Totem Nuv Dindins

Cardápio interativo da Nuv Dindins para o tablet da barraca (Galaxy Tab S6): a Nuv do cardápio digital, que prova cada sabor e derruba o desconto do dia, o "Escolhe pra mim", o jogo, o cartaz pra chamar de longe, o Pix no valor exato e temas por época.

## Arquivos
- `index.html`: o totem (fontes, logo e gerador de QR embutidos).
- `nuv.js`: o desenho e os movimentos da Nuv, a mesma cópia do repositório `nuv-cardapio`. Ao trocar, suba o `?v=` no `index.html` e no `sw.js`.
- `fotos/`: uma foto por sabor. Foto nova entra também na lista do `sw.js`, pra abrir sem internet.
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`: fazem o site instalar como app e abrir sem internet.

## Instalar no tablet
Abra o link no Chrome e use o menu ⋮ › "Instalar app" (ou "Adicionar à tela inicial"). Depois disso ele abre em tela cheia e funciona offline. Quando houver internet, ele busca a versão nova sozinho. Ao publicar mudança, suba o número do `CACHE` no `sw.js`.

## Painel da equipe
No cardápio, segure o logo redondo por 2 segundos: sabores, preços, esgotados, promoção, regra de desconto do kit, tema e botão de instalar.

## Pix
A chave e o nome do recebedor ficam na constante `PIX` dentro do `index.html`. O QR com valor segue o padrão BR Code do Banco Central.

## Aparelho dividido
O pedido fica só na memória e some ao voltar pra tela inicial, sozinho depois de um tempo parado (com aviso de 15 s). Nome, endereço e último pedido nunca são guardados.

## Voos da Nuv
Na tela inicial ela alterna uma cena no lugar e um voo (`VOOS` no `index.html`): volta na tela com looping, batida no vidro, busca de um sabor na vitrine, faixa com a promoção e esconde-esconde. Tocar nela no ar vale; botão embaixo dela continua funcionando. Com "remover animações" ligado no tablet, ela não voa.
