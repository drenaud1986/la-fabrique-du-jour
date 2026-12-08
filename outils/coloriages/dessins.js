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

// ---------- Coloriage de vacances : la plage ----------
function plage(){
  let s='';
  // Soleil et nuage
  s+=`<circle cx="168" cy="40" r="13" stroke-width=".8"/>`+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${r2(168+17*Math.cos(a))},${r2(40+17*Math.sin(a))} L${r2(168+(i%2?21:24)*Math.cos(a))},${r2(40+(i%2?21:24)*Math.sin(a))}" stroke-width=".8"/>`}).join('');
  const nuage=(x,y,k)=>{const c=[[0,0,8],[9,-5,10],[20,0,8]].map(([dx,dy,r])=>[x+dx*k,y+dy*k,r*k]);return c.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" stroke-width="1.4" fill="#fff"/>`).join('')+c.map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" stroke="none"/>`).join('')};
  s+=nuage(34,40,1)+nuage(96,28,.7);
  // Mouettes
  for(const [x,y] of [[120,56],[132,62],[110,66]])s+=`<path d="M${x-4},${y} Q${x-2},${y-3} ${x},${y} Q${x+2},${y-3} ${x+4},${y}" stroke-width=".6"/>`;
  // Mer : horizon, vagues
  s+=`<path d="M10,96 L200,96" stroke-width=".7"/>`;
  for(const [y,d] of [[118,0],[136,6],[152,2]]){let p=`M${12+d},${y}`;for(let x=12+d;x<186;x+=12)p+=` q3,-3 6,0 q3,3 6,0`;s+=`<path d="${p}" stroke-width=".55"/>`}
  // Voilier sur l'horizon
  s+=`<path d="M48,100 L92,100 L86,110 L54,110 Z" fill="#fff" stroke-width=".8"/><path d="M70,100 L70,64" stroke-width=".8"/><path d="M71,66 L71,97 L90,97 Z" fill="#fff" stroke-width=".7"/><path d="M69,70 L69,97 L54,97 Z" fill="#fff" stroke-width=".7"/><path d="M70,64 L78,67 L70,70" fill="#fff" stroke-width=".6"/>`;
  // Rivage (le sable commence ici)
  s+=`<path d="M10,166 C40,158 70,172 105,164 C140,156 170,170 200,162 L200,280 L10,280 Z" fill="#fff" stroke-width=".8"/>`;
  // Parasol
  s+=`<path d="M150,176 L150,240" stroke-width="2.2"/><path d="M150,176 L150,240" stroke="#fff" stroke-width="1"/>`;
  const bords=[112,127,142,158,173,188];
  let toile=`M112,186 C118,158 182,158 188,186`;for(let i=bords.length-1;i>0;i--){const a=bords[i],b=bords[i-1];toile+=` Q${(a+b)/2},180 ${b},186`}
  s+=`<path d="${toile} Z" fill="#fff" stroke-width=".8"/>`+bords.slice(1,-1).map(x=>`<path d="M150,162 Q${150+(x-150)*.7},172 ${x},186" stroke-width=".6"/>`).join('')+`<circle cx="150" cy="161" r="2" fill="#fff" stroke-width=".6"/>`;
  // Serviette rayée sous le parasol
  s+=`<path d="M104,228 L176,225 L180,251 L108,254 Z" fill="#fff" stroke-width=".8"/>`+[1,2,3,4,5].map(i=>{const t=i/6;return `<path d="M${r2(104+72*t)},${r2(228-3*t)} L${r2(108+72*t)},${r2(254-3*t)}" stroke-width=".55"/>`}).join('');
  // Paire de tongs
  for(const x of [80,95])s+=`<path d="M${x},176 C${x+7},176 ${x+7},196 ${x+4},198 C${x+1},200 ${x-4},199 ${x-4},192 C${x-4},184 ${x-6},176 ${x},176 Z" fill="#fff" stroke-width=".7"/><path d="M${x-4},186 L${x+1},181 L${x+5},186" stroke-width=".7"/>`;
  // Ballon de plage
  s+=`<circle cx="120" cy="208" r="10" fill="#fff" stroke-width=".8"/><path d="M120,198 C113,202 113,214 120,218 M120,198 C127,202 127,214 120,218 M110,208 C115,205 125,205 130,208" stroke-width=".6"/>`;
  // Château de sable
  s+=`<path d="M22,256 L22,226 L28,226 L28,222 L34,222 L34,226 L40,226 L40,222 L46,222 L46,226 L52,226 L52,222 L58,222 L58,226 L64,226 L64,256 Z" fill="#fff" stroke-width=".8"/>`;
  s+=`<path d="M16,256 L16,210 L22,210 L22,206 L27,206 L27,210 L32,210 L32,256 Z" fill="#fff" stroke-width=".8"/><path d="M54,256 L54,210 L59,210 L59,206 L64,206 L64,210 L70,210 L70,256 Z" fill="#fff" stroke-width=".8"/>`;
  s+=`<path d="M24,206 L24,194 L31,197 L24,200 M62,206 L62,194 L69,197 L62,200" fill="#fff" stroke-width=".6"/><path d="M37,256 L37,244 C37,238 49,238 49,244 L49,256" fill="#fff" stroke-width=".7"/><circle cx="43" cy="234" r="2.4" stroke-width=".5"/>`;
  // Seau et pelle
  s+=`<path d="M78,238 L98,238 L95,258 L81,258 Z" fill="#fff" stroke-width=".8"/><path d="M79,240 C80,228 96,228 97,240" stroke-width=".6"/><path d="M78,244 L98,244" stroke-width=".5"/>`;
  s+=`<path d="M100,226 L92,248" stroke-width="1.2"/><path d="M88,246 L96,250 L92,258 L85,254 Z" fill="#fff" stroke-width=".7"/>`;
  // Cornet de glace planté dans le sable, deux boules
  s+=`<path d="M184,259 L196,259 L190,277 Z" fill="#fff" stroke-width=".7"/><path d="M186,263 L194,263 M187,267 L193,267 M188,271 L192,271" stroke-width=".4"/><circle cx="190" cy="254" r="6" fill="#fff" stroke-width=".7"/><circle cx="190" cy="245" r="5" fill="#fff" stroke-width=".7"/>`;
  // Étoile de mer, coquillage, crabe
  const etoile=(x,y,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?' L':'M')+r2(x+rr*Math.cos(a))+','+r2(y+rr*Math.sin(a))}return `<path d="${p} Z" fill="#fff" stroke-width=".7"/>`};
  s+=etoile(34,270,8)+`<circle cx="31" cy="268" r=".8" stroke-width=".4"/><circle cx="37" cy="268" r=".8" stroke-width=".4"/><circle cx="34" cy="273" r=".8" stroke-width=".4"/>`;
  s+=`<path d="M62,276 C56,276 54,264 66,262 C78,264 76,276 70,276 Z" fill="#fff" stroke-width=".7"/><path d="M66,262 L64,276 M66,262 L68,276 M66,262 L60,275 M66,262 L72,275" stroke-width=".45"/>`;
  s+=`<ellipse cx="128" cy="272" rx="10" ry="6" fill="#fff" stroke-width=".8"/><path d="M119,270 L112,264 L110,268 M119,270 L112,261 M137,270 L144,264 L146,268 M137,270 L144,261 M121,276 L116,279 M124,277 L121,280 M135,276 L140,279 M132,277 L135,280" stroke-width=".6"/><path d="M125,266 L124,261 M131,266 L132,261" stroke-width=".5"/><circle cx="124" cy="260" r="1.2" fill="#fff" stroke-width=".5"/><circle cx="132" cy="260" r="1.2" fill="#fff" stroke-width=".5"/>`;
  return page(cadre()+s);
}

