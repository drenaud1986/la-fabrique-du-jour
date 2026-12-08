// Dessins à imprimer de La Fabrique du Jour (coloriages et modèles), en SVG vectoriel.
// Une page A4 portrait = viewBox 0 0 210 297 (millimètres). Aucun texte dans les dessins :
// le même PDF sert en français et en anglais. Rendu en PDF par outils/creer-coloriages.js.
'use strict';

const TRAIT='#2b2730';
const r2=n=>Math.round(n*100)/100;
const pied=(x=105,ancre='middle')=>`<text x="${x}" y="292" font-family="Trebuchet MS, system-ui, sans-serif" font-size="3.6" fill="#8a8290" stroke="none" text-anchor="${ancre}">La Fabrique du Jour</text>`;
const page=(contenu,piedPage=pied())=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm" fill="none" stroke="${TRAIT}" stroke-linecap="round" stroke-linejoin="round">${contenu}${piedPage}</svg>`;
const cadre=(h=270)=>`<rect x="10" y="10" width="190" height="${h}" rx="7" stroke-width="0.8"/>`;

// ---------- Mandala ----------
function mandala(){
  const cx=105,cy=145;
  const P=(r,a)=>`${r2(cx+r*Math.sin(a))},${r2(cy-r*Math.cos(a))}`;
  const petalePointu=(r1,r2_,a,w)=>{const rm=r1+(r2_-r1)*.45;return `M${P(r1,a-w)} C${P(rm,a-w*1.25)} ${P(r2_-(r2_-r1)*.2,a-w*.45)} ${P(r2_,a)} C${P(r2_-(r2_-r1)*.2,a+w*.45)} ${P(rm,a+w*1.25)} ${P(r1,a+w)} Z`};
  const petaleRond=(r1,r2_,a,w)=>{const rm=r1+(r2_-r1)*.5;return `M${P(r1,a-w)} C${P(rm,a-w*1.15)} ${P(r2_,a-w*.95)} ${P(r2_,a)} C${P(r2_,a+w*.95)} ${P(rm,a+w*1.15)} ${P(r1,a+w)} Z`};
  const tour=(n,f,decal=0)=>Array.from({length:n},(_,i)=>f(2*Math.PI*(i+decal)/n)).join('');
  const chemin=(d,sw=.6)=>`<path d="${d}" fill="#fff" stroke-width="${sw}"/>`;
  const cercle=(r,sw=.6)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke-width="${sw}"/>`;
  let s='';
  // De l'extérieur vers l'intérieur : chaque forme blanche cache ce qui est derrière.
  s+=tour(16,a=>chemin(petalePointu(70,93,a,Math.PI/16*0.95)),.5);
  s+=tour(16,a=>chemin(petalePointu(78,88,a,Math.PI/16*0.5)),.5);
  s+=tour(16,a=>chemin(petaleRond(52,82,a,Math.PI/16)));
  s+=tour(16,a=>chemin(petaleRond(58,76,a,Math.PI/16*0.55)));
  s+=tour(16,a=>`<circle cx="${P(67,a).split(',')[0]}" cy="${P(67,a).split(',')[1]}" r="2.2" fill="#fff" stroke-width=".5"/>`);
  s+=cercle(52,.7);
  s+=tour(24,a=>`<circle cx="${P(47,a).split(',')[0]}" cy="${P(47,a).split(',')[1]}" r="3.4" fill="#fff" stroke-width=".55"/>`);
  s+=cercle(43,.7);
  s+=tour(12,a=>chemin(petalePointu(20,43,a,Math.PI/12)));
  s+=tour(12,a=>chemin(petalePointu(24,38,a,Math.PI/12*.5)));
  s+=tour(12,a=>chemin(petaleRond(22,34,a,Math.PI/12*.55)),.5);
  s+=cercle(20,.7);
  s+=tour(8,a=>chemin(petaleRond(7,18,a,Math.PI/8)));
  s+=cercle(7,.7);
  s+=cercle(3,.5);
  // Coins : quarts de rosace pour remplir la page.
  const coin=(x,y,depart)=>{let c='';for(const [r,n] of [[22,6],[14,4]]){for(let i=0;i<=n;i++){const a=depart+Math.PI/2*i/n;const ax=x+r*Math.cos(a),ay=y+r*Math.sin(a);c+=`<circle cx="${r2(ax)}" cy="${r2(ay)}" r="${r===22?3.4:2.6}" fill="#fff" stroke-width=".5"/>`}}
    c+=`<path d="M${x+8*Math.cos(depart)},${y+8*Math.sin(depart)} A8,8 0 0 1 ${r2(x+8*Math.cos(depart+Math.PI/2))},${r2(y+8*Math.sin(depart+Math.PI/2))}" stroke-width=".6"/>`;return c};
  s+=coin(10,10,0)+coin(200,10,Math.PI/2)+coin(200,280,Math.PI)+coin(10,280,Math.PI*1.5);
  return page(cadre()+s);
}

// ---------- Coloriage par numéros : montgolfières ----------
function numeros(){
  const num=(x,y,n,t=5.5)=>`<text x="${x}" y="${y}" font-family="Trebuchet MS, system-ui, sans-serif" font-size="${t}" fill="#6b6470" stroke="none" text-anchor="middle" dominant-baseline="central">${n}</text>`;
  let s=`<defs><clipPath id="cadre"><rect x="10" y="10" width="190" height="245" rx="7"/></clipPath>`;
  // Enveloppe des ballons
  const enveloppe=(cx,top,k)=>`M${cx},${top} C${cx+32*k},${top} ${cx+50*k},${top+28*k} ${cx+48*k},${top+56*k} C${cx+46*k},${top+80*k} ${cx+28*k},${top+98*k} ${cx+16*k},${top+114*k} L${cx-16*k},${top+114*k} C${cx-28*k},${top+98*k} ${cx-46*k},${top+80*k} ${cx-48*k},${top+56*k} C${cx-50*k},${top+28*k} ${cx-32*k},${top} ${cx},${top} Z`;
  s+=`<clipPath id="b1"><path d="${enveloppe(118,40,1)}"/></clipPath><clipPath id="b2"><path d="${enveloppe(52,62,.42)}"/></clipPath></defs>`;
  s+=`<g clip-path="url(#cadre)">`;
  // Soleil (2) avec rayons
  s+=`<circle cx="38" cy="36" r="13" stroke-width=".7"/>`+Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<path d="M${r2(38+17*Math.cos(a))},${r2(36+17*Math.sin(a))} L${r2(38+23*Math.cos(a))},${r2(36+23*Math.sin(a))}" stroke-width=".7"/>`}).join('')+num(38,36,2);
  // Nuages (restent blancs) : contour de l'union des cercles
  const nuage=(x,y,k)=>{const c=[[0,0,9],[10,-5,11],[22,0,9],[11,4,8]].map(([dx,dy,r])=>[x+dx*k,y+dy*k,r*k]);return c.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" stroke-width="1.4" fill="#fff"/>`).join('')+c.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" stroke="none"/>`).join('')};
  s+=nuage(150,30,1)+nuage(18,146,.8)+nuage(160,150,.7);
  // Collines : 4 (claire) derrière, 5 (foncée) devant
  s+=`<path d="M5,232 C40,196 80,204 110,218 C140,232 170,196 205,206 L205,260 L5,260 Z" fill="#fff" stroke-width=".7"/>`+num(60,222,4)+num(175,222,4);
  s+=`<path d="M5,246 C50,226 90,236 120,244 C150,252 175,236 205,238 L205,260 L5,260 Z" fill="#fff" stroke-width=".7"/>`+num(100,250,5);
  // Arbres ronds (5) et troncs (6)
  for(const [x,y,k] of [[30,214,1],[44,219,.8],[160,212,.9]])s+=`<path d="M${x},${y} L${x},${y+8*k}" stroke-width="1.6"/><circle cx="${x}" cy="${y-5*k}" r="${7*k}" fill="#fff" stroke-width=".7"/>`+num(x,y-5*k,5,4.5*k+1);
  s+=`</g>`;
  // Grand ballon : quartiers 3 et 2 alternés
  s+=`<path d="${enveloppe(118,40,1)}" fill="#fff" stroke-width=".8"/>`;
  s+=`<g clip-path="url(#b1)">`+[13,29].map(rx=>`<ellipse cx="118" cy="98" rx="${rx}" ry="70" stroke-width=".7"/>`).join('')+`<path d="M60,140 C90,146 146,146 176,140" stroke-width=".7"/></g>`;
  s+=num(118,90,3)+num(97,92,2)+num(139,92,2)+num(78,96,3)+num(158,96,3)+num(118,148,6);
  // Cordes et nacelle (6)
  s+=`<path d="M103,154 L109,178 M133,154 L127,178 M112,154 L113,178 M124,154 L123,178" stroke-width=".6"/>`;
  s+=`<rect x="106" y="178" width="24" height="16" rx="2.5" fill="#fff" stroke-width=".8"/><path d="M106,185 L130,185" stroke-width=".5"/>`+num(118,189.5,6,4.5);
  // Petit ballon au loin
  s+=`<path d="${enveloppe(52,62,.42)}" fill="#fff" stroke-width=".7"/><g clip-path="url(#b2)">`+[7].map(rx=>`<ellipse cx="52" cy="86" rx="${rx}" ry="30" stroke-width=".6"/>`).join('')+`</g>`;
  s+=num(52,84,3,4)+num(41,85,2,3.6)+num(63,85,2,3.6);
  s+=`<path d="M46,110 L48,118 M58,110 L56,118" stroke-width=".5"/><rect x="47" y="118" width="10" height="7" rx="1.2" fill="#fff" stroke-width=".6"/>`+num(52,121.5,6,3.4);
  // Oiseaux
  for(const [x,y] of [[170,72],[180,80],[160,84]])s+=`<path d="M${x-4},${y} Q${x-2},${y-3} ${x},${y} Q${x+2},${y-3} ${x+4},${y}" stroke-width=".6"/>`;
  // Le ciel (1)
  s+=num(88,30,1)+num(178,56,1)+num(28,160,1)+num(176,118,1)+num(70,186,1)+num(165,182,1);
  s+=`<rect x="10" y="10" width="190" height="245" rx="7" stroke-width=".8"/>`;
  // Légende : ronds à colorier avec ses propres couleurs
  for(let i=0;i<6;i++){const x=27+i*31;s+=num(x-10,271,i+1,6)+`<circle cx="${x}" cy="271" r="7" stroke-width=".7"/>`}
  return page(s);
}

