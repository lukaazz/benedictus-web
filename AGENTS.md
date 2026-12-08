# Benedictus

## Conteúdo do site

Todo o conteúdo do universo é escrito pelo autor. Use somente os títulos e textos do [Notion](https://app.notion.com/p/Benedictus-eb02f99ea25b4ed697e3968b0f4fc6c3), palavra por palavra, e mantenha a ordem e a hierarquia originais. Preserve grafia, maiúsculas, pontuação, voz e formatação sem corrigir, traduzir, resumir, completar ou acrescentar texto. Relate ao autor eventuais erros ou contradições. Use o MCP do Notion somente para leitura.

Os rótulos da interface atual são **Menu**, **Voltar** e **Rascunho**. Mantenha a interface restrita ao indispensável. Use somente a arte fornecida em `data/` e preserve essa pasta.

## Quando o autor pedir “sincronize o Notion”

1. Releia a página principal e todas as subpáginas pelo MCP. Compare pelo `notionId` em `src/content/encyclopedia/`. Atualize somente o que mudou e mantenha a ordem de cada grupo.
2. Crie um Markdown por página nova. Se houver imagem em `data/` que corresponda ao Notion, associe-a à página. Se faltar uma imagem que aparece no Notion, avise o autor. Para páginas sem imagem fornecida, use o fundo temático e atualize `ARTES_SUGERIDAS.md` com o tema baseado no texto, estilo, local de busca e termos em inglês.
3. Marque com `draft: true` páginas vazias, com somente títulos ou indicadas como incompletas no Notion. Em caso de dúvida, pergunte ao autor. Mantenha os rascunhos publicados e no menu. Pergunte antes de retirar a marca.
4. Pergunte antes de apagar qualquer conteúdo local removido da fonte.
5. Rode `npm run build`. Liste mudanças, imagens faltantes, dúvidas e o resultado do build. Peça confirmação antes de fazer push. Mantenha a visibilidade do repositório definida pelo autor.
