// KPI Signal: animated sample operating view. All values are illustrative hourly snapshots.
(() => {
  const stages = [
    {name:'Incoming orders', angle:-16, radius:181, flatten:.35, color:'#89d7c4'},
    {name:'Data checks', angle:31, radius:137, flatten:.38, color:'#8db6db'},
    {name:'Quality review', angle:-57, radius:117, flatten:.41, color:'#bfabd3'},
    {name:'Approvals', angle:8, radius:157, flatten:.69, color:'#e8c788'}
  ];
  const snapshots = [
    {label:'On track',time:'09:00',title:'Orders moving on schedule',counts:[2,1,1,1],rates:[12,12,12,11],held:0,released:11,
      reasons:['Two batches of orders are waiting to enter the workflow.','One batch needs a data check.','One batch is waiting for a quality check.','One checked batch is ready for approval.']},
    {label:'At risk',time:'10:00',title:'Missing item codes slow orders',counts:[3,6,3,0],rates:[12,6,7,5],held:4,released:5,
      reasons:['New orders keep arriving, but checks are slowing down.','Four of six waiting batches are missing an item code and cannot proceed.','Three batches are waiting for a quality check. Four others are blocked by missing codes.','No batches are waiting for final approval. Fewer passed the earlier checks.']},
    {label:'Recovering',time:'11:00',title:'Order flow is improving',counts:[2,3,2,2],rates:[12,10,9,8],held:1,released:8,
      reasons:['Two new batches are waiting.','Three blocked batches were corrected. One is still waiting for a fix.','Corrected batches are moving again. Two need quality checks.','Two checked batches await approval. Order throughput is recovering.']}
  ];
  const tau = 2*Math.PI;
  const ns = 'http://www.w3.org/2000/svg';
  function point(stage,phase) {
    const tilt=stage.angle*Math.PI/180;
    const x=stage.radius*Math.cos(phase), y=stage.radius*stage.flatten*Math.sin(phase);
    return [250+x*Math.cos(tilt)-y*Math.sin(tilt),145+x*Math.sin(tilt)+y*Math.cos(tilt)];
  }
  function ellipse(s,offset=0) {
    return `<ellipse cx="250" cy="145" rx="${s.radius+offset}" ry="${s.radius*s.flatten+offset*.45}" transform="rotate(${s.angle} 250 145)"/>`;
  }
  let sequence=0;
  class LivingSwarm extends HTMLElement {
    connectedCallback() {
      if (this.cleanup) return;
      const id='swarm-'+(++sequence);
      const preference=matchMedia('(prefers-reduced-motion: reduce)');
      let scene=0, selected=1, paused=preference.matches, visible=false, frame=0, last=0;
      const phases=stages.map((_,i)=>i*1.13+.32), dots=[];
      const tracks=stages.map((s,i)=>`<g data-ring="${i}" stroke="${s.color}">${ellipse(s)}${ellipse(s,3)}</g>`).join('');
      const front=stages.map((s,i)=>`<path data-track="${i}" stroke="${s.color}" d="M${point(s,0).join(' ')} A${s.radius} ${s.radius*s.flatten} ${s.angle} 0 1 ${point(s,Math.PI).join(' ')}"/>`).join('');
      const meridians=[2,12,25,38,50,59,62].map(rx=>`<ellipse cx="250" cy="145" rx="${rx}" ry="63"/>`).join('');
      const parallels=[-48,-32,-16,0,16,32,48].map(y=>`<ellipse cx="250" cy="${145+y}" rx="${Math.sqrt(63*63-y*y)}" ry="8"/>`).join('');
      this.innerHTML=`<section class="sw-instrument" aria-label="KPI Signal, animated order performance with sample data">
        <header class="sw-head"><span class="sw-instrument-label"><i></i> KPI Signal</span><span class="sw-sample">Live KPI view · Sample data</span></header>
        <svg class="sw-chart" viewBox="0 0 500 285" aria-hidden="true" focusable="false">
          <defs><radialGradient id="${id}-haze"><stop stop-color="#81baa2" stop-opacity=".15"/><stop offset="1" stop-color="#81baa2" stop-opacity="0"/></radialGradient>
          <radialGradient id="${id}-earth" cx=".32" cy=".23" r=".83"><stop stop-color="#99b9a3"/><stop offset=".22" stop-color="#507c70"/><stop offset=".62" stop-color="#1d4242"/><stop offset="1" stop-color="#101f24"/></radialGradient>
          <clipPath id="${id}-globe"><circle cx="250" cy="145" r="63"/></clipPath></defs>
          <ellipse cx="250" cy="145" rx="205" ry="130" fill="url(#${id}-haze)"/>
          <g class="sw-grid" stroke="#98b7ad" fill="none"><path d="M40 145H460 M250 12V272" stroke-dasharray="2 7"/><circle cx="250" cy="145" r="112" stroke-dasharray="1 7"/></g>
          <g class="sw-back" fill="none">${tracks}</g><circle cx="250" cy="145" r="63" fill="url(#${id}-earth)" stroke="#9fbc9b" stroke-opacity=".65"/>
          <g class="sw-etch" clip-path="url(#${id}-globe)" fill="none" stroke="#cff3d1"><g transform="rotate(-23 250 145)">${meridians}${parallels}</g></g>
          <g class="sw-chart-label" fill="#c0d6ca"><path d="M22 55H64l10 8M426 225l12 9h40" stroke="#93aca0" fill="none" stroke-width=".7"/><text x="22" y="49">WAITING</text><text x="22" y="76" class="sw-queued"></text><text x="478" y="250" text-anchor="end" class="sw-held"></text></g>
          <g class="sw-front" fill="none">${front}</g><g class="sw-dots"></g></svg>
        <div class="sw-observation"><span class="sw-timestamp"></span><strong class="sw-title"></strong><div class="sw-metric"><strong class="sw-metric-value"></strong><span>order batches approved / hour<br>Target: 10</span></div><span class="sw-explain">More dots = more waiting work. Slower movement = slower flow.</span></div>
        <div class="sw-controls"><div class="sw-scenes" role="group" aria-label="Sample operating state">${snapshots.map((s,i)=>`<button type="button" data-scene="${i}">${s.label}</button>`).join('')}</div><button class="sw-pause" type="button"></button></div>
        <details class="sw-inspect"><summary>See what's driving the KPI</summary><div class="sw-detail-body">
        <label>Process step <select>${stages.map((s,i)=>`<option value="${i}">${s.name}</option>`).join('')}</select></label>
        <p class="sw-values"></p><p class="sw-reason"></p><p class="sw-key">Each dot is a waiting batch. Amber diamonds flag blocked work. Faster movement means more batches processed per hour.</p><p class="sw-kpi"></p></div></details><span class="sw-sr" role="status"></span></section>`;
      const q=s=>this.querySelector(s), buttons=[...this.querySelectorAll('[data-scene]')], layer=q('.sw-dots');
      function position() {
        for(const dot of dots) {
          const p=point(stages[dot.stage],phases[dot.stage]+dot.offset);
          dot.node.setAttribute('transform',`translate(${p[0].toFixed(2)} ${p[1].toFixed(2)})`);
        }
      }
      function tick(now) {
        if(!last||now-last>=40) {
          const dt=last?Math.min((now-last)/1000,.15):0;
          last=now;
          stages.forEach((_,i)=>{phases[i]+=dt*snapshots[scene].rates[i]*.013;});
          position();
        }
        frame=requestAnimationFrame(tick);
      }
      function reconcile() {
        cancelAnimationFrame(frame);last=0;
        if(!paused && visible && !document.hidden) frame=requestAnimationFrame(tick);
        const control=q('.sw-pause'), label=paused?'Resume animation':'Pause animation';
        control.textContent=paused?'▶':'Ⅱ';control.setAttribute('aria-label',label);control.title=label;
      }
      function details() {
        const item=snapshots[scene], prior=snapshots[Math.max(scene-1,0)];
        const delta=item.counts[selected]-prior.counts[selected];
        q('select').value=String(selected);
        q('.sw-values').textContent=item.counts[selected]+' waiting · '+item.rates[selected]+' processed/hour';
        q('.sw-reason').textContent=item.reasons[selected]+(scene?' Waiting work since '+prior.time+': '+(delta>0?'+':'')+delta+'.':'');
        q('.sw-kpi').textContent='Overall KPI: '+item.released+' approved batches per hour, against a target of 10.';
        q('.sw-inspect').style.setProperty('--signal',stages[selected].color);
        q('.sw-sr').textContent=item.label+' sample state. '+item.title+'. '+stages[selected].name+': '+q('.sw-values').textContent+'. '+q('.sw-reason').textContent;
      }
      function render() {
        const item=snapshots[scene];
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===scene)));
        q('.sw-queued').textContent=String(item.counts.reduce((a,b)=>a+b,0)).padStart(2,'0');
        q('.sw-held').textContent=item.held+' BLOCKED';
        q('.sw-timestamp').textContent=item.label.toUpperCase()+' · SAMPLE '+item.time;q('.sw-title').textContent=item.title;q('.sw-metric-value').textContent=String(item.released);q('.sw-metric-value').dataset.state=String(scene);
        layer.replaceChildren();dots.length=0;
        item.counts.forEach((count,i)=>{
          for(let n=0;n<count;n++) {
            const g=document.createElementNS(ns,'g');
            g.dataset.track=String(i);
            g.innerHTML='<circle r="14" fill="transparent"/>'+(i===1&&n<item.held?'<path d="M0 -5 5 0 0 5 -5 0Z" fill="#ffbc6f" stroke="#1a2d30" stroke-width="1.4"/>':`<circle r="8" fill="${stages[i].color}" opacity=".13"/><circle r="4" fill="${stages[i].color}" stroke="#13262a" stroke-width="1.3"/>`);
            dots.push({node:g,stage:i,offset:n*tau/count});layer.append(g);
          }
        });
        position();details();
      }
      buttons.forEach((b,i)=>b.onclick=()=>{scene=i;render();});
      q('.sw-chart').onclick=e=>{
        const target=e.target.closest('[data-track],[data-ring]');
        if(target){selected=Number(target.dataset.track??target.dataset.ring);q('.sw-inspect').open=true;details();}
      };
      q('select').onchange=e=>{selected=Number(e.target.value);details();};
      q('.sw-pause').onclick=()=>{paused=!paused;reconcile();};
      const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;reconcile();});
      observer.observe(this);
      const changed=()=>{paused=preference.matches;reconcile();};
      preference.addEventListener('change',changed);document.addEventListener('visibilitychange',reconcile);
      this.cleanup=()=>{observer.disconnect();cancelAnimationFrame(frame);preference.removeEventListener('change',changed);document.removeEventListener('visibilitychange',reconcile);};
      render();reconcile();
    }
    disconnectedCallback(){this.cleanup?.();this.cleanup=null;}
  }
  if(!customElements.get('living-swarm')) customElements.define('living-swarm',LivingSwarm);
})();
