/* Research-only; no runtime dependencies beyond Node.js. Run: node research/lewis/pass10/reconcile.mjs */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const manifest=[{"path":"ledger.json","sha":"b3483883093e6093b7b303d931fb82f57c0c6706"},{"path":"pass01/archive.json","sha":"e389869a375424e97c915a63c685d48edb156cf4"},{"path":"pass01b/decisions.json","sha":"8a982360b790aa07ae00241aeabaa37facd8b320"},{"path":"pass02/apologetics.json","sha":"6d2205e373aa2bdfa0bee5b61d7202ada1e60a78"},{"path":"pass03/reason.json","sha":"8dc7e989a9928264a0219da161f00e4d15b854c7"},{"path":"pass03/supplement.json","sha":"8b8985d926dcbfc2535f7ad80967ffe7574517d7"},{"path":"pass04/imagination.json","sha":"a44af5a0674f2c08a7371c4681570d65c28771dc"},{"path":"pass05/medieval.json","sha":"6e42d0719c36957a3932dcd0f68caf5ebd34151b"},{"path":"pass06/biography.json","sha":"28f7b40d37ff552c0d95bfe9d1c12dd3c7e1480f"},{"path":"pass07/media.json","sha":"1b0014efd3fa75250f95fe9d022273672ae5812c"},{"path":"pass08/interior-life.json","sha":"36815fc56f1d1430745282a9bc1ffd53d5647855"},{"path":"pass09/conversation.json","sha":"b930832774327650fe57042c7a1db2baf9c8241c"},{"path":"pass10/evidence-supplement.json","sha":"0bf06d346c9cceeab9826b742fd959a527e1420b"}];
function build(input) {
 const slug=x=>String(x).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 const validId=x=>typeof x==="string"&&/^[a-z0-9][a-z0-9:_-]*$/.test(x);
 const normUrl=x=>typeof x==="string"&&/^https?:\/\/[^/\s?#]+/i.test(x)?x.trim().split("#")[0].replace(/^https?:\/\/[^/]+/i,z=>z.toLowerCase()).replace(/\/$/,""):null;
 const src=[], groups=[], groupMap=new Map(), records=[], entities=[], entityMap=new Map(), links=[], unresolved=[], corrections=[], issues=[], alias=new Map(), byRaw=new Map(), byLocal=new Map(), sourceMap=new Map(), sourceGlobal=new Map();
 const pkey=f=>slug(f.path.replace(".json",""));
 const addAlias=(old,id)=>{if(!alias.has(old))alias.set(old,new Set());alias.get(old).add(id)};
 const addEntity=(id,type,ptr,label)=>{if(!validId(id)){issues.push({kind:"malformed_entity_id",id,ptr});return null}let e=entityMap.get(id);if(!e){e={id,type,label:label||null,origins:[],release_eligible:false};entityMap.set(id,e);entities.push(e)}else if(e.type!==type){issues.push({kind:"type_collision",id,types:[e.type,type],ptr});e.quarantine=true}if(ptr&&!e.origins.some(x=>JSON.stringify(x)===JSON.stringify(ptr)))e.origins.push(ptr);return id};
 const pointer=(f,k,i)=>({path:f.path,index:"/"+k+(i===null?"":"/"+i)});
 const rec=(f,k,i,x,type)=>{const raw=x.id||(k==="chronology"?"event-"+String(i+1):x.work_id)||("row-"+String(i+1)),id="rec:"+pkey(f)+":"+slug(k)+":"+slug(raw);const v={id,type,legacy_id:raw,origin:pointer(f,k,i),release_eligible:false};if(records.some(r=>r.id===id)){issues.push({kind:"record_collision",id,origin:v.origin});v.id+=":"+i}records.push(v);const lk=f.path+"|"+raw;if(!byLocal.has(lk))byLocal.set(lk,[]);byLocal.get(lk).push(v.id);if(!byRaw.has(raw))byRaw.set(raw,[]);byRaw.get(raw).push(v.id);return v};
 const addSource=(f,k,i,x)=>{const id="receipt:"+pkey(f)+":"+slug(x.id),url=normUrl(x.url);const v={id,legacy_id:x.id,origin:pointer(f,k,i),url:x.url||null,locator:x.locator||null,review:x.review||x.review_scope||x.access||x.status||null,access_date:x.access_date||x.date||null,rights:x.rights||null,release_eligible:false};if(!url){issues.push({kind:"invalid_source_url",id});v.group_id=null}else{let g=groupMap.get(url);if(!g){g={id:"url:"+pkey(f)+":"+slug(x.id),normalized_url:url,receipt_ids:[],independence:"not_established",external_spoiler_status:"unknown"};groupMap.set(url,g);groups.push(g)}g.receipt_ids.push(id);v.group_id=g.id}src.push(v);sourceMap.set(f.path+"|"+x.id,id);if(!sourceGlobal.has(x.id))sourceGlobal.set(x.id,[]);sourceGlobal.get(x.id).push(id)};
 for(const f of input)for(const k of ["sources","source_receipts"])(f.data[k]||[]).forEach((x,i)=>addSource(f,k,i,x));
 const archive=input.find(f=>f.path==="pass01/archive.json");
 const collectionSet=new Set(["w-boxen","w-screwtape-proposes-a-toast-and-other-pieces","w-the-dark-tower-and-other-stories","w-letters-of-c-s-lewis","w-letters-to-an-american-lady","w-they-stand-together","w-letters-to-children","w-letters-c-s-lewis-don-giovanni-calabria","w-collected-letters-volume-i","w-collected-letters-volume-ii","w-collected-letters-volume-iii","w-yours-jack","w-rehabilitations-and-other-essays","w-essays-presented-to-charles-williams","w-transpositions-and-other-addresses","w-the-world-s-last-night-and-other-essays","w-they-asked-for-a-paper","w-studies-in-medieval-and-renaissance-literature","w-of-other-worlds","w-spenser-s-images-of-life","w-christian-reflections","w-selected-literary-essays","w-god-in-the-dock","w-fern-seed-and-elephants","w-present-concerns","w-all-my-road-before-me","w-image-and-imagination","w-poems","w-narrative-poems","w-the-collected-poems-of-c-s-lewis","w-george-macdonald-an-anthology"]);
 const workAlias={"w-letters-of-c-s-lewis-hooper-and-w-h-lewis-edition":"w-letters-of-c-s-lewis"};
 const canonWork=x=>workAlias[x]||x;
 archive.data.works.forEach((w,i)=>{const id=canonWork(w.id);addEntity(id,collectionSet.has(id)?"collection":"work",pointer(archive,"works",i),w.title);addAlias(w.id,id);if(w.id!==id)issues.push({kind:"edition_candidate_not_distinct_work",legacy_id:w.id,canonical_candidate:id,note:"1988 edited edition; exact contents not collated"})});
 const named={"Dallas Willard":"person:willard","C. S. Lewis":"person:lewis"};
 const personAliases={"person:greeves":"person:greeves","person:macdonald":"person:macdonald"};
 const componentAliases={"component-p2-2":"essay:myth-became-fact","component-p2-6":"sermon:the-weight-of-glory","component-p2-7":"sermon:a-slip-of-the-tongue"};
 const mediaAliases={"m-1":"p7-newmen","m-2":"p7-divorce","m-3":"p7-williams","m-4":"p7-divide","m-5":"p7-four-excerpt","conv-recording-kilns-1960":"p7-kilns-session","conv-release-kilns-2020":"p7-kilns-release","p5-media-great-divide-copy":"p7-bod562-carrier"};
 const categories={works:"work_record",claims:"claim",editions:"edition",edition_receipts:"edition",components:"component",media:"media_candidate",media_candidates:"media_candidate",records:"media_record",letters:"correspondence",manuscripts:"archival_item",archive_candidates:"archive_candidate",archive_leads:"archive_candidate",chronology:"event",alternatives:"date_dispute",revision:"revision",maps:"argument_map",modules:"exercise",exercises:"exercise",pathways:"pathway",paths:"pathway",distinctions:"distinction_map",models:"historical_model",bridges:"bridge",discussions:"discussion",open_questions:"open_question",conflicts:"media_conflict",decisions:"decision",new_ideas:"feature_idea",relationships:"relationship",graph:"relationship",edges:"relationship",narnia:"reading_order"};
 const pending=[];
 for(const f of input){
  for(const [k,type] of Object.entries(categories))(f.data[k]||[]).forEach((x,i)=>{const v=rec(f,k,i,x,type);pending.push({f,k,i,x,v});if(k==="works"){const id=canonWork(x.canonical_work_id||x.work_id||x.id);let e=entityMap.get(id);if(!e)addEntity(id,id==="p6-work-8"?"collection":"work",v.origin,x.title);else addEntity(id,e.type,v.origin,x.title);addAlias(x.id||x.work_id,id);v.entity_id=id}
   if(k==="components"){const id=componentAliases[x.id]||(/^essay:/.test(x.id)?x.id:"essay:"+slug(x.title));addEntity(id,id.startsWith("sermon:")?"sermon":"essay",v.origin,x.title);addAlias(x.id,id);v.entity_id=id}
   if(["media","media_candidates","records","archive_candidates"].includes(k)){const id=mediaAliases[x.id]||x.id;if(k==="records"||id!==x.id){addAlias(x.id,id);v.entity_id=id;if(k==="records")addEntity(id,"media_"+slug(x.type),v.origin,x.title)}}
   if(k==="editions"||k==="edition_receipts"){let id="edition:"+pkey(f)+":"+slug(x.id);v.entity_id=id;addEntity(id,"edition_candidate",v.origin,x.title);addAlias(x.id,id)}
   if(k==="letters"||k==="manuscripts"||k==="archive_leads"){v.entity_id=x.id;addEntity(x.id,type,v.origin,x.title||x.ref||null);addAlias(x.id,x.id)}
  });
  if(f.data.exercise){const x=f.data.exercise,v=rec(f,"exercise",null,x,"exercise");pending.push({f,k:"exercise",i:null,x,v})}
  (f.data.nodes||[]).forEach((n,i)=>{const id=canonWork(personAliases[n.id]||n.id);const type=entityMap.get(id)?.type||(n.type===n.id&&n.id.startsWith("w-")?"work":n.type);addEntity(id,type,pointer(f,"nodes",i));addAlias(n.id,id)});
 }
 // Explicit bibliography refinements: preserve all manifestations, no automatic edition merge.
 const biblio=[["ed-1","w-broadcast-talks","precursor_of"],["ed-2","w-broadcast-talks","american_variant_of_precursor"],["ed-3","w-christian-behaviour","precursor_of"],["ed-4","w-beyond-personality","precursor_of"],["ed-5","w-mere-christianity","edition_of"],["ed-6","w-undeceptions","related_collection_contents_unreconciled"],["ed-7","w-weight-of-glory-collection","related_collection_contents_unreconciled"]];
 for(const [legacy,id,pred] of biblio){const q=pending.find(z=>z.k==="editions"&&z.x.id===legacy&&z.f===archive);if(q){addEntity(id,id==="w-mere-christianity"?"work":"collection",q.v.origin,q.x.title);q.v.reconciled_work_id=id;q.v.bibliographic_relationship=pred;q.v.original_work_id=q.x.work_id;links.push({id:"link:biblio:"+legacy,subject:q.v.entity_id,predicate:"manifestation_of_candidate",object:id,evidence_record_ids:[q.v.id],classification:"bibliographic_reconciliation",release_eligible:false});if(id!==q.x.work_id)links.push({id:"link:biblio-rel:"+legacy,subject:id,predicate:pred==="american_variant_of_precursor"?"precursor_of":pred,object:q.x.work_id,evidence_record_ids:[q.v.id],classification:"bibliographic_reconciliation",release_eligible:false})}}
 // Two differently titled records in the same precursor family are manifestations, not separate completed-book editions.
 const old1988=pending.find(z=>z.k==="works"&&z.x.id==="w-letters-of-c-s-lewis-hooper-and-w-h-lewis-edition");if(old1988){addEntity("edition:letters-of-c-s-lewis-1988","edition_candidate",old1988.v.origin,"1988 edited Letters of C.S. Lewis");old1988.v.edition_candidate_id="edition:letters-of-c-s-lewis-1988"}
 const sourceResolve=(f,id)=>sourceMap.get(f.path+"|"+id)||((sourceGlobal.get(id)||[]).length===1?sourceGlobal.get(id)[0]:null);
 const lookup=(f,id,type)=>{const local=(byLocal.get(f.path+"|"+id)||[]).filter(k=>!type||records.find(v=>v.id===k)?.type===type);const global=(byRaw.get(id)||[]).filter(k=>!type||records.find(v=>v.id===k)?.type===type);return local.length===1?local[0]:global.length===1?global[0]:null};
 const endpoint=(f,x,graphContext=false)=>{if(named[x]){const id=named[x];addEntity(id,"person",null,x);return id}const a=alias.get(x);if(a?.size===1)return [...a][0];if(entityMap.has(x))return x;if(graphContext&&f.path==="pass03/reason.json"){const id="concept:"+slug(x);addEntity(id,"concept",null,x);return id}return null};
 const mark=(v,kind,field,value)=>{issues.push({kind,record_id:v.id,field,value});v.quarantine=true};
 for(const {f,k,x,v} of pending){
  if(!validId(v.id))mark(v,"malformed_record_id","id",v.id);
  const sourceIDs=x.source_ids|| (x.source_id?[x.source_id]:[]);
  v.receipt_ids=sourceIDs.map(s=>{let id=sourceResolve(f,s);if(!id)mark(v,"unresolved_source","source_ids",s);return id}).filter(Boolean);
  if(v.type==="claim"){v.classification=x.classification||null;v.locator=x.edition_locator||x.locator||null;if(!v.locator){const locs=v.receipt_ids.map(r=>src.find(s=>s.id===r)?.locator).filter(Boolean);v.locator_candidates=locs;mark(v,"claim_missing_explicit_locator","locator",null)}if(!x.classification)mark(v,"unknown_claim_classification","classification",x.classification);v.spoiler=x.spoiler||"unknown";v.text_field=x.proposition!==undefined?"proposition":"claim";v.evidence_status="provisional";if(f.path==="pass01/archive.json"&&x.timestamp!==null)mark(v,"legacy_timestamp_unverified","timestamp",x.timestamp)}
  const fields=["claim_ids","target_claim_ids","objection_claim_ids","response_context_claim_ids","counterclaim_ids","add_claim_ids","letter_ids","record_ids","work_ids","requires_completed_work_ids"];
  v.refs={};
  for(const field of fields)if(Array.isArray(x[field])){v.refs[field]=x[field].map(id=>{const isWork=field==="work_ids"||field==="requires_completed_work_ids";let resolved=isWork?endpoint(f,id):lookup(f,id,field.includes("claim")?"claim":field==="letter_ids"?"correspondence":field==="record_ids"?"media_record":null);if(!resolved)mark(v,"unresolved_reference",field,id);return resolved}).filter(Boolean)}
  if(x.work_id&&!v.reconciled_work_id){let id=endpoint(f,x.work_id);if(id)v.work_id=id;else mark(v,"unresolved_work","work_id",x.work_id)}
  if(x.collection_id){let id=endpoint(f,x.collection_id);if(id)v.collection_id=id;else mark(v,"unresolved_collection","collection_id",x.collection_id)}
  if(x.discussion_id){let id=lookup(f,x.discussion_id,"discussion");if(id)v.discussion_id=id;else mark(v,"unresolved_discussion","discussion_id",x.discussion_id)}
  if(x.type&&v.type==="media_record"){v.media_type=x.type;v.audio_reviewed=x.audio_reviewed===true;v.video_reviewed=x.video_reviewed===true;v.timestamp=x.timestamp??null;v.duration_seconds=x.duration_seconds??null;v.speaker_status=x.speaker_status||null}
  if(v.type==="relationship"){const s=endpoint(f,x.subject,k==="graph"),o=endpoint(f,x.object,k==="graph");if(!s||!o)mark(v,"unresolved_endpoint","subject/object",[x.subject,x.object]);else links.push({id:"link:"+v.id,subject:s,predicate:x.predicate,object:o,evidence_record_ids:[v.id,...(v.refs.claim_ids||[])],receipt_ids:v.receipt_ids,classification:x.classification||"legacy_unclassified_relationship",spoiler:x.spoiler||"unknown",requires_completed_work_ids:v.refs.requires_completed_work_ids||[],release_eligible:false});}
  if(v.type==="discussion"){for(const field of ["objection_claim_ids","response_context_claim_ids"])for(const id of v.refs[field]||[])links.push({id:"link:"+v.id+":"+field+":"+id,subject:v.id,predicate:field==="objection_claim_ids"?"critical_context_for":"response_context_for",object:id,evidence_record_ids:[v.id],classification:"argument_context_not_documentary_contradiction",release_eligible:false});unresolved.push({id:"question:"+slug(x.id),discussion_id:v.id,origin:v.origin,status:"open"})}
  if(v.type==="event"||v.type==="correspondence"){v.date=x.date??null;v.precision=x.precision||"unknown";v.raw_date=x.raw_date??null}
  if(x.optional!==undefined)v.optional=x.optional===true;
 }
 // Preserve all structural overlays and audit decisions, adding ordered hold/supplement records rather than modifying original fields.
 const overlay=(f,k,i,x,target,mode)=>{const id="correction:"+pkey(f)+":"+slug(k)+":"+String(i+1),resolved=byRaw.get(target==="chronology date error"?"p6-letter-6":target)||[],entity=resolved.length===1?null:endpoint(f,target),source=sourceResolve(f,target);const targets=resolved.length===1?resolved:entity?[entity]:source?[source]:[];const extra=(x.add_claim_ids||x.claim_ids||[]).map(y=>lookup(f,y,"claim")).filter(Boolean);corrections.push({id,origin:{path:f.path,index:"/"+k+"/"+i},target,target_ids:targets,mode,note:x.note||x.disposition||x.status||null,additional_claim_ids:extra,order:corrections.length,release_eligible:false});if(!targets.length)issues.push({kind:"unresolved_overlay_target",target,correction_id:id})};
 for(const f of input){
  for(const k of ["overlay","corrections"])(f.data[k]||[]).forEach((x,i)=>overlay(f,k,i,x,x.target,"hold_and_annotate"));
  for(const [k,arr] of Object.entries(f.data.audit||{}))if(Array.isArray(arr)&&k!=="inherited_overlay")arr.forEach((x,i)=>{if(x.id&&((x.note&&!/retain|retained|reopened/.test(x.note))||/narrow|hold|supplement|correct|gate|split|superseded|require|add_|fresh_catalogue|discovery|locator/.test(x.disposition||x.status||"")))overlay(f,"audit/"+k,i,x,x.id,"review_disposition")});
  if(f.data.correction_overlay){const o=f.data.correction_overlay;(o.node_types||[]).forEach((x,i)=>overlay(f,"correction_overlay/node_types",i,{note:"Canonical type "+x.new_type},x.id,"type_correction"))}
 }
 const policyNotes=[
 {target:"p4-edge-23",note:"Both That Hideous Strength and Abolition of Man require completion.",work_ids:["w-that-hideous-strength","w-the-abolition-of-man"]},
 {target:"p6-edge-22",note:"Jointly addressed to Rev. and Mrs. Austin Farrer; direct receipt p6-letter-9."},
 {target:"p6-edge-23",note:"Direct correspondence receipt p6-letter-10; codes alone do not support content."},
 {target:"p6-letter-6",note:"Invalid raw catalogue date June 31 retained; normalized null."},
 {target:"p2-lm3",note:"Official site contributors explicitly describe fictional correspondent; preserve secondary classification; not manuscript inspection."},
 {target:"m-1",note:"March 21 recording / April 4 transmission preferred secondary chronology, unresolved original BBC log."},
 {target:"p8-e-17",note:"Gate claim, source, search and related edges, not only graph."},
 {target:"p7-path-literature",note:"Whole release and external links may contain spoilers."}];
 const syntheticFile={path:"pass10/reconciliation-policy",data:{}};
 policyNotes.forEach((x,i)=>overlay(syntheticFile,"policy",i,x,x.target,"explicit_policy"));
 // Effective restrictions monotonic; note order may supplement, not lift earlier holds.
 const effective=new Map();
 for(const c of corrections)for(const id of c.target_ids){let t=effective.get(id)||{id,correction_ids:[],additional_claim_ids:[],hold:true};t.correction_ids.push(c.id);t.additional_claim_ids=[...new Set([...t.additional_claim_ids,...c.additional_claim_ids])];effective.set(id,t)}
 for(const v of records)if(effective.has(v.id)){v.correction_ids=effective.get(v.id).correction_ids;v.quarantine=true}
 for(const s of src)if(effective.has(s.id)){s.correction_ids=effective.get(s.id).correction_ids;s.quarantine=true}
 for(const e of entities)if(effective.has(e.id)){e.correction_ids=effective.get(e.id).correction_ids;e.quarantine=true}
 for(const l of links){if(l.evidence_record_ids.some(id=>effective.has(id)||records.find(r=>r.id===id)?.quarantine))l.quarantine=true;if(l.evidence_record_ids.some(id=>records.find(r=>r.id===id)?.legacy_id==="p4-edge-23")){l.requires_completed_work_ids=["w-that-hideous-strength","w-the-abolition-of-man"];l.spoiler="interpretive"}}
 const featureMap=[
 ["Hall of Reason",["pass02/apologetics.json","pass03/reason.json","pass03/supplement.json"],["claim","argument_map","exercise"]],
 ["World of Imagination",["pass04/imagination.json"],["work_record","component","reading_order","pathway","exercise"]],
 ["Scholar's Study",["pass05/medieval.json"],["work_record","historical_model","exercise"]],
 ["Inklings Table",["pass06/biography.json"],["correspondence","relationship","exercise"]],
 ["Living Chronicle",["pass06/biography.json"],["event","date_dispute"]],
 ["Living Voice",["pass07/media.json"],["media_record","media_conflict","pathway"]],
 ["Interior Life",["pass08/interior-life.json"],["distinction_map","exercise","bridge"]],
 ["Great Conversation",["pass09/conversation.json"],["discussion","open_question","exercise"]],
 ["Evidence Lens",input.map(f=>f.path),["claim","edition"]],
 ["Revision Observatory",["pass03/reason.json","pass03/supplement.json"],["revision","claim"]],
 ["Commonplace Book",["pass01b/decisions.json"],["decision"]],
 ["Pilgrim's Way",["pass08/interior-life.json"],["exercise"]]
 ].map(([title,files,types])=>({title,record_ids:records.filter(v=>files.includes(v.origin.path)&&types.includes(v.type)).map(v=>v.id),status:"research_only_no_implementation"}));
 const counts={files:input.length,receipts:src.length,url_groups:groups.length,repeated_url_receipts:src.length-groups.length,records:records.length,entities:entities.length,links:links.length,corrections:corrections.length,effective_holds:effective.size,issues:issues.length,types:{},entity_types:{}};
 for(const v of records)counts.types[v.type]=(counts.types[v.type]||0)+1;for(const v of entities)counts.entity_types[v.type]=(counts.entity_types[v.type]||0)+1;
 return {schema_version:12,baseline:"86306c0abd3f64da21cec18afec35b4aec8405af",manifest:input.map(({path,sha})=>({path,sha})),counts,receipts:src,url_groups:groups,records,entities,links,corrections,effective_restrictions:[...effective.values()],issues,open_questions:unresolved,feature_map:featureMap,bridges:records.filter(v=>v.type==="bridge").map(v=>v.id),release_allowlist:[],publication_policy:"No release. All records provisional, missing/unknown data denied. URL groups are locator groups, not independent source works. All entity/edition merges remain candidates until field-level collation.",policy_notes:policyNotes,external_evidence:[{id:"p10-ev-precursor",url:"https://cslewiseditions.com/broadcast-talks-the-case-for-christianity/",scope:"selected specialist bibliographic page; British and American settings",access_date:"2026-12-11"},{id:"p10-ev-precursor2",url:"https://www.cslewis.com/anniversary-of-lewiss-first-broadcast-talk/",scope:"official contributor article: 1942 UK, 1943 US, later collection",access_date:"2026-12-11"},{id:"p10-ev-malcolm",url:"https://www.cslewis.com/c-s-lewis-on-christs-passion-and-our-shared-darkness/",scope:"secondary contributor description fictional friend; not manuscript",access_date:"2026-12-11"},{id:"p10-ev-malcolm2",url:"https://www.cslewis.com/lessons-on-prayer/",scope:"secondary contributor description fictional friend",access_date:"2026-12-11"}]};
}
function project(reg,items,completed=[],endingConsent=false){
 // An explicit field whitelist. Never serialize a raw record or external URL.
 if(!reg||!Array.isArray(reg.release_allowlist)||!Array.isArray(items)||!Array.isArray(completed))return [];
 const allowed=new Set(reg.release_allowlist),done=new Set(completed),held=new Set((reg.effective_restrictions||[]).filter(x=>x.hold).map(x=>x.id));
 const valid=x=>typeof x==="string"&&/^[a-z0-9][a-z0-9:_-]*$/.test(x);
 const eligible=x=>x&&valid(x.id)&&allowed.has(x.id)&&!held.has(x.id)&&x.release_eligible===true&&x.quarantine!==true&&x.rights_cleared===true&&x.scholarly_reviewed===true&&x.pastoral_reviewed===true&&x.private!==true&&x.speaker_attribution_verified===true&&x.locator_verified===true&&typeof x.label==="string"&&["none","interpretive","plot","ending"].includes(x.spoiler)&&Array.isArray(x.requires_completed_work_ids)&&x.requires_completed_work_ids.every(valid)&&(x.spoiler==="none"||x.requires_completed_work_ids.length>0&&x.requires_completed_work_ids.every(id=>done.has(id))&&(x.spoiler!=="ending"||endingConsent===true))&&x.external_source_spoiler_status==="none"&&x.timestamp==null&&!x.unsafe_pastoral_assertion&&!x.fictional_voice_as_author;
 const byId=new Map();let duplicate=false;for(const x of items){if(byId.has(x?.id))duplicate=true;byId.set(x?.id,x)}if(duplicate)return [];
 const accepted=items.filter(eligible);let safe=new Set(accepted.map(x=>x.id));let changed=true;while(changed){changed=false;for(const x of accepted){if(!safe.has(x.id))continue;if(!Array.isArray(x.dependency_ids)||x.dependency_ids.some(id=>!safe.has(id))){safe.delete(x.id);changed=true}}}
 return accepted.filter(x=>safe.has(x.id)).map(x=>({id:x.id,label:x.label}));
}
function test(reg,input){
 const out=[];const check=(name,ok)=>out.push({name,pass:!!ok});
 const R=new Set(reg.records.map(x=>x.id)),E=new Set(reg.entities.map(x=>x.id)),S=new Set(reg.receipts.map(x=>x.id)),G=new Set(reg.url_groups.map(x=>x.id));
 check("unique record ids",R.size===reg.records.length);check("unique entity ids",E.size===reg.entities.length);check("unique receipt ids",S.size===reg.receipts.length);check("unique group ids",G.size===reg.url_groups.length);
 check("all canonical ids well formed",[...R,...E,...S,...G].every(x=>/^[a-z0-9][a-z0-9:_-]*$/.test(x)));
 check("all normalized receipt joins",reg.receipts.every(x=>x.group_id===null||G.has(x.group_id)));
 check("receipt grouped once",reg.url_groups.flatMap(x=>x.receipt_ids).length===reg.receipts.filter(x=>x.group_id).length&&new Set(reg.url_groups.flatMap(x=>x.receipt_ids)).size===reg.receipts.filter(x=>x.group_id).length);
 check("record evidence joins",reg.records.every(x=>x.receipt_ids.every(id=>S.has(id))));
 check("record reference joins",reg.records.every(x=>Object.values(x.refs||{}).flat().every(id=>R.has(id)||E.has(id))));
 check("edge endpoints",reg.links.every(x=>(E.has(x.subject)||R.has(x.subject))&&(E.has(x.object)||R.has(x.object))));
 check("edge evidence joins",reg.links.every(x=>x.evidence_record_ids.every(id=>R.has(id))));
 check("feature references",reg.feature_map.every(x=>x.record_ids.every(id=>R.has(id))));
 check("all original claims indexed",reg.counts.types.claim===input.reduce((n,f)=>n+(f.data.claims||[]).length,0));
 check("all sources accounted",reg.counts.receipts===input.reduce((n,f)=>n+(f.data.sources||[]).length+(f.data.source_receipts||[]).length,0));
 check("correction monotonic",reg.effective_restrictions.every(x=>x.hold&&x.correction_ids.length>0));
 check("unresolved references quarantine",reg.issues.filter(x=>x.record_id).every(x=>reg.records.find(r=>r.id===x.record_id)?.quarantine));
 check("actual release empty",reg.release_allowlist.length===0&&project(reg,reg.records).length===0);
 check("all inherited allowlists empty",input.every(f=>!f.data.release_allowlist?.length));
 check("media timestamp null",reg.records.filter(x=>x.type==="media_record").every(x=>x.timestamp===null&&!x.audio_reviewed&&!x.video_reviewed));
 check("invalid date preserved",reg.records.some(x=>x.legacy_id==="p6-letter-6"&&x.date===null&&x.raw_date==="June 31, 1930"));
 check("dispute records retained",reg.counts.types.date_dispute===2);
 check("thirteen open questions",reg.open_questions.length===13&&reg.open_questions.every(x=>x.status==="open"));
 check("component myth canonical once",reg.entities.filter(x=>x.id==="essay:myth-became-fact").length===1);
 check("separate precursor identity",reg.entities.some(x=>x.id==="w-broadcast-talks")&&reg.links.some(x=>x.subject==="w-broadcast-talks"&&x.predicate==="precursor_of"));
 check("no inferred independent sources",reg.url_groups.every(x=>x.independence==="not_established"));
 check("cross-work overlay applied",reg.links.some(x=>x.requires_completed_work_ids?.includes("w-the-abolition-of-man")&&x.requires_completed_work_ids.includes("w-that-hideous-strength")));
 check("original convergence count",reg.counts.types.decision===18);
 // Synthetic positive and adversarial projection fixtures, isolated from real release list.
 const base={id:"fixture:one",label:"Approved synthetic title",release_eligible:true,rights_cleared:true,scholarly_reviewed:true,pastoral_reviewed:true,speaker_attribution_verified:true,locator_verified:true,spoiler:"none",requires_completed_work_ids:[],dependency_ids:[],external_source_spoiler_status:"none",timestamp:null,private:false,raw:"SECRET_RAW",notebook:"SECRET_NOTE",url:"https://example.invalid/spoiler"};
 const fixture={release_allowlist:[base.id],effective_restrictions:[]};
 const emit=(x,c=[],e=false,r=fixture)=>project(r,[x],c,e);
 check("synthetic positive path",emit(base).length===1);
 check("whitelist omits raw, notebook, URL",JSON.stringify(emit(base))==='[{"id":"fixture:one","label":"Approved synthetic title"}]');
 for(const [name,patch] of [["malformed identifier",{id:"<bad>"}],["unknown spoiler",{spoiler:"unknown"}],["missing locator",{locator_verified:false}],["fictional voice attribution",{fictional_voice_as_author:true}],["speaker not verified",{speaker_attribution_verified:false}],["unverified timestamp",{timestamp:23}],["unsafe pastoral assertion",{unsafe_pastoral_assertion:true}],["private notebook",{private:true}],["unapproved release",{release_eligible:false}],["rights unknown",{rights_cleared:false}],["scholarly review missing",{scholarly_reviewed:false}],["pastoral review missing",{pastoral_reviewed:false}],["unknown external source spoiler",{external_source_spoiler_status:"unknown"}],["missing dependency",{dependency_ids:["fixture:absent"]}],["malformed dependency field",{dependency_ids:"bad"}],["unknown required works",{requires_completed_work_ids:["bad id"]}]])check("reject "+name,emit({...base,...patch}).length===0);
 check("unknown ID denied even with release flag",emit({...base,id:"fixture:other"}).length===0);
 check("hold wins over approval",emit(base,[],false,{...fixture,effective_restrictions:[{id:base.id,hold:true}]}).length===0);
 const cross={...base,spoiler:"interpretive",requires_completed_work_ids:["w-one","w-two"]};
 check("cross book default denied",emit(cross).length===0);check("cross book partial denied",emit(cross,["w-one"]).length===0);check("cross book both permitted synthetic",emit(cross,["w-one","w-two"]).length===1);
 const end={...cross,spoiler:"ending"};check("ending consent required",emit(end,["w-one","w-two"]).length===0);check("ending both and consent synthetic",emit(end,["w-one","w-two"],true).length===1);
 check("duplicate input ids fail closed",project(fixture,[base,base]).length===0);
 const second={...base,id:"fixture:two",dependency_ids:["fixture:one"]};const f2={release_allowlist:[base.id,second.id],effective_restrictions:[]};
 check("dependency transitive closure",project(f2,[{...base,quarantine:true},second]).length===0);
 check("approved dependency success synthetic",project(f2,[base,second]).length===2);
 check("empty allowlist beats synthetic flags",project(reg,[base]).length===0);
 const validDate=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(new Date(d+"T00:00:00Z"))&&new Date(d+"T00:00:00Z").toISOString().slice(0,10)===d;
 check("calendar adversarial rejects June31",!validDate("1930-06-31")&&validDate("1930-06-30"));
 check("calendar adversarial leap day",validDate("2000-02-29")&&!validDate("1900-02-29"));
 check("contradictory dates not silently reconciled",input.find(f=>f.path==="pass06/biography.json").data.alternatives.every(x=>x.candidates.length===2&&/unresolved|not authenticated/.test(x.resolution)));
 // Pass IX record audit: independently recompute its direct checks, not reproduce earlier 31 by reading booleans.
 const p9=input.find(f=>f.path==="pass09/conversation.json").data;
 check("Pass IX actual category counts",p9.sources.length===48&&p9.claims.length===52&&p9.discussions.length===13&&p9.open_questions.length===13&&p9.corrections.length===8&&p9.exercises.length===10&&p9.validation.tests.length===46);
 const cs=new Set(p9.claims.map(x=>x.id)),ss=new Set(p9.sources.map(x=>x.id)),ac=new Set(input.flatMap(f=>(f.data.claims||[]).map(x=>x.id)));
 check("Pass IX claim source joins",p9.claims.every(x=>x.source_ids.every(y=>ss.has(y))));
 check("Pass IX target objection response joins",p9.discussions.every(x=>x.target_claim_ids.every(y=>ac.has(y))&&[...x.objection_claim_ids,...x.response_context_claim_ids].every(y=>cs.has(y))));
 check("Pass IX correction links",p9.corrections.every(x=>x.claim_ids.every(y=>cs.has(y))));
 check("Pass IX question and optionality",p9.open_questions.every(x=>p9.discussions.some(y=>y.id===x.discussion_id)&&x.status==="open")&&p9.exercises.every(x=>x.optional&&x.skip&&!x.personal_disclosure_required));
 check("Pass IX inherited result inspection",p9.validation.tests.every(x=>x.pass===true));
 return out;
}
function projectTrusted(reg,catalog,request){
 if(!reg||!Array.isArray(catalog)||!request||Object.getPrototypeOf(request)!==Object.prototype||Object.keys(request).some(k=>!["ids","completed","endingConsent"].includes(k)))return [];
 if(!Array.isArray(request.ids)||!Array.isArray(request.completed)||typeof request.endingConsent!=="boolean")return [];
 const valid=x=>typeof x==="string"&&/^[a-z0-9][a-z0-9:_-]*$/.test(x);
 if(!request.ids.every(valid)||!request.completed.every(valid)||new Set(request.ids).size!==request.ids.length)return [];
 const classes=new Set(["documented_statement","documented_fact","bibliographic_metadata","scholarly_interpretation","editorial_original"]);
 const permitted=catalog.filter(x=>x&&classes.has(x.classification)&&typeof x.label==="string"&&!/[<>]/.test(x.label)&&x.label.length<=240);
 if(new Set(catalog.map(x=>x?.id)).size!==catalog.length)return [];
 // Catalog and release register must be trusted server/build inputs, not request data.
 const safe=project(reg,permitted,request.completed,request.endingConsent),selected=new Set(request.ids);
 return safe.filter(x=>selected.has(x.id));
}
function testTrusted(reg){
 const tests=[],check=(name,pass)=>tests.push({name,pass:!!pass});
 const x={id:"fixture:trusted",classification:"documented_statement",label:"Reviewed synthetic title",release_eligible:true,rights_cleared:true,scholarly_reviewed:true,pastoral_reviewed:true,speaker_attribution_verified:true,locator_verified:true,spoiler:"none",requires_completed_work_ids:[],dependency_ids:[],external_source_spoiler_status:"none",timestamp:null};
 const fixture={release_allowlist:[x.id],effective_restrictions:[]},req={ids:[x.id],completed:[],endingConsent:false};
 const p=(items=[x],request=req,r=fixture)=>projectTrusted(r,items,request);
 check("trusted catalog positive fixture",p().length===1);
 check("visitor cannot replace title",p([x],{...req,label:"forged"}).length===0);
 check("visitor cannot inject notebook",p([x],{...req,notebook:"PRIVATE"}).length===0);
 check("visitor cannot supply catalog",p([x],{...req,catalog:[x]}).length===0);
 check("visitor cannot override approval",p([x],{...req,release_allowlist:[x.id]},reg).length===0);
 check("unknown classification fails closed",p([{...x,classification:"invented"}]).length===0);
 check("markup title rejected",p([{...x,label:"<script>"}]).length===0);
 check("unknown consent type rejected",p([x],{...req,endingConsent:"true"}).length===0);
 check("duplicates in trusted catalog rejected",p([x,x]).length===0);
 check("actual empty approval beats all reviewed fixture flags",p([x],req,reg).length===0);
 check("no spurious concepts from audit IDs",!reg.entities.some(x=>x.type==="concept"&&/^concept:(p2-|arg-)/.test(x.id)));
 check("no chronology ID collisions",!reg.issues.some(x=>x.kind==="record_collision"));
 check("date correction resolved",reg.corrections.some(x=>x.target==="chronology date error"&&x.target_ids.length===1));
 check("all groups have receipts",reg.url_groups.every(x=>x.receipt_ids.length>0));
 check("all additional claims resolve",reg.corrections.every(x=>x.additional_claim_ids.every(id=>reg.records.some(y=>y.id===id&&y.type==="claim"))));
 check("evidence supplement indexed",reg.records.some(x=>x.legacy_id==="p10-c-malcolm")&&reg.records.some(x=>x.legacy_id==="p10-c-precursors"));
 check("every canonical record eligible false",reg.records.every(x=>x.release_eligible===false));
 return tests;
}
function auditPrior(inputs){
 const at=p=>inputs.find(f=>f.path===p).data,p=at("pass08/interior-life.json"),m=at("pass07/media.json"),bio=at("pass06/biography.json"),sup=at("pass03/supplement.json"),arc=at("pass01/archive.json"),conv=at("pass01b/decisions.json"),imag=at("pass04/imagination.json"),p9=at("pass09/conversation.json");
 const R=new Set(m.records.map(x=>x.id)),MS=new Set(m.sources.map(x=>x.id)),PS=new Set(p.sources.map(x=>x.id)),PC=new Set(p.claims.map(x=>x.id)),PN=new Set(p.nodes.map(x=>x.id)),W=new Set(arc.works.map(x=>x.id)),S9=new Set(p9.sources.map(x=>x.id)),C9=new Set(p9.claims.map(x=>x.id)),allClaims=new Set(inputs.flatMap(x=>(x.data.claims||[]).map(c=>c.id)));
 const proj=(es,done)=>es.filter(e=>e.spoiler==="none"||(e.spoiler==="interpretive"&&e.requires_completed_work_ids.length>0&&e.requires_completed_work_ids.every(w=>done.includes(w))));
 const safe=(d,done,endingConsent=false)=>d.spoiler==="none"||(["interpretive","ending"].includes(d.spoiler)&&d.requires_completed_work_ids.length>0&&d.requires_completed_work_ids.every(x=>done.includes(x))&&(d.spoiler!=="ending"||endingConsent));
 const prior=[R.size===m.records.length,MS.size===m.sources.length,new Set(m.claims.map(x=>x.id)).size===m.claims.length,[...m.claims,...m.records,...m.edges,...m.conflicts].every(x=>x.source_ids.every(y=>MS.has(y))),m.edges.every(x=>R.has(x.subject)&&R.has(x.object)),m.paths.every(x=>x.record_ids.every(y=>R.has(y))),m.records.every(x=>x.timestamp===null&&!x.audio_reviewed&&!x.video_reviewed),m.records.every(x=>x.duration_seconds===null||(Number.isInteger(x.duration_seconds)&&x.duration_seconds>0)),m.records.filter(x=>x.type==="track").reduce((s,x)=>s+x.duration_seconds,0)===2688,m.records.filter(x=>x.type==="catalogue_row").length===17&&new Set(m.records.filter(x=>x.type==="catalogue_row").map(x=>x.call_number)).size===14,m.records.filter(x=>x.type==="witness_interview_carrier").every(x=>x.speaker_status==="witness_not_Lewis"),m.release_allowlist.length===0&&m.records.every(x=>!x.release_eligible),bio.claims.every(x=>x.source_ids.every(y=>bio.sources.some(s=>s.id===y))),bio.edges.every(x=>bio.nodes.some(n=>n.id===x.subject)&&bio.nodes.some(n=>n.id===x.object)&&x.claim_ids.every(y=>bio.claims.some(c=>c.id===y))),sup.claims.every(x=>x.source_ids.every(y=>sup.sources.some(s=>s.id===y))),sup.overlay.every(x=>x.add_claim_ids.every(y=>sup.claims.some(c=>c.id===y))),bio.letters.find(x=>x.id==="p6-letter-9").to.includes("Mrs."),bio.letters.find(x=>x.id==="p6-letter-6").date===null,PS.size===p.sources.length&&PC.size===p.claims.length&&PN.size===p.nodes.length&&new Set(p.edges.map(x=>x.id)).size===p.edges.length,p.works.every(x=>W.has(x.work_id)&&x.source_ids.every(s=>PS.has(s))),p.claims.every(x=>x.source_ids.every(s=>PS.has(s))),p.edges.every(x=>PN.has(x.subject)&&PN.has(x.object)&&x.claim_ids.every(c=>PC.has(c))),[...p.distinctions,...p.modules,...p.bridges].every(x=>x.claim_ids.every(c=>PC.has(c))),p.modules.filter(x=>x.risk==="sensitive").every(x=>x.optional&&x.skip&&!x.personal_disclosure_required&&x.pastoral_boundary),p.modules.every(x=>x.scripture.every(s=>s.relationship==="editorial_cross_reference_not_attributed_to_author")),!proj(p.edges,[]).some(x=>x.subject==="w-till-we-have-faces"),proj(p.edges,["w-till-we-have-faces"]).some(x=>x.subject==="w-till-we-have-faces"),proj([{id:"test",spoiler:"unknown",requires_completed_work_ids:[]}],[]).length===0,m.timestamp_contract.receipts.length===0&&m.records.every(x=>x.timestamp===null),p.bridges.filter(x=>x.type==="documented_author_use").length===1&&p.bridges.filter(x=>x.type==="editorial_parallel").length===2,[...p.claims,...p.works,...p.distinctions,...p.edges,...p.modules].every(x=>x.release_eligible===false)&&conv.release_allowlist.length===0,S9.size===p9.sources.length&&C9.size===p9.claims.length,p9.claims.every(x=>x.source_ids.every(y=>S9.has(y))),p9.discussions.every(x=>x.target_claim_ids.every(y=>allClaims.has(y))&&[...x.objection_claim_ids,...x.response_context_claim_ids].every(y=>C9.has(y))),p9.corrections.every(x=>x.claim_ids.every(y=>C9.has(y))),new Set(p9.discussions.map(x=>x.id)).size===p9.discussions.length,p9.discussions.every(x=>x.requires_completed_work_ids.every(y=>W.has(y))),p9.discussions.filter(x=>safe(x,[])).every(x=>x.spoiler==="none"),!safe(p9.discussions.find(x=>x.id==="p9-disc-gender"),[imag.narnia[0].work_id],true),!safe(p9.discussions.find(x=>x.id==="p9-disc-gender"),imag.narnia.map(x=>x.work_id),false)&&safe(p9.discussions.find(x=>x.id==="p9-disc-gender"),imag.narnia.map(x=>x.work_id),true),!safe({spoiler:"unknown",requires_completed_work_ids:[]},[]),p9.discussions.every(x=>x.status==="open"),p9.exercises.every(x=>x.optional&&x.skip&&!x.personal_disclosure_required),[...p9.claims,...p9.discussions,...p9.exercises].every(x=>!x.release_eligible),p9.audit.sources.length===38&&p9.audit.sources.filter(x=>x.status==="direct_open_blocked").length===2,p.pastoral_policy.no_diagnosis&&p.pastoral_policy.no_spiritual_scoring&&p.pastoral_policy.no_coerced_reconciliation];
 return p9.validation.tests.map((x,i)=>({name:"Pass IX reproduced: "+x.name,pass:!!prior[i]}));
}
import {createHash} from 'node:crypto';
const inputs=manifest.map(x=>{const bytes=fs.readFileSync(path.join(root,x.path));const hash=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(hash!==x.sha)throw Error('Baseline blob mismatch: '+x.path);return {...x,data:JSON.parse(bytes.toString('utf8'))}});
const reg=build(inputs),tests=[...test(reg,inputs),...testTrusted(reg),...auditPrior(inputs)];console.log(JSON.stringify({counts:reg.counts,tests},null,2));if(process.argv.includes('--write'))fs.writeFileSync(path.join(root,'pass10','constellation.json'),JSON.stringify(reg)+'\n');if(tests.some(x=>!x.pass))process.exitCode=1;
export {build,project,projectTrusted,test,testTrusted,auditPrior};
