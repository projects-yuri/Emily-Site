import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const media = new URL('../media/', import.meta.url);
const destino = new URL('../dist/aulas/', import.meta.url);
const videos = JSON.parse(await readFile(new URL('manifest.json', media), 'utf8'));

for (const [nome, { parts, sha256 }] of Object.entries(videos)) {
  const partes = await Promise.all(parts.map(parte => readFile(new URL(parte, media))));
  const video = Buffer.concat(partes);
  if (createHash('sha256').update(video).digest('hex') !== sha256) {
    throw new Error(`Arquivo de vídeo incompleto: ${nome}`);
  }
  await writeFile(new URL(nome, destino), video);
}
