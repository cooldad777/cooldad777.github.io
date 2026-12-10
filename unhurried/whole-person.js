/* Derived from docs/STAGE_02_FOUNDATION.json; source-reviewed draft. No external scripts or personal state. */
window.UNHURRIED_WHOLE_PERSON = (function wholePersonModule(data){
  "use strict";
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const dimensions=data.dimensions,byId=new Map(dimensions.map(d=>[d.id.slice(4),d])),concepts=new Map(data.concepts.map(c=>[c.id,c])),sources=new Map(data.sources.map(s=>[s.id,s]));
  const order=["thought","feeling","will","body","social","soul"];
  const labels={thought:"Thought",feeling:"Feeling",will:"Will",body:"Body",social:"Relationships",soul:"Soul"};
  const subtitles={thought:"Ideas and images",feeling:"Emotion and desire",will:"Heart · human spirit",body:"Embodied habits",social:"Life with others",soul:"Integration"};
  const questions={thought:"What assumption is shaping my response?",feeling:"What desire or emotion is asking for my attention?",will:"What choice would express love here?",body:"What has my body learned to do without thinking?",social:"What is it like for others to be with me?",soul:"Where do my commitments, desires and habits need to become more integrated?"};
  const scenario={thought:"I assume the interruption is disrespectful. I can question that interpretation.",feeling:"I notice irritation and the desire to finish what I was saying.",will:"I choose to listen instead of insisting on my turn.",body:"My jaw tightens and my hand reaches for the phone. I can put it down and relax my posture.",social:"The other person needs room to speak; my response affects our relationship.",soul:"Over time, I seek a life in which my choices, desires, habits and relationships increasingly belong together under God."};
  const route=id=>"#whole-person"+(id?"/"+id:"");
  const title=id=>id?byId.get(id)?.preferredLabel:"The Whole Person";
  const searchEntries=()=>[{title:"The Whole Person",kind:"Explore the self",text:"spiritual formation whole person mind will heart spirit body relationships soul six dimensions",summary:"An interactive guide to the dimensions of the person in Willard’s teaching.",href:route()},...order.map(id=>{const d=byId.get(id);return {title:d.preferredLabel,kind:"Whole Person",text:[subtitles[id],d.description,d.example.text,...d.relatedConceptIds.map(x=>concepts.get(x)?.preferredLabel)].join(" "),summary:d.description,href:route(id)};})];
  const sourceLink=(id,locator)=>{const s=sources.get(id);return s?`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a><small>${esc(s.author)} · ${esc(locator||s.locator)}</small></li>`:`<li><a href="https://dwillard.org/resources" target="_blank" rel="noopener noreferrer">Dallas Willard Ministries source archive ↗<span class="sr-only"> (opens in a new tab)</span></a><small>Source record unavailable.</small></li>`;};
  const node=(id,selected)=>`<a class="wp-node wp-node-${id}" href="${route(id)}"${selected===id?' aria-current="page"':""}><span class="wp-node-title">${id==="social"?"Social life":labels[id]}</span><span class="wp-node-sub">${subtitles[id]}</span><span class="wp-node-arrow" aria-hidden="true">↗</span></a>`;
  function diagram(selected){return `<figure class="wp-figure" aria-labelledby="wp-diagram-heading"><div class="wp-figure-header"><p class="eyebrow">An original teaching schematic</p><h2 id="wp-diagram-heading">One person. Six dimensions.</h2><p>Choose a dimension to explore. Thought and feeling belong together within the mind.</p></div><nav class="wp-map" aria-label="Explore the six dimensions"><div class="wp-context"><span class="wp-context-mark" aria-hidden="true">✧</span> Life with God through Christ</div><div class="wp-mind"><p class="eyebrow">Mind</p><div class="wp-pair">${node("thought",selected)}${node("feeling",selected)}</div></div><div class="wp-stem" aria-hidden="true"></div><div class="wp-center">${node("will",selected)}</div><div class="wp-branch" aria-hidden="true"></div><div class="wp-pair">${node("body",selected)}${node("social",selected)}</div><div class="wp-integration"><svg width="100%" height="26" viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M30 0V8Q30 13 38 13H262Q270 13 270 8V0M150 0V26" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/></svg>${node("soul",selected)}<p>Brings the dimensions into an integrated life.</p></div></nav><figcaption>This is an editorial map, not an anatomical diagram, a causal model or a reproduction of Willard’s artwork. The soul is nonphysical; its placement does not indicate a location. God is not a component of the self. See the original teaching links below.</figcaption></figure>`;}
  function detail(id,practices,teachings){const d=byId.get(id);if(!d)return "";const practiceLinks=d.existingPracticeIds.map(pid=>{const p=practices.find(x=>x.id===pid);return p?`<li><a href="#practices/${esc(pid)}">${esc(p.title)} <span aria-hidden="true">→</span></a></li>`:"";}).join("");const conceptLinks=d.relatedConceptIds.map(cid=>{const c=concepts.get(cid);if(!c)return "";const t=c.existingTeachingIds.map(tid=>teachings.find(x=>x.id===tid)).find(Boolean);return `<li><strong><a class="wt-concept-link" href="#words/${esc(cid.slice(5))}">${esc(c.preferredLabel)} →</a></strong><p>${esc(c.definition)}</p>${t?`<a class="wp-inline" href="#teachings/${esc(t.id)}">Related teaching: ${esc(t.title)} →</a>`:""}</li>`;}).join("");const index=order.indexOf(id);const next=order[index+1];return `<article class="wp-reading"><p class="eyebrow">Dimension ${String(index+1).padStart(2,"0")} / ${esc(d.group)}</p><h2>What it means.</h2><p class="wp-definition">${esc(d.description)}</p>${id==="will"?'<p class="wp-note">Willard groups the heart, will and human spirit conceptually here. These biblical terms are not always synonymous, and human spirit is distinct from the Holy Spirit.</p>':id==="soul"?'<p class="wp-note">The soul is not the entire person or an isolated compartment. Willard’s account emphasizes the integration and redemption of the whole person.</p>':""}<div class="wp-reflection"><p class="eyebrow">An ordinary moment · editorial example</p><p>${esc(d.example.text)}</p></div><div class="wp-reflection wp-question"><p class="eyebrow">A question to carry</p><p>${esc(questions[id])}</p></div><section class="wp-related"><h3>From understanding to practice</h3><ul>${practiceLinks}</ul><details><summary>Related ideas</summary><ul class="wp-concepts">${conceptLinks}</ul></details></section><section class="wp-related"><h3>Read the original teaching</h3><ul class="wp-source-list">${d.claims.map(c=>sourceLink(c.sourceId,c.locator)).join("")}</ul></section><div class="wp-next"><a href="${route()}">← Whole Person overview</a>${next?`<a href="${route(next)}">Next: ${labels[next]} →</a>`:""}</div></article>`;}
  function overview(){return `<article class="wp-reading"><p class="eyebrow">The invitation</p><h2>Transformation reaches all of life.</h2><p class="wp-definition">Following Jesus involves more than an isolated decision or a change in outward behavior. Our thoughts, desires, choices, bodies and relationships all participate in formation, held together in the life of the person.</p><p>Willard describes choice as central, but sheer willpower is not enough. We learn to live with God through Christ, receiving grace and practicing faithful ways of living. This is not a technique for controlling God or measuring spiritual worth.</p><p class="wp-scripture">Read alongside Mark 12:29–31 and Romans 12:1–2.</p><h3>A guide to the dimensions</h3><ul class="wp-text-list">${order.map(id=>`<li><a href="${route(id)}"><strong>${labels[id]}</strong><span>${esc(byId.get(id).description)}</span><span class="wp-list-arrow" aria-hidden="true">→</span></a></li>`).join("")}</ul></article>`;}
  function render(id,practices=[],teachings=[]){if(id&&!byId.has(id))return null;return `<div class="wrap page-content wp-page"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#home">Home</a><span aria-hidden="true">/</span><a href="#teachings">Teachings</a><span aria-hidden="true">/</span>${id?`<a href="${route()}">The Whole Person</a><span aria-hidden="true">/</span><span aria-current="page">${esc(labels[id])}</span>`:'<span aria-current="page">The Whole Person</span>'}</nav><header class="wp-header"><p class="eyebrow">His teaching · Spiritual formation</p><h1>${id?esc(byId.get(id).preferredLabel):'The whole person<span>.</span>'}</h1><p class="wp-lede">${id?`One dimension of a life being formed in Christ. Explore its relationship to the whole person.`:'What does it mean to become a different kind of person? Explore Dallas Willard’s account of the self and the invitation to a whole life with God.'}</p><p class="wp-status">Independent study guide · Source-grounded editorial explanations · Draft under review</p></header><div class="wp-layout${id?" wp-layout--detail":""}">${id?detail(id,practices,teachings)+diagram(id):diagram(id)+overview()}</div><section class="wp-scenario"><div><p class="eyebrow">One moment, many dimensions</p><h2>A conversation interrupted.</h2><p>Imagine you are talking with someone you love. You are interrupted, and the instinct to defend yourself rises. This original example explores how the dimensions can interact; it is not a diagnostic exercise.</p></div><div class="wp-scenario-list">${order.map((key,i)=>`<details${id===key||(!id&&i===0)?" open":""}><summary>${esc(labels[key])}</summary><p>${esc(scenario[key])} <a class="wp-inline" href="${route(key)}">Explore ${labels[key].toLowerCase()} →</a></p></details>`).join("")}</div></section><section id="wp-sources" tabindex="-1" class="wp-foundations"><p class="eyebrow">Go to the sources</p><h2>Read with the original teaching.</h2><p>These explanations and diagrams are independent paraphrases and illustrations, not quotations or the ministry’s own design. For Willard’s account of the person, start with these authored articles.</p><ul class="wp-source-list">${["s-disciple","s-counsel","s-will","s-soul","s-restoration","s-body"].map(s=>sourceLink(s)).join("")}</ul><a class="text-link" href="#teachings/whole-person">Continue to formation of the whole person →</a></section></div>`;}
  return Object.freeze({render,title,searchEntries,ids:Object.freeze(order.slice())});
})({
  "dimensions": [
    {
      "id": "dim-thought",
      "preferredLabel": "Thought",
      "group": "mind",
      "description": "Ideas, images, interpretations and reasoning help shape the possibilities we perceive and the choices we make.",
      "claims": [
        {
          "sourceId": "s-counsel",
          "locator": "Thoughts and images; change of thought and its effects",
          "kind": "independent paraphrase",
          "reviewStatus": "source-reviewed"
        }
      ],
      "example": {
        "kind": "editorial illustration",
        "text": "A delayed message is interpreted as disrespect rather than as an unknown circumstance."
      },
      "existingPracticeIds": [
        "scripture",
        "truth-before-share"
      ],
      "relatedConceptIds": [
        "word-faith",
        "word-repentance"
      ],
      "diagramRole": "mind-subdimension",
      "reviewStatus": "source-reviewed-draft"
    },
    {
      "id": "dim-feeling",
      "preferredLabel": "Feeling",
      "group": "mind",
      "description": "Emotions, desires and aversions interact with our thinking, choices, bodily tendencies and relationships.",
      "claims": [
        {
          "sourceId": "s-counsel",
          "locator": "Psychological malaise and interconnected responses",
          "kind": "independent paraphrase",
          "reviewStatus": "source-reviewed"
        }
      ],
      "example": {
        "kind": "editorial illustration",
        "text": "Fear or anger arises before a reply; notice it without assuming it must direct your response."
      },
      "existingPracticeIds": [
        "evening",
        "silence"
      ],
      "relatedConceptIds": [
        "word-love",
        "word-freedom"
      ],
      "diagramRole": "mind-subdimension",
      "reviewStatus": "source-reviewed-draft"
    },
    {
      "id": "dim-will",
      "preferredLabel": "Will / heart / human spirit",
      "group": "choice",
      "description": "The capacity to originate or refrain from action, directing life but not sufficient by itself to change the whole person.",
      "claims": [
        {
          "sourceId": "s-will",
          "locator": "WE ESPECIALLY NOTE and final paragraph",
          "kind": "independent paraphrase",
          "reviewStatus": "source-reviewed"
        }
      ],
      "example": {
        "kind": "editorial illustration",
        "text": "Choose to listen even when you want to interrupt."
      },
      "existingPracticeIds": [
        "tool-covenant",
        "repair"
      ],
      "relatedConceptIds": [
        "word-heart",
        "word-grace"
      ],
      "diagramRole": "center-of-choice",
      "reviewStatus": "source-reviewed-draft"
    },
    {
      "id": "dim-body",
      "preferredLabel": "Body",
      "group": "embodiment",
      "description": "Embodied action and acquired habits can support or resist our intentions; training matters.",
      "claims": [
        {
          "sourceId": "s-body",
          "locator": "Closing paragraphs on bodily tendencies",
          "kind": "independent paraphrase",
          "reviewStatus": "source-reviewed"
        }
      ],
      "example": {
        "kind": "editorial illustration",
        "text": "Your hand reaches for your phone before you consciously decide."
      },
      "existingPracticeIds": [
        "embodied-meal",
        "walk"
      ],
      "relatedConceptIds": [
        "word-discipline",
        "word-freedom"
      ],
      "diagramRole": "embodied-life",
      "reviewStatus": "source-reviewed-draft"
    },
    {
      "id": "dim-social",
      "preferredLabel": "Social relationships",
      "group": "relationships",
      "description": "Our interactions and belonging are dimensions of personal life that participate in formation.",
      "claims": [
        {
          "sourceId": "s-counsel",
          "locator": "Great Commandment and neighbor; social impulses",
          "kind": "independent paraphrase",
          "reviewStatus": "source-reviewed"
        }
      ],
      "example": {
        "kind": "editorial illustration",
        "text": "A habit of patient listening changes the quality of a family conversation."
      },
      "existingPracticeIds": [
        "presence",
        "study-with-friend"
      ],
      "relatedConceptIds": [
        "word-love",
        "word-righteousness"
      ],
      "diagramRole": "relational-life",
      "reviewStatus": "source-reviewed-draft"
    },
    {
      "id": "dim-soul",
      "preferredLabel": "Soul",
      "group": "integration",
      "description": "The deep nonphysical dimension that brings other capacities into a unified life; distinguish it from the entire person.",
      "claims": [
        {
          "sourceId": "s-soul",
          "locator": "Person as unit of analysis and integrated life",
          "kind": "independent paraphrase",
          "reviewStatus": "source-reviewed"
        }
      ],
      "example": {
        "kind": "editorial illustration",
        "text": "A schedule may be efficient while one's relationships, desires and commitments remain at odds."
      },
      "existingPracticeIds": [
        "small-sabbath",
        "solitude"
      ],
      "relatedConceptIds": [
        "word-soul",
        "word-grace"
      ],
      "diagramRole": "integrative-dimension",
      "reviewStatus": "source-reviewed-draft"
    }
  ],
  "concepts": [
    {
      "id": "word-grace",
      "preferredLabel": "Grace",
      "definition": "God freely provides forgiveness and help beyond human capacity, empowering a life with him.",
      "existingTeachingIds": [
        "grace"
      ]
    },
    {
      "id": "word-faith",
      "preferredLabel": "Faith",
      "definition": "Reliance on Jesus grounded in confidence in who he is and the truth of what he teaches, informing action.",
      "existingTeachingIds": [
        "apprenticeship",
        "truth-and-reason"
      ]
    },
    {
      "id": "word-heart",
      "preferredLabel": "Heart / will / human spirit",
      "definition": "In Willard's model, the personal capacity to initiate or withhold choices and direct one's life.",
      "existingTeachingIds": [
        "vim",
        "whole-person"
      ]
    },
    {
      "id": "word-soul",
      "preferredLabel": "Soul",
      "definition": "In Willard's account, a deep nonphysical dimension that unifies the person's capacities into a life.",
      "existingTeachingIds": [
        "soul-integration"
      ]
    },
    {
      "id": "word-righteousness",
      "preferredLabel": "Righteousness",
      "definition": "In Willard's reading of the Sermon on the Mount, goodness that reaches inward character and produces right conduct.",
      "existingTeachingIds": [
        "anger-contempt",
        "judgment-integrity"
      ]
    },
    {
      "id": "word-love",
      "preferredLabel": "Love",
      "definition": "A commitment to the genuine good of another, expressed in concrete care under God.",
      "existingTeachingIds": [
        "love"
      ]
    },
    {
      "id": "word-discipline",
      "preferredLabel": "Spiritual discipline",
      "definition": "A chosen practice that prepares us, through grace, for faithful action beyond what immediate exertion can achieve.",
      "existingTeachingIds": [
        "disciplines"
      ]
    },
    {
      "id": "word-repentance",
      "preferredLabel": "Repentance",
      "definition": "Reconsidering the way we approach life in view of God's reign through Jesus, with a corresponding change of direction.",
      "existingTeachingIds": [
        "kingdom",
        "vim"
      ]
    },
    {
      "id": "word-freedom",
      "preferredLabel": "Freedom",
      "definition": "Growing ability to act according to what is good through Christ rather than being ruled by entrenched impulses.",
      "existingTeachingIds": [
        "desire-freedom"
      ]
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
      "id": "s-counsel",
      "title": "Spiritual Formation and the Work of the Counselor",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/spiritual-formation-and-the-work-of-the-counselor",
      "locator": "Paragraphs on Mark 12:29–31 and the major components; psychological malaise and reorientation.",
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
      "id": "s-restoration",
      "title": "Spiritual Disciplines, Spiritual Formation and the Restoration of the Soul",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/spiritual-disciplines-spiritual-formation-and-the-restoration-of-the-soul",
      "locator": "ASSUMPTIONS FOR THIS DISCUSSION: soul as nonspatial component.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    },
    {
      "id": "s-body",
      "title": "The Human Body and Spiritual Growth",
      "author": "Dallas Willard",
      "url": "https://dwillard.org/resources/articles/the-human-body-and-spiritual-growth",
      "locator": "Closing discussion of bodily tendencies and grace-enabled training.",
      "evidenceLevel": "authored-text",
      "accessed": "2026-12-09",
      "rights": "Link and independently paraphrase; no reproduction or unlicensed assets.",
      "reviewStatus": "source-reviewed"
    }
  ]
});
