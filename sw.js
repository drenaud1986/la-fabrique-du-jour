// Service worker de La Fabrique du Jour.
// Changer CACHE à chaque modification des fichiers hors ligne : la page appliquera la mise à jour toute seule.
const CACHE='fabrique-jour-ui-v32';
// Images des ateliers : cache à part, gardé d'une version à l'autre (la page y range aussi la semaine à venir).
// Si des images sont remplacées sous le même nom, changer ce numéro ici ET dans index.html (IMAGE_CACHE).
const IMAGE_CACHE='fdj-images-2';
const FILES=['./','./index.html','./presentation.html','./manifest.webmanifest','./creations.js','./favicon.ico','./assets/icons/icon-192.png','./assets/icons/icon-512.png','./assets/icons/icon-maskable-192.png','./assets/icons/icon-maskable-512.png','./assets/icons/apple-touch-icon.png','./assets/creation-argile.webp','./assets/creation-feutrine.webp','./assets/creation-marque-page.webp','./assets/creation-bracelet.webp','./assets/creation-fleurs-papier.webp','./assets/creation-carte-pop-up.webp','./assets/creation-boite-origami.webp','./assets/creation-pompon.webp','./assets/materiel-atelier.webp'];

// La nouvelle version s'installe en arrière-plan, puis la page l'applique à un moment sans risque (lancement, retour à l'accueil).
// cache:'reload' : toujours la version du serveur, jamais une copie ancienne du cache HTTP du navigateur.
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(file=>new Request(file,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('fabrique-jour-')&&k!==CACHE)||(k.startsWith('fdj-images')&&k!==IMAGE_CACHE)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data==='skip-waiting')self.skipWaiting()});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  // Outils locaux (outils/…) : jamais servis depuis le cache de l'application.
  if(url.pathname.includes('/outils/'))return;
  if(request.mode==='navigate'&&!url.pathname.endsWith('.pdf')){
    // Page : version en cache d'abord (démarrage rapide, hors ligne), sinon réseau.
    // La page de présentation a sa propre entrée; toute autre adresse ouvre l'application.
    const page=url.pathname.endsWith('/presentation.html')?'./presentation.html':'./index.html';
    event.respondWith(caches.match(page).then(hit=>hit||fetch(request)).catch(()=>caches.match(page)));
    return;
  }
  event.respondWith(caches.match(request).then(hit=>hit||fetch(request).then(response=>{
    if(response.ok&&response.type==='basic'){const copy=response.clone();caches.open(url.pathname.includes('/assets/creations/')?IMAGE_CACHE:CACHE).then(cache=>cache.put(request,copy))}
    return response;
  })));
});
