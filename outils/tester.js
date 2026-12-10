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
  const serveur=spawn(process.execPath,[path.join(racine,'serve.js')],{env:{...process.env,PORT:String(PORT)},stdio:'ignore'});
  const profil=fs.mkdtempSync(path.join(os.tmpdir(),'fdj-test-'));
  const navigateur=spawn(nav,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check',`--remote-debugging-port=${DEBUG}`,`--user-data-dir=${profil}`,'about:blank'],{stdio:'ignore'});
  const fin=code=>{try{navigateur.kill()}catch{}try{serveur.kill()}catch{}setTimeout(()=>{try{fs.rmSync(profil,{recursive:true,force:true})}catch{}process.exit(code)},800)};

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
    await ouvrir('/');
    noter('Aucune erreur JavaScript pendant le parcours',!erreurs.length,erreurs.slice(0,3).join(' | '));
    ws.close();
    const echecs=resultats.filter(r=>!r.ok).length;
    console.log(`\n${resultats.length-echecs}/${resultats.length} contrôles réussis.`);
    fin(echecs?1:0);
  }catch(e){console.error('Le test n’a pas pu se dérouler :',e.message);fin(2)}
})();
