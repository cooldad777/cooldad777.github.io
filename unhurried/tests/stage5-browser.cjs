const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require(process.env.PUPPETEER_MODULE || 'puppeteer');
const fs=require('node:fs');
const os=require('node:os');
const output=fs.mkdtempSync(path.join(os.tmpdir(),'unhurried-stage5-test-'));
console.log('Test outputs: '+output);
const base=pathToFileURL(path.join(__dirname,'..','index.html')).href;
const checks=[];const errors=[];
const check=(label,value)=>{checks.push({label,pass:!!value});if(!value)console.error('FAIL',label);};
(async()=>{
 const browser=await puppeteer.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),headless:true,args:['--disable-background-networking','--no-first-run','--disable-sync']});
 try{
 const p=await browser.newPage();p.on('pageerror',e=>errors.push(String(e)));
 await p.setRequestInterception(true);p.on('request',r=>/^https?:/.test(r.url())?r.abort():r.continue());
 await p.setViewport({width:1440,height:1000,deviceScaleFactor:1});
 await p.goto(base+'#whole-person',{waitUntil:'load'});await p.waitForSelector('.wp-page');
 const go=async hash=>{await p.evaluate(h=>location.hash=h,hash);await p.waitForFunction(h=>location.hash==='#'+h&&document.querySelector('#content h1')&&document.activeElement===document.querySelector('#content'),{},hash);await new Promise(r=>setTimeout(r,60));};
 const dom=async()=>p.evaluate(()=>({h1:document.querySelector('#content h1')?.innerText,title:document.title,nodes:document.querySelectorAll('.wp-node').length,selected:document.querySelectorAll('.wp-node[aria-current="page"]').length,overflow:document.documentElement.scrollWidth>innerWidth,source:document.querySelectorAll('.wp-source-list a[href^="https://dwillard.org/"]').length,focus:document.activeElement?.id}));
 const initial=await dom();check('overview six nodes and sources',initial.nodes===6&&initial.selected===0&&initial.source>=6);check('desktop no horizontal overflow',!initial.overflow);
 await p.screenshot({path:path.join(output,'whole-person-desktop.png'),fullPage:true});
 const ids=['thought','feeling','will','body','social','soul'];
 for(const id of ids){await go('whole-person/'+id);const d=await dom();check('detail '+id,d.nodes===6&&d.selected===1&&d.source>=7&&d.focus==='content'&&!d.overflow);check('practice links '+id,await p.$$eval('.wp-related a[href^="#practices/"]',a=>a.length===2));}
 await go('whole-person/invalid');check('invalid route fallback',(await dom()).title.startsWith('Page not found'));
 await go('whole-person');await p.focus('.wp-node-thought');await p.keyboard.press('Enter');await p.waitForFunction(()=>location.hash==='#whole-person/thought'&&document.querySelector('.wp-node-thought[aria-current="page"]'));check('keyboard Enter activates thought',true);
 await p.goBack();await p.waitForFunction(()=>location.hash==='#whole-person'&&document.querySelectorAll('.wp-node[aria-current="page"]').length===0);check('browser back restores overview',true);
 await p.goForward();await p.waitForFunction(()=>location.hash==='#whole-person/thought'&&document.querySelector('.wp-node-thought[aria-current="page"]'));check('browser forward restores thought',true);
 await go('teachings');check('teaching index entry',!!await p.$('.wp-entry a[href="#whole-person"]'));await go('teachings/whole-person');check('legacy article crosslink',!!await p.$('#content a[href="#whole-person"]'));
 await go('home');await p.click('#search-open');await p.type('#global-search','The Whole Person');await p.waitForSelector('#search-results a[href="#whole-person"]');check('global search overview',true);await p.click('#search-results a[href="#whole-person"]');await p.waitForSelector('.wp-page');check('search opens Whole Person',true);
 await go('daily');const storage=await p.evaluate(()=>Object.keys(localStorage));const dailyKey=storage.find(k=>/daily/i.test(k))||'unhurried-daily-v1';const baseline=await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])));
 // Synthetic state only, inside fresh headless browser profile. No real user notes.
 const keys=await p.evaluate(()=>({daily:document.querySelector('#daily-intention')!==null,notes:[...document.querySelectorAll('textarea,input')].map(e=>({id:e.id,type:e.type}))}));
 console.log('daily controls',JSON.stringify(keys));
 if(keys.daily){await p.type('#daily-intention','STAGE3 SYNTHETIC REFLECTION');await new Promise(r=>setTimeout(r,500));}
 const withNote=await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)])));check('synthetic note stored',JSON.stringify(withNote).includes('STAGE3 SYNTHETIC REFLECTION'));
 await go('whole-person/soul');await go('daily');check('reflection unchanged across new routes',JSON.stringify(await p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))))===JSON.stringify(withNote));check('reflection visible after return',await p.$eval('#daily-intention',e=>e.value.includes('STAGE3 SYNTHETIC REFLECTION')));
 for(const route of ['home','pressures','teachings','practices','library','books','path','rhythm','about','media','routes','archive','daily','daily-plan','daily-notes','pressures/hurry','teachings/grace','practices/silence','library/disciple','daily/84']){await go(route);check('legacy route '+route,!(await dom()).title.startsWith('Page not found')&&!!(await dom()).h1);}
 for(const width of [320,390,768]){await p.setViewport({width,height:844,deviceScaleFactor:1});await go('whole-person');let d=await dom();check('mobile '+width+' overview no overflow',!d.overflow);check('mobile '+width+' node target sizes',await p.$$eval('.wp-node',els=>els.every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)));await go('whole-person/will');check('mobile '+width+' detail no overflow',!(await dom()).overflow);if(width===390){await p.screenshot({path:path.join(output,'whole-person-mobile.png'),fullPage:true});}}

 await p.setViewport({width:1440,height:1100,deviceScaleFactor:1});await go('words');
 check('lexicon twelve word cards',await p.evaluate(()=>document.querySelectorAll('.wt-card').length===12));
 check('lexicon desktop overview fits',!(await dom()).overflow);
 await p.screenshot({path:path.join(output,'stage4-desktop.jpg'),type:'jpeg',quality:86});
 await p.type('#wt-filter','apprentice');check('local alias search',await p.$eval('#wt-count',e=>e.textContent)==='1 word'&&await p.$eval('.wt-card:not([hidden])',e=>e.dataset.word)==='disciple');
 await p.$eval('#wt-filter',e=>{e.value='πιστις';e.dispatchEvent(new Event('input',{bubbles:true}));});check('Greek search without accents',await p.$eval('.wt-card:not([hidden])',e=>e.dataset.word)==='faith');
 await p.$eval('#wt-filter',e=>{e.value='zzzzzzzz';e.dispatchEvent(new Event('input',{bubbles:true}));});check('empty search state',await p.$eval('#wt-empty',e=>!e.hidden));
 await p.$eval('#wt-filter',e=>{e.value='';e.dispatchEvent(new Event('input',{bubbles:true}));});check('clear search restores all',await p.$eval('#wt-count',e=>e.textContent)==='12 words');
 await p.focus('.wt-card[data-word="grace"] a');await p.keyboard.press('Enter');await p.waitForSelector('.wt-reading');check('keyboard opens grace',await p.evaluate(()=>location.hash)==='#words/grace');
 await p.goBack();await p.waitForSelector('#wt-filter');check('lexicon back restores overview',await p.evaluate(()=>location.hash)==='#words');
 await p.goForward();await p.waitForSelector('.wt-reading');check('lexicon forward restores detail',await p.evaluate(()=>location.hash)==='#words/grace');
 const wordIds=['grace','kingdom','disciple','faith','eternal-life','heart','soul','righteousness','love','discipline','repentance','freedom'];
 for(const id of wordIds){await go('words/'+id);check('word '+id+' renders with source and scripture',await p.evaluate(()=>document.querySelectorAll('#content h1').length===1&&!!document.querySelector('.wt-refs')&&!!document.querySelector('.wt-sources a')&&!!document.querySelector('.wt-practice a')&&document.activeElement.id==='content'));check('word '+id+' no desktop overflow',!(await dom()).overflow);}
 await go('words/invalid');check('invalid word falls back',(await dom()).title.startsWith('Page not found'));
 await go('whole-person/will');await p.$eval('.wp-related details',e=>e.open=true);await p.click('.wt-concept-link[href="#words/heart"]');await p.waitForSelector('.wt-reading');check('whole person links directly to heart',await p.evaluate(()=>location.hash)==='#words/heart');await p.click('.wt-aside a[href="#whole-person/will"]');await p.waitForSelector('.wp-page');check('heart links back to will',await p.evaluate(()=>location.hash)==='#whole-person/will');
 await go('teachings');check('teaching index lexicon entry',!!await p.$('.wt-entry a[href="#words"]'));
 await go('home');await p.click('#search-open');await p.$eval('#global-search',e=>{e.value='repentance';e.dispatchEvent(new Event('input',{bubbles:true}));});await p.waitForSelector('#search-results a[href="#words/repentance"]');await p.click('#search-results a[href="#words/repentance"]');await p.waitForSelector('.wt-reading');check('global search opens repentance',await p.evaluate(()=>location.hash)==='#words/repentance');
 await go('daily');await p.type('#daily-intention',' STAGE4 SYNTHETIC NOTE');await new Promise(r=>setTimeout(r,500));const stage4note=await p.$eval('#daily-intention',e=>e.value);const stage4state=await p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))));await go('words/grace');await go('words/freedom');await go('daily');check('daily note unchanged through lexicon',await p.$eval('#daily-intention',e=>e.value)===stage4note&&stage4note.includes('STAGE4 SYNTHETIC NOTE'));check('all localStorage unchanged through lexicon',await p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))))===stage4state);
 for(const width of [320,390,768]){await p.setViewport({width,height:844,deviceScaleFactor:1});await go('words');check('lexicon '+width+' overview fits',!(await dom()).overflow);check('lexicon '+width+' card targets',await p.evaluate(()=>Array.from(document.querySelectorAll('.wt-card a')).every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)));for(const id of wordIds){await go('words/'+id);check('lexicon '+width+' '+id+' fits',!(await dom()).overflow);}if(width===390){await go('words/grace');await p.screenshot({path:path.join(output,'stage4-mobile.jpg'),type:'jpeg',quality:86});}}


 await p.setViewport({width:1440,height:1100,deviceScaleFactor:1});await go('home');
 check('original hero identity',await p.evaluate(()=>document.querySelector('.hero h1').innerText.includes('A deeper life')&&!!document.querySelector('.hero-art svg')&&document.querySelector('.tiny-note').textContent.includes('There is no catching up')));
 check('primary begin here and daily links',await p.evaluate(()=>!!document.querySelector('.hero a.button[href="#start"]')&&!!document.querySelector('.hero a[href="#daily"]')));
 check('both signature paths on home',await p.evaluate(()=>!!document.querySelector('.refined-signature[href="#whole-person"]')&&!!document.querySelector('.refined-signature[href="#words"]')));
 check('two distinct journey links',await p.evaluate(()=>!!document.querySelector('.refined-journeys a[href="#path"]')&&!!document.querySelector('.refined-journeys a[href="#daily-plan"]')));
 check('progressive disclosure initially collapsed',await p.evaluate(()=>Array.from(document.querySelectorAll('.refined-disclosure')).length===2&&Array.from(document.querySelectorAll('.refined-disclosure')).every(e=>!e.open)));
 await p.click('.refined-disclosure summary');check('modern pressures accessible in disclosure',await p.evaluate(()=>document.querySelector('.refined-disclosure').open&&!!document.querySelector('.refined-disclosure a[href="#pressures"]')));
 await p.click('.refined-library summary');check('library disclosure opens',await p.$eval('.refined-library',e=>e.open));
 check('desktop navigation six items',await p.evaluate(()=>document.querySelectorAll('#desktop-nav a').length===6&&getComputedStyle(document.querySelector('#menu-toggle')).display==='none'));
 check('portfolio moved to footer',await p.evaluate(()=>!document.querySelector('body>a[href="/"]')&&!!document.querySelector('.site-footer a[href="/"]')));
 await p.$eval('.refined-photo img',e=>{e.loading='eager';e.scrollIntoView()});await p.waitForFunction(()=>document.querySelector('.refined-photo img').complete&&document.querySelector('.refined-photo img').naturalWidth===960);check('local licensed portrait loads',true);
 check('photo visible credits',await p.evaluate(()=>document.querySelector('.refined-photo figcaption').innerText.includes('Loren Kerns')&&!!document.querySelector('.refined-photo a[href="https://creativecommons.org/licenses/by/2.0/"]')));
 check('social metadata present',await p.evaluate(()=>document.querySelector('meta[property="og:image"]').content.endsWith('/assets/share-card.jpg')&&document.querySelector('meta[property="og:image:width"]').content==='1200'&&document.querySelector('meta[name="twitter:card"]').content==='summary_large_image'));
 check('quiet timer retained',await p.evaluate(()=>!!document.querySelector('#timer-start')&&!!document.querySelector('#timer-reset')));
 await p.click('#timer-start');await new Promise(r=>setTimeout(r,1250));check('quiet timer counts down',await p.$eval('#timer-display',e=>e.textContent)!=='2:00');await p.click('#timer-reset');check('quiet timer reset',await p.$eval('#timer-display',e=>e.textContent)==='2:00');
 await go('start');check('start here three pathways',await p.evaluate(()=>document.querySelectorAll('.refined-start-path').length===3&&!!document.querySelector('.refined-start a[href="#whole-person"]')&&!!document.querySelector('.refined-start a[href="#words"]')));
 check('start title and focus',await p.evaluate(()=>document.title==='Start Here · Unhurried'&&document.activeElement.id==='content'));
 await go('about');await p.$eval('.refined-photo img',e=>{e.loading='eager'});await p.waitForFunction(()=>document.querySelector('.refined-photo img').naturalWidth===960);check('about licensed portrait',true);check('privacy warning not encrypted',await p.evaluate(()=>document.querySelector('#content').textContent.includes('not encrypted')));
 await go('home');await p.click('#search-open');await p.$eval('#global-search',e=>{e.value='Start Here';e.dispatchEvent(new Event('input',{bubbles:true}));});await p.waitForSelector('#search-results a[href="#start"]');await p.click('#search-results a[href="#start"]');await p.waitForSelector('.refined-start');check('global search Start Here',true);
 for(const width of [320,390,768]){await p.setViewport({width,height:844,deviceScaleFactor:1});await go('home');check('home '+width+' no overflow',!(await dom()).overflow);await p.click('#menu-toggle');check('mobile '+width+' menu opens and focuses first link',await p.evaluate(()=>!document.querySelector('#mobile-nav').hidden&&document.querySelector('#menu-toggle').getAttribute('aria-expanded')==='true'&&document.activeElement===document.querySelector('#mobile-nav a')));await p.keyboard.press('Escape');check('mobile '+width+' Escape restores focus',await p.evaluate(()=>document.querySelector('#mobile-nav').hidden&&document.activeElement.id==='menu-toggle'));await p.click('#menu-toggle');await p.click('#mobile-nav a[href="#start"]');await p.waitForSelector('.refined-start');check('mobile '+width+' navigation closes and routes',await p.evaluate(()=>document.querySelector('#mobile-nav').hidden&&location.hash==='#start'));check('start '+width+' no overflow',!(await dom()).overflow);}
 await go('daily');await p.type('#daily-intention',' STAGE5 SYNTHETIC NOTE');await new Promise(r=>setTimeout(r,500));const n5=await p.$eval('#daily-intention',e=>e.value),s5=await p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))));await go('home');await go('start');await go('about');await go('daily');check('Stage 5 preserves synthetic notes',await p.$eval('#daily-intention',e=>e.value)===n5&&n5.includes('STAGE5 SYNTHETIC NOTE'));check('Stage 5 preserves localStorage',await p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k=>[k,localStorage.getItem(k)]))))===s5);

 check('no browser page errors',errors.length===0);
 }finally{await browser.close();}
 const result={checks:checks.length,passed:checks.filter(x=>x.pass).length,failed:checks.filter(x=>!x.pass),errors,details:checks};fs.writeFileSync(path.join(output,'stage5-browser-evidence.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result));if(result.failed.length||errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
