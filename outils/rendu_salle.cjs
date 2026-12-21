// Rend une animation de outils/atelier-salle.html en images PNG, avec Playwright.
// Usage : node outils/rendu_salle.cjs exercice nbImages h|f dossierSortie
// (le serveur local doit servir le dépôt sur http://127.0.0.1:8123 ;
//  THREE_LOCAL=/chemin/node_modules/three pour servir three.js sans passer par le CDN)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const [ex,n,c,dir]=process.argv.slice(2);fs.mkdirSync(dir,{recursive:true});
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:600,height:600}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 if(process.env.THREE_LOCAL)await p.route(/cdn\.jsdelivr\.net\/npm\/three@[^/]+\/(.*)$/,r=>{const f=r.request().url().replace(/^.*three@[^/]+\//,'');r.fulfill({path:path.join(process.env.THREE_LOCAL,f),contentType:'application/javascript'})});
 await p.goto('http://127.0.0.1:8123/outils/atelier-salle.html?fige&ex='+ex+'&c='+c);await p.waitForFunction(()=>window.pret,{timeout:90000});
 for(let i=0;i<+n;i++){await p.evaluate(t=>window.poser(t),i/(+n));await p.screenshot({path:dir+'/f'+String(i).padStart(3,'0')+'.png'})}
 if(errs.length)console.log(JSON.stringify(errs));await b.close();})();
