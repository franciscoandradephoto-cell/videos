# Orientações para tarefas futuras

Use o checkout existente. O ambiente de cada tarefa já é isolado; não crie worktree salvo solicitação explícita.

## Fluxo

Node.js 22/24, npm, FFmpeg/ffprobe e Chromium. Rode `npm ci` quando necessário. O áudio já está em `public/audio`; após editar o roteiro, rode `npm run audio`. Valide com `npm run typecheck`, `npm run render` e `npm run verify`. A composição `ExamesGestacao` tem 1080×1920, 30 fps e 900 frames.

Para edição interativa, rode `npm run dev -- --host=0.0.0.0`; para renderização não é necessário manter o Studio aberto. Os comandos usam `/usr/bin/chromium` deste ambiente.

## Conteúdo

Leia `docs/notas-clinicas.md` antes de mudar a explicação. Não invente resultados, diagnósticos ou autorização para procedimentos. A duração das cenas em `src/scenes.json` deve somar 30 segundos. O roteiro e as legendas são derivados desse arquivo por `npm run audio`.

Não inclua o laudo original, sua transcrição integral, identificação, datas, códigos ou imagens de documentos no repositório, nos logs ou no vídeo. Os textos atuais contêm apenas uma síntese educativa sem valores individuais. Não envie material clínico a serviços externos para gerar voz. A voz local é sintética, não uma gravação de profissional de saúde.

Não afirme revisão por médico ou escuta humana sem que tenham ocorrido. Registre limitações concretas e peça revisão obstétrica antes de divulgação.