// ---------- Carnet de bons pour : coupons vierges ----------
function coupons(){
  const coeur=(x,y,k)=>`<path d="M${x},${y+3*k} C${x-5*k},${y-1*k} ${x-4*k},${y-6*k} ${x},${y-3*k} C${x+4*k},${y-6*k} ${x+5*k},${y-1*k} ${x},${y+3*k} Z" stroke-width=".6"/>`;
  const etoile=(x,y,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?' L':'M')+r2(x+rr*Math.cos(a))+','+r2(y+rr*Math.sin(a))}return `<path d="${p} Z" stroke-width=".6"/>`};
  const fleur=(x,y,r)=>Array.from({length:5},(_,i)=>{const a=i*2*Math.PI/5;return `<circle cx="${r2(x+r*Math.cos(a))}" cy="${r2(y+r*Math.sin(a))}" r="${r*.75}" stroke-width=".5"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="${r*.6}" fill="#fff" stroke-width=".5"/>`;
  const soleil=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke-width=".6"/>`+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<path d="M${r2(x+(r+1.2)*Math.cos(a))},${r2(y+(r+1.2)*Math.sin(a))} L${r2(x+(r+3)*Math.cos(a))},${r2(y+(r+3)*Math.sin(a))}" stroke-width=".6"/>`}).join('');
  const motifs=[(x,y)=>coeur(x,y,1.6),(x,y)=>etoile(x,y,5),(x,y)=>fleur(x,y,2.6),(x,y)=>soleil(x,y,3)];
  let s='';
  for(let r=0;r<4;r++)for(let c=0;c<2;c++){const x=14+c*94,y=14+r*68,i=r*2+c,m=motifs[i%4];
    s+=`<rect x="${x}" y="${y}" width="88" height="62" rx="5" stroke-width=".7" stroke-dasharray="2.2 1.6"/><rect x="${x+4}" y="${y+4}" width="80" height="54" rx="3.5" stroke-width=".55"/>`;
    s+=m(x+13,y+14)+m(x+75,y+48);
    // Grand rond pour un dessin, trois lignes pour écrire
    s+=`<circle cx="${x+70}" cy="${y+18}" r="8" stroke-width=".5" stroke-dasharray="1 1.2"/>`;
    for(let l=0;l<3;l++)s+=`<path d="M${x+10},${y+30+l*8} L${x+(l===2?60:78)},${y+30+l*8}" stroke-width=".35"/>`;
  }
  return page(s,pied(105));
}

