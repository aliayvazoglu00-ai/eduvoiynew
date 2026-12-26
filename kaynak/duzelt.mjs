// uni.json'daki (Wikidata, College Scorecard) hataların düzeltmeleri -> veri/duzelt.json {okul:{ad,web,kur}}; uret.mjs derlemede uygular
// Kuruluş yılı: Wikidata ile Vikipedi bilgi kutusu 1 yıldan fazla ayrılıyorsa kutudaki yıl alınır (elle bakılan istisnalar aşağıda)
import fs from 'fs';const J=f=>JSON.parse(fs.readFileSync(f,'utf8')),uni=J('veri/uni.json'),V=J('veri/ham-prog/viki.json'),out={},koy=(i,k,v)=>{(out[i]??={})[k]=v};
const EL={'university-of-cologne':1388,'university-of-ulster':1984,'university-of-florence':1321,'dickinson-college':1783,'universite-catholique-de-louest':1875,'htw-berlin':1994,'universidad-politecnica-de-cartagena':1998,'zhaw-zurich-university-of-applied-sciences':2007,'universidad-cardenal-herrera-ceu':1999,'university-of-staffordshire':1914,'obuda-university':2010,'hang-seng-university-of-hong-kong':1980,'queensland-university-of-technology':1989,'hong-kong-university-of-science-and-technology':1991,'universitat-politecnica-de-valencia':1968,'universidad-de-oviedo':1608,'university-of-buckingham':1976,'pazmany-peter-catholic-university':1635,'chiba-university':1949,'university-of-electro-communications':1949,'juntendo-university':1838,'hampton-university':1868,'universidad-del-sagrado-corazon':1880,'universite-de-toulouse':1969,'tokyo-metropolitan-university':1949,'muroran-institute-of-technology':1949,'vermont-state-university':2023};
for(const x of uni){const m=V[x.id]?.m,e=m?.match(/^\s*\|\s*(?:established|founded|opened|formation)\s*=\s*(.*)$/mi);if(EL[x.id]){if(EL[x.id]!==x.kur)koy(x.id,'kur',EL[x.id]);continue}if(!e||!x.kur)continue;
 const Y=[...e[1].replace(/<ref[\s\S]*?(<\/ref>|\/>|$)/g,'').matchAll(/(?<!\d)(1[0-9]\d\d|20[0-2]\d)(?!\d)/g)].map(m=>+m[1]);if(Y.length&&!Y.some(y=>Math.abs(y-x.kur)<=1))koy(x.id,'kur',Y[0])}
