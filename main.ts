import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const line = "I did not lose; I produced a thoroughly documented case study on losing, which in my field counts as a win.";
const characterCount = Array.from(line).length;
const baseDirectory = fileURLToPath(new URL('.', import.meta.url));
const outputDirectory = resolve(baseDirectory, process.env.MAKEFUN_OUTPUT_DIR || './output');

await mkdir(outputDirectory, { recursive: true });
await writeFile(resolve(outputDirectory, 'entry.txt'), line, 'utf8');
const writtenBytes = await readFile(resolve(outputDirectory, 'entry.txt'));
const writtenLine = writtenBytes.toString('utf8');
const writtenCharacterCount = Array.from(writtenLine).length;
console.log(line);
console.log(`Character count: ${characterCount}`);
console.log(`SHA-256: ${createHash('sha256').update(writtenBytes).digest('hex')}`);
if (writtenLine !== line || writtenCharacterCount < 1 || writtenCharacterCount > 200) {
  process.exitCode = 1;
}
