// Crée les captures d'écran de la page de présentation — sans dépendance npm.
// Lance le serveur local et un navigateur sans fenêtre (Edge ou Chrome) avec un profil de démonstration
// (aucune donnée réelle), ouvre six écrans en français puis en anglais et les enregistre en WebP
// dans assets/presentation/<langue>-<n>-<écran>.webp (585 × 1266 px, comme un téléphone).
//
// Utilisation :  node outils/creer-captures.js
// Navigateur introuvable ?  NAVIGATEUR="C:\chemin\vers\msedge.exe" node outils/creer-captures.js
'use strict';
const {spawn}=require('node:child_process');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');

const racine=path.join(__dirname,'..');const sortie=path.join(racine,'assets','presentation');
const PORT=4191,DEBUG=9342,BASE=`http://localhost:${PORT}`;
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const navigateurs=[process.env.NAVIGATEUR,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe','C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe','C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/microsoft-edge','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'];

// Profil de démonstration : un prénom d'exemple et quelques créations dans le carnet (images des modèles).
const DEMO={profil:{name:'Camille',gender:'fille',age:11,icon:'🎨'},
  carnet:[['bracelet-bresilien','Bracelet brésilien'],['grue-origami','Grue en origami'],['galets-peints','Galets peints'],['lanterne-papier','Lanterne en papier découpé']]};
// Les six écrans, dans l'ordre de la page de présentation.
const ECRANS=[
  ['accueil',`go('home')`],
  ['fiche',`state.from='home';detail('attrape-soleil-vitrail')`],
  ['tutoriel',`state.from='home';detail('attrape-soleil-vitrail');await attendre(300);document.querySelector('[data-start]')?.click();await attendre(300);document.querySelector('[data-next]')?.click()`],
  ['explorer',`go('explore')`],
  ['collections',`go('collections')`],
  ['carnet',`go('creations')`]];

(async()=>{
  const nav=navigateurs.find(c=>c&&fs.existsSync(c));
  if(!nav){console.error('Aucun navigateur Edge ou Chrome trouvé. Indique son chemin dans la variable NAVIGATEUR.');process.exit(2)}
  fs.mkdirSync(sortie,{recursive:true});
  const serveur=spawn(process.execPath,[path.join(racine,'serve.js')],{env:{...process.env,PORT:String(PORT)},stdio:'ignore'});
  const profil=fs.mkdtempSync(path.join(os.tmpdir(),'fdj-captures-'));
  const navigateur=spawn(nav,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--hide-scrollbars',`--remote-debugging-port=${DEBUG}`,`--user-data-dir=${profil}`,'about:blank'],{stdio:'ignore'});
  // Edge relance parfois son propre processus : on lui demande de se fermer par CDP, puis on arrête le processus lancé.
  const fermer=async()=>{try{const v=await (await fetch(`http://127.0.0.1:${DEBUG}/json/version`)).json();await new Promise(ok=>{const w=new WebSocket(v.webSocketDebuggerUrl);w.onopen=()=>w.send(JSON.stringify({id:1,method:'Browser.close'}));w.onclose=w.onerror=ok;setTimeout(ok,1500)})}catch{}};
  const fin=async code=>{await fermer();try{navigateur.kill()}catch{}try{serveur.kill()}catch{}setTimeout(()=>{try{fs.rmSync(profil,{recursive:true,force:true})}catch{}process.exit(code)},800)};
  try{
    let cibles;for(let i=0;i<60&&!cibles;i++){await pause(250);try{cibles=await (await fetch(`http://127.0.0.1:${DEBUG}/json/list`)).json()}catch{}}
    if(!cibles)throw new Error('le navigateur ne répond pas');
    const ws=new WebSocket(cibles.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((ok,ko)=>{ws.onopen=ok;ws.onerror=ko});
    let n=0;const attente=new Map();
    ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&attente.has(m.id)){attente.get(m.id)(m);attente.delete(m.id)}};
    const cdp=(method,params={})=>new Promise((ok,ko)=>{const id=++n;attente.set(id,m=>m.error?ko(new Error(method+' : '+m.error.message)):ok(m.result));ws.send(JSON.stringify({id,method,params}))});
    const dansPage=async code=>{const r=await cdp('Runtime.evaluate',{expression:`(async()=>{${code}})()`,awaitPromise:true,returnByValue:true});
      if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
    await cdp('Page.enable');await cdp('Runtime.enable');
    await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1.5,mobile:true});
    // Pas de service worker : chaque capture montre les fichiers du projet tels qu'ils sont.
    await cdp('Network.enable');await cdp('Network.setBypassServiceWorker',{bypass:true});
    for(const langue of ['fr','en']){
      await cdp('Page.navigate',{url:BASE+'/'});await pause(800);
      await dansPage(`localStorage.clear();const s=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
        s('fdj-profile',${JSON.stringify(DEMO.profil)});s('fdj-language','${langue}');s('fdj-sensations',{sons:false,vibrations:false});
        const jour=new Intl.DateTimeFormat('${langue==='en'?'en-US':'fr-FR'}',{dateStyle:'long'});
        s('fdj-created',${JSON.stringify(DEMO.carnet)}.map(([id,title],i)=>({id,title,date:jour.format(new Date(Date.now()-(i+2)*864e5))})));
        s('fdj-completed',${DEMO.carnet.length});s('fdj-backup',{next:new Date(Date.now()+30*864e5).toISOString().slice(0,10)});`);
      await cdp('Page.navigate',{url:BASE+'/'});await pause(1500);
      // Sans animation ni bandeau passager, pour des captures nettes.
      await dansPage(`const st=document.createElement('style');st.textContent='*,*::before,*::after{animation:none!important;transition:none!important}.toast{display:none!important}';document.head.append(st);window.attendre=ms=>new Promise(r=>setTimeout(r,ms))`);
      for(const [i,[nom,action]] of ECRANS.entries()){
        await dansPage(`${action};await attendre(400);window.scrollTo(0,0);
          await Promise.all([...document.images].filter(im=>!im.complete&&im.getBoundingClientRect().top<900).map(im=>new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,4000)})));await attendre(300);`);
        const {data}=await cdp('Page.captureScreenshot',{format:'webp',quality:80,captureBeyondViewport:false});
        const fichier=path.join(sortie,`${langue}-${i+1}-${nom}.webp`);fs.writeFileSync(fichier,Buffer.from(data,'base64'));
        console.log(`✓ ${path.relative(racine,fichier)} (${Math.round(Buffer.from(data,'base64').length/1024)} Ko)`);
      }
    }
    fin(0);
  }catch(e){console.error('Erreur :',e.message);fin(1)}
})();
