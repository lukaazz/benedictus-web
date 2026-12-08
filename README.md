# Benedictus

Enciclopédia estática do universo de RPG Benedictus. O conteúdo em português vem do Notion e é mantido em Markdown. A pasta original de imagens é [data](data/).

## Desenvolvimento local

Use Node.js 22.12 ou superior. O GitHub Actions usa Node.js 24.

~~~sh
npm ci
npm run dev
~~~

Abra [localhost:4321/benedictus-web/](http://localhost:4321/benedictus-web/). Para verificar os tipos, gerar o site e testar a versão de produção localmente, rode:

~~~sh
npm run check
npm run build
npm run preview
~~~

O build gera a pasta `dist/`. O comando `preview` usa o mesmo prefixo `/benedictus-web/`, inclusive para links, CSS, JavaScript e imagens.

## Conteúdo e imagens

Cada arquivo em [src/content/encyclopedia](src/content/encyclopedia/) representa uma página. O arquivo `index.md` é a página inicial. O nome e a pasta dos demais arquivos definem o endereço e a página mãe. No início do arquivo, mantenha o título do Notion, o identificador `notionId`, a posição `order` entre páginas do mesmo nível e o estado `draft`.

Use `background` e `inlineImages` para registrar os caminhos das artes em relação a `data/`. Os links no Markdown começam na raiz lógica do site, por exemplo, `/antecedentes/mercadores/` e `/arte/Benedictus/Antecedentes/Nativos/NGora01.png`. O Astro adiciona o prefixo de publicação ao renderizar. Só as imagens referenciadas são copiadas para o build.

As regras para sincronizar estão em [AGENTS.md](AGENTS.md). As ideias de imagens pendentes estão em [ARTES_SUGERIDAS.md](ARTES_SUGERIDAS.md).

## Publicação

No repositório `lukaazz/benedictus-web`, abra **Settings → Pages → Build and deployment** e selecione **GitHub Actions** em **Source**. A opção depende das permissões no repositório e da disponibilidade do Pages no plano. [Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Depois de revisar as alterações e autorizar o envio, faça o commit e o push na branch `main`.

~~~sh
git status --short
git add -- .github .gitignore AGENTS.md ARTES_SUGERIDAS.md README.md astro.config.mjs package.json package-lock.json src tsconfig.json
git commit -m "Cria a enciclopédia Benedictus"
git push origin main
~~~

O workflow gera `dist/` e publica o resultado a cada push em `main`. Acompanhe em **Actions → Publicar no GitHub Pages**. O endereço configurado é [lukaazz.github.io/benedictus-web/](https://lukaazz.github.io/benedictus-web/).
