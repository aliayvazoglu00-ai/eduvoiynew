// QS 2027, THE 2027 ve ARWU 2026 resmî listeleri -> veri/sira.json: {okul:{q|t|a:[sıra,yıl],o:THE öğrenci sayısı (tam zamanlı eşdeğer)}}
// Kullanım: listeleri veri/ham-sr/ içine indir (arwu.json, qs.json, the2.html), sonra node kaynak/sira.mjs
// Listelerde adı farklı yazılan okullar (^ tam eşleşme, null eşleme yok):
import fs from 'fs';import ULKE from '../veri/ulkeler.mjs';
const EL={};const p=(k,s)=>s.trim().split('\n').forEach(l=>{const [i,n]=l.split(' = ');(EL[i.trim()]??={})[k]=n==='null'?null:n});
p('q',`universite-de-toulouse = Paul Sabatier
university-at-buffalo = University at Buffalo SUNY
stony-brook-university = Stony Brook University, State
the-new-school = The New School, New York
university-at-albany = University at Albany - State
binghamton-university = Binghamton University SUNY
miami-university-oxford = ^Miami University
university-of-miami = ^University of Miami
university-of-arkansas = University of Arkansas Fayetteville
california-polytechnic-state-university-san-luis-obispo = California Polytechnic State University
university-college-london = ^UCL
northumbria-university = Northumbria University
university-of-the-west-of-england = UWE Bristol
university-of-roehampton = University of Roehampton
queen-margaret-university = Queen Margaret University
ecole-polytechnique-federale-de-lausanne = EPFL
universita-della-svizzera-italiana = USI - Univ
zhaw-zurich-university-of-applied-sciences = (ZHAW)
nanyang-technological-university = Nanyang
lingnan-university = Lingnan
central-queensland-university = CQUniversity
university-of-new-england = University of New England Australia
freie-universitat-berlin = Freie Universitaet
karlsruhe-institute-of-technology = KIT, Karlsruhe
university-of-bonn = Universität Bonn
university-of-tubingen = Eberhard Karls
university-of-freiburg = Albert-Ludwigs
goethe-university-frankfurt = Goethe-University
university-of-wurzburg = Julius-Maximilians
tu-bergakademie-freiberg = Bergakademie Freiberg
hamburg-university-of-technology = TUHH
heinrich-heine-university-dusseldorf = University Duesseldorf
university-of-wuppertal = Bergische Universität Wuppertal
universitat-greifswald = Greifswald
chemnitz-university-of-technology = Technische Universität Chemnitz
university-of-bamberg = Bamberg
universite-paris-sciences-et-lettres = Université PSL
universite-paris-est-creteil = Créteil
universite-de-bretagne-occidentale = Bretagne Occidentale
universite-de-bourgogne = Bourgogne Europe
universite-de-rouen-normandie = Université de Rouen
hankuk-university-of-foreign-studies = HUFS
radboud-university-nijmegen = Radboud
uclouvain = (UCLouvain)
university-of-canterbury = University of Canterbury
trinity-college-dublin = Trinity College Dublin
university-of-bologna = Alma Mater Studiorum
marche-polytechnic-university = Politecnica delle Marche
polytechnic-university-of-bari = Politecnico di Bari
university-of-campania-luigi-vanvitelli = Vanvitelli
university-of-perugia = Perugia
university-of-chieti-pescara = Chieti Pescara
university-of-laquila = Aquila
uit-the-arctic-university-of-norway = Tromsø
tu-wien = Technische Universität Wien
university-of-salzburg = Paris Lodron
university-of-graz = Karl-Franzens
universitat-politecnica-de-catalunya = BarcelonaTech
universidad-europea-de-madrid = Universidad Europea
krakow-university-of-technology = Cracow University of Technology
warsaw-university-of-life-sciences = SGGW`);
p('t',`universite-de-toulouse = null
university-college-london = ^UCL
university-of-the-west-of-england = UWE Bristol
purdue-university-main-campus = Purdue University West Lafayette
pennsylvania-state-university-main-campus = Penn State (Main campus)
northeastern-university = Northeastern University, US
university-of-missouri-columbia = Mizzou
university-at-albany = SUNY University at Albany
binghamton-university = SUNY Binghamton
south-dakota-school-of-mines-and-technology = South Dakota Mines
nanyang-technological-university = Nanyang
university-of-new-brunswick = University of New Brunswick UNB
university-of-shizuoka = ^University of Shizuoka
lingnan-university = Lingnan
uclouvain = Université Catholique de Louvain
universite-paris-sciences-et-lettres = PSL Research
mines-saint-etienne = Mines de Saint-Étienne
institut-national-des-sciences-appliquees-de-lyon = (INSA Lyon)
universite-de-bourgogne = Bourgogne Europe
universite-de-rennes = University of Rennes 1
university-of-salzburg = Paris Lodron
university-of-rome-tor-vergata = Tor Vergata
universita-degli-studi-del-piemonte-orientale-amedeo-avogadro = Eastern Piedmont
roma-tre-university = University of Rome III
university-of-urbino = Urbino
universitat-politecnica-de-valencia = Polytechnic University of Valencia
universidad-europea-de-madrid = Universidad Europea
universidad-loyola-andalucia = Universidad Loyola
universidad-politecnica-de-cartagena = Cartagena
royal-college-of-surgeons-in-ireland = RCSI
universidade-politecnica-de-viana-do-castelo = Viana do Castelo
universidade-tecnica-do-porto = Polytechnic Institute of Porto
jan-evangelista-purkyne-university-in-usti-nad-labem = Purkyně
medical-university-of-silesia = Medical University of Silesia
krakow-university-of-technology = Krakow University of Technology
warsaw-university-of-life-sciences = SGGW
jan-kochanowski-university = Jan Kochanowski
miami-university-oxford = null
university-of-miami = ^University of Miami`);
p('a',`universite-de-toulouse = Paul Sabatier
ohio-state-university-main-campus = Ohio State University, Columbus
purdue-university-main-campus = Purdue University, West
pennsylvania-state-university-main-campus = Pennsylvania State University, Univ
rutgers-university-new-brunswick = Rutgers, The State University of New Jersey - New
louisiana-state-university-and-agricultural-and-mechanical-college = Louisiana State University, Baton
university-at-buffalo = University at Buffalo
university-of-new-mexico-main-campus = University of New Mexico
university-of-arkansas = Arkansas at Fayetteville
the-university-of-alabama = Alabama, Tuscaloosa
montana-state-university = Montana State University, Bozeman
universite-paris-sciences-et-lettres = PSL University
ecole-polytechnique-federale-de-lausanne = Technology Lausanne
universite-du-quebec-a-montreal = Quebec Montreal
technische-universitat-dresden = Dresden University of Technology
university-of-gottingen = Goettingen
university-of-munster = Muenster
university-of-tubingen = Tuebingen
heinrich-heine-university-dusseldorf = Duesseldorf
university-of-wurzburg = Wuerzburg
martin-luther-university-halle-wittenberg = Halle-Wittenberg
university-of-lubeck = Luebeck
otto-von-guericke-universitat-magdeburg = University of Magdeburg
norwegian-university-of-science-and-technology = NTNU
uclouvain = Catholic University of Louvain
tu-wien = Vienna University of Technology
universita-cattolica-del-sacro-cuore = Sacred Heart
universitat-politecnica-de-valencia = Polytechnic University of Valencia
universidad-politecnica-de-madrid = Polytechnic University of Madrid
royal-college-of-surgeons-in-ireland = RCSI
adam-mickiewicz-university-in-poznan = Adam Mickiewicz
miami-university-oxford = null
university-of-miami = ^University of Miami`);

