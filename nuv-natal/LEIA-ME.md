# Nuv Dindins — Totem

Cardápio interativo da Nuv Dindins para o tablet da barraca (Galaxy Tab S6): a nuvenzinha animada, o mini-jogo, a chamada de longe, o kit com Pix no valor exato e temas por época.

## Arquivos
- `index.html` — o site inteiro (fontes, logo e gerador de QR embutidos).
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` — fazem o site instalar como app e abrir sem internet.

## Instalar no tablet
Abra o link no Chrome e use o menu ⋮ › "Instalar app" (ou "Adicionar à tela inicial"). Depois disso ele abre em tela cheia e funciona offline. Quando houver internet, ele busca a versão nova sozinho.

## Painel da equipe
No cardápio, segure o logo redondo por 2 segundos: sabores, preços, esgotados, promoção, regra de desconto do kit, tema e botão de instalar.

## Pix
A chave e o nome do recebedor ficam na constante `PIX` dentro do `index.html`. O QR com valor segue o padrão BR Code do Banco Central.
