# Exames na gestação · 37 semanas

Projeto Remotion em **1080 × 1920 (9:16), 30 fps, 30 segundos**, com linguagem visual médica, legendas e narração neural feminina local em português brasileiro, usando **Kokoro · Dora (`pf_dora`)**. Não contém imagens do laudo, identificação da paciente nem dados cadastrais. Não há envio do conteúdo clínico a um serviço de voz.

## Vídeo pronto

[Assistir ou baixar o MP4 de 30 segundos](media/exames-37-semanas.mp4) · [Ver capa](media/capa.png) · [Ler roteiro](docs/roteiro.md)

O vídeo tem narração sintética e conteúdo educativo. Recomenda-se revisão obstétrica antes de divulgação.

## Usar no Codex

Use o checkout existente `/workspace/videos`; cada tarefa já tem ambiente isolado, sem necessidade de criar worktree. Requisitos: Node.js 22 ou 24, npm, Python 3.12 com venv, FFmpeg/ffprobe e Chromium. Não são necessárias chaves de API.

```bash
cd /workspace/videos
npm ci
npm run setup:voice
npm run audio
npm run typecheck
npm run render
npm run verify
```

O vídeo fica em `out/exames-37-semanas.mp4`. Para abrir a edição: `npm run dev -- --host=0.0.0.0`. Para exportar a capa: `npm run still`. Em outra máquina, adapte `--browser-executable` nos comandos ao Chromium instalado ou remova essa opção para usar o navegador do Remotion.

## Editar

- `src/scenes.json`: textos visuais, roteiro e duração de cada cena. A soma precisa ser 30 segundos.
- `src/video.tsx`: cores, tipografia, animações e legendas.
- `scripts/narration.mjs` e `scripts/neural-voice.py`: geram WAVs e legendas SRT a partir do mesmo roteiro, ajustando cada fala à sua cena.
- `public/audio/`: áudio sintético já gerado; pode ser substituído por gravação profissional em pt-BR, respeitando a duração de cada cena e os nomes dos arquivos.

A voz neural **Dora** é feminina, brasileira e gerada localmente. `npm run setup:voice` baixa aproximadamente 334 MiB do modelo pelo GitHub e instala o runtime Python em `.cache/tts/venv`. O modelo e o ambiente Python ficam fora do Git. Não é necessário repetir a preparação quando o cache já está disponível; os WAVs prontos também estão versionados. A licença do modelo é Apache-2.0; veja `docs/voz.md`.

Para substituir apenas o áudio de um MP4 já renderizado: `npm run audio && npm run remux:audio && npm run verify`. Isso preserva os frames existentes. Após mudanças visuais ou no roteiro exibido, faça uma renderização completa com `npm run render`.

## Cuidado clínico e privacidade

Veja `docs/notas-clinicas.md`. O vídeo resume os achados selecionados, sem diagnosticar infecção, prescrever ferro ou assegurar ausência de complicações. Os sintomas e a avaliação obstétrica orientam a conduta. O dado de 37 semanas foi fornecido pelo solicitante; não é inferido do exame.

Não adicione o PDF, a transcrição integral, capturas de tela, nomes, documentos, datas, localidade, códigos, assinaturas ou metadados identificáveis ao projeto ou ao vídeo. Mesmo sem identificadores diretos, o conteúdo de saúde é sensível: revise antes de compartilhar. A saída não contém os valores laboratoriais individuais.

## Validação

`typecheck` verifica o código. `render` executa a composição real, incluindo áudio. `verify` verifica os 900 frames, orientação vertical, duração de 30 segundos, presença de áudio, duração dos WAVs e consistência dos textos. Não substitui revisão clínica nem escuta humana.

O projeto destina-se à renderização local com Remotion. Confira a licença comercial do Remotion em https://www.remotion.dev/license antes de uso comercial, conforme seu caso.
