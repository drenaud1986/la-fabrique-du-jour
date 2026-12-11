// Test automatique de La Fabrique du Jour — sans dépendance npm.
// Lance le serveur local et un navigateur sans fenêtre (Edge ou Chrome), parcourt les écrans principaux
// comme un enfant sur téléphone, puis affiche ✓ / ✗. Code de sortie 1 si un contrôle échoue.
//
// Utilisation :  node outils/tester.js
// Navigateur introuvable ?  NAVIGATEUR="C:\chemin\vers\msedge.exe" node outils/tester.js
'use strict';
const {spawn}=require('node:child_process');
const fs=require('node:fs');const os=require('node:os');const path=require('node:path');

const racine=path.join(__dirname,'..');
const PORT=4190,DEBUG=9340,BASE=`http://localhost:${PORT}`;
const pause=ms=>new Promise(r=>setTimeout(r,ms));

function trouverNavigateur(){
  const candidats=[process.env.NAVIGATEUR,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe','C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe','C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/microsoft-edge','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'];
  return candidats.find(c=>c&&fs.existsSync(c));
}

const resultats=[];
const noter=(nom,ok,detail='')=>{resultats.push({nom,ok,detail});console.log(`${ok?'✓':'✗'} ${nom}${detail?' — '+detail:''}`)};

(async()=>{
  const nav=trouverNavigateur();
  if(!nav){console.error('Aucun navigateur Edge ou Chrome trouvé. Indique son chemin dans la variable NAVIGATEUR.');process.exit(2)}
  // Un navigateur de test resté ouvert d'une exécution précédente fausserait tout (anciennes données, ancien cache) : on s'arrête.
  try{await fetch(`http://127.0.0.1:${DEBUG}/json/version`);console.error(`Un ancien navigateur de test écoute encore sur le port ${DEBUG}. Ferme-le (ou redémarre l'ordinateur), puis relance le test.`);process.exit(2)}catch{}
  const serveur=spawn(process.execPath,[path.join(racine,'serve.js')],{env:{...process.env,PORT:String(PORT)},stdio:'ignore'});
  const profil=fs.mkdtempSync(path.join(os.tmpdir(),'fdj-test-'));
  const navigateur=spawn(nav,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${DEBUG}`,`--user-data-dir=${profil}`,'about:blank'],{stdio:'ignore'});
  // Edge relance parfois son propre processus : on lui demande de se fermer par CDP, puis on arrête le processus lancé.
  const fermer=async()=>{try{const v=await (await fetch(`http://127.0.0.1:${DEBUG}/json/version`)).json();await new Promise(ok=>{const w=new WebSocket(v.webSocketDebuggerUrl);w.onopen=()=>w.send(JSON.stringify({id:1,method:'Browser.close'}));w.onclose=w.onerror=ok;setTimeout(ok,1500)})}catch{}};
  const fin=async code=>{await fermer();try{navigateur.kill()}catch{}try{serveur.kill()}catch{}setTimeout(()=>{try{fs.rmSync(profil,{recursive:true,force:true})}catch{}process.exit(code)},800)};

  try{
    let cibles;for(let i=0;i<60&&!cibles;i++){await pause(250);try{cibles=await (await fetch(`http://127.0.0.1:${DEBUG}/json/list`)).json()}catch{}}
    if(!cibles)throw new Error('le navigateur ne répond pas');
    const page=cibles.find(t=>t.type==='page');
    const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise((ok,ko)=>{ws.onopen=ok;ws.onerror=ko});
    let n=0;const attente=new Map(),erreurs=[];
    ws.onmessage=e=>{const m=JSON.parse(e.data);
      if(m.id&&attente.has(m.id)){attente.get(m.id)(m);attente.delete(m.id);return}
      if(m.method==='Runtime.exceptionThrown')erreurs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
      if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')erreurs.push(m.params.args.map(a=>a.value??a.description).join(' '));
    };
    const cdp=(method,params={})=>new Promise(r=>{const id=++n;attente.set(id,r);ws.send(JSON.stringify({id,method,params}))});
    // Exécute du code dans la page; renvoie sa valeur (les promesses sont attendues).
    const page_=async code=>{const r=await cdp('Runtime.evaluate',{expression:`(async()=>{${code}})()`,awaitPromise:true,returnByValue:true});
      if(r.result.exceptionDetails)throw new Error(r.result.exceptionDetails.exception?.description||r.result.exceptionDetails.text);return r.result.result.value};
    const controle=async(nom,code)=>{try{const v=await page_(code);noter(nom,v===true,v===true?'':String(v))}catch(e){noter(nom,false,e.message.split('\n')[0])}};
    const ouvrir=async(url='/')=>{await cdp('Page.navigate',{url:BASE+url});await pause(1500)};

    await cdp('Runtime.enable');await cdp('Page.enable');
    await cdp('Emulation.setDeviceMetricsOverride',{width:412,height:915,deviceScaleFactor:2,mobile:true});
    await ouvrir('/');
    // Les aides communes à tous les contrôles, posées dans la page.
    const aides=`window.$=s=>document.querySelector(s);window.$$=s=>[...document.querySelectorAll(s)];window.attendre=ms=>new Promise(r=>setTimeout(r,ms));window.clic=async s=>{const el=typeof s==='string'?$(s):s;if(!el)throw new Error('introuvable : '+s);el.click();await attendre(250)};`;
    const avec=code=>aides+code;

    await controle('Accueil : idée du jour affichée',avec(`return !!$('.today-hero h3')?.textContent.trim()||'pas de carte du jour'`));
    await controle('Contenu : chaque atelier a 5 étapes en français et en anglais',avec(`const c=window.FABRIQUE_CONTENU;const l=c?.creations||c?.fiches||[];return l.length>=60&&l.every(x=>(x.etapes||[]).length===5&&(x.en?.etapes||[]).length===5&&x.en?.titre)||('ateliers incomplets : '+l.filter(x=>(x.etapes||[]).length!==5||(x.en?.etapes||[]).length!==5||!x.en?.titre).map(x=>x.id).join(', '))`));
    await controle('Contenu : toutes les images des ateliers existent',avec(`const c=JSON.stringify(window.FABRIQUE_CONTENU);
      const toutes=[...new Set([...c.matchAll(/assets\\/creations\\/[a-z0-9-]+\\/[a-z0-9-]+\\.webp/g)].map(m=>m[0]))];
      const manquantes=[];await Promise.all(toutes.map(async u=>{const r=await fetch(u,{method:'HEAD',cache:'no-store'});if(!r.ok)manquantes.push(u)}));
      return toutes.length>=300&&!manquantes.length||(manquantes.length?'manquantes : '+manquantes.slice(0,5).join(', '):'images trouvées : '+toutes.length)`));
    await controle('Navigation : les 4 onglets s’ouvrent',avec(`const vus=[];for(const b of $$('.bottom-nav button')){await clic(b);if(!$('main h2')?.textContent.trim())return 'onglet vide : '+b.textContent.trim();vus.push(b.dataset.page)}return vus.length===4||('onglets : '+vus.join(','))`));
    await controle('Explorer : 30 idées puis « Voir les idées suivantes »',avec(`await clic('.bottom-nav [data-page="explore"]');const avant=$('#results').children.length;await clic('[data-more]');const apres=$('#results').children.length;return avant===30&&apres>=60||('avant '+avant+', après '+apres)`));
    await controle('Explorer : une pastille de filtre réduit la liste',avec(`const total=$('#results').children.length;const d=$('details.filters');if(d)d.open=true;await clic('[data-filter]');const n=$('#resultCount').textContent;const filtre=parseInt(n);const ok=filtre>0&&filtre<window.FABRIQUE_CONTENU.creations.length;await clic('[data-filter][aria-pressed="true"]');return ok||('résultat : '+n)`));
    await controle('Explorer : collections en haut de page',avec(`const b=$('.collections-banner');return !!b&&b.getBoundingClientRect().top<500||'bandeau absent ou trop bas'`));

    // Un atelier du début à la fin, jusqu'au carnet.
    await controle('Atelier : fiche, tutoriel en 5 étapes, fin',avec(`await clic('.bottom-nav [data-page="home"]');await clic('[data-open]');await clic('[data-start]');
      let etapes=1;while($('[data-next]')&&etapes<10){await clic('[data-next]');etapes++}
      if(!$('[data-done]'))return 'bouton « J’ai terminé » absent après '+etapes+' étapes';await clic('[data-done]');
      return (etapes===5&&!!$('[data-save-creation]'))||('étapes : '+etapes)`));
    await controle('Fin d’atelier : grande zone « Ajouter ma photo »',avec(`return !!$('label.photo-drop')||'zone photo absente'`));
    await controle('Carnet : la création est gardée, statistiques visibles',avec(`await clic('[data-save-creation]');await attendre(400);const cartes=$$('.notebook-card').length;const stats=$$('main .stat-card').length;return cartes===1&&stats===4||('cartes '+cartes+', statistiques '+stats)`));
    await controle('Partage : bandeau après l’ajout, image Polaroid 1080 × 1350 prête',avec(`for(let n=0;n<15&&!$('.share-banner');n++)await attendre(200);const bandeau=$('.share-banner [data-share-creation]');if(!bandeau)return 'bandeau absent';if(!$$('.notebook-card [data-share-creation]').length)return 'bouton Partager absent sur la carte';
      await clic(bandeau);for(let n=0;n<30&&!$('#shareImage').naturalWidth;n++)await attendre(200);const im=$('#shareImage'),ok=$('#shareDialog').open&&im.naturalWidth===1080&&im.naturalHeight===1350&&!$('[data-share-save]').disabled;
      await clic('[data-share-close]');return (ok&&!$('#shareDialog').open)||('image '+im.naturalWidth+'×'+im.naturalHeight)`));
    await controle('Carnet : la photo s’agrandit, le titre ouvre l’activité et le retour ramène au carnet',avec(`await clic('.notebook-card [data-zoom]');const grand=$('#zoomDialog').open;$('#zoomDialog').close();
      const titre=$('.notebook-card .title-link')?.textContent;if(!titre)return 'titre non cliquable';await clic('.notebook-card .title-link');const fiche=$('main h2').textContent,retour=$('[data-back]').textContent;
      await clic('[data-back]');return grand&&fiche===titre&&/carnet/.test(retour)&&!!$('.notebook-card')||('agrandie '+grand+', fiche «'+fiche+'», retour «'+retour+'»')`));
    await controle('Accueil : bravo et trois idées des jours passés quand l’idée du jour est faite',avec(`await clic('.bottom-nav [data-page="home"]');const jour=$('.today-hero [data-open]').dataset.open;
      const idees=$$('[aria-labelledby="pastTitle"] .activity [data-open]').map(b=>b.dataset.open).filter((v,i,a)=>a.indexOf(v)===i);
      return !!$('.today-bravo')&&idees.length===3&&!idees.includes(jour)||('bravo '+!!$('.today-bravo')+', idées '+idees.join(','))`));
    await controle('Réglages : plus de statistiques',avec(`await clic('#headerSettings');return !$$('main .stat-card').length||'les statistiques sont encore dans les Réglages'`));

    await controle('Profil : enregistré tout seul et prénom repris à l’accueil',avec(`const i=$('#profileName');i.value='Zoé';i.dispatchEvent(new Event('input',{bubbles:true}));await attendre(900);
      const p=JSON.parse(localStorage.getItem('fdj-profile')||'{}');await clic('.bottom-nav [data-page="home"]');const h=$('main h2').textContent;
      return p.name==='Zoé'&&h.includes('Zoé')||('profil '+JSON.stringify(p)+', titre '+h)`));
    await controle('Profil : âge limité de 6 à 16 ans',avec(`await clic('#headerSettings');const a=$('#profileAge');a.value='';for(let k=0;k<20;k++)await clic('[data-age-step="1"]');const haut=a.value;for(let k=0;k<20;k++)await clic('[data-age-step="-1"]');const bas=a.value;
      a.value='30';a.dispatchEvent(new Event('change',{bubbles:true}));await attendre(200);return haut==='16'&&bas==='6'&&a.value===''||('max '+haut+', min '+bas+', 30 → «'+a.value+'»')`));

    await controle('Rappel de sauvegarde : affiché après 30 jours, « Plus tard » le repousse',avec(`localStorage.setItem('fdj-backup',JSON.stringify({next:Date.now()-1000}));await clic('.bottom-nav [data-page="explore"]');await clic('.bottom-nav [data-page="home"]');
      if(!$('.backup-reminder'))return 'rappel absent';await clic('[data-backup-later]');const info=JSON.parse(localStorage.getItem('fdj-backup'));
      const jours=Math.round((info.next-Date.now())/86400000);return !$('.backup-reminder')&&jours===30||('rappel encore là ou délai '+jours+' j')`));
    await controle('Rappel de sauvegarde : rien si le carnet est vide',avec(`const garde=localStorage.getItem('fdj-created');localStorage.setItem('fdj-backup',JSON.stringify({next:Date.now()-1000}));localStorage.setItem('fdj-created','[]');
      location.reload();return true`));
    await pause(1500);
    await controle('… (suite) aucun rappel avec un carnet vide',avec(`return !$('.backup-reminder')||'rappel affiché alors que le carnet est vide'`));

    await controle('Retour d’expérience : fenêtre qui s’ouvre et se ferme',avec(`await clic('#headerSettings');await clic('[data-open-feedback]');const ouvert=$('#feedbackDialog').open;await clic('[data-close-feedback]');return ouvert&&!$('#feedbackDialog').open||'fenêtre inactive'`));
    await controle('Anglais : l’interface se traduit',avec(`const s=$('#appLanguage');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}));await attendre(400);await clic('.bottom-nav [data-page="home"]');await attendre(300);
      const nav=$('.bottom-nav').textContent;const titre=$('main h2').textContent;const ok=/Home|Explore/.test(nav)&&!/fabrique/i.test(titre);
      await clic('#headerSettings');const s2=$('#appLanguage');s2.value='fr';s2.dispatchEvent(new Event('change',{bubbles:true}));await attendre(300);return ok||('navigation «'+nav.trim()+'», titre «'+titre+'»')`));
    await controle('Hors ligne : le service worker est actif',avec(`if(!('serviceWorker' in navigator))return 'non pris en charge';const r=await Promise.race([navigator.serviceWorker.ready.then(()=>true),attendre(8000).then(()=>'pas prêt après 8 s')]);return r`));
    await controle('Coloriage : bouton « Télécharger le coloriage » (fiche et étape 1) et vrai PDF',avec(`await clic('.bottom-nav [data-page="explore"]');const q=$('#q');q.value='mandala';q.dispatchEvent(new Event('input',{bubbles:true}));await attendre(400);
      await clic('[data-open="coloriage-mandala"]');const a=$('a[data-printable]');if(!a)return 'bouton absent';if(!/Télécharger le coloriage/.test(a.textContent))return 'libellé : '+a.textContent;
      const r=await fetch(a.getAttribute('href'),{cache:'no-store'});const debut=new TextDecoder().decode((await r.arrayBuffer()).slice(0,5));
      if(!(r.ok&&debut==='%PDF-'&&a.hasAttribute('download')))return 'réponse '+r.status+' '+r.headers.get('content-type')+' '+debut;
      await clic('[data-start]');const dansTuto=!!$('a[data-printable]');await clic('[data-exit-tutorial]');return dansTuto||'bouton absent de l’étape 1 du tutoriel'`));
    await controle('… (suite) collection « À imprimer » avec les coloriages et le modèle',avec(`await clic('.bottom-nav [data-page="explore"]');await clic('.collections-banner');await clic('[data-open-collection="imprimer"]');const n=$$('main .activity').length;return n>=4||'idées : '+n`));
    await controle('Collection « Fête des mères et des pères » avec ses idées',avec(`await clic('.bottom-nav [data-page="explore"]');await clic('.collections-banner');await clic('[data-open-collection="fetes"]');const n=$$('main .activity').length;return n>=9||'idées : '+n`));
    await controle('Carnet de bons : bouton « Télécharger le modèle à imprimer » et vrai PDF',avec(`await clic('.bottom-nav [data-page="explore"]');const q=$('#q');q.value='bons pour';q.dispatchEvent(new Event('input',{bubbles:true}));await attendre(400);
      await clic('[data-open="carnet-bons-pour"]');const a=$('a[data-printable]');if(!a)return 'bouton absent';if(!/Télécharger le modèle à imprimer/.test(a.textContent))return 'libellé : '+a.textContent;
      const r=await fetch(a.getAttribute('href'),{cache:'no-store'});const debut=new TextDecoder().decode((await r.arrayBuffer()).slice(0,5));return (r.ok&&debut==='%PDF-')||'réponse '+r.status+' '+debut`));
    await controle('Collection « Vacances d’été » avec ses idées',avec(`await clic('.bottom-nav [data-page="explore"]');await clic('.collections-banner');await clic('[data-open-collection="ete"]');const n=$$('main .activity').length;return n>=15||'idées : '+n`));
    await controle('Dominos illustrés : bouton « Télécharger le modèle à imprimer » et vrai PDF',avec(`await clic('.bottom-nav [data-page="explore"]');const q=$('#q');q.value='dominos';q.dispatchEvent(new Event('input',{bubbles:true}));await attendre(400);
      await clic('[data-open="dominos-illustres"]');const a=$('a[data-printable]');if(!a)return 'bouton absent';
      const r=await fetch(a.getAttribute('href'),{cache:'no-store'});const debut=new TextDecoder().decode((await r.arrayBuffer()).slice(0,5));return (r.ok&&debut==='%PDF-'&&/modèle/.test(a.textContent))||'réponse '+r.status+' '+debut+' «'+a.textContent+'»'`));
    await controle('Collection « La rentrée » et Halloween enrichi',avec(`await clic('.bottom-nav [data-page="explore"]');await clic('.collections-banner');await clic('[data-open-collection="rentree"]');const n=$$('main .activity').length;if(n<10)return 'rentrée : '+n;
      await clic('.bottom-nav [data-page="explore"]');await clic('.collections-banner');await clic('[data-open-collection="halloween"]');const h=$$('main .activity').length;return h>=20||'halloween : '+h`));
    await controle('Mots mêlés : bouton « Télécharger le modèle à imprimer » et vrai PDF',avec(`await clic('.bottom-nav [data-page="explore"]');const q=$('#q');q.value='mots mêlés';q.dispatchEvent(new Event('input',{bubbles:true}));await attendre(400);
      await clic('[data-open="mots-meles-ami"]');const a=$('a[data-printable]');if(!a)return 'bouton absent';
      const r=await fetch(a.getAttribute('href'),{cache:'no-store'});const debut=new TextDecoder().decode((await r.arrayBuffer()).slice(0,5));return (r.ok&&debut==='%PDF-'&&/modèle/.test(a.textContent))||'réponse '+r.status+' '+debut+' «'+a.textContent+'»'`));
    await controle('Anglais : le matériel d’une fiche est traduit sans mots abîmés',avec(`await clic('#headerSettings');const s=$('#appLanguage');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}));await attendre(400);
      await clic('.bottom-nav [data-page="explore"]');const q=$('#q');q.value='escape';q.dispatchEvent(new Event('input',{bubbles:true}));await attendre(400);await clic('[data-open="journee-escape-game"]');
      const texte=$('main .section p').textContent;await clic('#headerSettings');const s2=$('#appLanguage');s2.value='fr';s2.dispatchEvent(new Event('change',{bubbles:true}));await attendre(300);
      return /^printed template, scissors, split pin/.test(texte)||texte`));
    await controle('Mise à jour : plus de bandeau à cliquer',avec(`return !$('#updateBanner')||'bandeau encore présent'`));

    await controle('Réglages : lien vers la page de présentation',avec(`await clic('#headerSettings');const a=$('a.presentation-link');return (a&&a.getAttribute('href')==='presentation.html')||'lien absent'`));
    await ouvrir('/presentation.html');
    await controle('Présentation : six captures chargées, puis en anglais',avec(`await attendre(300);const imgs=$$('#shots img');imgs.forEach(im=>im.loading='eager');
      await Promise.all(imgs.map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,4000)})));
      if(imgs.length!==6||imgs.some(im=>!im.naturalWidth))return 'captures FR : '+imgs.filter(im=>im.naturalWidth).length+'/'+imgs.length;
      await clic('[data-lang="en"]');const en=$$('#shots img');en.forEach(im=>im.loading='eager');
      await Promise.all(en.map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,4000)})));
      const ok=document.documentElement.lang==='en'&&$('[data-t="aboutTitle"]').textContent==='About'&&en.every(im=>/\\/en-/.test(im.src)&&im.naturalWidth);
      await clic('[data-lang="fr"]');return ok||'anglais incomplet'`));
    await controle('Présentation : les captures de la langue affichée sont gardées hors ligne',avec(`for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys())if(r.url.includes('/assets/presentation/'))await c.delete(r)}
      setTimeout(()=>location.reload(),50);return true`));
    await pause(2500);
    await controle('Présentation : captures en cache après la visite',avec(`let n=0;for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys())if(/\\/assets\\/presentation\\/fr-/.test(r.url))n++}return n===6||('captures FR en cache : '+n+'/6')`));
    await ouvrir('/');
    await controle('Sauvegarde : 600 créations restent importables',avec(`const id=projects[0].id;const created=Array.from({length:600},(_,i)=>({id,title:'Test '+i,date:'1 janvier 2027'}));return validateBackup({app:'la-fabrique-du-jour',version:2,created,favorites:[],supplies:[]})!==null||'sauvegarde de 600 créations refusée'`));
    await controle('Sauvegarde : une photo illisible est signalée à l’export',avec(`const avant=state.created;state.created=[{id:projects[0].id,title:'Test',date:'1 janvier 2027',photoId:'photo-introuvable'}];try{if(typeof buildBackup!=='function')return 'buildBackup absent';const r=await buildBackup();return (r.missing===1&&r.blob.size>0)||('photos manquantes : '+r.missing)}finally{state.created=avant}`));
    await controle('Sauvegarde : export puis import, photo comprise',avec(`if(typeof buildBackup!=='function')return 'buildBackup absent';const avant=JSON.stringify(state.created);
      const c=document.createElement('canvas');c.width=c.height=8;c.getContext('2d').fillRect(0,0,8,8);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg'));const photoId=await storePhoto(blob);
      state.created=[{id:projects[0].id,title:'Aller-retour',date:'2 janvier 2027',photo:'',photoId,photoData:'',note:'mon mot'}];save();const {blob:sauvegarde,missing}=await buildBackup();if(missing)return 'photo manquante à l’export';
      state.created=[];save();await readBackup(new File([sauvegarde],'s.json',{type:'application/json'}));await attendre(200);await clic('[data-confirm-delete]');await attendre(800);
      const c2=state.created[0];const photo=c2&&c2.photoId?await photoStore.get(c2.photoId):null;const ok=state.created.length===1&&c2.note==='mon mot'&&c2.title==='Aller-retour'&&!!photo;
      return ok||('après import : '+JSON.stringify(state.created).slice(0,160))`));
    await controle('Sauvegarde : un fichier abîmé est refusé sans toucher aux données',avec(`const avant=localStorage.getItem('fdj-created');await readBackup(new File(['{"app":"la-fabrique-du-jour","version":2,"created":"abîmé"}'],'s.json'));await attendre(200);
      const ouvert=$('#confirmDialog').open;if(ouvert)$('#confirmDialog').close();await readBackup(new File(['pas du json'],'s.json'));await attendre(200);
      return (!ouvert&&!$('#confirmDialog').open&&localStorage.getItem('fdj-created')===avant)||'données touchées ou confirmation proposée'`));
    await controle('Anglais : la note de l’enfant n’est pas traduite',avec(`state.created=[{id:projects[0].id,title:projects[0].title,date:'3 janvier 2027',note:'beautiful plate, beau bol'}];save();
      await clic('#headerSettings');const s=$('#appLanguage');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}));await attendre(300);await clic('.bottom-nav [data-page="creations"]');await attendre(300);
      const texte=$$('.notebook-card p').map(p=>p.textContent).join('|');await clic('#headerSettings');const s2=$('#appLanguage');s2.value='fr';s2.dispatchEvent(new Event('change',{bubbles:true}));await attendre(300);
      return texte.includes('beautiful plate, beau bol')||texte`));
    await controle('Anglais : retours, matériel et préparation traduits',avec(`await clic('#headerSettings');const s=$('#appLanguage');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}));await attendre(300);const vus=[];
      await clic('.bottom-nav [data-page="explore"]');vus.push($('main .back')?.textContent.trim());
      await clic('.bottom-nav [data-page="materials"]');vus.push($('[data-remove-supply]')?.textContent.trim());
      await clic('.bottom-nav [data-page="home"]');await clic('[data-open]');await clic('[data-start]');const prep=$$('main div').map(d=>d.textContent).find(t=>/Before you start|Avant de commencer/.test(t))||'';vus.push(prep.slice(0,40));vus.push($('main .back')?.textContent.trim());
      await clic('#headerSettings');const s2=$('#appLanguage');s2.value='fr';s2.dispatchEvent(new Event('change',{bubbles:true}));await attendre(300);
      return (vus[0]==='← Home'&&vus[1]==='Remove'&&/^Before you start/.test(vus[2])&&vus[3]==='← Leave and come back later')||vus.join(' | ')`));
    await controle('Carnet : un double appui sur « Garder » n’ajoute qu’une création',avec(`await clic('.bottom-nav [data-page="home"]');await clic('[data-open]');await clic('[data-start]');while($('[data-next]'))await clic('[data-next]');await clic('[data-done]');
      const avant=state.created.length,b=$('[data-save-creation]');b.click();b.click();await attendre(800);return state.created.length===avant+1||('créations ajoutées : '+(state.created.length-avant))`));
    await controle('Retour d’expérience : le message reste si la messagerie ne s’ouvre pas',avec(`await clic('#headerSettings');await clic('[data-open-feedback]');$('#feedbackType').value='idea';$('#feedbackMessage').value='Mon idée de test';
      const vrai=Object.getOwnPropertyDescriptor(Location.prototype,'href');let ouvert='';try{$('#feedbackForm').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}catch(e){ouvert=e.message}await attendre(200);
      const reste=$('#feedbackMessage').value;if($('#feedbackDialog').open)$('#feedbackDialog').close();return reste==='Mon idée de test'||'message effacé'`));
    await controle('Anglais : la recherche trouve les titres affichés en anglais',avec(`await clic('#headerSettings');{const s=$('#appLanguage');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}))}await attendre(300);await clic('.bottom-nav [data-page="explore"]');const q=$('#q');q.value='pumpkin';q.dispatchEvent(new Event('input',{bubbles:true}));await attendre(400);const n=$('#results').children.length;await clic('#headerSettings');{const s=$('#appLanguage');s.value='fr';s.dispatchEvent(new Event('change',{bubbles:true}))}await attendre(300);return n>0||'aucun résultat pour pumpkin'`));
    await controle('Anglais : la date du carnet suit la langue',avec(`state.created=[{id:projects[0].id,title:projects[0].title,date:'3 janvier 2027',day:'2027-01-03'}];save();await clic('#headerSettings');{const s=$('#appLanguage');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}))}await attendre(300);await clic('.bottom-nav [data-page="creations"]');await attendre(300);const t=$$('.notebook-card .eyebrow').map(e=>e.textContent).join('|');await clic('#headerSettings');{const s=$('#appLanguage');s.value='fr';s.dispatchEvent(new Event('change',{bubbles:true}))}await attendre(300);return t.includes('January 3, 2027')||t`));
    await controle('Idée du jour : jamais deux jours de suite la même, même au changement d’heure',avec(`const ids=[];for(let d=0;d<366;d++)ids.push(featuredFor(new Date(2028,0,1+d)).id);const doublons=ids.map((id,i)=>i&&id===ids[i-1]?new Date(2028,0,1+i).toDateString():'').filter(Boolean);return !doublons.length||('même idée deux jours de suite : '+doublons.join(', '))`));
    await controle('Accessibilité : la barre de progression du tutoriel a un nom',avec(`await clic('.bottom-nav [data-page="home"]');await clic('[data-open]');await clic('[data-start]');const pb=$('[role="progressbar"]');return !!(pb&&(pb.getAttribute('aria-label')||pb.getAttribute('aria-labelledby')))||'barre sans nom'`));
    await controle('Accessibilité : la zone des messages reste dans l’arbre entre deux messages',avec(`toast('Essai');const pendant=getComputedStyle($('#toast')).display;await attendre(2700);const apres=getComputedStyle($('#toast'));return (pendant!=='none'&&apres.display!=='none'&&apres.opacity==='0')||('pendant '+pendant+', après '+apres.display+' / '+apres.opacity)`));
    await controle('Application : creations.js ne transporte plus les prompts d’images',avec(`const c=window.FABRIQUE_CONTENU.creations;return (c.length>=254&&!c.some(x=>'promptImage' in x||'promptsEtapes' in x))||('prompts encore présents dans '+c.filter(x=>'promptImage' in x||'promptsEtapes' in x).length+' ateliers')`));
    await controle('Compatibilité : pas de lookbehind (inconnu avant iOS 16.4)',avec(`const t=await (await fetch('./index.html',{cache:'no-store'})).text();const m=t.match(/.{0,30}\\(\\?<[!=].{0,30}/);return !m||m[0]`));
    await controle('Serveur local : les fichiers cachés (.git…) ne sont pas servis',avec(`const r=await Promise.all(['/.git/HEAD','/.gitignore','/assets/../.git/config'].map(u=>fetch(u,{cache:'no-store'}).then(x=>x.status)));return r.every(x=>x===404||x===403)||r.join(',')`));
    await controle('Fin d’atelier : Partager garde la création et ouvre l’image',avec(`await clic('.bottom-nav [data-page="home"]');await clic('[data-open]');await clic('[data-start]');while($('[data-next]'))await clic('[data-next]');await clic('[data-done]');const avant=state.created.length;const btn=$('[data-save-creation="share"]');if(!btn)return 'bouton Partager absent';btn.click();
      for(let i=0;i<30&&!$('#shareDialog').open;i++)await attendre(100);const ok=state.created.length===avant+1&&$('#shareDialog').open;if($('#shareDialog').open)$('#shareDialog').close();return ok||('créations +'+(state.created.length-avant)+', fenêtre '+$('#shareDialog').open)`));
    await controle('Fin d’atelier : partage refusé si l’enregistrement échoue',avec(`await clic('.bottom-nav [data-page="home"]');await clic('[data-open]');await clic('[data-start]');while($('[data-next]'))await clic('[data-next]');await clic('[data-done]');const avant=state.created.length;const btn=$('[data-save-creation="share"]');if(!btn)return 'bouton Partager absent';const vrai=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('plein')};
      try{btn.click();await attendre(1200)}finally{Storage.prototype.setItem=vrai}const b2=$('[data-save-creation="share"]');const ok=!$('#shareDialog').open&&state.created.length===avant&&b2&&!b2.disabled;if($('#shareDialog').open)$('#shareDialog').close();save();return ok||('fenêtre '+$('#shareDialog').open+', créations '+(state.created.length-avant)+', bouton '+(b2&&b2.disabled))`));
    await controle('Récap : jours lus dans les anciennes dates',avec(`if(typeof dayOf!=='function')return 'dayOf absent';const r=[dayOf({date:'3 janvier 2027'}),dayOf({date:'January 3, 2027'}),dayOf({date:'3 janv. 2027'}),dayOf({day:'2027-02-01',date:'x'}),dayOf({date:'1er mars 2027'})];return (r[0]==='2027-01-03'&&r[1]==='2027-01-03'&&r[2]===''&&r[3]==='2027-02-01'&&r[4]==='2027-03-01')||r.join('|')`));
    await controle('Récap : carnet et ateliers terminés réunis sans doublon',avec(`if(typeof monthActivity!=='function')return 'monthActivity absent';window.__recapAvant={c:state.created,f:state.finished};const A=projects[0].id,B=projects[1].id,C=projects[2].id;state.created=[{id:A,title:'t',date:'',day:'2027-01-03'}];state.finished={[A]:'2027-01-03',[B]:'2027-01-10',[C]:'2027-02-01'};const r=monthActivity('2027-01');return (r.days.size===2&&r.items.length===2)||('jours '+r.days.size+', ateliers '+r.items.length)`));
    await controle('Récap : carte dans Mes créations, mois en cours même vide',avec(`state.created=[];state.finished={};save();await clic('.bottom-nav [data-page="creations"]');await attendre(200);if(!$('[data-open-recap]'))return 'carte Mon mois absente';await clic('[data-open-recap]');await attendre(200);const mois=new Intl.DateTimeFormat('fr-FR',{month:'long'}).format(new Date());const h=$('main h2')?.textContent||'';const next=$('[data-recap-month][data-dir="next"]');
      return (h.toLowerCase().includes(mois)&&!$$('.recap-day.active').length&&!!$('main [data-open]')&&next&&next.disabled)||('titre '+h+', actifs '+$$('.recap-day.active').length+', idée '+!!$('main [data-open]')+', suivant '+(next&&next.disabled))`));
    await controle('Récap : flèches entre les mois',avec(`const n=new Date(),pm=new Date(n.getFullYear(),n.getMonth()-1,1),PM=pm.getFullYear()+'-'+String(pm.getMonth()+1).padStart(2,'0');state.created=[];state.finished={[projects[0].id]:PM+'-05'};save();await clic('.bottom-nav [data-page="creations"]');await attendre(200);if(!$('[data-open-recap]'))return 'carte Mon mois absente';await clic('[data-open-recap]');await attendre(200);const p=$('[data-recap-month][data-dir="prev"]');if(!p||p.disabled)return 'flèche précédente indisponible';await clic('[data-recap-month][data-dir="prev"]');await attendre(200);
      const mois=new Intl.DateTimeFormat('fr-FR',{month:'long'}).format(pm);const p2=$('[data-recap-month][data-dir="prev"]'),n2=$('[data-recap-month][data-dir="next"]');return ($('main h2').textContent.toLowerCase().includes(mois)&&p2.disabled&&!n2.disabled)||('titre '+$('main h2').textContent+', préc '+p2.disabled+', suiv '+n2.disabled)`));
    await controle('Récap : calendrier sans série ni reproche',avec(`const n=new Date(),pm=new Date(n.getFullYear(),n.getMonth()-1,1),PM=pm.getFullYear()+'-'+String(pm.getMonth()+1).padStart(2,'0');state.created=[{id:projects[0].id,title:projects[0].title,date:'',day:PM+'-03'}];state.finished={[projects[1].id]:PM+'-12'};save();await clic('.bottom-nav [data-page="creations"]');await attendre(200);if(!$('[data-open-recap]'))return 'carte Mon mois absente';await clic('[data-open-recap]');await attendre(200);await clic('[data-recap-month][data-dir="prev"]');await attendre(200);const act=$$('.recap-day.active').length,lab=$$('.recap-day').every(d=>d.getAttribute('aria-label')),t=$('main').textContent;
      return (act===2&&lab&&!/d’affilée|premier|moins/i.test(t))||('actifs '+act+', libellés '+lab+', mots interdits '+/d’affilée|premier|moins/i.test(t))`));
    await controle('Récap : image du mois partagée',avec(`const b=$('[data-share-month]');if(!b)return 'bouton Partager mon mois absent';b.click();for(let i=0;i<40&&!($('#shareImage').naturalWidth>0);i++)await attendre(100);const ok=$('#shareDialog').open&&$('#shareImage').naturalWidth>0;if($('#shareDialog').open)$('#shareDialog').close();return ok||'image non affichée'`));
    await controle('Anglais : récap traduit',avec(`await clic('#headerSettings');{const s=$('#appLanguage');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}))}await attendre(300);await clic('.bottom-nav [data-page="creations"]');await attendre(200);if(!$('[data-open-recap]'))return 'carte Mon mois absente';await clic('[data-open-recap]');await attendre(200);const h=$('main h2').textContent,t=$('main').textContent,mois=new Intl.DateTimeFormat('en-US',{month:'long'}).format(new Date());await clic('#headerSettings');{const s=$('#appLanguage');s.value='fr';s.dispatchEvent(new Event('change',{bubbles:true}))}await attendre(300);const av=window.__recapAvant;if(av){state.created=av.c;state.finished=av.f;save()}return (h.includes(mois)&&!/Mon mois|Ateliers|Partager/.test(t))||('titre '+h)`));
    await controle('Matériel : rapprochement des noms',avec(`if(typeof missingFor!=='function')return 'missingFor absent';const av=state.supplies;state.supplies=['Argile','boutons','glue'];const m=missingFor({materials:['argile autodurcissante','bouton','colle']});state.supplies=av;return m.length===0||('manque : '+m.join(', '))`));
    await controle('Matériel : le raccourci montre faisable puis il manque une chose',avec(`window.__supAvant=window.__supAvant||state.supplies;state.supplies=['papier','ciseaux','colle','feutres','crayon'];state.material='';state.duration='';state.occasion='';state.difficulty='';state.cost='';state.query='';save();await clic('.bottom-nav [data-page="home"]');await attendre(200);const sc=$('[data-shortcut="material"]')||$$('[data-shortcut]').find(x=>/matériel|supplies/i.test(x.textContent));if(!sc)return 'raccourci absent';sc.click();await attendre(400);if(state.page!=='explore')return 'page '+state.page;const cards=$$('#results .activity');state.resultLimit=1000;renderResults();const all=$$('#results .activity');
      const miss=all.map(a=>a.querySelector('.missing')?.textContent||'');const firstMiss=miss.findIndex(Boolean);const sorted=firstMiss<0||miss.slice(firstMiss).every(Boolean);const one=miss.filter(Boolean).every(t=>/^Il te manque : [^,]+$/.test(t.trim()));
      return (all.length>=18&&firstMiss>0&&sorted&&one)||('résultats '+all.length+', premier manque '+firstMiss+', trié '+sorted+', un seul '+one+' '+miss.filter(Boolean).slice(0,2).join(' / '))`));
    await controle('Matériel : liste vide mène à l’écran Matériel',avec(`state.supplies=[];save();await clic('.bottom-nav [data-page="home"]');await attendre(200);const sc=$('[data-shortcut="material"]')||$$('[data-shortcut]').find(x=>/matériel|supplies/i.test(x.textContent));if(!sc)return 'raccourci absent';sc.click();await attendre(400);const ok=state.page==='materials';state.supplies=['papier','ciseaux','colle','feutres','crayon'];save();return ok||'page '+state.page`));
    await controle('Matériel : même règle sur l’écran Matériel',avec(`window.__supAvant=window.__supAvant||state.supplies;state.supplies=['papier','ciseaux','colle','feutres','crayon'];state.material='';state.duration='';state.occasion='';state.difficulty='';state.cost='';state.query='';save();state.supplies=['papier'];save();await clic('.bottom-nav [data-page="materials"]');await attendre(300);return $$('main .missing').some(e=>/^Il te manque : /.test(e.textContent.trim()))||'aucune mention Il te manque'`));
    await controle('Anglais : il te manque traduit',avec(`window.__supAvant=window.__supAvant||state.supplies;state.supplies=['papier','ciseaux','colle','feutres','crayon'];state.material='';state.duration='';state.occasion='';state.difficulty='';state.cost='';state.query='';save();await clic('#headerSettings');{const s=$('#appLanguage');s.value='en';s.dispatchEvent(new Event('change',{bubbles:true}))}await attendre(300);await clic('.bottom-nav [data-page="home"]');await attendre(200);const sc=$('[data-shortcut="material"]')||$$('[data-shortcut]').find(x=>/matériel|supplies/i.test(x.textContent));if(!sc)return 'raccourci absent';sc.click();await attendre(400);const t=$$('#results .missing').map(e=>e.textContent.trim());await clic('#headerSettings');{const s=$('#appLanguage');s.value='fr';s.dispatchEvent(new Event('change',{bubbles:true}))}await attendre(300);if(window.__supAvant){state.supplies=window.__supAvant;state.material='';save()}return (t.length&&t.every(x=>/^You still need: /.test(x))&&!t.some(x=>/colle|crayon|feutres|papier|ciseaux/.test(x)))||t.slice(0,2).join(' / ')`));
    await controle('Récap : une date impossible ne casse ni le carnet ni le récap',avec(`const av={c:state.created,f:state.finished};const A=projects[0].id;state.created=[{id:A,title:'a',date:'',day:'2027-13-45'},{id:A,title:'b',date:'',day:'2027-02-30'},{id:A,title:'c',date:'31 février 2027'}];state.finished={[A]:'2027-02-31'};
      let err='';try{go('creations');recap('2027-02')}catch(e){err=e.message}const d=[dayOf(state.created[0]),dayOf(state.created[1]),dayOf(state.created[2])].join('|');state.created=av.c;state.finished=av.f;save();go('creations');return (!err&&d==='||')||(err||'dates lues : '+d)`));
    await controle('Récap : retour depuis une fiche revient au même mois',avec(`const n=new Date(),YM=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0');const av={c:state.created,f:state.finished};state.created=[];state.finished={[projects[0].id]:YM+'-01'};save();go('creations');await clic('[data-open-recap]');await attendre(200);const l=$('.recap-list [data-open]');if(!l)return 'liste vide';l.click();await attendre(300);const back=$('[data-back]');if(!back)return 'pas de retour';back.click();await attendre(300);
      const ok=state.page==='recap'&&state.recapMonth===YM;state.created=av.c;state.finished=av.f;save();return ok||('page '+state.page)`));
    await controle('Récap : atelier disparu, pas de bouton vide',avec(`const n=new Date(),YM=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0');const av={c:state.created,f:state.finished};state.created=[{id:'atelier-disparu',title:'Mon vieil atelier',date:'',day:YM+'-02'}];state.finished={'atelier-efface':YM+'-03'};save();go('creations');await clic('[data-open-recap]');await attendre(200);
      const vides=$$('.recap-list button').filter(x=>!x.textContent.trim()).length,liens=$$('.recap-list [data-open="atelier-disparu"]').length,txt=$('.recap-list')?.textContent||'';state.created=av.c;state.finished=av.f;save();return (!vides&&!liens&&txt.includes('Mon vieil atelier'))||('vides '+vides+', liens morts '+liens)`));
    await controle('Matériel : l’eau ne manque jamais',avec(`const av=state.supplies;state.supplies=['papier'];const m=missingFor({materials:['eau','papier']});state.supplies=av;return m.length===0||m.join(',')`));
    await controle('Serveur local : pas de fichier caché par barre oblique inverse',avec(`const r=await Promise.all(['/%5c.git%5cconfig','/assets%5c..%5c.gitignore'].map(u=>fetch(u,{cache:'no-store'}).then(x=>x.status)));return r.every(x=>x===404||x===403)||r.join(',')`));
    noter('Aucune erreur JavaScript pendant le parcours',!erreurs.length,erreurs.slice(0,3).join(' | '));
    ws.close();
    const echecs=resultats.filter(r=>!r.ok).length;
    console.log(`\n${resultats.length-echecs}/${resultats.length} contrôles réussis.`);
    fin(echecs?1:0);
  }catch(e){console.error('Le test n’a pas pu se dérouler :',e.message);fin(2)}
})();
