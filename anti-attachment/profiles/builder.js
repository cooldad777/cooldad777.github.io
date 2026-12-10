"use strict";
(() => {
  const $=id=>document.getElementById(id);
  const form=$("builder-form"), panel=$("pib-builder"), loading=$("builder-loading"), preview=$("builder-output"), status=$("builder-status");
  const preferences={
    brief:"Lead with the answer and keep routine responses concise; expand when complexity, safety or my request requires it.",
    evidence:"For material factual claims, give the basis or source and distinguish what was verified from what remains uncertain. Do not invent citations.",
    checkpoints:"For extended work, provide useful checkpoints, assumptions, next steps and reproducible handoffs without adding unnecessary interruptions."
  };
  let data, current;
  const chosen=name=>Array.from(form.querySelectorAll('input[name="'+name+'"]:checked')).map(el=>el.value);
  function render(){
    if(!data)return;
    const core=chosen("core")[0]||"concise", modules=data.order.filter(m=>chosen("module").includes(m)), prefs=Object.keys(preferences).filter(k=>chosen("preference").includes(k));
    const id=[core,...modules].join("-");
    const body="# Personal Intelligence Boundaries — v"+data.version+"\n\n"+data.core[core]+modules.map(m=>"\n\n"+data.modules[m]).join("")+(prefs.length?"\n\nOPTIONAL WORKING PREFERENCES\n"+prefs.map(k=>"- "+preferences[k]).join("\n"):"")+"\n";
    current={body,filename:"pib-"+id+(prefs.length?"-custom":"")+"-v"+data.version+".md"};
    preview.textContent=body;
    $("builder-label").textContent=[core==="concise"?"Concise":"Comprehensive",...modules.map(m=>m==="christian"?"Christian":"Professional"),...(prefs.length?["Custom preferences"]:[])].join(" · ");
    const limit=Number($("builder-limit").value), count=body.length;
    $("builder-count").textContent=count.toLocaleString("en-US")+" characters"+(limit?" / "+limit.toLocaleString("en-US"):"");
    $("builder-limit-note").textContent=limit?(count>limit?(count-limit).toLocaleString("en-US")+" over the selected limit. Choose fewer options or a larger instruction surface. Nothing is truncated.":(limit-count).toLocaleString("en-US")+" characters remaining before existing instructions."): "Includes the heading and line breaks. Select a limit to check fit.";
    $("builder-limit-note").classList.toggle("over-limit",Boolean(limit&&count>limit));
    status.textContent="";
  }
  form.addEventListener("submit",e=>e.preventDefault());
  form.addEventListener("change",render);
  form.addEventListener("reset",()=>{setTimeout(()=>{$("builder-limit").value="0";render()},0)});
  $("builder-limit").addEventListener("change",render);
  $("builder-copy").addEventListener("click",async()=>{
    if(!current)return;
    const snapshot=current;
    try{await navigator.clipboard.writeText(snapshot.body);if(current===snapshot)status.textContent="Profile copied."}
    catch{if(current!==snapshot)return;const range=document.createRange();range.selectNodeContents(preview);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent="Profile selected. Use your device’s copy command."}
  });
  $("builder-download").addEventListener("click",()=>{
    if(!current)return;
    const url=URL.createObjectURL(new Blob([current.body],{type:"text/markdown;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download=current.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
    status.textContent="Download requested. Check your browser’s downloads.";
  });
  // Always start fresh, even if a browser attempts to restore form values.
  function defaults(){form.querySelector('input[value="concise"]').checked=true;form.querySelectorAll('input[type="checkbox"]').forEach(el=>el.checked=false);$("builder-limit").value="0"}
  window.addEventListener("pageshow",e=>{if(e.persisted){defaults();render()}});
  fetch("profiles/profile-source-v3.0.0.json",{credentials:"same-origin"}).then(r=>{if(!r.ok)throw Error("Profile unavailable");return r.json()}).then(source=>{
    if(source.version!=="3.0.0"||!source.core||typeof source.core.concise!=="string"||typeof source.core.comprehensive!=="string"||!source.modules||typeof source.modules.christian!=="string"||typeof source.modules.professional!=="string"||JSON.stringify(source.order)!=='["christian","professional"]')throw Error("Profile format mismatch");
    data=source;defaults();render();panel.hidden=false;loading.hidden=true;
  }).catch(()=>{loading.textContent="The builder could not load. Use the ready-made downloads below.";panel.hidden=true});
})();
