/* =====================================================================
   Broo Design System · component library (Layer 3 base UI + Layer 4 BRO)
   ---------------------------------------------------------------------
   Every function returns an HTML string and takes one props object.
   Components never contain raw colours or sizes: styling lives in
   components.css and reads tokens from tokens.css.
   Event contract: interactive elements carry data-a (action) and
   data-v (value); the host app maps actions to behaviour.
   ===================================================================== */
(function(){
'use strict';

/* ---------- helpers ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cx=(...a)=>a.filter(Boolean).join(' ');
const act=(a,v,extra)=>a?` data-a="${esc(a)}"${v!=null?` data-v="${esc(v)}"`:''}${extra||''}`:'';
const attrs=o=>o?Object.entries(o).filter(([,v])=>v!=null&&v!==false).map(([k,v])=>v===true?` ${k}`:` ${k}="${esc(v)}"`).join(''):'';

/* ---------- iconography: one stroke set, 24pt grid, 2pt stroke ---------- */
const ICONS={
  close:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M5 12.5l4.5 4.5L19 7"/>',back:'<path d="M15 5l-7 7 7 7"/>',
  send:'<path d="M4 12l16-8-6 16-3-7z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  discover:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 010 7M18 14c2.5.5 4 2.5 4 6"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',
  spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',flag:'<path d="M5 21V4h12l-2.5 4 2.5 4H5"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',verified:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  block:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',chevron:'<path d="M9 5l7 7-7 7"/>',
  walk:'<circle cx="13" cy="4.5" r="2"/><path d="M10 21l2-6 3 3v3M8 12l3-4 3 1 2 3 3 1"/>',
  link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  display:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'
};
const icon=(n,size,label)=>`<svg class="${cx('ui-icon',size&&'ui-icon--'+size)}" viewBox="0 0 24 24"${label?` role="img" aria-label="${esc(label)}"`:' aria-hidden="true"'}>${ICONS[n]||''}</svg>`;

/* ---------- illustration colours (content palette; see tokens §1) ---------- */
const ILLU_DARK=new Set(['ink','cobalt','clay','coffee','bark','ash','rust']);
const col=v=>!v?'transparent':v[0]==='#'?v:`var(--illu-${v})`;              /* legacy hex from saved data still renders */
const hexDark=h=>{const n=parseInt(h.slice(1),16);return ((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000<=150};
const onCol=v=>(v&&v[0]==='#'?hexDark(v):ILLU_DARK.has(v))?'var(--text-on-dark)':'var(--text-on-light)';

/* Urban Lime geometry: flat, bold abstract shapes on Deep Forest, lime accent.
   Deterministic per seed so a person or group always gets the same composition. */
const seedOf=str=>{let h=0;for(const ch of String(str))h=(h*31+ch.charCodeAt(0))>>>0;return h};
function shapes(seed){
  const v=seedOf(seed)%4,A='style="fill:var(--profile-accent)"',B='style="fill:var(--profile-shape)"';
  const g=[
    `<circle cx="248" cy="70" r="96" ${A}/><path d="M-40 360a120 120 0 01240 0z" ${B}/>`,
    `<path d="M300 210v150H150a150 150 0 01150-150z" ${A}/><rect x="-30" y="20" width="140" height="140" transform="rotate(18 40 90)" ${B}/>`,
    `<path d="M0 0h170L0 170z" ${A}/><circle cx="270" cy="250" r="110" ${B}/>`,
    `<path d="M-20 250L320 120v60L-20 310z" ${A}/><circle cx="60" cy="60" r="70" ${B}/>`
  ][v];
  return `<svg class="bro-reveal__shapes" viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${g}</svg>`;
}
/* Aurora Field generator: deterministic per person (id + sorted interests; never age, place, gender).
   FNV-1a seed -> Mulberry32. Returns field centres/sizes in % of the card, blur in px, opacity, rotation.
   Centres stay above 62 % of card height (calm name zone) and at least 22 % of the diagonal apart. */
const AURORA={
  a:{x:[-5,35],y:[-10,24],w:[58,76],h:[52,70],b:[42,56],o:[.40,.52]},
  b:{x:[65,105],y:[0,42],w:[50,68],h:[56,76],b:[44,60],o:[.25,.36]},
  c:{x:[24,78],y:[26,54],w:[62,82],h:[32,48],b:[48,64],o:[.20,.30],r:[-24,24]}
};
const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)}return h>>>0};
const mulberry=a=>()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
function auroraFields(id,interests=[]){
  const rnd=mulberry(fnv(String(id)+'|'+[...interests].map(String).sort().join('|')));
  const pick=([lo,hi])=>lo+(hi-lo)*rnd(),MIN=22*Math.SQRT2,out={};
  for(const k of ['a','b','c']){
    const R=AURORA[k],gap=c=>Math.min(Infinity,...Object.values(out).map(p=>Math.hypot(p.x-c.x,p.y-c.y)));
    let f=null;                                   /* regenerate a crowded centre; keep the roomiest try */
    for(let t=0;t<48&&!(f&&gap(f)>=MIN);t++){const c={x:pick(R.x),y:pick(R.y)};if(!f||gap(c)>gap(f))f=c}
    Object.assign(f,{w:pick(R.w),h:pick(R.h),b:pick(R.b),o:pick(R.o)});
    if(R.r)f.r=pick(R.r);
    out[k]=f;
  }
  return out;
}
function aurora(id,interests){
  const F=auroraFields(id,interests),r=n=>Math.round(n*10)/10;
  return `<span class="bro-aurora" aria-hidden="true">${['a','b','c'].map(k=>{const f=F[k];return `<i class="bro-aurora__${k}" style="--x:${r(f.x)}%;--y:${r(f.y)}%;--w:${r(f.w)}%;--h:${r(f.h)}%;--b:${r(f.b)}px;--o:${f.o.toFixed(2)}${f.r!=null?`;--r:${r(f.r)}deg`:''}"></i>`}).join('')}</span>`;
}
/* Portrait illustration (stands in for profile photos) */
function art(a){
  const f=v=>`style="fill:${col(v)}"`,seed=(a.h||'')+(a.hc||'')+(a.sk||'')+(a.bg||'');
  const shirt=['var(--profile-fg)','var(--profile-accent)','var(--profile-tone)'][seedOf(seed+'s')%3];
  const k=a.sk;let back='',top='',neck=`<rect x="128" y="190" width="44" height="54" rx="14" ${f(k)}/>`,head=`<ellipse cx="150" cy="150" rx="52" ry="62" ${f(k)}/>`;
  const sh='M98 140C96 92 125 80 152 82C185 84 206 104 202 142C196 122 180 112 150 112C122 112 104 122 98 140Z';
  if(a.h==='short')top=`<path d="${sh}" ${f(a.hc)}/>`;
  if(a.h==='long'){back=`<rect x="90" y="96" width="120" height="170" rx="54" ${f(a.hc)}/>`;top=`<path d="${sh}" ${f(a.hc)}/>`}
  if(a.h==='bun')top=`<circle cx="150" cy="80" r="25" ${f(a.hc)}/><path d="${sh}" ${f(a.hc)}/>`;
  if(a.h==='curly')top=[[108,118],[124,96],[150,86],[176,94],[194,116],[100,142],[202,142]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="23" ${f(a.hc)}/>`).join('');
  if(a.h==='buzz')top=`<path d="M100 135C102 98 128 88 150 88C176 88 198 100 200 135C190 118 172 108 150 108C128 108 110 118 100 135Z" ${f(a.hc)}/>`;
  if(a.h==='cap')top=`<path d="${sh}" ${f(a.hc)}/><path d="M96 126C98 88 124 76 150 76C178 76 202 90 204 126Z" style="fill:var(--profile-accent)"/><rect x="150" y="118" width="80" height="12" rx="6" style="fill:var(--profile-accent)"/>`;
  if(a.h==='hijab'){back=`<path d="M86 165C82 96 114 74 150 74C186 74 218 96 214 165C216 220 196 262 150 264C104 262 84 220 86 165Z" ${f(a.hc)}/>`;neck='';head=`<ellipse cx="150" cy="156" rx="42" ry="52" ${f(k)}/>`}
  const acc=a.acc==='gl'?`<g style="fill:none;stroke:var(--color-fixed-dark)" stroke-width="5"><circle cx="130" cy="150" r="14"/><circle cx="170" cy="150" r="14"/><path d="M144 150h12"/></g>`:'';
  return `<svg viewBox="0 0 300 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="300" height="360" style="fill:var(--profile-bg)"/>${shapes(seed).replace(/^<svg[^>]*>|<\/svg>$/g,'')}${back}<path d="M36 360C36 272 88 236 150 236C212 236 264 272 264 360Z" style="fill:${shirt}"/>${neck}${head}${top}${acc}</svg>`;
}

/* ---------- Theme: appearance (System/Light/Dark) + brand palette ---------- */
const Theme={
  KEY:'bro.appearance',
  /* Large-text mode: data-text-large on <html> when the app column is < 18 root-em wide. */
  checkTextSize(){const r=document.documentElement,a=document.querySelector('.ui-app')||document.body;if(!a)return;
    const big=a.clientWidth<18*parseFloat(getComputedStyle(r).fontSize);big?r.setAttribute('data-text-large',''):r.removeAttribute('data-text-large')},
  watchTextSize(){this.checkTextSize();if(typeof ResizeObserver==='function'){const a=document.querySelector('.ui-app')||document.body;new ResizeObserver(()=>this.checkTextSize()).observe(a)}},
  mq:typeof matchMedia==='function'?matchMedia('(prefers-color-scheme: dark)'):null,
  get(){try{return localStorage.getItem(this.KEY)||'system'}catch(e){return 'system'}},
  set(p,persist=true){
    const r=document.documentElement;
    if(p==='light'||p==='dark')r.dataset.appearance=p;else delete r.dataset.appearance;
    if(persist){try{localStorage.setItem(this.KEY,p==='light'||p==='dark'?p:'system')}catch(e){}}
    this.sync();
  },
  resolved(){const p=document.documentElement.dataset.appearance;if(p)return p;const t=document.documentElement.dataset.theme;if(t==='light'||t==='dark')return t;return this.mq&&this.mq.matches?'dark':'light'},
  /* Production default is Urban Lime. Others are experimental: showcase only, never exposed to end users. */
  BRANDS:[{id:'urban-lime',name:'Urban Lime',status:'production'},{id:'electric-social',name:'Electric Social',status:'experimental'},{id:'human-connection',name:'Human Connection',status:'experimental'},{id:'social-orange',name:'Social Orange',status:'experimental'},{id:'digital-lavender',name:'Digital Lavender',status:'experimental'}],
  setBrand(name){const r=document.documentElement;if(name&&name!=='urban-lime')r.dataset.brand=name;else delete r.dataset.brand},
  sync(){
    let m=document.querySelector('meta[name=theme-color]');
    if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}
    const pr=document.createElement('i');pr.style.cssText='position:absolute;color:var(--bg-primary)';pr.dataset.appearance=this.resolved();document.body&&document.body.appendChild(pr);m.content=pr.isConnected?getComputedStyle(pr).color:'';pr.remove();
    document.dispatchEvent(new CustomEvent('bro:appearance',{detail:{resolved:this.resolved()}}));
  },
  init(){this.set(this.get(),false);this.mq&&this.mq.addEventListener&&this.mq.addEventListener('change',()=>this.sync());
    /* the host (e.g. claude.ai) may switch data-theme while the app is open: re-sync at once */
    if(typeof MutationObserver==='function')new MutationObserver(()=>this.sync()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})}
};

