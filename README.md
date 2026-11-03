# Exames na gestação · 37 semanas

Projeto Remotion em **1080 × 1920 (9:16), 30 fps, 30 segundos**, com linguagem visual médica, legendas e narração sintética local em português brasileiro. Não contém imagens do laudo, identificação da paciente nem dados cadastrais. Não há envio do conteúdo clínico a um serviço de voz.

## Vídeo pronto

[Assistir ou baixar o MP4 de 30 segundos](media/exames-37-semanas.mp4) · [Ver capa](media/capa.png) · [Ler roteiro](docs/roteiro.md)

O vídeo tem narração sintética e conteúdo educativo. Recomenda-se revisão obstétrica antes de divulgação.

## Usar no Codex

Use o checkout existente `/workspace/videos`; cada tarefa já tem ambiente isolado, sem necessidade de criar worktree. Requisitos: Node.js 22 ou 24, npm, FFmpeg/ffprobe e Chromium. Não são necessárias chaves de API.

```bash
cd /workspace/videos
npm ci
npm run audio
npm run typecheck
npm run render
npm run verify
```

O vídeo fica em `out/exames-37-semanas.mp4`. Para abrir a edição: `npm run dev -- --host=0.0.0.0`. Para exportar a capa: `npm run still`. Em outra máquina, adapte `--browser-executable` nos comandos ao Chromium instalado ou remova essa opção para usar o navegador do Remotion.

## Editar

- `src/scenes.json`: textos visuais, roteiro e duração de cada cena. A soma precisa ser 30 segundos.
- `src/video.tsx`: cores, tipografia, animações e legendas.
- `scripts/narration.mjs`: gera WAVs e legendas SRT a partir do mesmo roteiro, ajustando cada fala à sua cena.
- `public/audio/`: áudio sintético já gerado; pode ser substituído por gravação profissional em pt-BR, respeitando a duração de cada cena e os nomes dos arquivos.

A voz eSpeak é funcional, com timbre robótico. Para uma apresentação mais natural, grave o roteiro de `docs/roteiro.md` e substitua os WAVs. Não acelere excessivamente uma gravação humana para encaixá-la: encurte o texto ou ajuste a distribuição dos 30 segundos.

## Cuidado clínico e privacidade

Veja `docs/notas-clinicas.md`. O vídeo resume os achados selecionados, sem diagnosticar infecção, prescrever ferro ou assegurar ausência de complicações. Os sintomas e a avaliação obstétrica orientam a conduta. O dado de 37 semanas foi fornecido pelo solicitante; não é inferido do exame.

Não adicione o PDF, a transcrição integral, capturas de tela, nomes, documentos, datas, localidade, códigos, assinaturas ou metadados identificáveis ao projeto ou ao vídeo. Mesmo sem identificadores diretos, o conteúdo de saúde é sensível: revise antes de compartilhar. A saída não contém os valores laboratoriais individuais.

## Validação

`typecheck` verifica o código. `render` executa a composição real, incluindo áudio. `verify` verifica os 900 frames, orientação vertical, duração de 30 segundos, presença de áudio, duração dos WAVs e consistência dos textos. Não substitui revisão clínica nem escuta humana.

O projeto destina-se à renderização local com Remotion. Confira a licença comercial do Remotion em https://www.remotion.dev/license antes de uso comercial, conforme seu caso.
