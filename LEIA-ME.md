# RicardoOS — portfólio do Ricardo Barbosa

## Publicar de graça (GitHub Pages)
1. Crie uma conta em github.com.
2. Clique em **New repository**. Nome: `SEU-USUARIO.github.io` (troque pelo seu usuário). Marque **Public** e crie.
3. Na página do repositório, clique em **uploading an existing file** e arraste TODO o conteúdo desta pasta (index.html e as pastas). Clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Source*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** e salve.
5. Em 1 ou 2 minutos o site estará em `https://SEU-USUARIO.github.io`.

Para atualizar depois: abra o arquivo no GitHub, clique no lápis (✎), edite e salve. O site atualiza sozinho.

## Onde editar
- `conteudo/conteudo.json` → contatos, experiências, formação, habilidades, gostos, link do GitHub, currículo e formulário.
- `conteudo/bio.pt.md` e `bio.en.md` → sua bio.
- `projetos/nuv-dindins/pt.md` e `en.md` → texto do projeto. Fotos vão em `projetos/nuv-dindins/imagens/` e os nomes entram nos campos `capa:` e `galeria:`.
- Projeto novo: copie a pasta `nuv-dindins`, renomeie e adicione o nome em `projetos/projetos.json`.

Dica: o site precisa ser aberto por um endereço (GitHub Pages, Netlify). Abrindo o index.html direto do computador, o conteúdo não carrega.

## Atualizar o currículo
1. No GitHub, abra a pasta `curriculo`.
2. Clique em **Add file → Upload files** e envie o novo PDF **com o nome `curriculo.pdf`** (o mesmo nome). Ele substitui o antigo.
3. Clique em **Commit changes**. Em 1 ou 2 minutos o botão "Currículo.pdf" do site já baixa a versão nova.

Se quiser outro nome de arquivo, troque o campo `"curriculo"` em `conteudo/conteudo.json`.

## Formulário de contato
As mensagens chegam no seu e-mail pelo Formspree. O endereço do formulário fica em `conteudo/conteudo.json`, no campo `"formspree"`. Na primeira mensagem, o Formspree pede para você confirmar o e-mail.
