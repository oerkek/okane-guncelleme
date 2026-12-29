// OkanE File Manager — güncelleme paketi oluşturur ve imzalar.
// Kullanım:
//   node tools/sign-update.mjs <www klasörü> <çıktı klasörü> <sürüm> <özel anahtar .pem> [notlar] [minNative]
// Çıktı:  manifest.json, manifest.sig, v<sürüm>/...dosyalar
import { createHash, createSign, createPrivateKey } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const [www, out, versionArg, keyPath, notes = '', minNative = '1'] = process.argv.slice(2);
if (!www || !out || !versionArg || !keyPath) {
  console.error('Kullanım: node sign-update.mjs <www> <çıktı> <sürüm> <özel-anahtar.pem> [notlar] [minNative]');
  process.exit(1);
}
const version = parseInt(versionArg, 10);
if (!(version > 1)) { console.error('Sürüm 1\'den büyük bir tam sayı olmalı'); process.exit(1); }

const walk = d => readdirSync(d).flatMap(n => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

const files = {};
if (existsSync(out)) rmSync(out, { recursive: true, force: true });
const vdir = join(out, 'v' + version);
for (const f of walk(www)) {
  const rel = relative(www, f).split('\\').join('/');
  if (rel === 'mock.js' || rel.startsWith('.')) continue;
  let data = readFileSync(f);
  // let the arayüz know its own version number
  if (rel.endsWith('.js')) data = Buffer.from(data.toString('utf8').split('@@UI_VERSION@@').join(String(version)), 'utf8');
  files[rel] = createHash('sha256').update(data).digest('hex');
  const dest = join(vdir, rel);
  mkdirSync(join(dest, '..'), { recursive: true });
  writeFileSync(dest, data);
}
if (!files['index.html']) { console.error('index.html bulunamadı'); process.exit(1); }

const manifest = { version, minNative: parseInt(minNative, 10) || 1, notes, date: new Date().toISOString(), files };
// optional: info about a newer APK
const apkInfo = join(www, '..', 'apk.json');
if (existsSync(apkInfo)) manifest.apk = JSON.parse(readFileSync(apkInfo, 'utf8'));

const body = Buffer.from(JSON.stringify(manifest, null, 2), 'utf8');
const key = createPrivateKey(readFileSync(keyPath));
const sig = createSign('sha256').update(body).sign(key).toString('base64');
writeFileSync(join(out, 'manifest.json'), body);
writeFileSync(join(out, 'manifest.sig'), sig + '\n');
writeFileSync(join(out, 'index.html'), '<meta charset="utf-8"><p>OkanE File Manager güncelleme sunucusu · arayüz v' + version + '</p>');
console.log(`Hazır: arayüz v${version}, ${Object.keys(files).length} dosya → ${out}`);
