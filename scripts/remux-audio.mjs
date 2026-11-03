import {execFileSync} from 'node:child_process';
import {readFile, rename, rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname, join, resolve} from 'node:path';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scenes = JSON.parse(await readFile(join(root, 'src/scenes.json'), 'utf8'));
const video = join(root, 'out/exames-37-semanas.mp4');
const temp = join(root, 'out/exames-37-semanas-voz.mp4');
const inputs = scenes.flatMap((_, i) => ['-i', join(root, `public/audio/scene-${i+1}.wav`)]);
const filter = scenes.map((_, i) => `[${i+1}:a:0]`).join('') + `concat=n=${scenes.length}:v=0:a=1[a]`;
try {
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', video, ...inputs, '-filter_complex', filter, '-map', '0:v:0', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', '30', '-movflags', '+faststart', temp], {stdio: 'inherit'});
  await rename(temp, video);
} finally { await rm(temp, {force: true}); }
console.log('Narração atualizada; imagens do vídeo preservadas.');
