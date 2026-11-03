import {readFile, writeFile, mkdir, mkdtemp, rm, access, copyFile} from 'node:fs/promises';
import {dirname, resolve, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scenes = JSON.parse(await readFile(join(root, 'src/scenes.json'), 'utf8'));
if (scenes.reduce((n, s) => n + s.seconds, 0) !== 30) throw new Error('As cenas precisam somar 30 segundos.');
const python = process.env.TTS_PYTHON ?? join(root, '.cache/tts/venv/bin/python');
try { await access(python); } catch { throw new Error('Execute npm run setup:voice para instalar a voz neural local.'); }
const audioDir = join(root, 'public/audio');
await mkdir(audioDir, {recursive: true});
await mkdir(join(root, 'docs'), {recursive: true});
const temp = await mkdtemp(join(tmpdir(), 'gestacao-voz-'));
const stamp = (seconds) => new Date(Math.round(seconds * 1000)).toISOString().slice(11, 23).replace('.', ',');
let timeline = 0;
const subtitles = [];
const script = ['# Roteiro · 30 segundos', '', 'Narração em português brasileiro. Voz neural feminina local: Kokoro pf_dora (Dora).', ''];
try {
  execFileSync(python, [join(root, 'scripts/neural-voice.py'), temp], {stdio: 'inherit'});
  for (const [i, scene] of scenes.entries()) {
    const raw = join(temp, `scene-${i}.wav`);
    const duration = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', raw], {encoding: 'utf8'}).trim());
    const target = scene.seconds - 0.3;
    // Keep natural pacing when the sentence is shorter than the slot.
    const speed = Math.max(1, duration / target);
    if (speed > 1.65) throw new Error(`Cena ${i+1}: fala muito rápida; ajuste o roteiro ou a duração.`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', raw, '-af', `atempo=${speed},loudnorm=I=-18:TP=-1.5:LRA=11,aresample=48000,asetpts=N/SR/TB,apad,atrim=end_sample=${scene.seconds*48000},asetpts=N/SR/TB,afade=t=in:d=0.015,afade=t=out:st=${scene.seconds-0.15}:d=0.15`, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', join(temp, `final-${i+1}.wav`)]);
    subtitles.push(`${i+1}\n${stamp(timeline)} --> ${stamp(timeline+scene.seconds)}\n${scene.narration}\n`);
    script.push(`## ${stamp(timeline)}–${stamp(timeline+scene.seconds)} · ${scene.title}`, '', scene.narration, '');
    console.log(`Cena ${i+1}: ${scene.seconds}s, ajuste de voz ${speed.toFixed(2)}×`);
    timeline += scene.seconds;
  }
  // Replace the published tracks only after every scene has been generated.
  for (const [i] of scenes.entries()) await copyFile(join(temp, `final-${i+1}.wav`), join(audioDir, `scene-${i+1}.wav`));
  await writeFile(join(root, 'public/legendas.srt'), subtitles.join('\n'));
  await writeFile(join(root, 'docs/roteiro.md'), script.join('\n'));
} finally {
  await rm(temp, {recursive: true, force: true});
}
