(function(root){
  'use strict';
  const empty=()=>({version:1,current:1,pace:15,entries:{}});
  const validDay=n=>Number.isInteger(n)&&n>=1&&n<=84;
  function normalize(value){
    if(!value||typeof value!=='object'||Array.isArray(value)||value.version!==1)throw Error('Choose a daily guide backup exported from Unhurried.');
    const next=empty();
    if(!validDay(value.current)||![5,15,30].includes(value.pace))throw Error('The backup has an invalid day or pace.');
    if(!value.entries||typeof value.entries!=='object'||Array.isArray(value.entries))throw Error('The backup has no valid day entries.');
    next.current=value.current;next.pace=value.pace;
    for(const [key,entry] of Object.entries(value.entries)){
      if(!validDay(Number(key))||String(Number(key))!==key)throw Error('The backup contains an unknown day.');
      if(!entry||typeof entry!=='object'||Array.isArray(entry))throw Error('The backup contains an invalid reflection.');
      const clean={intention:'',reflection:'',learn:false,practice:false,evening:false,source:'primary'};
      for(const field of ['intention','reflection']){if(entry[field]!==undefined&&typeof entry[field]!=='string')throw Error('The backup contains an invalid note.');clean[field]=(entry[field]||'').slice(0,3000);}
      for(const field of ['learn','practice','evening'])clean[field]=entry[field]===true;
      clean.source=entry.source==='alternate'?'alternate':'primary';
      next.entries[key]=clean;
    }
    return next;
  }
  function entry(state,id){return state.entries[id]||{intention:'',reflection:'',learn:false,practice:false,evening:false,source:'primary'};}
  const api={empty,normalize,entry,validDay};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.DAILY_STATE=api;
})(typeof window==='object'?window:globalThis);