// ---------- Coloriage de printemps : jardin ----------
function printemps(){
  let s='';
  const tulipe=(x,y,k)=>`<path d="M${x},${y} C${x-1},${y+30*k} ${x+1},${y+50*k} ${x},${y+70*k}" stroke-width=".8"/>`+
    `<path d="M${x},${y+52*k} C${x-14*k},${y+44*k} ${x-18*k},${y+30*k} ${x-16*k},${y+22*k} C${x-8*k},${y+30*k} ${x-2*k},${y+40*k} ${x},${y+52*k} Z" fill="#fff" stroke-width=".7"/>`+
    `<path d="M${x-9*k},${y-14*k} C${x-11*k},${y} ${x-6*k},${y+4*k} ${x},${y+4*k} C${x+6*k},${y+4*k} ${x+11*k},${y} ${x+9*k},${y-14*k} L${x+4.5*k},${y-8*k} L${x},${y-16*k} L${x-4.5*k},${y-8*k} Z" fill="#fff" stroke-width=".7"/>`+
    `<path d="M${x},${y-16*k} C${x-2*k},${y-8*k} ${x-2*k},${y-2*k} ${x},${y+4*k}" stroke-width=".5"/>`;
  const marguerite=(x,y,k,n=12)=>{let p=`<path d="M${x},${y} C${x+1},${y+25*k} ${x-1},${y+45*k} ${x},${y+64*k}" stroke-width=".8"/>`+
    `<path d="M${x},${y+40*k} C${x+12*k},${y+30*k} ${x+18*k},${y+30*k} ${x+20*k},${y+26*k} C${x+16*k},${y+38*k} ${x+8*k},${y+42*k} ${x},${y+40*k} Z" fill="#fff" stroke-width=".7"/>`;
    for(let i=0;i<n;i++){const a=i*360/n;p+=`<ellipse cx="${x}" cy="${y-9*k}" rx="${3.2*k}" ry="${7*k}" transform="rotate(${a} ${x} ${y})" fill="#fff" stroke-width=".6"/>`}
    return p+`<circle cx="${x}" cy="${y}" r="${4.6*k}" fill="#fff" stroke-width=".7"/><circle cx="${x}" cy="${y}" r="${2.2*k}" stroke-width=".4"/>`};
  const papillon=(x,y,k,rot)=>{const aile=sx=>`<path d="M${x},${y} C${x+sx*6*k},${y-20*k} ${x+sx*26*k},${y-22*k} ${x+sx*22*k},${y-4*k} C${x+sx*20*k},${y+2*k} ${x+sx*8*k},${y+2*k} ${x},${y} Z" fill="#fff" stroke-width=".7"/>`+
      `<path d="M${x},${y+1*k} C${x+sx*14*k},${y+4*k} ${x+sx*18*k},${y+16*k} ${x+sx*8*k},${y+17*k} C${x+sx*3*k},${y+17*k} ${x+sx*1*k},${y+8*k} ${x},${y+1*k} Z" fill="#fff" stroke-width=".7"/>`+
      `<circle cx="${x+sx*14*k}" cy="${y-9*k}" r="${3.6*k}" stroke-width=".5"/><circle cx="${x+sx*7.5*k}" cy="${y+9*k}" r="${2.2*k}" stroke-width=".5"/>`;
    return `<g transform="rotate(${rot} ${x} ${y})">`+aile(1)+aile(-1)+`<ellipse cx="${x}" cy="${y+3*k}" rx="${1.8*k}" ry="${9*k}" fill="#fff" stroke-width=".7"/><path d="M${x-1*k},${y-5*k} Q${x-4*k},${y-12*k} ${x-7*k},${y-13*k} M${x+1*k},${y-5*k} Q${x+4*k},${y-12*k} ${x+7*k},${y-13*k}" stroke-width=".5"/></g>`};
  // Soleil
  s+=`<circle cx="166" cy="42" r="14" stroke-width=".8"/><circle cx="166" cy="42" r="9" stroke-width=".5"/>`+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,b=a+Math.PI/12;return `<path d="M${r2(166+17*Math.cos(a-.12))},${r2(42+17*Math.sin(a-.12))} Q${r2(166+24*Math.cos(b-.1))},${r2(42+24*Math.sin(b-.1))} ${r2(166+25*Math.cos(a+.15))},${r2(42+25*Math.sin(a+.15))}" stroke-width=".7"/>`}).join('');
  // Nuages
  const nuage=(x,y,k)=>{const c=[[0,0,8],[9,-5,10],[20,0,8]].map(([dx,dy,r])=>[x+dx*k,y+dy*k,r*k]);return c.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" stroke-width="1.4" fill="#fff"/>`).join('')+c.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" stroke="none"/>`).join('')};
  s+=nuage(32,40,1)+nuage(98,30,.75);
  // Nichoir sur son poteau
  s+=`<path d="M40,150 L40,252" stroke-width="2.2"/><path d="M40,150 L40,252" stroke="#fff" stroke-width="1"/>`;
  s+=`<rect x="26" y="104" width="28" height="36" rx="1.5" fill="#fff" stroke-width=".8"/><path d="M21,108 L40,88 L59,108" fill="#fff" stroke-width=".9"/><path d="M24,108 L40,92 L56,108" stroke-width=".5"/><circle cx="40" cy="118" r="5" stroke-width=".7"/><path d="M36,130 L44,130" stroke-width="1.4"/><path d="M26,140 L54,140 L54,150 L26,150 Z" fill="#fff" stroke-width=".7"/>`;
  // Oiseau posé sur le toit
  s+=`<path d="M44,88 C46,80 56,78 60,84 L66,82 L61,87 C60,92 50,94 44,88 Z" fill="#fff" stroke-width=".7"/><circle cx="57" cy="84" r=".8" fill="${TRAIT}" stroke="none"/><path d="M48,88 C51,85 54,86 55,89" stroke-width=".5"/>`;
  // Papillons
  s+=papillon(98,82,1,-12)+papillon(150,112,.75,14)+papillon(70,60,.55,-20);
  // Cerf-volant et sa queue à nœuds
  s+=`<path d="M128,160 Q146,150 160,160 T190,156" stroke-width=".6"/>`+[[144,154],[160,160],[176,158]].map(([x,y])=>`<path d="M${x},${y} L${x-3},${y-4} L${x-3},${y+4} Z M${x},${y} L${x+3},${y-4} L${x+3},${y+4} Z" fill="#fff" stroke-width=".5"/>`).join('');
  s+=`<path d="M128,116 L142,136 L128,160 L114,136 Z" fill="#fff" stroke-width=".8"/><path d="M128,116 L128,160 M114,136 L142,136" stroke-width=".6"/>`;
  // Herbe
  let herbe='M10,258';for(let x=10;x<200;x+=5)herbe+=` L${x+2.5},${250-((x*7)%5)} L${x+5},258`;
  s+=`<path d="${herbe} L200,280 L10,280 Z" fill="#fff" stroke-width=".6"/>`;
  // Fleurs (devant le nichoir)
  s+=tulipe(70,196,1)+marguerite(92,186,1)+tulipe(116,206,.85)+marguerite(140,178,1.1)+tulipe(164,198,1)+marguerite(184,210,.8,10)+marguerite(18,214,.7,10);
  // Escargot dans l'herbe
  s+=`<path d="M96,262 C100,256 132,256 136,262 C136,266 98,266 96,262 Z" fill="#fff" stroke-width=".7"/><path d="M98,260 L92,250 M100,259 L98,249" stroke-width=".6"/><circle cx="92" cy="249.5" r="1" fill="#fff" stroke-width=".5"/><circle cx="98" cy="248.5" r="1" fill="#fff" stroke-width=".5"/>`;
  let sp='';for(let t=0;t<=6*Math.PI;t+=.15){const r=.6+t*.55;sp+=(sp?' L':'M')+r2(118+r*Math.cos(t))+','+r2(250+r*Math.sin(t))}
  s+=`<circle cx="118" cy="250" r="12" fill="#fff" stroke-width=".8"/><path d="${sp}" stroke-width=".6"/>`;
  return page(cadre()+s);
}

