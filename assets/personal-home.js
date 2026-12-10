(()=>{
 const nav=document.querySelector('.seer-nav');if(!nav)return;
 const heroLink=nav.querySelector('a[href="#tributes"]'),menu=nav.querySelector('.seer-menu');
 const sync=()=>{if(!heroLink)return;if(location.hash==='#tributes')heroLink.setAttribute('aria-current','location');else heroLink.removeAttribute('aria-current')};
 sync();window.addEventListener('hashchange',sync);
 heroLink?.addEventListener('click',()=>{if(menu?.getAttribute('aria-expanded')==='true')menu.click()});
})();
(async()=>{
 const latest=document.querySelector('#latest-decisions');if(!latest)return;
 try{const r=await fetch('/chronicle/entries.jsonl');if(!r.ok)throw Error();const entries=(await r.text()).trim().split('\n').map(JSON.parse).slice(0,3);if(!entries.length)return;latest.replaceChildren();for(const e of entries){const a=document.createElement('a');a.className='latest-row';a.href='/chronicle/index.html#'+encodeURIComponent(e.id);const time=document.createElement('time');time.textContent=e.period;const title=document.createElement('h3');title.textContent=e.title;const arrow=document.createElement('span');arrow.textContent='↗';a.append(time,title,arrow);latest.append(a)}}catch{/* Retain the useful static link if the journal is unavailable. */}
})();