/* =====================================================================
   Layer 3 · Base UI
   ===================================================================== */
const UI={
  icon,
  button({label,icon:ic,variant='gray',size,block,grow,action,value,disabled,loading,href,id,attrs:at,className,ariaLabel}={}){
    const c=cx('ui-btn','ui-btn--'+variant,size&&size!=='md'&&'ui-btn--'+size,block&&'ui-btn--block',grow&&'ui-btn--grow',loading&&'is-loading',className);
    const inner=`${loading?'<span class="ui-btn__spinner" aria-hidden="true"></span>':ic?icon(ic):''}${esc(label)}`;
    if(loading)at={...(at||{}),'aria-busy':'true'};
    if(href)return `<a class="${c}" href="${esc(href)}" target="_blank" rel="noopener"${attrs(at)}>${inner}</a>`;
    return `<button type="button" class="${c}"${id?` id="${esc(id)}"`:''}${act(action,value)}${disabled?' disabled':''}${ariaLabel?` aria-label="${esc(ariaLabel)}"`:''}${attrs(at)}>${inner}</button>`;
  },
  iconButton({icon:ic,label,variant='glass',size,action,value,attrs:at}={}){
    return `<button type="button" class="${cx('ui-icon-btn','ui-icon-btn--'+variant,size&&'ui-icon-btn--'+size)}" aria-label="${esc(label)}"${act(action,value)}${attrs(at)}>${icon(ic)}</button>`;
  },
  navbar({title,variant='large',leading='',trailing='',identity}={}){
    const t=identity?`<button type="button" class="ui-navbar__identity"${act(identity.action,identity.value)}>${identity.media||''}<span><b>${esc(identity.title)}</b><span>${esc(identity.subtitle||'')}</span></span></button>`
      :title!=null?`<h1 class="ui-navbar__title">${title}</h1>`:'';
    return `<header class="ui-navbar ui-navbar--${variant}">${leading}${t}${trailing}</header>`;
  },
  /* minimized: only the selected tab shows (scrolling down); the lens marks the selected tab and slides between tabs */
  tabbar({items,current,action='nav',label='Päävalikko',minimized}){
    const i=Math.max(0,items.findIndex(t=>t.id===current));
    return `<nav class="${cx('ui-tabbar',minimized&&'is-min')}" aria-label="${esc(label)}" style="--tabs:${items.length}"><span class="ui-tabbar__lens" style="--i:${i}" aria-hidden="true"></span>${items.map(t=>`<button type="button" class="ui-tab"${act(action,t.id)}${t.id===current?' aria-current="page"':''}>${icon(t.icon,'lg')}<span>${esc(t.label)}</span>${t.badge?`<span class="ui-badge" aria-label="${t.badge} uutta">${t.badge}</span>`:''}</button>`).join('')}</nav>`;
  },
  segmented({options,value,action,label,flush}){
    return `<div class="${cx('ui-segmented',flush&&'ui-segmented--flush')}" role="radiogroup" aria-label="${esc(label)}">${options.map(o=>`<button type="button" role="radio" aria-checked="${o.value===value}" tabindex="${o.value===value?0:-1}"${act(action,o.value)}>${esc(o.label)}${o.badge?` <span class="ui-badge">${o.badge}</span>`:''}</button>`).join('')}</div>`;
  },
  list(cells,{plain,className}={}){return `<div class="${cx('ui-list',plain&&'ui-list--plain',className)}">${cells.join('')}</div>`},
  cell({title,subtitle,wrap,icon:ic,media,detail,chevron,action,value,destructive,trailing='',role,checked,disabled,tag,strong}={}){
    const isBtn=!!action&&!tag;
    const T=tag||(isBtn?'button':'div');
    const c=cx('ui-cell',ic&&'ui-cell--icon',media&&'ui-cell--media',destructive&&'ui-cell--destructive');
    return `<${T}${T==='button'?' type="button"':''} class="${c}"${act(action,value)}${role?` role="${role}"`:''}${checked!=null?` aria-checked="${!!checked}"`:''}${disabled?' aria-disabled="true"':''}>${ic?`<span class="ui-cell__lead">${icon(ic)}</span>`:''}${media||''}<span class="ui-cell__body"><span class="${cx('ui-cell__title',strong&&'ui-cell__title--strong')}">${title}</span>${subtitle?`<span class="${cx('ui-cell__subtitle',wrap&&'ui-cell__subtitle--wrap')}">${subtitle}</span>`:''}</span>${detail!=null?`<span class="ui-cell__detail">${esc(detail)}</span>`:''}${trailing}${chevron?`<span class="ui-cell__chevron">${icon('chevron','sm')}</span>`:''}</${T}>`;
  },
  switchCell({title,subtitle,on,action,value}){return UI.cell({title:esc(title),subtitle:subtitle&&esc(subtitle),wrap:true,action,value,role:'switch',checked:!!on,trailing:'<span class="ui-switch" aria-hidden="true"></span>'})},
  switchVisual(on){return `<span class="${cx('ui-switch',on&&'is-on')}" aria-hidden="true"></span>`},
  section({header,title,footer,body,className,pad=true}){
    return `<section class="${cx(pad&&'l-section',className)}">${header?`<h2 class="ui-section-header">${esc(header)}</h2>`:''}${title?`<h2 class="ui-section-title">${esc(title)}</h2>`:''}${body}${footer?`<p class="ui-section-footer">${footer}</p>`:''}</section>`;
  },
  chip({label,selected,action,value,icon:ic,className}){
    if(!action)return `<span class="${cx('ui-chip',selected&&'ui-chip--selected',className)}">${ic?icon(ic,'sm'):''}${esc(label)}</span>`;
    return `<button type="button" class="${cx('ui-chip',className)}" aria-pressed="${!!selected}"${act(action,value)}>${selected?icon('check','sm'):ic?icon(ic,'sm'):''}${esc(label)}</button>`;
  },
  chips(html){return `<div class="l-cluster">${html}</div>`},
  tag({label,variant,icon:ic,action,value}){
    const c=cx('ui-tag',variant&&'ui-tag--'+variant);
    return action?`<button type="button" class="${c}"${act(action,value)}>${ic?icon(ic,'xs'):''}${esc(label)}</button>`:`<span class="${c}">${ic?icon(ic,'xs'):''}${esc(label)}</span>`;
  },
  badge(n){return n?`<span class="ui-badge">${n}</span>`:''},
  field({id,value='',placeholder='',label,labelHidden,multiline,pill,input,key,attrs:at}){
    const l=label?`<label class="${labelHidden?'vh':'ui-section-header'}" for="${esc(id)}">${esc(label)}</label>`:'';
    const common=`class="${cx('ui-field',pill&&'ui-field--pill')}" id="${esc(id)}"${input?` data-i="${esc(input)}"`:''}${key!=null?` data-k="${esc(key)}"`:''} placeholder="${esc(placeholder)}"${attrs(at)}`;
    return l+(multiline?`<textarea ${common}>${esc(value)}</textarea>`:`<input ${common} value="${esc(value)}">`);
  },
  search({id,value='',placeholder='Hae',input,label='Haku'}){return `<div class="ui-search" role="search">${icon('search','sm')}<label class="vh" for="${esc(id)}">${esc(label)}</label><input type="search" class="ui-search__input" id="${esc(id)}" value="${esc(value)}" placeholder="${esc(placeholder)}"${input?` data-i="${esc(input)}"`:''}></div>`},
  slider({id,min,max,value,input,key,label,labels,disabled}){
    return `${labels?`<div class="ui-slider-labels"><span>${esc(labels[0])}</span><span>${esc(labels[1])}</span></div>`:''}<input type="range" class="ui-slider"${id?` id="${esc(id)}"`:''} min="${min}" max="${max}" value="${value}"${input?` data-i="${esc(input)}"`:''}${key!=null?` data-k="${esc(key)}"`:''} aria-label="${esc(label)}"${disabled?' disabled':''}>`;
  },
  stepper({value,action,key,label}){
    return `<span class="ui-stepper" role="group" aria-label="${esc(label)}"><button type="button"${act(action,-1,` data-k="${esc(key)}"`)} aria-label="Vähemmän">−</button><output aria-live="polite">${value}</output><button type="button"${act(action,1,` data-k="${esc(key)}"`)} aria-label="Enemmän">+</button></span>`;
  },
  progress(pct,label){return `<div class="ui-progress" role="progressbar" aria-label="${esc(label)}" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`},
  avatar({person,size='md',round,initial,color,locked,group,className,reveal}){
    const c=cx('ui-avatar',size!=='md'&&'ui-avatar--'+size,round&&'ui-avatar--round',className,reveal&&'bro-reveal--animate');
    if(group)return `<span class="${cx(c,'ui-avatar--initial','ui-avatar--group')}" aria-hidden="true"><span>${esc(group.n[0])}</span></span>`;
    if(initial!=null)return `<span class="${cx(c,'ui-avatar--initial','ui-avatar--group')}" aria-hidden="true"><span>${esc(initial)}</span></span>`;
    if(locked)return `<span class="${cx(c,'ui-avatar--locked')}" role="img" aria-label="${esc(person.n)}, kuva piilossa"><b aria-hidden="true">${esc(person.n[0])}</b><i aria-hidden="true">${icon('lock','xs')}</i></span>`;
    return `<span class="${c}" aria-hidden="true">${person.photo?`<img src="${esc(person.photo)}" alt="">`:art(person.art)}</span>`;
  },
  choice({title,desc,selected,action,value,price,media}){
    return `<button type="button" class="${cx('ui-choice',price&&'ui-choice--price',media&&'ui-choice--media')}" aria-pressed="${!!selected}"${act(action,value)}>${media?`<span class="ui-choice__media" aria-hidden="true">${media}</span>`:''}<b>${esc(title)}</b>${desc?`<span>${esc(desc)}</span>`:''}</button>`;
  },
  card({body,variant,className,tag='div'}){return `<${tag} class="${cx('ui-card',variant&&'ui-card--'+variant,className)}">${body}</${tag}>`},
  sheet({title,lead,body,id='sheet'}){
    return `<div class="ui-scrim" data-a="scrim"><div class="ui-sheet" role="dialog" aria-modal="true" aria-labelledby="${id}-t" tabindex="-1"><h2 class="ui-sheet__title" id="${id}-t">${esc(title)}</h2>${lead?`<p class="ui-sheet__lead">${lead}</p>`:''}${body}</div></div>`;
  },
  menu({title,items,cancel='Peruuta'}){
    return UI.sheet({title,body:`<div class="ui-menu">${items.map(i=>UI.cell({title:esc(i.label),icon:i.icon,action:i.action,value:i.value,destructive:i.destructive})).join('')}</div><div class="ui-sheet__actions">${UI.button({label:cancel,variant:'neutral',block:true,action:'close'})}</div>`});
  },
  file({label,input,icon:ic='plus'}){return `<label class="ui-btn ui-btn--gray ui-btn--sm ui-file">${icon(ic)}${esc(label)}<input type="file" accept="image/*" data-i="${esc(input)}" aria-label="${esc(label)}"></label>`},
  alert({title,text,actions}){
    return `<div class="ui-scrim ui-scrim--center" data-a="scrim"><div class="ui-alert" role="alertdialog" aria-modal="true" aria-labelledby="alert-t" aria-describedby="alert-d" tabindex="-1"><h2 class="ui-alert__title" id="alert-t">${esc(title)}</h2><p class="ui-alert__text" id="alert-d">${esc(text)}</p><div class="ui-alert__actions">${actions.map(a=>UI.button({label:a.label,variant:a.variant||'gray',action:a.action,value:a.value})).join('')}</div></div></div>`;
  },
  toast(text){return `<div class="ui-toast">${esc(text)}</div>`}
};

