// Crée les PDF à imprimer (coloriages et modèles) depuis outils/coloriages/dessins.js — sans dépendance npm.
// Pour chaque atelier : assets/creations/<id>/coloriage.pdf (ou modele.pdf), A4 portrait, vectoriel,
// et un aperçu images-a-importer/modeles/<id>.png à joindre dans ChatGPT pour générer la planche d'images.
//
// Utilisation :  node outils/creer-coloriages.js            (tous)
//                node outils/creer-coloriages.js <id> …     (seulement ceux-là)
// Navigateur introuvable ?  NAVIGATEUR="C:\chemin\vers\msedge.exe" node outils/creer-coloriages.js
'use strict';
const {spawn}=require('node:child_process');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');
const dessins=require('./coloriages/dessins.js');

const racine=path.join(__dirname,'..');const DEBUG=9341;
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const navigateurs=[process.env.NAVIGATEUR,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe','C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe','C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/microsoft-edge','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'];

const html=(pages,titre)=>`<!doctype html><meta charset="utf-8"><title>${titre}</title><style>@page{size:A4;margin:0}html,body{margin:0;background:#fff}
svg{display:block;width:210mm;height:297mm;break-after:page}::-webkit-scrollbar{display:none}svg:last-child{break-after:auto}</style>${pages.join('')}`;

(async()=>{
  const ids=process.argv.slice(2).length?process.argv.slice(2):Object.keys(dessins);
  for(const id of ids)if(!dessins[id])throw new Error('dessin inconnu : '+id);
  const nav=navigateurs.find(c=>c&&fs.existsSync(c));
  if(!nav){console.error('Aucun navigateur Edge ou Chrome trouvé. Indique son chemin dans la variable NAVIGATEUR.');process.exit(2)}
  const profil=fs.mkdtempSync(path.join(os.tmpdir(),'fdj-pdf-'));
  const navigateur=spawn(nav,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${DEBUG}`,`--user-data-dir=${profil}`,'about:blank'],{stdio:'ignore'});
  const fin=code=>{try{navigateur.kill()}catch{}setTimeout(()=>{try{fs.rmSync(profil,{recursive:true,force:true})}catch{}process.exit(code)},800)};
  try{
    let cibles;for(let i=0;i<60&&!cibles;i++){await pause(250);try{cibles=await (await fetch(`http://127.0.0.1:${DEBUG}/json/list`)).json()}catch{}}
    if(!cibles)throw new Error('le navigateur ne répond pas');
    const ws=new WebSocket(cibles.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((ok,ko)=>{ws.onopen=ok;ws.onerror=ko});
    let n=0;const attente=new Map();
    ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&attente.has(m.id)){attente.get(m.id)(m);attente.delete(m.id)}};
    const cdp=(method,params={})=>new Promise((ok,ko)=>{const id=++n;attente.set(id,m=>m.error?ko(new Error(method+' : '+m.error.message)):ok(m.result));ws.send(JSON.stringify({id,method,params}))});
    await cdp('Page.enable');
    const apercus=path.join(racine,'images-a-importer','modeles');fs.mkdirSync(apercus,{recursive:true});
    for(const id of ids){
      const d=dessins[id];const pages=d.pages();
      const tmp=path.join(profil,id+'.html');fs.writeFileSync(tmp,html(pages,`La Fabrique du Jour — ${d.titre}`));
      await cdp('Page.navigate',{url:'file:///'+tmp.replace(/\\/g,'/')});await pause(700);
      const pdf=await cdp('Page.printToPDF',{preferCSSPageSize:true,printBackground:true,marginTop:0,marginBottom:0,marginLeft:0,marginRight:0});
      const dossier=path.join(racine,'assets','creations',id);fs.mkdirSync(dossier,{recursive:true});
      fs.writeFileSync(path.join(dossier,d.fichier),Buffer.from(pdf.data,'base64'));
      // Aperçu de chaque page (1240 × 1754 px, environ 150 ppp) : <id>.png, puis <id>-2.png…
      await cdp('Emulation.setDeviceMetricsOverride',{width:794,height:1123,deviceScaleFactor:1.5625,mobile:false});
      for(let i=0;i<pages.length;i++){
        const png=await cdp('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:i*1123,width:794,height:1123,scale:1}});
        fs.writeFileSync(path.join(apercus,id+(i?'-'+(i+1):'')+'.png'),Buffer.from(png.data,'base64'));
      }
      console.log(`✓ ${id} : ${d.fichier} (${pages.length} page${pages.length>1?'s':''}, ${Math.round(Buffer.from(pdf.data,'base64').length/1024)} Ko)`);
    }
    fin(0);
  }catch(e){console.error('✗',e.message);fin(1)}
})();
