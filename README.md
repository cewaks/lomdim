# לומדים בכיף

App (PWA) de aprendizado para crianças, em hebraico. Separado do כוכבי היום (que é para as tarefas do dia a dia).

## Parashat Hashavua
- **Parashá da semana automática** (calendário de Israel, até 2035, gerado com `@hebcal/core` em `data/schedule.js`). Mostra a parashá do próximo Shabat; em semanas com parashá dupla, mostra as duas.
- Para cada uma das 54 parashiot:
  - 📖 resumo curto (leitura em voz alta desligada por enquanto: `SPEAK` em `index.html`)
  - ❓ **חידון**: 5 a 7 perguntas, 3 opções. Acertar 60% dá ⭐
  - 💬 **מי אמר?**: quem disse a frase (nas parashiot onde faz sentido)
  - 🔢 **מה קרה קודם?**: tocar nos acontecimentos na ordem certa
  - 🔍 **תפזורת**: caça-palavras (horizontal da direita p/ esquerda, vertical e diagonal). Arrasta o dedo ou toca na 1ª e na última letra
  - 🕯️ **שאלות לשולחן השבת**: 3 perguntas para conversar em família
- 📒 **Álbum**: 2 jogos com ⭐ = figurinha da parashá; todos os jogos = figurinha ✨ brilhante.
- Perfis por criança (nome, menino/menina para o texto das instruções, avatar). Começa com חיים e מעין.
- O progresso fica salvo no próprio aparelho (localStorage).

## Estrutura
- `index.html`: o app inteiro (telas, jogos, estilos).
- `data/1-bereshit.js` … `data/5-devarim.js`: conteúdo de cada parashá. Para corrigir ou acrescentar uma pergunta, basta editar o arquivo do livro.
- `data/schedule.js`: datas das parashiot.
- `sw.js`: funciona sem internet. **Subir o número de `CACHE` a cada mudança.**

## Próximos passos
- Matemática (3ª a 5ª série, currículo de Israel) no mesmo app.
- Sincronizar o progresso entre aparelhos (opcional).
