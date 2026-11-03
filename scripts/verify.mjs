import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname, resolve, join} from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const probe = (file) => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-count_frames', '-show_streams', '-show_format', '-of', 'json', file], {encoding: 'utf8'}));
const scenes = JSON.parse(readFileSync(join(root, 'src/scenes.json'), 'utf8'));
assert.equal(scenes.reduce((n, s) => n+s.seconds, 0), 30);
for (const [i, scene] of scenes.entries()) {
  const p = probe(join(root, `public/audio/scene-${i+1}.wav`));
  assert.ok(Math.abs(Number(p.format.duration) - scene.seconds) < 0.01, `Duração da cena ${i+1}`);
}
const p = probe(join(root, 'out/exames-37-semanas.mp4'));
const video = p.streams.find((s) => s.codec_type === 'video');
const audio = p.streams.find((s) => s.codec_type === 'audio');
assert.ok(video && audio, 'Vídeo precisa conter imagem e áudio');
assert.equal(video.width, 1080);
assert.equal(video.height, 1920);
assert.equal(video.nb_read_frames, '900');
assert.equal(video.r_frame_rate, '30/1');
assert.ok(Math.abs(Number(p.format.duration) - 30) < 0.1);
assert.ok(Math.abs(Number(audio.duration) - 30) < 0.1);
// Prevent common direct identifiers and a document scan from entering the source content.
const text = JSON.stringify(scenes);
assert.ok(!/\b\d{3}\.?\d{3}\.?\d{3}[-.]?\d{2}\b|\b\d{2}\/\d{2}\/\d{4}\b|Paciente:|Assinatura digital:|CPF:/i.test(text));
console.log('OK: 1080×1920, 30 fps, 900 frames, 30 s, áudio e seis cenas consistentes.');
