# Voz neural feminina · Dora

Motor local: Kokoro v1.0, executado com Sherpa-ONNX em CPU. Voz `pf_dora`, ID 42 na tabela oficial, português brasileiro (`pt-br`). Não há clonagem da voz de uma pessoa indicada pelo usuário nem envio do roteiro a um serviço de síntese.

O pacote é baixado de:
https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2

SHA-256 fixado a partir do arquivo baixado por HTTPS na preparação desta versão:
`60703707bc05ccd48d60e1eb723f38b07d6e474795a0b6a588d7220400e0f7a4`

Mapeamento oficial de vozes:
https://github.com/k2-fsa/sherpa-onnx/blob/master/scripts/kokoro/v1.0/generate_voices_bin.py

O modelo Kokoro é distribuído sob Apache-2.0; o arquivo LICENSE está no pacote baixado. Sherpa-ONNX também utiliza Apache-2.0. Os dados de fonetização eSpeak-NG têm seus próprios termos de licença; consulte os avisos do pacote ao redistribuir o runtime. Este repositório não inclui o modelo nem o runtime, apenas os áudios gerados e os scripts para prepará-los.

Os WAVs são mono, PCM de 16 bits a 48 kHz. Cada fala recebe normalização de volume com alvo de −18 LUFS e pico de −1,5 dBTP antes de ser ajustada à duração da cena. Falas curtas mantêm a velocidade original e ganham pausa no final. Não se deve interpretar a presença de áudio ou a checagem técnica como revisão clínica ou escuta humana.
