// Rebuild prompts-images.txt from the workshop data and the prompt builder in importer-images.html.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(__dirname, 'importer-images.html'), 'utf8');
const source = fs.readFileSync(path.join(root, 'creations.js'), 'utf8');
const marker = 'window.FABRIQUE_CONTENU = ';
const at = source.indexOf(marker);
if (at < 0) throw new Error('Données introuvables dans creations.js');
const data = JSON.parse(source.slice(at + marker.length).trim().replace(/;\s*$/, ''));
const start = html.indexOf('  const STYLE=');
const end = html.indexOf('// PROMPTS-END', start);
if (start < 0 || end < 0) throw new Error('Générateur de prompts introuvable');
const texts = JSON.parse(fs.readFileSync(path.join(__dirname, 'prompts-creations.json'), 'utf8'));
const build = new Function('data', 'texts', 'date', `${html.slice(start, end)}\nreturn buildPrompts(withPrompts(data, texts), date);`);
const prompts = build(data, texts, new Date().toLocaleDateString('fr-FR'));
fs.writeFileSync(path.join(__dirname, 'prompts-images.txt'), prompts, 'utf8');
