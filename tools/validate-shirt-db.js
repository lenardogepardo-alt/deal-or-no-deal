const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '..', 'data', 'shirts.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const errors = [];
const shirts = data.shirts;
const allowedLicenses = new Set(['CC0','Public Domain','CC BY 2.0','CC BY 3.0','CC BY 4.0','CC BY-SA 2.0','CC BY-SA 3.0','CC BY-SA 4.0']);
const norm = value => String(value || '').normalize('NFKC').toLocaleLowerCase('de').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
if (data.version !== 2) errors.push('version muss 2 sein.');
if (data.requiredCount !== 300) errors.push('requiredCount muss 300 sein.');
if (!Array.isArray(shirts) || shirts.length !== 300) errors.push(`Es werden genau 300 Trikots benötigt; gefunden: ${shirts?.length ?? 'kein Array'}.`);
const ids = new Set();
for (const [i, s] of (Array.isArray(shirts) ? shirts : []).entries()) {
  const label = `Trikot ${i + 1}`;
  for (const key of ['id','team','season','type','image','imageCredit']) if (typeof s[key] !== 'string' || !s[key].trim()) errors.push(`${label}: ${key} fehlt.`);
  if (s.id && ids.has(s.id)) errors.push(`${label}: ID ${s.id} ist doppelt.`);
  if (s.id) ids.add(s.id);
  if (typeof s.imageSource !== 'string' || !/^https:\/\//i.test(s.imageSource)) errors.push(`${label}: imageSource muss eine HTTPS-Quellseite sein.`);
  if (!allowedLicenses.has(s.imageLicense)) errors.push(`${label}: imageLicense fehlt oder ist nicht freigegeben.`);
  if (typeof s.imageLicenseUrl !== 'string' || !/^https:\/\//i.test(s.imageLicenseUrl)) errors.push(`${label}: imageLicenseUrl muss eine HTTPS-Lizenzseite sein.`);
  if (!Array.isArray(s.players) || s.players.length < 1) errors.push(`${label}: mindestens ein gültiger Spielername fehlt.`);
  else {
    const names = new Set();
    for (const name of s.players) {
      if (typeof name !== 'string' || !name.trim()) errors.push(`${label}: leerer/ungültiger Spielername.`);
      else { const n = norm(name); if (names.has(n)) errors.push(`${label}: Spielername ${name} ist doppelt.`); names.add(n); }
    }
  }
}
if (errors.length) {
  console.error(`Trikot-Datenbank NICHT freigegeben (${errors.length} Fehler):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else console.log('Trikot-Datenbank gültig: 300 eindeutige Trikots mit HTTPS-Quelle, Bildnachweis, freigegebener Lizenz und Spielerliste.');