// Site adresi: kapanmış, taşınmış veya alt sayfayı gösteren adresler (25 Aralık 2026'da tek tek açılıp bakıldı)
const WEB=`kobe-university www.kobe-u.ac.jp/en/
edinburgh-napier-university www.napier.ac.uk
leiden-university www.universiteitleiden.nl/en
universita-cattolica-del-sacro-cuore www.unicatt.it
universite-de-toulouse www.utoulouse.fr
universite-de-bourgogne www.ube.fr
kyung-hee-university www.khu.ac.kr
monroe-university www.monroeu.edu
university-of-new-orleans www.lsuneworleans.edu
trinity-university www.trinity.edu
university-of-mary-hardin-baylor www.umhb.edu
inter-american-university-of-puerto-rico-bayamon www.inter.edu
new-jersey-city-university www.kean.edu/jersey-city
frankfurt-university-of-applied-sciences www.frankfurt-university.de
frankfurt-school-of-finance-and-management www.frankfurt-school.de/en
stuttgart-media-university www.hdm-stuttgart.de/en
westsachsische-hochschule-zwickau www.whz.de
university-of-applied-sciences-utrecht www.internationalhu.com
nyenrode-business-university www.nyenrode.nl
university-of-basilicata www.unibas.it
universita-degli-studi-di-enna-kore uke.it
foro-italico-university-of-rome www.uniroma4.it
universite-sorbonne-nouvelle www.sorbonne-nouvelle.fr
danube-private-university www.dp-uni.ac.at
tampere-university-of-applied-sciences www.tuni.fi/en/tamk
medical-university-of-lublin umlub.edu.pl
yeungnam-university www.yu.ac.kr
university-of-colorado-denver-anschutz-medical-campus www.cudenver.edu
ritsumeikan-university en.ritsumei.ac.jp
universite-lumiere-lyon-2 www.univ-lyon2.fr
buckinghamshire-new-university www.bucks.ac.uk
university-of-economics-and-innovation www.wsei.lublin.pl
tokyo-institute-of-technology www.isct.ac.jp/en`;
for(const l of WEB.split('\n')){const [i,w]=l.split(' ');koy(i,'web','https://'+w)}
// http adres https'e yönleniyorsa doğrudan https yazılır (veri/ham-sr/web.json: son erişim denetimi)
if(fs.existsSync('veri/ham-sr/web.json')){const E=J('veri/ham-sr/web.json');for(const x of uni)if(/^http:/.test(x.web)&&!out[x.id]?.web&&E[x.id]?.[0]===200&&/^https:/.test(E[x.id][1]))koy(x.id,'web',x.web.replace('http:','https:'))}
// Ad: 2026'da değişenler ve College Scorecard'ın "-Main Campus" gibi ekleri
koy('university-of-new-orleans','ad','LSU New Orleans');koy('new-jersey-city-university','ad','Kean University Jersey City');
const AD=`texas-aandm-university-college-station=Texas A&M University
university-of-michigan-ann-arbor=University of Michigan
university-of-washington-seattle-campus=University of Washington
university-of-washington-bothell-campus=University of Washington Bothell
university-of-washington-tacoma-campus=University of Washington Tacoma
university-of-minnesota-twin-cities=University of Minnesota Twin Cities
the-university-of-tennessee-knoxville=University of Tennessee, Knoxville
university-of-south-carolina-columbia=University of South Carolina
colorado-state-university-fort-collins=Colorado State University
university-of-missouri-columbia=University of Missouri
university-of-oklahoma-norman-campus=University of Oklahoma
university-of-pittsburgh-pittsburgh-campus=University of Pittsburgh
keiser-university-ft-lauderdale=Keiser University
miami-university-oxford=Miami University (Ohio)
missouri-state-university-springfield=Missouri State University
university-of-puerto-rico-mayaguez=University of Puerto Rico, Mayagüez
university-of-puerto-rico-rio-piedras=University of Puerto Rico, Río Piedras
st-johns-university-new-york=St. John's University, New York
pratt-institute-main=Pratt Institute
johnson-and-wales-university-providence=Johnson & Wales University, Providence
concordia-university-saint-paul=Concordia University, St. Paul
embry-riddle-aeronautical-university-worldwide=Embry-Riddle Aeronautical University Worldwide
pennsylvania-state-university-world-campus=Penn State World Campus
pennsylvania-state-university-penn-state-harrisburg=Penn State Harrisburg
pennsylvania-state-university-penn-state-abington=Penn State Abington
pennsylvania-state-university-penn-state-erie-behrend-college=Penn State Behrend
university-of-connecticut-stamford=University of Connecticut, Stamford
fairleigh-dickinson-university-metropolitan-campus=Fairleigh Dickinson University, Metropolitan Campus`;
for(const l of AD.split('\n')){const [i,a]=l.split('=');if(!uni.some(u=>u.id===i))console.log('ad: kimlik yok',i);else koy(i,'ad',a)}
for(const x of uni){if(x.c!=='US'||out[x.id]?.ad||!/-/.test(x.ad))continue;const a=x.ad.replace(/-Main Campus$/,''),t=V[x.id]?.t?.replace(/ \(.*\)$/,''),n=s=>s.normalize('NFD').replace(/[^A-Za-z0-9]+/g,' ').toLowerCase().split(' ').filter(w=>w&&!/^(at|the|of|and)$/.test(w)).sort().join(' '),y=(t&&n(t)===n(a)?t:a).replace(/–/g,'-');if(y!==x.ad)koy(x.id,'ad',y)}
fs.writeFileSync('veri/duzelt.json',JSON.stringify(out));const V2=Object.entries(out);for(const k of ['ad','web','kur'])console.log(k,V2.filter(([,o])=>o[k]).length);if(process.argv[2])console.log(V2.filter(([,o])=>o.ad).map(([i,o])=>uni.find(u=>u.id===i).ad+' -> '+o.ad).join('\n'));