// ---------- Coloriage des fonds marins ----------
function fondsMarins(){
  let s='';
  const etoile=(x,y,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?' L':'M')+r2(x+rr*Math.cos(a))+','+r2(y+rr*Math.sin(a))}return `<path d="${p} Z" fill="#fff" stroke-width=".7"/>`};
  // Poisson : d = 1 vers la droite, -1 vers la gauche; la queue d'abord, le corps blanc la recouvre.
  const poisson=(x,y,k,d,rayures=true)=>{const X=v=>r2(x+d*v*k),Y=v=>r2(y+v*k);
    let p=`<path d="M${X(-10)},${Y(0)} L${X(-19)},${Y(-7)} L${X(-16.5)},${Y(0)} L${X(-19)},${Y(7)} Z" fill="#fff" stroke-width=".7"/>`;
    p+=`<path d="M${X(-4)},${Y(-7.5)} C${X(-1)},${Y(-12)} ${X(5)},${Y(-12)} ${X(7)},${Y(-8)}" fill="#fff" stroke-width=".6"/>`;
    p+=`<path d="M${X(-12)},${Y(0)} C${X(-6)},${Y(-10)} ${X(10)},${Y(-9)} ${X(15)},${Y(0)} C${X(10)},${Y(9)} ${X(-6)},${Y(10)} ${X(-12)},${Y(0)} Z" fill="#fff" stroke-width=".8"/>`;
    if(rayures)p+=[-3,4].map(v=>`<path d="M${X(v)},${Y(-8.4)} C${X(v+2.5)},${Y(-3)} ${X(v+2.5)},${Y(3)} ${X(v)},${Y(8.6)}" stroke-width=".55"/>`).join('');
    p+=`<circle cx="${X(9.5)}" cy="${Y(-2)}" r="${r2(1.7*k)}" fill="#fff" stroke-width=".55"/><circle cx="${X(9.8)}" cy="${Y(-2)}" r="${r2(.5*k)}" stroke-width=".5"/>`;
    p+=`<path d="M${X(2)},${Y(2)} C${X(4)},${Y(5)} ${X(6)},${Y(5)} ${X(6)},${Y(3)}" stroke-width=".5"/>`;
    return p};
  const bulle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke-width=".55"/><path d="M${r2(x-r*.45)},${r2(y-r*.15)} A${r2(r*.5)},${r2(r*.5)} 0 0 1 ${r2(x-r*.1)},${r2(y-r*.5)}" stroke-width=".4"/>`;
  // Surface de l'eau
  let surf='M10,24';for(let x=10;x<200;x+=10)surf+=` q2.5,-2.5 5,0 q2.5,2.5 5,0`;s+=`<path d="${surf}" stroke-width=".7"/>`;
  // Algues (derrière le sable et les coraux)
  const algue=(x0,h,phase)=>{const base=278,n=12;let g='',dr='';for(let i=0;i<=n;i++){const t=i/n,y=r2(base-h*t),o=5*Math.sin(phase+t*Math.PI*2.4),w=3.2*(1-t*.75);g+=(i?' L':'M')+r2(x0+o-w)+','+y;dr=` L${r2(x0+o+w)},${y}`+dr}return `<path d="${g}${dr} Z" fill="#fff" stroke-width=".7"/>`};
  s+=algue(20,96,0)+algue(31,74,1.6)+algue(188,84,.8);
  // Sable du fond
  s+=`<path d="M10,246 C40,238 64,252 100,246 C134,240 162,252 200,244 L200,280 L10,280 Z" fill="#fff" stroke-width=".8"/>`;
  for(const [x,y] of [[40,262],[72,270],[118,258],[150,272],[192,262],[22,272]])s+=`<circle cx="${x}" cy="${y}" r=".7" stroke-width=".4"/>`;
  // Corail éventail
  const cx=104,cy=246;s+=`<path d="M${cx-32},${cy} A32,32 0 0 1 ${cx+32},${cy} Z" fill="#fff" stroke-width=".8"/>`;
  for(let i=1;i<8;i++){const a=Math.PI*i/8;s+=`<path d="M${cx},${cy} L${r2(cx-31*Math.cos(a))},${r2(cy-31*Math.sin(a))}" stroke-width=".45"/>`}
  for(const r of [12,22])s+=`<path d="M${cx-r},${cy} A${r},${r} 0 0 1 ${cx+r},${cy}" stroke-width=".45"/>`;
  s+=`<path d="M${cx-4},${cy} L${cx-4},${cy+10} L${cx+4},${cy+10} L${cx+4},${cy} Z" fill="#fff" stroke-width=".7"/>`;
  // Éponges en tubes
  for(const [x,h,w] of [[142,44,10],[154,58,11],[167,36,9]])s+=`<path d="M${x},258 L${x},${258-h} C${x},${258-h-3} ${x+w},${258-h-3} ${x+w},${258-h} L${x+w},258 Z" fill="#fff" stroke-width=".8"/><ellipse cx="${x+w/2}" cy="${258-h}" rx="${w/2-1.6}" ry="1.6" stroke-width=".5"/>`;
  // Corail cerveau
  s+=`<path d="M44,262 C44,240 80,240 80,262 Z" fill="#fff" stroke-width=".8"/><path d="M49,258 C52,250 56,256 60,250 C64,256 68,250 72,256 M52,254 C56,246 64,246 68,250 M48,261 C54,256 60,262 66,258 C70,256 74,260 76,259" stroke-width=".45"/>`;
  // Étoile de mer, coquillage, rocher
  s+=etoile(132,266,8)+`<circle cx="129" cy="264" r=".8" stroke-width=".4"/><circle cx="135" cy="264" r=".8" stroke-width=".4"/><circle cx="132" cy="269" r=".8" stroke-width=".4"/>`;
  s+=`<path d="M86,276 C80,276 78,264 90,262 C102,264 100,276 94,276 Z" fill="#fff" stroke-width=".7"/><path d="M90,262 L88,276 M90,262 L92,276 M90,262 L84,275 M90,262 L96,275" stroke-width=".45"/>`;
  s+=`<path d="M160,274 C158,264 168,260 176,264 C184,262 188,270 184,276 Z" fill="#fff" stroke-width=".8"/>`;
  // Méduse
  for(const [x,ph] of [[33,0],[41,1],[49,2],[57,.5]]){let t=`M${x},76`;for(let y=76;y<106;y+=6)t+=` q${ph%2?3:-3},3 0,6`;s+=`<path d="${t}" stroke-width=".6"/>`}
  s+=`<path d="M28,76 C28,50 62,50 62,76 Q57.75,79.5 53.5,76 Q49.25,79.5 45,76 Q40.75,79.5 36.5,76 Q32.25,79.5 28,76 Z" fill="#fff" stroke-width=".8"/><path d="M34,68 C36,60 44,57 50,58" stroke-width=".45"/><circle cx="40" cy="66" r="1.4" stroke-width=".45"/><circle cx="52" cy="64" r="1" stroke-width=".45"/>`;
  // Tortue : nageoires et tête, puis carapace par-dessus
  const nag=(x,y,rx,ry,a)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="#fff" stroke-width=".7"/>`;
  s+=nag(108,82,13,5,-35)+nag(146,82,13,5,35)+nag(106,122,9,4,30)+nag(144,122,9,4,-30)+`<path d="M122,124 L125,133 L128,124 Z" fill="#fff" stroke-width=".6"/>`;
  s+=`<ellipse cx="125" cy="70" rx="7" ry="8" fill="#fff" stroke-width=".8"/><circle cx="122" cy="68" r="1.1" stroke-width=".5"/><circle cx="128" cy="68" r="1.1" stroke-width=".5"/><path d="M122.5,73 Q125,75 127.5,73" stroke-width=".45"/>`;
  s+=`<ellipse cx="125" cy="102" rx="20" ry="25" fill="#fff" stroke-width=".9"/><ellipse cx="125" cy="102" rx="15.5" ry="20.5" stroke-width=".5"/>`;
  const hx=[[125,90],[118,102],[132,102],[125,114]];s+=hx.map(([x,y])=>`<path d="M${x-5},${y} L${x-2.5},${y-5} L${x+2.5},${y-5} L${x+5},${y} L${x+2.5},${y+5} L${x-2.5},${y+5} Z" stroke-width=".5"/>`).join('');
  // Poissons
  s+=poisson(58,158,1.35,1)+poisson(162,168,1.2,-1)+poisson(176,48,.55,-1,false)+poisson(188,58,.5,-1,false)+poisson(172,64,.5,-1,false)+poisson(112,198,.7,1,false);
  // Bulles
  for(const [x,y,r] of [[82,40,2.2],[86,32,1.5],[80,52,1.2],[100,140,2.4],[106,130,1.6],[96,152,1.3],[70,118,1.8],[150,40,1.6],[30,190,1.6],[60,206,2.2],[144,198,1.8]])s+=bulle(x,y,r);
  return page(cadre()+s);
}

