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
- O progresso é sincronizado entre aparelhos (ver abaixo); sem conexão, fica salvo no aparelho e sobe quando a internet volta.

## Matemática (חשבון)
- Por enquanto aparecem só os temas da **3ª série (כיתה ג׳)**: חיבור וחיסור, לוח הכפל, חילוק, ערך המקום, השעון (relógio), שברים פשוטים (frações simples), בעיות מילוליות.
- Cada tema tem 3 níveis com 10 exercícios gerados na hora. Acertar 8 ou mais dá ⭐, e as 3 estrelas de um tema dão uma 🏅.
- Teclado numérico na tela (ou o teclado do computador).
- 🏁 **מרוץ לוח הכפל**: 1 minuto, com recorde por criança. As contas da tabuada que a criança erra voltam com mais frequência.
- **Treino adaptativo**: todo exercício errado (em qualquer tema) volta mais tarde marcado com 🔁, e sai da lista quando a criança acerta.
- Os problemas com texto às vezes usam o nome da própria criança, no masculino ou no feminino.
- Os temas da 4ª e 5ª séries (frações, decimais, área etc.) já estão prontos em `math/topics.js`. Para mostrar, é só acrescentar a série em `SHOW_GRADES` no `index.html`.

## Painel dos pais (לוח הורים)
Na tela "מי משחק עכשיו?": estrelas, figurinhas, medalhas, recorde, atividade dos últimos 14 dias, cada tema de matemática com % de acerto recente e marcação "צריך חיזוק", contas da tabuada difíceis, erros recentes com a resposta certa e o progresso da parashá.

## Senhas
- Cada criança tem um código de 4 dígitos. Na primeira entrada ela mesma escolhe (digitando duas vezes); os pais podem ver/mudar em ✏️.
- O código é pedido toda vez que o app é aberto e ao trocar de criança.
- Código dos pais (4 dígitos): protege o לוח הורים e criar/editar/apagar perfis. Criado na primeira vez; muda em לוח הורים → 🔒.
- Os códigos são sincronizados entre aparelhos. Protegem contra os irmãos, não são segurança forte (ficam no Firebase da família).
- Esqueceu o código dos pais: apagar o campo `ppin` do documento `families/<família>/app/lomdim` no console do Firebase.

## Sincronização entre aparelhos
Usa o **mesmo Firebase e a mesma família do כוכבי היום** — não precisa criar nada nem mudar as regras do Firestore (grava em `families/<família>/app/lomdim` e `app/lomdim-<criança>`, caminho que as regras atuais já permitem).
- Se o lomdim estiver no mesmo site que o כוכבי היום (`cewaks.github.io/lomdim/`), todo aparelho que já tem o כוכבי היום conectado entra sozinho.
- Em outro aparelho: לוח הורים → colar o link de convite do כוכבי היום (אזור הורים → ⚙️ הגדרות), ou abrir o link "לחבר מכשיר נוסף" do próprio lomdim.
- Conquistas (estrelas, figurinhas, medalhas, recorde) nunca se perdem ao juntar dois aparelhos; estatísticas e erros ficam com a versão mais recente.

## Estrutura
- `index.html`: o app inteiro (telas, jogos, estilos).
- `data/1-bereshit.js` … `data/5-devarim.js`: conteúdo de cada parashá. Para corrigir ou acrescentar uma pergunta, basta editar o arquivo do livro.
- `data/schedule.js`: datas das parashiot.
- `math/topics.js`: geradores de exercícios de matemática.
- `sw.js`: funciona sem internet. **Subir o número de `CACHE` a cada mudança.**

## Próximos passos