const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const h=fs.readFileSync('veri/ham-sr/the2.html','utf8');const i=h.indexOf('"rankingsData":{"data":[');let j=i+'"rankingsData":{"data":'.length,d=0,q=0,k=j;for(;;k++){const c=h[k];if(q){if(c==='\\')k++;else if(c==='"')q=0}else if(c==='"')q=1;else if(c==='[')d++;else if(c===']'){if(!--d){k++;break}}}
const the=JSON.parse(h.slice(j,k)).map(x=>[x.rank,x.name,x.location,x.aliases,x.stats_number_students,x.stats_pc_intl_students,x.stats_student_staff_ratio]);
const qs=J('veri/ham-sr/qs.json').map(x=>[x[0],x[1],x[2],'',x[3]]),ar=J('veri/ham-sr/arwu.json').map(x=>[x[0],x[1],x[2],'']);console.log(the.length,qs.length,ar.length);
const C={US:'United States',GB:'United Kingdom',DE:'Germany',NL:'Netherlands',IT:'Italy',FR:'France',CH:'Switzerland',AT:'Austria',SE:'Sweden',NO:'Norway',DK:'Denmark',FI:'Finland',BE:'Belgium',IE:'Ireland',CA:'Canada',AU:'Australia',JP:'Japan',ES:'Spain',PT:'Portugal',PL:'Poland',CZ:'Czech',HU:'Hungary',KR:'South Korea',NZ:'New Zealand',SG:'Singapore',HK:'Hong Kong',
 CN:'China',IN:'India',MY:'Malaysia',RU:'Russia',SA:'Saudi Arabia',TW:'Taiwan',AE:'United Arab Emirates',ID:'Indonesia',PK:'Pakistan',TR:'Turkey',BR:'Brazil',MX:'Mexico',KZ:'Kazakhstan',ZA:'South Africa',IR:'Iran',CL:'Chile',TH:'Thailand',JO:'Jordan',AZ:'Azerbaijan',AR:'Argentina',IL:'Israel',LB:'Lebanon',EG:'Egypt',CO:'Colombia',GR:'Greece',OM:'Oman',PH:'Philippines',LT:'Lithuania',VN:'Vietnam',MO:'Macau',EE:'Estonia',CY:'Cyprus',BD:'Bangladesh',KW:'Kuwait',UY:'Uruguay',BH:'Bahrain',EC:'Ecuador',UA:'Ukraine',QA:'Qatar',BN:'Brunei',PE:'Peru',UZ:'Uzbekistan',SI:'Slovenia',BY:'Belarus',SK:'Slovakia',LV:'Latvia',KG:'Kyrgyzstan',RO:'Romania',LU:'Luxembourg',CR:'Costa Rica',IS:'Iceland',TN:'Tunisia',MT:'Malta',HR:'Croatia',BG:'Bulgaria',VE:'Venezuela',IQ:'Iraq',RS:'Serbia',CU:'Cuba',GH:'Ghana',PS:'Palestin',ET:'Ethiopia'};
