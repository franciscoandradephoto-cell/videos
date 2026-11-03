import {readFile, writeFile, mkdir, mkdtemp, rm} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {dirname, resolve, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scenes = JSON.parse(await readFile(join(root, 'src/scenes.json'), 'utf8'));
if (scenes.reduce((n, s) => n + s.seconds, 0) !== 30) throw new Error('As cenas precisam somar 30 segundos.');
// The Emscripten package uses require internally even in its ESM build.
globalThis.require = createRequire(import.meta.url);
const {default: ESpeakNG} = await import('espeak-ng');
const modulePath = globalThis.require.resolve('espeak-ng');
const wasmBinary = await readFile(join(dirname(modulePath), 'espeak-ng.wasm'));
const audioDir = join(root, 'public/audio');
await mkdir(audioDir, {recursive: true});
await mkdir(join(root, 'docs'), {recursive: true});
const temp = await mkdtemp(join(tmpdir(), 'gestacao-voz-'));
const stamp = (seconds) => new Date(Math.round(seconds * 1000)).toISOString().slice(11, 23).replace('.', ',');
let timeline = 0;
const subtitles = [];
const script = ['# Roteiro · 30 segundos', '', 'Narração em português brasileiro. Voz sintética local (eSpeak-NG, pt-br).', ''];
try {
  for (const [i, scene] of scenes.entries()) {
    const engine = await ESpeakNG({wasmBinary, arguments: ['-v', 'pt-br', '-s', '165', '-p', '45', '-a', '150', '-w', '/voice.wav', scene.narration], print: () => {}, printErr: (text) => {if (text.trim()) console.error(text);}});
    const raw = join(temp, `scene-${i}.wav`);
    await writeFile(raw, engine.FS.readFile('/voice.wav'));
    const duration = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', raw], {encoding: 'utf8'}).trim());
    const target = scene.seconds - 0.3;
    const speed = duration / target;
    if (speed < 0.5 || speed > 2) throw new Error(`Cena ${i+1}: fala incompatível com a duração; ajuste o roteiro.`);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', raw, '-af', `atempo=${speed},apad,atrim=duration=${scene.seconds},afade=t=in:d=0.015,afade=t=out:st=${scene.seconds-0.15}:d=0.15`, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', join(audioDir, `scene-${i+1}.wav`)]);
    subtitles.push(`${i+1}\n${stamp(timeline)} --> ${stamp(timeline+scene.seconds)}\n${scene.narration}\n`);
    script.push(`## ${stamp(timeline)}–${stamp(timeline+scene.seconds)} · ${scene.title}`, '', scene.narration, '');
    console.log(`Cena ${i+1}: ${scene.seconds}s, ajuste de voz ${speed.toFixed(2)}×`);
    timeline += scene.seconds;
  }
  await writeFile(join(root, 'public/legendas.srt'), subtitles.join('\n'));
  await writeFile(join(root, 'docs/roteiro.md'), script.join('\n'));
} finally {
  await rm(temp, {recursive: true, force: true});
}
