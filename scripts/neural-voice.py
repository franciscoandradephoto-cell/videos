"""Local neural speech: Kokoro pf_dora (female, Brazilian Portuguese)."""
import json
import sys
from pathlib import Path

import sherpa_onnx
import soundfile as sf

root = Path(__file__).resolve().parent.parent
model = root / '.cache/tts/kokoro-multi-lang-v1_0'
output = Path(sys.argv[1])
config = sherpa_onnx.OfflineTtsConfig(
    model=sherpa_onnx.OfflineTtsModelConfig(
        kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
            model=str(model / 'model.onnx'),
            voices=str(model / 'voices.bin'),
            tokens=str(model / 'tokens.txt'),
            data_dir=str(model / 'espeak-ng-data'),
            lang='pt-br',
        ),
        num_threads=2,
        provider='cpu',
    ),
    max_num_sentences=1,
)
if not config.validate():
    raise RuntimeError('Modelo ausente ou inválido. Execute npm run setup:voice.')
tts = sherpa_onnx.OfflineTts(config)
scenes = json.loads((root / 'src/scenes.json').read_text())
for i, scene in enumerate(scenes):
    # pf_dora = 42 in the official Kokoro v1.0 speaker table.
    audio = tts.generate(scene['narration'], sid=42, speed=1.0)
    if len(audio.samples) == 0:
        raise RuntimeError(f'Cena {i + 1}: síntese sem áudio.')
    sf.write(output / f'scene-{i}.wav', audio.samples, audio.sample_rate, subtype='PCM_16')
    print(f'Voz neural feminina: cena {i + 1}/{len(scenes)}', flush=True)