// ---------- Escape game : roue de chiffrement et cartes ----------
function roue(){
  const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const disque=(cx,cy,rExt,rInt,rLettre,t,centre)=>{let d=`<circle cx="${cx}" cy="${cy}" r="${rExt}" stroke-width=".7" stroke-dasharray="2.2 1.6"/><circle cx="${cx}" cy="${cy}" r="${rInt}" stroke-width=".6"/>`;
    L.forEach((l,i)=>{const a=2*Math.PI*i/26,b=a+Math.PI/26;
      d+=`<path d="M${r2(cx+rInt*Math.sin(b))},${r2(cy-rInt*Math.cos(b))} L${r2(cx+(rExt-1.5)*Math.sin(b))},${r2(cy-(rExt-1.5)*Math.cos(b))}" stroke-width=".4"/>`;
      d+=`<text x="${r2(cx+rLettre*Math.sin(a))}" y="${r2(cy-rLettre*Math.cos(a))}" transform="rotate(${r2(a*180/Math.PI)} ${r2(cx+rLettre*Math.sin(a))} ${r2(cy-rLettre*Math.cos(a))})" font-family="Trebuchet MS, system-ui, sans-serif" font-weight="700" font-size="${t}" fill="${TRAIT}" stroke="none" text-anchor="middle" dominant-baseline="central">${l}</text>`});
    return d+centre};
  const croix=(cx,cy)=>`<path d="M${cx-3},${cy} L${cx+3},${cy} M${cx},${cy-3} L${cx},${cy+3}" stroke-width=".5"/><circle cx="${cx}" cy="${cy}" r="1" stroke-width=".4"/>`;
  // Page 1 : grand disque (lettres claires) et petit disque (lettres codées)
  let p1=disque(105,88,78,61,70,7,croix(105,88)+`<circle cx="105" cy="88" r="30" stroke-width=".4"/>`);
  p1+=disque(105,230,56,39,47.5,6,croix(105,230)+`<path d="M105,196 L99,206 L111,206 Z" stroke-width=".6"/>`+[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `<circle cx="${r2(105+22*Math.cos(a))}" cy="${r2(230+22*Math.sin(a))}" r="3" stroke-width=".4"/>`}).join(''));
  // Ciseaux près des traits de découpe
  const ciseaux=(x,y)=>`<g stroke-width=".5"><circle cx="${x}" cy="${y-1.6}" r="1.4"/><circle cx="${x}" cy="${y+1.6}" r="1.4"/><path d="M${x+1.2},${y-.9} L${x+6},${y+1.4} M${x+1.2},${y+.9} L${x+6},${y-1.4}"/></g>`;
  p1+=ciseaux(18,88)+ciseaux(40,230);
  const page1=page(p1,pied(12,'start'));
  // Page 2 : trois cartes d'épreuve (1, 2, 3) et la carte du cadenas
  const carte=(x,y,n)=>`<rect x="${x}" y="${y}" width="86" height="56" rx="5" stroke-width=".7" stroke-dasharray="2.2 1.6"/><rect x="${x+5}" y="${y+5}" width="76" height="46" rx="3.5" stroke-width=".5"/>`+
    `<circle cx="${x+22}" cy="${y+28}" r="12" stroke-width=".8"/><text x="${x+22}" y="${y+28.5}" font-family="Trebuchet MS, system-ui, sans-serif" font-weight="700" font-size="14" fill="${TRAIT}" stroke="none" text-anchor="middle" dominant-baseline="central">${n}</text>`+
    `<g transform="translate(${x+44} ${y+21})" stroke-width=".7"><circle cx="5" cy="7" r="5"/><circle cx="5" cy="7" r="1.8"/><path d="M10,7 L30,7 M24,7 L24,12 M28,7 L28,11"/></g>`+
    `<path d="M${x+44},${y+40} L${x+74},${y+40}" stroke-width=".4" stroke-dasharray="1 1.4"/>`;
  let p2=carte(14,16,1)+carte(110,16,2)+carte(14,82,3);
  // Cadenas avec trois cases pour le code
  p2+=`<rect x="110" y="82" width="86" height="56" rx="5" stroke-width=".7" stroke-dasharray="2.2 1.6"/><g transform="translate(153 96)" stroke-width=".8"><path d="M-8,10 L-8,3 C-8,-6 8,-6 8,3 L8,10"/><rect x="-12" y="10" width="24" height="18" rx="3" fill="#fff"/><circle cx="0" cy="18" r="2"/><path d="M0,20 L0,24"/></g>`;
  p2+=[0,1,2].map(i=>`<rect x="${122+i*22}" y="126" width="18" height="8" rx="1.5" stroke-width=".6"/>`).join('').replace(/y="126"/g,'y="126"');
  // Grande grille de code à remplir (message codé)
  p2+=`<rect x="14" y="150" width="182" height="126" rx="5" stroke-width=".7"/>`;
  for(let l=0;l<5;l++)for(let c=0;c<14;c++)p2+=`<rect x="${20+c*12.4}" y="${158+l*23}" width="10" height="11" rx="1.2" stroke-width=".4"/><path d="M${20+c*12.4},${174+l*23} L${30+c*12.4},${174+l*23}" stroke-width=".3"/>`;
  return [page1,page(p2,pied(12,'start'))];
}

module.exports={
  'coloriage-mandala':{titre:'Coloriage mandala',fichier:'coloriage.pdf',pages:()=>[mandala()]},
  'coloriage-numeros':{titre:'Coloriage par numéros, montgolfières',fichier:'coloriage.pdf',pages:()=>[numeros()]},
  'coloriage-printemps':{titre:'Coloriage du jardin de printemps',fichier:'coloriage.pdf',pages:()=>[printemps()]},
  'journee-escape-game':{titre:'Journée escape game, roue de chiffrement et cartes',fichier:'modele.pdf',pages:roue},
};