// ---------- Dominos illustrés : légende des points et 28 dominos ----------
function dominos(){
  const GRIS='#b9b2bd';
  const pos={0:[],1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
  const points=(n,x,y,e,r,coul)=>pos[n].map(([a,b])=>`<circle cx="${r2(x+a*e)}" cy="${r2(y+b*e)}" r="${r}" fill="${coul}" stroke="none"/>`).join('');
  let s='';
  // Légende : pour chaque nombre de points, une case vide où dessiner son image.
  for(let n=0;n<7;n++){const x=14+n*26.5,y=14;
    s+=`<rect x="${x}" y="${y}" width="10" height="10" rx="1.5" stroke-width=".6"/>`+points(n,x+5,y+5,2.7,.85,TRAIT);
    s+=`<path d="M${x+10.6},${y+5} L${x+11.8},${y+5}" stroke-width=".5"/><rect x="${x+12.2}" y="${y-.5}" width="11" height="11" rx="1.5" stroke-width=".5" stroke-dasharray="1 1"/>`}
  s+=`<path d="M14,33 L196,33" stroke-width=".35" stroke-dasharray="1.5 1.5"/>`;
  // 28 dominos : chaque paire de 0 à 6 une seule fois, points gris clair à recouvrir par les dessins.
  const paires=[];for(let a=0;a<7;a++)for(let b=a;b<7;b++)paires.push([a,b]);
  paires.forEach(([a,b],i)=>{const c=i%4,r=Math.floor(i/4),x=14+c*46,y=40+r*34;
    s+=`<rect x="${x}" y="${y}" width="44" height="22" rx="2.5" stroke-width=".7"/><path d="M${x+22},${y+3} L${x+22},${y+19}" stroke-width=".5"/>`;
    s+=points(a,x+11,y+11,5.2,1.3,GRIS)+points(b,x+33,y+11,5.2,1.3,GRIS)});
  return page(s,pied(105));
}

module.exports={
  'coloriage-fonds-marins':{titre:'Coloriage des fonds marins',fichier:'coloriage.pdf',pages:()=>[fondsMarins()]},
  'dominos-illustres':{titre:'Dominos illustrés, 28 dominos et légende',fichier:'modele.pdf',pages:()=>[dominos()]},
  'coloriage-mandala':{titre:'Coloriage mandala',fichier:'coloriage.pdf',pages:()=>[mandala()]},
  'coloriage-numeros':{titre:'Coloriage par numéros, montgolfières',fichier:'coloriage.pdf',pages:()=>[numeros()]},
  'coloriage-printemps':{titre:'Coloriage du jardin de printemps',fichier:'coloriage.pdf',pages:()=>[printemps()]},
  'journee-escape-game':{titre:'Journée escape game, roue de chiffrement et cartes',fichier:'modele.pdf',pages:roue},
  'coloriage-vacances':{titre:'Coloriage de vacances à la plage',fichier:'coloriage.pdf',pages:()=>[plage()]},
  'carnet-bons-pour':{titre:'Carnet de bons pour, coupons à remplir',fichier:'modele.pdf',pages:()=>[coupons()]},
};