// rehberdeki her ülke burada olmalı; eksik ülkenin okulları sessizce sırasız kalıyordu
const eksikUlke=Object.keys(ULKE).filter(c=>!C[c]);if(eksikUlke.length)throw Error('sira.mjs ülke listesinde yok: '+eksikUlke.join(' '));
const ulk=x=>/Puerto Rico/i.test(x)?'US':/Korea/i.test(x)?'KR':/Hong Kong/i.test(x)?'HK':/Taiwan|Chinese Taipei/i.test(x)?'TW':/Maca[ou]/i.test(x)?'MO':/T(ü|u)rk(iye|ey)/i.test(x)?'TR':/Viet ?Nam/i.test(x)?'VN':/Czech/i.test(x)?'CZ':/Netherlands/i.test(x)?'NL':/Ireland/i.test(x)&&!/North/i.test(x)?'IE':/Kingdom|Northern Ireland/i.test(x)?'GB':Object.keys(C).find(k=>x?.includes(C[k]));
const CEV={munchen:'munich',koln:'cologne',wien:'vienna',roma:'rome',milano:'milan',torino:'turin',napoli:'naples',firenze:'florence',venezia:'venice',padova:'padua',genova:'genoa',praha:'prague',goteborg:'gothenburg',sevilla:'seville',lisboa:'lisbon',bruxelles:'brussels',geneve:'geneva',zurich:'zurich',antwerpen:'antwerp',gent:'ghent',siena:'siena',universite:'university',universitat:'university',universita:'university',universidad:'university',universidade:'university',universiteit:'university',universitet:'university',universite:'university',uniwersytet:'university',universities:'university',politechnika:'technology',technische:'technical',technological:'technology',saint:'st',degli:'',studi:'',autonoma:'autonomous',autonomous:'autonomous'};
const DUR=new Set('the of at de du des di da do del della d l la le el zu fur in and und e y i et for campus main'.split(' '));
const nrm=s=>String(s).replace(/ø/gi,'o').replace(/ł/gi,'l').replace(/ß/g,'ss').replace(/æ/gi,'ae').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']s\b/g,'s').replace(/&/g,' and ').replace(/\([^)]*\)/g,' ').replace(/[^a-z0-9]+/g,' ').split(' ').map(w=>CEV[w]??w).filter(w=>w&&!DUR.has(w));
const uni=J('veri/uni.json'),O=J('veri/olgu.json');
const out={},rap=[];for(const [k,L,yil] of [['q',qs,2027],['t',the,2027],['a',ar,2026]]){const by={};for(const r of L){const c=ulk(r[2]);if(!c)continue;(by[c]??=[]).push({r,set:[r[1],...(r[3]||'').split(/[;|]| \/ /)].filter(Boolean).map(x=>nrm(x).sort().join(' ')),par:(r[1].match(/\(([^)]{2,})\)/)||[])[1]})}
 let n=0;const kul=new Map();for(const u of uni){const el=EL[u.id]?.[k];let m;if(el===null)continue;if(el){m=el[0]==='^'?by[u.c]?.find(x=>x.r[1].trim()===el.slice(1)):by[u.c]?.find(x=>x.r[1].includes(el));if(!m)rap.push('YOK '+k+' '+u.id+' '+el)}
  const ad=[u.ad,u.loc,O[u.id]?.w?.[0]].filter(Boolean),A=ad.map(x=>nrm(x).sort().join(' '));if(!m&&!el)m=by[u.c]?.find(x=>x.set.some(s=>A.includes(s)));
  if(m){if(kul.has(m.r[1])){rap.push(`CIFT ${k} ${m.r[1]}: ${kul.get(m.r[1])} / ${u.id}`);continue}kul.set(m.r[1],u.id);n++;(out[u.id]??={})[k]=[m.r[0],yil,m.r[1],k==='t'?m.r.slice(4):undefined]}}
 const kalan=Object.entries(by).flatMap(([c,X])=>X.filter(x=>!kul.has(x.r[1])).map(x=>c+' '+x.r[0]+' '+x.r[1]));console.log(k,'eşleşen',n,'kalan',kalan.length);fs.writeFileSync(`veri/ham-sr/kalan-${k}.txt`,kalan.join('\n'))}
const D={};for(const [i,x] of Object.entries(out)){const d={};for(const k of 'qta'){const r=x[k]&&String(x[k][0]).replace(/^=/,'').replace(/\s*[-–]\s*/,'–');if(r&&/^\d+(–\d+|\+)?$/.test(r))d[k]=[r,x[k][1]]}const n=+(x.t?.[3]?.[0]||'').replace(/\D/g,'');if(n)d.o=n;if(Object.keys(d).length)D[i]=d}
fs.writeFileSync('veri/sira.json',JSON.stringify(D));for(const k of 'qta')console.log(k,Object.values(D).filter(d=>d[k]).length);console.log(rap.join('\n'));