/* =====================================================================
   Layer 4 · BRO components
   ===================================================================== */
const BRO={
  logo({ink}={}){return `<span class="${cx('bro-logo',ink&&'bro-logo--ink')}">Broo<i aria-hidden="true">.</i></span>`},

  /* Match Score: badge on media, meter panel, or inline text */
  matchScore({value,variant='overlay',text,end}){
    if(variant==='meter')return `<div class="bro-score bro-score--meter" role="group" aria-label="Yhteensopivuus ${value} %"><b>${value}\u00a0%</b><span>${esc(text||'')}</span></div>`;
    if(variant==='inline')return `<span class="t-strong">${value}\u00a0% yhteensopivuus</span>`;
    return `<span class="${cx('bro-score','bro-score--overlay',end&&'bro-score--overlay-end')}" role="img" aria-label="Yhteensopivuus ${value} %"><span aria-hidden="true">${value}\u00a0%</span><small aria-hidden="true">sopivuus</small></span>`;
  },

  /* Interest Chip: neutral, shared (you both like it), selectable, cover */
  interestChip({label,shared,action,value,selected,cover}){
    if(cover)return `<span class="bro-interest--cover">${esc(label)}</span>`;
    if(action)return UI.chip({label,selected,action,value});
    return `<span class="${cx('ui-chip','bro-interest',shared&&'bro-interest--shared')}">${shared?icon('check','sm')+'<span class="vh">Yhteinen: </span>':''}${esc(label)}</span>`;
  },

  reasons({items,title}){
    return `<div class="bro-reasons">${title?`<h3 class="bro-reasons__title">${esc(title)}</h3>`:''}<ul>${items.map(([i,t])=>`<li>${icon(i)}<span>${esc(t)}</span></li>`).join('')}</ul></div>`;
  },

  /* Verification: badge on media, inline state, or call to action */
  verification({verified,variant='badge',action}){
    if(variant==='cta')return verified?`<span class="bro-verify bro-verify--inline">${icon('verified','sm')}Varmennettu</span>`:UI.button({label:'Varmenna profiili',icon:'shield',variant:'gray',size:'sm',action});
    if(!verified)return '';
    return `<span class="${cx('bro-verify','bro-verify--'+variant)}">${icon('verified','xs')}Varmennettu</span>`;
  },

  /* Aurora Field: background of the locked profile card; same person always gets the same field */
  aurora({id,interests=[]}){return aurora(id,interests)},

  /* Profile Reveal: photo stays locked until a mutual match */
  /* Locked: one column (interests, photo hint, name) that grows with text; nothing overlaps.
     person.ph===0 means no photo yet; otherwise the hint says a photo is waiting for both of you. */
  profileReveal({person,revealed,tall,name,animate}){
    if(revealed)return `<div class="${cx('bro-reveal',tall&&'bro-reveal--tall',animate&&'bro-reveal--animate')}">${art(person.art)}${name||''}</div>`;
    const ph=person.ph!==0;
    const hint=`<div class="bro-reveal__hint"><span class="bro-reveal__ph" aria-hidden="true">${icon('person')}<i>${icon('lock','xs')}</i></span><span><b>${ph?'Profiilissa on kuva':'Ei vielä kuvaa'}</b><span>${ph?'Näette toistenne kuvat, kun olette broja.':'Kun kuva lisätään, se näkyy vain broille.'}</span></span></div>`;
    return `<div class="${cx('bro-reveal','bro-reveal--locked',tall&&'bro-reveal--tall')}"><div class="bro-reveal__cover">${aurora(person.id||person.n,person.in||[])}<div class="bro-reveal__interests">${person.in.slice(0,4).map(i=>BRO.interestChip({label:i,cover:true})).join('')}</div>${hint}${name||''}</div></div>`;
  },
  nameplate({person,showDistance}){
    return `<div class="bro-reveal__name"><h2>${esc(person.n)}, ${person.a}</h2><div class="bro-reveal__meta">${person.pn?UI.tag({label:person.pn,variant:'media'}):''}${icon('pin','sm')}<span>${esc(person.ar)}${showDistance?` · ${String(person.km).replace('.',',')} km`:''}</span>${BRO.verification({verified:person.v})}</div></div>`;
  },

  /* Theme preview: a tiny static screen drawn with the real tokens in a forced appearance.
     appearance = light | dark | system (system shows light and dark halves side by side) */
  themePreview({appearance='light'}={}){
    const screen=`<span class="bro-themeprev__screen"><i class="bro-themeprev__title"></i><i class="bro-themeprev__card"></i><i class="bro-themeprev__line"></i><i class="bro-themeprev__line bro-themeprev__line--short"></i><i class="bro-themeprev__tabs"><i></i></i></span>`;
    if(appearance==='system')return `<span class="bro-themeprev bro-themeprev--split"><span class="bro-themeprev__half" data-appearance="light">${screen}</span><span class="bro-themeprev__half bro-themeprev__half--end" data-appearance="dark">${screen}</span></span>`;
    return `<span class="bro-themeprev" data-appearance="${appearance==='dark'?'dark':'light'}">${screen}</span>`;
  },

  /* Bro Card: the daily suggestion */
  broCard({person,score,reasons,looking,revealed,showDistance,openAction='prof'}){
    return `<article class="bro-card" id="card" aria-label="${esc(person.n)}, ${person.a}"><button type="button" class="bro-card__media"${act(openAction,person.id)}>${BRO.profileReveal({person,revealed,name:BRO.nameplate({person,showDistance})})}${BRO.matchScore({value:score})}<span class="vh"> – avaa profiili</span></button><div class="bro-card__body">${BRO.reasons({items:reasons,title:'Miksi sovitte yhteen'})}</div><p class="bro-card__foot">Etsii: <b>${esc(looking)}</b></p></article>`;
  },

  /* Daily Bro Progress: limited set, never endless */
  dailyProgress({title,ids,current,seen}){
    const pos=ids.indexOf(current);
    return `<div class="bro-daily"><div class="bro-daily__head"><h2>${esc(title)}</h2>${current?`<span class="bro-daily__count">${pos+1}/${ids.length}</span>`:''}</div><div class="bro-daily__pips" role="progressbar" aria-label="Päivän brot" aria-valuemin="0" aria-valuemax="${ids.length}" aria-valuenow="${seen.filter(x=>ids.includes(x)).length}">${ids.map(x=>`<i class="${x===current?'is-current':seen.includes(x)?'is-done':''}"></i>`).join('')}</div></div>`;
  },

  /* Bro Request: incoming request with accept / decline */
  broRequest({person,avatar,sub,openAction='prof',acceptAction='acc',declineAction='dec'}){
    return `<article class="bro-request"><button type="button" class="bro-request__who"${act(openAction,person.id)}>${avatar}<span><b class="t-title3">${esc(person.n)}, ${person.a}</b><br><span class="t-footnote t-secondary">${esc(sub)}</span></span></button><div class="l-row" style="--gap:var(--space-3)">${UI.button({label:'Ei nyt',variant:'gray',size:'sm',grow:true,action:declineAction,value:person.id})}${UI.button({label:'Hyväksy',icon:'check',variant:'filled',size:'sm',grow:true,action:acceptAction,value:person.id})}</div></article>`;
  },

  members({list,me}){
    const tone=['bro-members__a','bro-members__b','bro-members__c'];
    return `<span class="bro-members" role="img" aria-label="${list.length+(me?1:0)} jäsentä">${me?`<span class="bro-members__me" aria-hidden="true">${esc(me[0])}</span>`:''}${list.slice(0,6).map(([n],i)=>`<span class="${tone[i%3]}" aria-hidden="true">${esc(n[0])}</span>`).join('')}${list.length>6?`<span class="bro-members__c" aria-hidden="true">+${list.length-6}</span>`:''}</span>`;
  },

  /* Group Card: a porukka in discovery */
  groupCard({group,score,count,reasons,tags,members,primary,openAction='grp'}){
    return `<article class="bro-group"><button type="button" class="bro-group__head"${act(openAction,group.id)}>${shapes(group.id+'g')}<span class="bro-group__name">${esc(group.n)}</span>${members}${BRO.matchScore({value:score,end:true})}</button><div class="bro-group__body"><p class="t-subhead t-secondary">${esc(count)} · ${esc(group.ar)}</p><div class="l-cluster">${tags}</div>${BRO.reasons({items:reasons})}<div class="l-row" style="--gap:var(--space-3)">${primary}${UI.button({label:'Lisää',variant:'gray',size:'sm',action:openAction,value:group.id})}</div></div></article>`;
  },

  /* Conversation Preview */
  conversationPreview({avatar,name,preview,unread,action,value,tag='button'}){
    return `<${tag}${tag==='button'?' type="button"':''} class="bro-convo"${act(action,value)}>${avatar}<span class="bro-convo__body"><span class="bro-convo__name">${esc(name)}</span><span class="bro-convo__preview">${esc(preview)}</span></span>${unread?'<span class="ui-dot" role="img" aria-label="Lukematon"></span>':''}</${tag}>`;
  },
  convoList(rows){return `<div class="bro-convo-list">${rows.join('')}</div>`},

  /* Empty State */
  emptyState({icon:ic='spark',title,text,action}){
    return `<div class="bro-empty"><span class="bro-empty__mark" aria-hidden="true">${icon(ic)}</span><h3>${esc(title)}</h3><p>${esc(text)}</p>${action||''}</div>`;
  },

  /* Conversation parts */
  bubble({text,me}){return `<div class="${cx('bro-bubble',me?'bro-bubble--me':'bro-bubble--them')}">${esc(text)}</div>`},
  sender(name){return `<div class="bro-bubble-sender">${esc(name)}</div>`},
  note(text){return `<div class="bro-note">${esc(text)}</div>`},
  typing(){return `<div class="bro-typing" role="status" aria-label="Kirjoittaa"><i></i><i></i><i></i></div>`},
  meetCard({m,them}){return `<div class="bro-meet"${them?' style="align-self:flex-start"':''}><span class="bro-meet__kicker">Tapaamisehdotus</span><b class="bro-meet__title">${esc(m.act)}</b><div class="t-subhead t-strong">${esc(m.day)} · ${esc(m.time)}${m.place?' · '+esc(m.place):''}</div><span class="${cx('bro-meet__status',m.ok&&'bro-meet__status--ok')}">${m.ok?icon('check','xs')+'Sovittu':'Odottaa vastausta'}</span></div>`},
  starters(list,action='st'){return `<div class="bro-starters" role="group" aria-label="Jutunaloittajat">${list.map(s=>`<button type="button"${act(action,s)}>${esc(s)}</button>`).join('')}</div>`},
  composer({action,placeholder,leading=''}){return `<div class="bro-composer">${leading}<label class="vh" for="mi">Viesti</label><textarea class="ui-field ui-field--pill" id="mi" rows="1" placeholder="${esc(placeholder)}"></textarea>${UI.iconButton({icon:'send',label:'Lähetä',variant:'filled',action})}</div>`},

  /* Profile parts */
  prompt({q,a,inverse}){return `<div class="${cx('bro-prompt',inverse&&'bro-prompt--inverse')}"><small>${esc(q)}</small><p>${esc(a)}</p></div>`},
  trait({labels,them,me,name}){return `<div class="bro-trait"><div class="bro-trait__labels"><span>${esc(labels[0])}</span><span>${esc(labels[1])}</span></div><div class="bro-trait__track" role="img" aria-label="${esc(labels[0])} – ${esc(labels[1])}: ${esc(name)} ${them} %, sinä ${me} %"><i class="bro-trait__me" style="left:${me}%"></i><i class="bro-trait__them" style="left:${them}%"></i></div></div>`},
  idea({label,action,value}){return `<div class="bro-idea"><span class="bro-idea__icon" aria-hidden="true">${icon('calendar','sm')}</span><span class="l-grow">${esc(label)}</span>${UI.button({label:'Ehdota',variant:'gray',size:'sm',action,value,ariaLabel:'Ehdota: '+label})}</div>`},
  feature({icon:ic,title,text}){return `<div class="bro-feature"><span class="bro-feature__icon" aria-hidden="true">${icon(ic,'sm')}</span><span><b>${esc(title)}</b><span>${esc(text)}</span></span></div>`},
  tool({title,text,href}){return `<div class="bro-tool"><span class="bro-tool__icon" aria-hidden="true">${icon('link','sm')}</span><span class="l-grow"><b class="t-subhead t-strong">${esc(title)}</b><br><span class="t-footnote t-secondary">${esc(text)}</span></span>${href?UI.button({label:'Avaa',variant:'gray',size:'sm',href}):''}</div>`},


  /* ---------- Layer 4b · brand assets ---------- */
  /* Wordmark: surface = auto | lime | forest | mono-dark | mono-light; size = sm | md | lg | xl */
  wordmark({surface='auto',size='md',tagline,monogram,label='Broo'}={}){
    return `<span class="${cx('bro-mark','bro-mark--'+surface,size!=='md'&&'bro-mark--'+size)}" role="img" aria-label="${esc(label)}${tagline?' – Löydä bro.':''}"><b aria-hidden="true">${monogram?'B':'Broo'}<i>.</i></b>${tagline?'<small aria-hidden="true">Löydä bro.</small>':''}</span>`;
  },
  /* App icon: variant = default | dark | tinted (iOS appearances); size = sm | md | lg | xl */
  appIcon({variant='default',size='lg'}={}){
    return `<span class="${cx('bro-appicon',variant!=='default'&&'bro-appicon--'+variant,size!=='lg'&&'bro-appicon--'+size)}" role="img" aria-label="BRO-sovelluskuvake${variant!=='default'?' ('+variant+')':''}"><span aria-hidden="true">B<i>.</i></span></span>`;
  },
  /* Geometric pattern: deterministic grid of flat shapes; surface = forest | lime | paper */
  pattern({surface='forest',cols=6,rows=3,seed='bro',ratio}={}){
    const cells=[];let h=seedOf(seed);
    const pick=()=>{h=(h*1103515245+12345)>>>0;return h};
    for(let i=0;i<cols*rows;i++){
      const k=pick()%6,c=pick()%3===0?'var(--pat-b)':'var(--pat-a)',r=(pick()%4)*90;
      const sh=[`<circle cx="50" cy="50" r="46" style="fill:${c}"/>`,`<path d="M0 100V0a100 100 0 01100 100z" style="fill:${c}" transform="rotate(${r} 50 50)"/>`,`<path d="M0 100L100 0v100z" style="fill:${c}" transform="rotate(${r} 50 50)"/>`,`<path d="M0 50a50 50 0 01100 0z" style="fill:${c}" transform="rotate(${r} 50 50)"/>`,`<rect x="0" y="35" width="100" height="30" style="fill:${c}" transform="rotate(${r} 50 50)"/>`,''][k];
      cells.push(`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${sh}</svg>`);
    }
    return `<div class="bro-pattern bro-pattern--${surface}" style="--cols:${cols}${ratio?`;--ratio:${ratio}`:''}" role="img" aria-label="Broo-geometriakuvio">${cells.join('')}</div>`;
  },
  /* Marketing frame: format = poster | portrait | square | story | landscape | billboard | store; surface = lime | forest | paper */
  frame({format='poster',surface='lime',kicker,hero,title,body,chips,cta,media='',pattern,shapesSeed,mark=true,label}={}){
    const bg=pattern?`<div class="bro-frame__pattern">${BRO.pattern({surface,cols:6,rows:9,seed:pattern,ratio:'auto'}).replace('class="bro-pattern','class="bro-pattern bro-pattern--fill')}</div>`:shapesSeed?shapes(shapesSeed):'';
    return `<figure class="${cx('bro-frame','bro-frame--'+surface,format!=='poster'&&'bro-frame--'+format)}" aria-label="${esc(label||title||'Broo')}">${bg}<div class="bro-frame__inner">${kicker?`<span class="bro-frame__kicker">${esc(kicker)}</span>`:''}${hero?`<span class="bro-frame__hero">${hero}</span>`:''}${title?`<span class="bro-frame__title">${esc(title)}</span>`:''}${body?`<p class="bro-frame__body">${esc(body)}</p>`:''}${chips?`<div class="bro-frame__chips">${chips.map(c=>`<span>${esc(c)}</span>`).join('')}</div>`:''}${media}${mark||cta?`<div class="bro-frame__foot">${mark?BRO.wordmark({surface:surface==='lime'?'mono-dark':surface==='forest'?'forest':'mono-dark'}):''}${cta?`<span class="bro-frame__cta">${esc(cta)}</span>`:''}</div>`:''}</div></figure>`;
  },
  /* Device: renders real production components inside a store screenshot */
  device(html){return `<div class="bro-device" data-appearance="light"><div class="bro-device__screen">${html}</div></div>`},
  /* Photography brief placeholder: never a fake photo */
  photo({title,brief,treatment}={}){return `<figure class="${cx('bro-photo',treatment==='forest'&&'bro-photo--forest')}" role="img" aria-label="Kuvapaikka: ${esc(title)}"><b>${esc(title)}</b><span>${esc(brief)}</span></figure>`},
  /* Takeover: brand-field celebration (match, joined, group match) */
  takeover({label,title,pair,text,primary,secondary,small}){
    return `<div class="bro-brandfield bro-brandfield--takeover" role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1"><h1 class="${small?'t-brand-xl':'t-brand-hero'}">${title}</h1><div class="bro-pair">${pair}</div><p class="t-title3" style="margin-bottom:var(--space-6)">${esc(text)}</p><div class="l-stack" style="--gap:var(--space-3)">${primary}${secondary}</div></div>`;
  }
};

window.BRODS={esc,cx,icon,art,shapes,auroraFields,col,onCol,Theme,UI,BRO,ICONS};
})();
