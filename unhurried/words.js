/* Stage 4 — generated from docs/STAGE_04_LEXICON.json; independent editorial draft. */
window.UNHURRIED_WORDS = (function lexicon(data){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const words=data.concepts, byId=new Map(words.map(x=>[x.id,x])),sources=new Map(data.sources.map(x=>[x.id,x])),lexical=new Map(data.lexical.map(x=>[x.id,x]));
const route=id=>"#words"+(id?"/"+id:""),title=id=>id?byId.get(id)?.preferredLabel:"Words That Matter";
const dims={thought:"Thought",feeling:"Feeling",will:"Will / heart",body:"Body",social:"Social life",soul:"Soul"};
const lex=(c)=>c.lexicalIds.map(id=>lexical.get(id)).filter(Boolean);
const searchText=c=>[c.preferredLabel,...c.aliases,c.definition,...lex(c).flatMap(x=>[x.lemma,x.transliteration,x.gloss])].join(" ");
const norm=s=>String(s).normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
const searchEntries=()=>[{title:"Words That Matter",kind:"Lexicon",text:"definitions language Greek etymology vocabulary words",summary:"A vocabulary for life with God.",href:route()},...words.map(c=>({title:c.preferredLabel,kind:"Words That Matter",text:searchText(c),summary:c.definition,href:route(c.id)}))];
const source=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`;
const wordCard=c=>`<li class="wt-card" data-word="${esc(c.id)}"><a href="${route(c.id)}"><span class="wt-greek">${lex(c).map(x=>`<span lang="grc">${esc(x.lemma)}</span>`).join(" · ")}</span><strong>${esc(c.preferredLabel)}</strong><p>${esc(c.definition)}</p><span class="wt-arrow" aria-hidden="true">→</span></a></li>`;
const order=[...words].sort((a,b)=>a.preferredLabel.localeCompare(b.preferredLabel));
const groups=[["Life with God",["grace","kingdom","eternal-life","faith"]],["Learning the way",["disciple","discipline","repentance","freedom"]],["The person and the good",["heart","soul","love","righteousness"]]];
function overview(){return `<div class="wt-intro"><p>Familiar words can hide unfamiliar realities. Begin with a word you know, and follow it into Scripture, Dallas Willard’s teaching, and the life you actually live.</p><p class="wt-muted">Definitions are independent explanations, not quotations. Greek usage and English word history are distinct from Willard’s conceptual teaching.</p></div><div class="wt-search"><label for="wt-filter">Find a word</label><input type="search" id="wt-filter" placeholder="Grace, apprentice, πίστις…" autocomplete="off"><p id="wt-count" role="status" aria-live="polite">12 words</p></div><div id="wt-groups">${groups.map(([label,ids])=>`<section class="wt-group"><h2>${label}</h2><ul class="wt-grid">${ids.map(id=>wordCard(byId.get(id))).join("")}</ul></section>`).join("")}</div><p id="wt-empty" hidden>No matching word. Try a shorter search or a related idea.</p>`}
function detail(c,practices,teachings){const i=order.indexOf(c);return `<div class="wt-layout"><article class="wt-reading"><p class="wt-definition">${esc(c.definition)}</p><section><h2>Through Willard’s lens</h2><p>${esc(c.explanation)}</p></section><section class="wt-mis"><p class="eyebrow">A misunderstanding to leave behind</p><p>${esc(c.misunderstanding)}</p></section><section><h2>In Scripture</h2><p>${esc(c.context)}</p><p class="wt-refs">${c.scripture.map(esc).join(" · ")}</p><p class="wt-muted">Read these passages in context in your own Bible. References and explanations are editorial, not a translation.</p></section><section class="wt-language"><h2>The language</h2><p class="wt-muted">Biblical Greek usage, not a definition derived from word roots.</p>${lex(c).map(x=>`<div class="wt-lemma"><span class="wt-greek" lang="grc">${esc(x.lemma)}</span><p class="wt-translit">${esc(x.transliteration)}</p><p>${esc(x.gloss)}</p><p class="wt-muted">${source(x.source.url,x.source.author+" · "+x.source.title)}</p></div>`).join("")}${c.lexicalCaution?`<p class="wt-muted">${esc(c.lexicalCaution)}</p>`:""}${c.lexicalHold?`<p class="wt-muted">${esc(c.lexicalHold)}</p>`:""}${c.etymology.text?`<div class="wt-history"><h3>English word history</h3><p>${esc(c.etymology.text)}</p><p class="wt-muted">${source(c.etymology.url,"Online Etymology Dictionary")}</p></div>`:""}<p class="wt-muted">Historical derivation does not determine a word’s meaning in every passage.</p></section><section class="wt-practice"><p class="eyebrow">Bring it into your life · editorial application</p><p>${esc(c.application.text)}</p><h3>A question to carry</h3><p>${esc(c.question)}</p><ul>${c.existingPracticeIds.map(id=>{const p=practices.find(x=>x.id===id);return p?`<li><a href="#practices/${esc(id)}">${esc(p.title)} →</a></li>`:""}).join("")}</ul></section><section><h2>Read the original teaching</h2><ul class="wt-sources">${c.claims.map(x=>{const s=sources.get(x.sourceId);return s?`<li>${source(s.url,s.title)}<small>${esc(s.author)} · ${esc(x.locator)}</small></li>`:""}).join("")}</ul></section><nav class="wt-next" aria-label="Lexicon navigation"><a href="${route()}">← All words</a>${i<order.length-1?`<a href="${route(order[i+1].id)}">Next: ${esc(order[i+1].preferredLabel)} →</a>`:""}</nav></article><aside class="wt-aside"><p class="eyebrow">Ideas belong together</p><h2>Follow a connection.</h2>${c.relatedIds.length?`<h3>Related words</h3><ul>${c.relatedIds.map(id=>`<li><a href="${route(id)}">${esc(title(id))} →</a></li>`).join("")}</ul>`:""}<h3>The Whole Person</h3><ul>${(c.dimensionIds.length?c.dimensionIds.map(id=>`<li><a href="#whole-person/${esc(id)}">${esc(dims[id])} →</a></li>`):['<li><a href="#whole-person">Explore all six dimensions →</a></li>']).join("")}</ul><h3>Related teaching</h3><ul>${c.existingTeachingIds.map(id=>{const t=teachings.find(x=>x.id===id);return t?`<li><a href="#teachings/${esc(id)}">${esc(t.title)} →</a></li>`:""}).join("")}</ul><p class="wt-muted">Connections are editorial pathways, not doctrinal equations.</p></aside></div>`}
function render(id,practices=[],teachings=[]){if(id&&!byId.has(id))return null;const c=byId.get(id);return `<div class="wrap page-content wt-page"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span aria-hidden="true">/</span><a href="#teachings">Teachings</a><span aria-hidden="true">/</span>${id?`<a href="${route()}">Words That Matter</a><span aria-hidden="true">/</span><span aria-current="page">${esc(c.preferredLabel)}</span>`:'<span aria-current="page">Words That Matter</span>'}</nav><header class="wt-header"><p class="eyebrow">A vocabulary for life with God</p><h1>${id?esc(c.preferredLabel):"Words that matter<span>.</span>"}</h1>${id?`<p class="wt-header-greek">${lex(c).map(x=>`<span lang="grc">${esc(x.lemma)}</span> <span class="wt-translit">${esc(x.transliteration)}</span>`).join(" · ")}</p>`:'<p class="wt-lede">Rediscover familiar words.</p>'}<p class="wt-muted">Independent study guide · Source-grounded draft under review</p></header>${id?detail(c,practices,teachings):overview()}</div>`}
function bind(){const input=document.querySelector("#wt-filter");if(!input)return;const update=()=>{const q=norm(input.value.trim());let count=0;for(const item of document.querySelectorAll(".wt-card")){const c=byId.get(item.dataset.word);item.hidden=!norm(searchText(c)).includes(q);if(!item.hidden)count++}for(const g of document.querySelectorAll(".wt-group"))g.hidden=!g.querySelector(".wt-card:not([hidden])");document.querySelector("#wt-count").textContent=count+" "+(count===1?"word":"words");document.querySelector("#wt-empty").hidden=count!==0};input.addEventListener("input",update);update()}
return Object.freeze({render,title,searchEntries,bind,ids:Object.freeze(words.map(c=>c.id))});
})({
  "schemaVersion": 1,
  "stage": 4,
  "status": "unreleased research draft",
  "reviewDate": "2026-12-09",
  "concepts": [
    {
      "id": "grace",
      "preferredLabel": "Grace",
      "aliases": [
        "divine assistance"
      ],
      "definition": "God freely provides forgiveness and help beyond human capacity, empowering a life with him.",
      "misunderstanding": "Grace is neither a reward for spiritual achievement nor an excuse for inaction.",
      "scripture": [
        "Ephesians 2:8–10",
        "1 Corinthians 15:10",
        "2 Corinthians 12:9"
      ],
      "lexicalIds": [
        "lex-charis"
      ],
      "etymology": {
        "status": "reviewed English word history",
        "text": "English grace came through Old French from Latin gratia, associated with favor and gratitude.",
        "url": "https://www.etymonline.com/word/grace"
      },
      "claims": [
        {
          "sourceId": "s-disciple",
          "locator": "Grace after apprenticeship definition",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        },
        {
          "sourceId": "s-full",
          "locator": "Grace and earning",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Before a difficult conversation, ask God for help and make a deliberate choice to listen."
      },
      "question": "Where am I relying exclusively on my own ability?",
      "existingTeachingIds": [
        "grace"
      ],
      "existingPracticeIds": [
        "work-prayer"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "Ephesians 2:8–10 places good works after God's saving gift; 1 Corinthians 15:10 describes Paul working through grace, not earning it.",
      "explanation": "Willard extends the familiar idea of undeserved favor to God's active help in the whole of life. Effort is a response to grace, never its purchase.",
      "dimensionIds": [
        "will",
        "soul"
      ],
      "relatedIds": [
        "discipline"
      ]
    },
    {
      "id": "kingdom",
      "preferredLabel": "Kingdom of God",
      "aliases": [
        "kingdom of heaven",
        "kingdom of the heavens"
      ],
      "definition": "God's active reign, available through Jesus in ordinary life and not exhausted by present experience.",
      "misunderstanding": "Not simply a place reached after death, a political regime or personal control.",
      "scripture": [
        "Mark 1:14–15",
        "Matthew 6:9–10, 33"
      ],
      "lexicalIds": [
        "lex-basileia"
      ],
      "etymology": {
        "status": "held"
      },
      "claims": [
        {
          "sourceId": "s-kingdom",
          "locator": "The Kingdom of God",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Consider what seeking God's purposes might change about a decision at work."
      },
      "question": "Whose purposes am I serving?",
      "existingTeachingIds": [
        "kingdom"
      ],
      "existingPracticeIds": [
        "lords-prayer"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "Mark 1:14–15 announces the kingdom's nearness; Matthew 6:9–10 prays for God's will on earth, and 6:33 directs our seeking.",
      "explanation": "The emphasis is on God's reign, not primarily geography. Present participation does not exhaust the future hope.",
      "dimensionIds": [],
      "relatedIds": [
        "repentance",
        "eternal-life"
      ]
    },
    {
      "id": "disciple",
      "preferredLabel": "Disciple",
      "aliases": [
        "apprentice",
        "discipleship"
      ],
      "definition": "A follower learning from Jesus how to live faithfully in their own circumstances.",
      "misunderstanding": "Not merely affiliation, attendance or information about Jesus.",
      "scripture": [
        "Luke 6:46–49",
        "Matthew 28:18–20",
        "John 8:31–32"
      ],
      "lexicalIds": [
        "lex-mathetes"
      ],
      "etymology": {
        "status": "reviewed English word history",
        "text": "English disciple traces to Latin discipulus, a learner or pupil. Its deeper origin is uncertain.",
        "url": "https://www.etymonline.com/word/disciple"
      },
      "claims": [
        {
          "sourceId": "s-disciple",
          "locator": "Opening and three dimensions of learning",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Choose one instruction of Jesus to practice in a real relationship."
      },
      "question": "What am I actually learning to do from Jesus?",
      "existingTeachingIds": [
        "apprenticeship"
      ],
      "existingPracticeIds": [
        "repair"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "Luke 6:46–49 connects hearing and doing; Matthew 28:18–20 connects making disciples with teaching obedience.",
      "explanation": "Willard describes apprenticeship as learning to follow Jesus in one's actual circumstances, not just acquiring religious knowledge.",
      "dimensionIds": [],
      "relatedIds": [
        "faith"
      ]
    },
    {
      "id": "faith",
      "preferredLabel": "Faith",
      "aliases": [
        "trust",
        "confidence"
      ],
      "definition": "Reliance on Jesus grounded in confidence in who he is and the truth of what he teaches, informing action.",
      "misunderstanding": "Not forced certainty, denial of evidence or a promise that God will grant every wish.",
      "scripture": [
        "Mark 9:24",
        "Hebrews 11:1–6",
        "Romans 10:17"
      ],
      "lexicalIds": [
        "lex-pistis"
      ],
      "etymology": {
        "status": "held"
      },
      "claims": [
        {
          "sourceId": "s-questions",
          "locator": "Belief and faith discussion",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        },
        {
          "sourceId": "s-disciple",
          "locator": "Confidence in Jesus",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Tell the truth when exaggeration might make you look better."
      },
      "question": "What would trusting Christ change in this decision?",
      "existingTeachingIds": [
        "apprenticeship",
        "truth-and-reason"
      ],
      "existingPracticeIds": [
        "truth-before-share"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "Hebrews 11:1–6 describes faith in relation to God's reality and reward; Mark 9:24 shows that trust can coexist with struggle.",
      "explanation": "Willard emphasizes confidence in Jesus that changes how we live. This is not confidence in our own certainty.",
      "dimensionIds": [
        "thought"
      ],
      "relatedIds": [
        "disciple"
      ]
    },
    {
      "id": "eternal-life",
      "preferredLabel": "Eternal life",
      "aliases": [
        "life with God"
      ],
      "definition": "Life in relationship with God through Jesus, beginning now and extending beyond death.",
      "misunderstanding": "Not merely endless duration or a benefit reserved for the future.",
      "scripture": [
        "John 17:3",
        "John 5:24",
        "John 11:25–26"
      ],
      "lexicalIds": [
        "lex-zoe"
      ],
      "etymology": {
        "status": "held"
      },
      "claims": [
        {
          "sourceId": "s-eternal",
          "locator": "Willard's answer on John 17:3",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        },
        {
          "sourceId": "s-questions",
          "locator": "Closing paragraph",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Receive a routine moment as an opportunity for prayer."
      },
      "question": "How might I live with God in this ordinary hour?",
      "existingTeachingIds": [
        "hearing",
        "kingdom"
      ],
      "existingPracticeIds": [
        "arrival"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "John 17:3 relates eternal life to knowing the Father and Jesus; John 5:24 speaks of present passage from death to life; John 11:25–26 also points beyond bodily death.",
      "explanation": "Willard emphasizes present relationship with God without removing the hope of resurrection.",
      "lexicalHold": "The adjective aiōnios is held from this version: dictionary page could not be retrieved in Stage 4.",
      "dimensionIds": [],
      "relatedIds": [
        "kingdom"
      ]
    },
    {
      "id": "heart",
      "preferredLabel": "Heart / will / human spirit",
      "aliases": [
        "will",
        "human spirit",
        "choice"
      ],
      "definition": "In Willard's model, the personal capacity to initiate or withhold choices and direct one's life.",
      "misunderstanding": "Not just feelings; also not a claim that biblical heart, spirit and will always mean the same thing.",
      "scripture": [
        "Mark 12:29–31",
        "Proverbs 4:23"
      ],
      "lexicalIds": [
        "lex-kardia",
        "lex-pneuma"
      ],
      "etymology": {
        "status": "held"
      },
      "claims": [
        {
          "sourceId": "s-will",
          "locator": "WE ESPECIALLY NOTE",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        },
        {
          "sourceId": "s-strategy",
          "locator": "Opening account of formation",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Choose a small commitment before a predictable distraction."
      },
      "question": "What do I intend to become?",
      "existingTeachingIds": [
        "vim",
        "whole-person"
      ],
      "existingPracticeIds": [
        "tool-covenant"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "lexicalCaution": "kardia and pneuma are related terms in this conceptual model, not dictionary synonyms; no Greek equivalence asserted for will.",
      "context": "Proverbs 4:23 describes the heart's importance for life; Mark 12:29–31 calls for love with the whole person.",
      "explanation": "Willard groups will, heart and human spirit in his account of choice. This is a conceptual grouping, not a universal biblical synonym rule; the Holy Spirit is distinct.",
      "dimensionIds": [
        "will"
      ],
      "relatedIds": [
        "freedom",
        "soul"
      ]
    },
    {
      "id": "soul",
      "preferredLabel": "Soul",
      "aliases": [
        "integration"
      ],
      "definition": "In Willard's account, a deep nonphysical dimension that unifies the person's capacities into a life.",
      "misunderstanding": "Neither the whole person in every context nor a detachable saved fragment that makes body and relationships irrelevant.",
      "scripture": [
        "Psalm 23:3",
        "Mark 12:30",
        "Matthew 11:28–30"
      ],
      "lexicalIds": [
        "lex-psyche"
      ],
      "etymology": {
        "status": "held"
      },
      "claims": [
        {
          "sourceId": "s-soul",
          "locator": "Person as unit of analysis and whole-person redemption",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Notice how a fragmented schedule affects prayer, body and relationships; seek a wise change."
      },
      "question": "Where is my life pulled in conflicting directions?",
      "existingTeachingIds": [
        "soul-integration"
      ],
      "existingPracticeIds": [
        "small-sabbath"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "Psalm 23:3 speaks of restoration; Mark 12:30 includes soul in the command to love God. Biblical uses of soul can refer to life or the person.",
      "explanation": "Willard distinguishes the soul from the whole person while assigning it an integrating role. This is a philosophical account, not an anatomical or clinical claim.",
      "dimensionIds": [
        "soul"
      ],
      "relatedIds": [
        "heart"
      ]
    },
    {
      "id": "righteousness",
      "preferredLabel": "Righteousness",
      "aliases": [
        "right living",
        "justice"
      ],
      "definition": "In Willard's reading of the Sermon on the Mount, goodness that reaches inward character and produces right conduct.",
      "misunderstanding": "Not external moral display; this does not erase biblical uses involving justice or right standing before God.",
      "scripture": [
        "Matthew 5:6, 20–26",
        "Romans 3:21–26"
      ],
      "lexicalIds": [
        "lex-dikaiosyne"
      ],
      "etymology": {
        "status": "held"
      },
      "claims": [
        {
          "sourceId": "s-strategy",
          "locator": "Matthew 5:20 and the roots of behavior",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Repair a hidden wrong instead of merely managing appearances."
      },
      "question": "Where does the visible action differ from my intention?",
      "existingTeachingIds": [
        "anger-contempt",
        "judgment-integrity"
      ],
      "existingPracticeIds": [
        "repair"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "Matthew 5:20–26 reaches beyond outward conformity into anger and reconciliation; Romans 3:21–26 speaks of God's righteousness and justification.",
      "explanation": "Willard focuses on transformed character in his reading of the Sermon on the Mount. That focus does not settle every biblical use of righteousness.",
      "dimensionIds": [
        "social"
      ],
      "relatedIds": [
        "love"
      ]
    },
    {
      "id": "love",
      "preferredLabel": "Love",
      "aliases": [
        "agape",
        "agapē"
      ],
      "definition": "A commitment to the genuine good of another, expressed in concrete care under God.",
      "misunderstanding": "Not mere attraction, indulgence, approval of harm or self-erasure.",
      "scripture": [
        "Mark 12:29–31",
        "John 13:34–35",
        "1 Corinthians 13"
      ],
      "lexicalIds": [
        "lex-agape"
      ],
      "etymology": {
        "status": "held"
      },
      "claims": [
        {
          "sourceId": "s-love",
          "locator": "Great Commandment paragraph",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Do something useful for a person without needing recognition."
      },
      "question": "What would actually be good for this person?",
      "existingTeachingIds": [
        "love"
      ],
      "existingPracticeIds": [
        "hidden-service"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "Mark 12:29–31 commands love of God and neighbor; John 13:34–35 gives Jesus' example; 1 Corinthians 13 describes love in action.",
      "explanation": "Willard emphasizes actively seeking another's good. It does not require enabling abuse, abandoning boundaries or confusing affection with goodness.",
      "dimensionIds": [
        "feeling",
        "social"
      ],
      "relatedIds": [
        "righteousness"
      ]
    },
    {
      "id": "discipline",
      "preferredLabel": "Spiritual discipline",
      "aliases": [
        "training",
        "disciplines"
      ],
      "definition": "A chosen practice that prepares us, through grace, for faithful action beyond what immediate exertion can achieve.",
      "misunderstanding": "Not punishment, spiritual points or a mechanism to compel God.",
      "scripture": [
        "1 Timothy 4:7–8",
        "John 15:5",
        "1 Corinthians 9:24–27"
      ],
      "lexicalIds": [
        "lex-gymnazo"
      ],
      "etymology": {
        "status": "reviewed English word history",
        "text": "English discipline comes through French and Latin disciplina, instruction or training, related to discipulus. Its English history also includes correction and punishment.",
        "url": "https://www.etymonline.com/word/discipline"
      },
      "claims": [
        {
          "sourceId": "s-full",
          "locator": "Definition of discipline and examples",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Practice a brief pause in prayer before a recurring situation that provokes impatience."
      },
      "question": "What practice might prepare me to respond with love?",
      "existingTeachingIds": [
        "disciplines"
      ],
      "existingPracticeIds": [
        "silence"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "lexicalCaution": "gymnazō is a contextual training verb in 1 Timothy 4:7, not a direct translation of the full phrase spiritual discipline.",
      "context": "1 Timothy 4:7–8 uses training language for godliness; John 15:5 grounds fruitfulness in abiding in Christ.",
      "explanation": "Willard sees disciplines as indirect training under grace: practices prepare us for actions that immediate exertion alone cannot achieve.",
      "dimensionIds": [
        "body"
      ],
      "relatedIds": [
        "grace"
      ]
    },
    {
      "id": "repentance",
      "preferredLabel": "Repentance",
      "aliases": [
        "repent",
        "turning"
      ],
      "definition": "Reconsidering the way we approach life in view of God's reign through Jesus, with a corresponding change of direction.",
      "misunderstanding": "Not remorse alone or intellectual reconsideration without changed conduct.",
      "scripture": [
        "Mark 1:15",
        "Matthew 4:17",
        "Luke 3:8"
      ],
      "lexicalIds": [
        "lex-metanoeo"
      ],
      "etymology": {
        "status": "reviewed English word history",
        "text": "English repent came through Old French repentir from a Latin family of words associated with regret. This is English word history, not the meaning of the Greek verb.",
        "url": "https://www.etymonline.com/word/repent"
      },
      "claims": [
        {
          "sourceId": "s-repent",
          "locator": "03. Think About Your Thinking",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Revisit a recurring choice that assumes everything depends on you."
      },
      "question": "What assumption about life needs to change?",
      "existingTeachingIds": [
        "kingdom",
        "vim"
      ],
      "existingPracticeIds": [
        "evening"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "Mark 1:15 links repentance to the good news of God's reign; Luke 3:8 calls for conduct consistent with repentance.",
      "explanation": "Willard emphasizes reconsidering our assumptions and plans because Christ opens life under God's rule. Changed conduct matters; the Greek word is not exhausted by an analysis of its parts.",
      "dimensionIds": [
        "thought"
      ],
      "relatedIds": [
        "kingdom"
      ]
    },
    {
      "id": "freedom",
      "preferredLabel": "Freedom",
      "aliases": [
        "liberty"
      ],
      "definition": "Growing ability to act according to what is good through Christ rather than being ruled by entrenched impulses.",
      "misunderstanding": "Not the ability to obtain whatever one wants or an absence of suffering.",
      "scripture": [
        "John 8:31–36",
        "Galatians 5:1, 13"
      ],
      "lexicalIds": [
        "lex-eleutheria"
      ],
      "etymology": {
        "status": "held"
      },
      "claims": [
        {
          "sourceId": "s-freedom",
          "locator": "Freedom from failed intentions",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        },
        {
          "sourceId": "s-will",
          "locator": "First freedom and desire",
          "kind": "independent paraphrase",
          "scope": "supports definition",
          "reviewStatus": "source-reviewed"
        }
      ],
      "application": {
        "kind": "editorial application",
        "text": "Practice choosing a generous reply instead of an automatic defensive reaction."
      },
      "question": "Which repeated impulse gets in the way of doing what I intend?",
      "existingTeachingIds": [
        "desire-freedom"
      ],
      "existingPracticeIds": [
        "gentle-reply"
      ],
      "reviewStatus": "source-rechecked draft; independent human theological review pending",
      "context": "John 8:31–36 connects freedom to abiding in Jesus' teaching and release from sin; Galatians 5:1,13 connects freedom with serving through love.",
      "explanation": "Willard emphasizes growing capacity to carry out good intentions through apprenticeship. This is not a promise of physical safety or unrestricted autonomy.",
      "dimensionIds": [
        "feeling",
        "body"
      ],
      "relatedIds": [
        "heart"
      ]
    }
  ],
  "lexical": [
    {
      "id": "lex-charis",
      "language": "Koine Greek",
      "lemma": "χάρις",
      "transliteration": "charis",
      "gloss": "favor, gift, grace; sometimes thanks",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/charis",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-basileia",
      "language": "Koine Greek",
      "lemma": "βασιλεία",
      "transliteration": "basileia",
      "gloss": "reign, royal authority or realm",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/basileia",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-mathetes",
      "language": "Koine Greek",
      "lemma": "μαθητής",
      "transliteration": "mathētēs",
      "gloss": "student or follower",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/mathetes",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-pistis",
      "language": "Koine Greek",
      "lemma": "πίστις",
      "transliteration": "pistis",
      "gloss": "trust, faith, fidelity; context decides",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/pistis",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-zoe",
      "language": "Koine Greek",
      "lemma": "ζωή",
      "transliteration": "zōē",
      "gloss": "life, including physical or spiritual life",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/zoe",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-kardia",
      "language": "Koine Greek",
      "lemma": "καρδία",
      "transliteration": "kardia",
      "gloss": "heart, inner life including thinking and feeling",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/kardia",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-pneuma",
      "language": "Koine Greek",
      "lemma": "πνεῦμα",
      "transliteration": "pneuma",
      "gloss": "wind, breath, spirit; referent varies",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/pneuma",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-psyche",
      "language": "Koine Greek",
      "lemma": "ψυχή",
      "transliteration": "psychē",
      "gloss": "life, self, soul; context determines meaning",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/psyche",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-dikaiosyne",
      "language": "Koine Greek",
      "lemma": "δικαιοσύνη",
      "transliteration": "dikaiosynē",
      "gloss": "justice, righteousness, right standing; context varies",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/dikaiosyne",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-agape",
      "language": "Koine Greek",
      "lemma": "ἀγάπη",
      "transliteration": "agapē",
      "gloss": "love, including practical care",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/agape",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-gymnazo",
      "language": "Koine Greek",
      "lemma": "γυμνάζω",
      "transliteration": "gymnazō",
      "gloss": "exercise or train",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/gymnazo",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-metanoeo",
      "language": "Koine Greek",
      "lemma": "μετανοέω",
      "transliteration": "metanoeō",
      "gloss": "repent, change one's orientation and conduct",
      "source": {
        "author": "William D. Mounce",
        "title": "Greek New Testament Dictionary",
        "url": "https://billmounce.com/greek-dictionary/metanoeo",
        "locator": "Headword and gloss",
        "accessed": "2026-12-09"
      },
      "kind": "lexical range, not historical etymology",
      "reviewStatus": "headword-reviewed",
      "rights": "Independent brief gloss; link to dictionary; do not copy entries.",
      "stage4Status": "rechecked headword or indexed usage; not historical derivation"
    },
    {
      "id": "lex-eleutheria",
      "language": "Koine Greek",
      "lemma": "ἐλευθερία",
      "transliteration": "eleutheria",
      "gloss": "freedom or liberty; context determines the kind of freedom",
      "source": {
        "author": "Thayer / Strong (historical lexicons)",
        "title": "Greek lexical entry 1657",
        "url": "https://www.studylight.org/lexicons/eng/greek/1657.html",
        "locator": "Headword and lexical senses"
      },
      "stage4Status": "alternate lexical source; Mounce page unavailable"
    }
  ],
  "sources": [
    {
      "id": "s-disciple",
      "title": "How Does the Disciple Live?",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/how-does-the-disciple-live",
      "locator": "Opening definition; three dimensions of apprenticeship; final discussion of disciplines.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-full",
      "title": "Live Life to the Full",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/live-life-to-the-full",
      "locator": "Discussion following putting off the old person: grace, earning and disciplines.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-kingdom",
      "title": "The Craftiness of Christ",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/the-craftiness-of-christ",
      "locator": "Section: The Kingdom of God.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-strategy",
      "title": "The Need, Vision and Strategy of Growing in Christlikeness",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/need-vision-and-strategy-of-growing-in-christlikeness",
      "locator": "Opening description of formation; discussion of Matthew 5:20–30; see/decide/implement.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-will",
      "title": "Engaging the Will in Personal Transformation",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/engaging-the-will-in-personal-transformation",
      "locator": "WE ESPECIALLY NOTE; V.I.M.; final paragraph; footnote 1 references Renovation of the Heart (2002), p. 29 (book page not independently read).",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-soul",
      "title": "The Good Question",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/good-question-the",
      "locator": "Paragraphs beginning with the person as unit of analysis; restoration and redemption.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-eternal",
      "title": "Measuring What Matters",
      "author": "Dallas Willard (speaker in multi-person interview)",
      "url": "https://dwillard.org/resources/articles/measuring-what-matters",
      "locator": "Willard's answer to the question about presenting good news; John 17:3; distinguish other interviewees.",
      "evidenceLevel": "primary-interview",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-love",
      "title": "Economic Wisdom and Human Flourishing",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/economic-wisdom-and-human-flourishing",
      "locator": "Paragraph on the Great Commandment and practical care for the good of the beloved.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-freedom",
      "title": "Why Bother With Discipleship?",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/why-bother-with-discipleship",
      "locator": "Discussion of freedom from failed intentions and inward transformation; John 8.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-repent",
      "title": "The Gospel of the Kingdom and Spiritual Formation",
      "author": "Dallas Willard",
      "url": "https://conversatio.org/the-gospel-of-the-kingdom-and-spiritual-formation/",
      "locator": "Section 03: Think About Your Thinking; chapter in The Kingdom Life, ed. Alan Andrews (NavPress, 2010), pp. 27–57 per host; not a verified pinpoint page.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-questions",
      "title": "Primary Questions for Theologians",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/primary-questions-for-theologians",
      "locator": "May 2006 paper; four questions and Christ's answers; paragraphs about belief and faith.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    }
  ],
  "holds": [
    "Greek historical etymology not established; no root claims.",
    "aiōnios dictionary retrieval failed; omit until rechecked.",
    "English histories included for four entries only.",
    "Primary sources rechecked for twelve definitions; individual additional supporting citations inherited from Stage 2 where not revisited; independent human theological review pending."
  ]
});
