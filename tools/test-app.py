#!/usr/bin/env python3
"""Broo end-to-end UI + accessibility test.

Walks every screen and overlay of the app in light and dark, at small (320x568),
standard (390x844) and large (430x932) iPhone viewports, at 100 % and 200 % text size. On each
state it records:
  * page errors
  * horizontal overflow (elements that leak past the app frame)
  * text wider than its own box (overflowing or clipped, ellipsis excluded)
  * text covered by another element (overlap), inside its visible scroll area
  * axe-core WCAG 2.0/2.1/2.2 A + AA violations

Requires: pip install playwright && playwright install chromium; npm i axe-core
Usage:    python3 tools/test-app.py [--axe PATH_TO_axe.min.js] [--out report.json] [--shots DIR]
"""
import json, sys, pathlib, collections, datetime
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
AXE = sys.argv[sys.argv.index('--axe')+1] if '--axe' in sys.argv else str(ROOT/'node_modules/axe-core/axe.min.js')
OUT = sys.argv[sys.argv.index('--out')+1] if '--out' in sys.argv else None
SHOTS = sys.argv[sys.argv.index('--shots')+1] if '--shots' in sys.argv else None
AXE_SRC = open(AXE).read()

CHECK_JS = r"""
async () => {
  const app=document.querySelector('#app').getBoundingClientRect();
  const clips=el=>{for(let p=el.parentElement;p&&p.id!=='app';p=p.parentElement){const s=getComputedStyle(p);if(/(auto|scroll|hidden|clip)/.test(s.overflowX))return true}return false};
  const overflow=[];const clipped=[];
  for(const el of document.querySelectorAll('#app *')){
    if(!el.offsetParent&&getComputedStyle(el).position!=='fixed')continue;
    const r=el.getBoundingClientRect();if(!r.width||!r.height)continue;
    if(el.closest('.bro-card.is-leaving-skip,.bro-card.is-leaving-send'))continue;
    if((r.right>app.right+1||r.left<app.left-1)&&!clips(el))overflow.push((el.className&&el.className.baseVal===undefined?el.className:el.tagName)+'|'+(el.textContent||'').trim().slice(0,30));
    const s=getComputedStyle(el);
    const ownText=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    if(ownText&&!el.closest('.vh,[aria-hidden=true]')&&s.clipPath!=='inset(50%)'&&!/(auto|scroll)/.test(s.overflowX)&&s.textOverflow!=='ellipsis'&&s.display!=='inline'&&el.scrollWidth>el.clientWidth+1)clipped.push(el.className+'|'+el.textContent.trim().slice(0,30));
  }
  /* covered text: the topmost element at a text box's corners and centre must be the text itself (or its own subtree) */
  const covered=[];const dlg=document.querySelector('#app [role=dialog],#app [role=alertdialog]');
  const FLOAT='.ui-tabbar,.ui-toast-region,.bro-sticky,.ui-navbar--overlay,.bro-actions,.ui-scrim';
  const vw=innerWidth,vh=innerHeight;
  for(const el of (dlg||document.querySelector('#app')).querySelectorAll('h1,h2,h3,p,b,span,label,li,button,a')){
    if(!el.offsetParent||el.closest('[aria-hidden=true],.vh,.bro-members,[hidden]'))continue;
    if(![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
    if(getComputedStyle(el).visibility==='hidden'||+getComputedStyle(el).opacity===0)continue;
    const sc=el.closest('.ui-scroll,.ui-sheet,.ui-segmented,.bro-starters');const box=sc?sc.getBoundingClientRect():{top:0,left:0,bottom:vh,right:vw};
    const rg=document.createRange();rg.selectNodeContents(el);
    for(const r of rg.getClientRects()){
      if(r.width<2||r.height<2||r.top<Math.max(0,box.top)||r.left<Math.max(0,box.left)||r.bottom>Math.min(vh,box.bottom)||r.right>Math.min(vw,box.right))continue;
      const pts=[[r.left+r.width/2,r.top+r.height/2],[r.left+2,r.top+2],[r.right-2,r.bottom-2]];
      let by='';const bad=pts.some(([x,y])=>{const t=document.elementFromPoint(x,y);const b=t&&t!==el&&!el.contains(t)&&!t.contains(el)&&!t.closest(FLOAT)&&!el.closest(FLOAT)&&+getComputedStyle(t).opacity>0;if(b){by='';for(let q=t;q&&q.id!=='app'&&by.length<120;q=q.parentElement)by+=(q.className&&q.className.baseVal===undefined?q.className:q.tagName)+' > '}return b});
      if(bad){covered.push((el.className||el.tagName)+'|'+el.textContent.trim().slice(0,30)+' <- '+by);break}
    }
  }
  const res=await axe.run(document.querySelector('#app'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},resultTypes:['violations','incomplete']});
  return {covered:covered.slice(0,8),coveredCount:covered.length,overflow:overflow.slice(0,8),overflowCount:overflow.length,clipped:clipped.slice(0,8),
          violations:res.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,sample:v.nodes.slice(0,2).map(n=>n.target.join(' '))})),
          incomplete:res.incomplete.map(v=>({id:v.id,n:v.nodes.length}))};
}
"""

def journey(pg, check):
    def c(sel, wait=120):
        pg.click(sel, timeout=4000); pg.wait_for_timeout(wait)
    check('01 avausnäyttö')
    c('[data-a=ob][data-v="1"]'); check('02a rekisteröityminen: ulkoasu')
    c('[data-a=obap][data-v=dark]',200); check('02aa rekisteröityminen: ulkoasu tumma valittu'); c('[data-a=obap][data-v=system]',200)
    c('#obnext'); gen=pg.input_value('#obn'); assert gen and pg.is_enabled('#obnext'), 'nimimerkkiä ei arvottu'; check('02 rekisteröityminen: nimimerkki arvottu')
    pg.wait_for_timeout(4300); c('[data-a=obnick]',200); assert pg.input_value('#obn')!=gen, 'uusi arvonta ei vaihtanut nimimerkkiä'
    still=pg.evaluate("[...document.querySelectorAll('.bro-bot__bubble:not([hidden])')].every(b=>getComputedStyle(b).animationName==='none')"); assert still, 'kuplat animoituvat uudelleen arvonnan jälkeen'; check('02d rekisteröityminen: uusi nimimerkki, kuplat paikallaan')
    pg.fill('#obn','ReipasKuikka'); pg.wait_for_timeout(100); assert not pg.is_enabled('#obnext'), 'varattu nimimerkki kelpasi'; check('02e rekisteröityminen: nimimerkki varattu')
    pg.fill('#obn','Testi'); c('#obnext'); check('02b rekisteröityminen: syntymäpäivä')
    pg.fill('#obbd','1995-06-15'); pg.wait_for_timeout(2300); check('02c rekisteröityminen: botin kuplat valmiit')
    c('#obnext'); check('03 rekisteröityminen: kaupunki')
    c('[data-a=obc][data-v=Espoo]'); c('#obnext'); check('04 rekisteröityminen: kaveruustyyppi')
    c('[data-a=obt][data-v=kahvi]'); c('#obnext')
    for i in ['Kahvi','Sauna','Keikat']: c(f'[data-a=obi][data-v="{i}"]')
    check('05 rekisteröityminen: kiinnostukset')
    c('#obnext'); check('06 rekisteröityminen: persoonallisuus')
    c('#obnext'); check('07 rekisteröityminen: kuva')
    c('#obnext'); check('07b rekisteröityminen: asetukset')
    c('#obnext'); check('07c rekisteröityminen: brotokolla')
    c('#obnext'); check('08 rekisteröityminen: valmis')
    c('[data-a=obdone]',300); check('09 Löydä: päivän brot')
    pg.mouse.move(150,300); pg.mouse.wheel(0,700); pg.wait_for_timeout(600)
    if pg.evaluate("(()=>{const s=document.querySelector('#main .ui-scroll');return s.scrollHeight-s.clientHeight>40})()"):  # only when there is something to scroll
        assert pg.query_selector('.ui-tabbar.is-min'), 'alavalikko ei pienentynyt vierittäessä'
    check('09b Löydä: alavalikko vierityksen jälkeen'); pg.mouse.wheel(0,-900); pg.wait_for_timeout(600)
    c('[data-a=nav][data-v=me]'); c('[data-a=confirm][data-v=logout]',300); check('10 hälytys: kirjaudu ulos')
    c('[data-a=reset]',200); c('[data-a=demo]',300)
    c('[data-a=skip]',500)
    c('.bro-card__media',300); check('11 bro-profiili (kuva lukittu)')
    c('.bro-sticky [data-a=req]',900); check('12 juhlahetki: BRO-mätsi')
    c('[data-a=mchat]'); check('13 chat: jutunaloittajat')
    c('.bro-starters button',1700)
    c('[data-a=sheet][data-v=meet]'); c('[data-a=mp][data-k=act]'); c('[data-a=mp][data-k=day]'); c('[data-a=mp][data-k=time]',200); check('14 sheet: ehdota tapaamista')
    c('[data-a=mproto]',200); check('14b sheet: brotokolla tapaamisesta'); c('[data-a=close]',200)
    c('[data-a=msend]',1700); check('15 chat: tapaamisehdotus')
    c('[data-a=sheet][data-v=more]',200); check('16 valikko: chat'); c('[data-a=close]')
    c('[data-a=back]',200); check('17 Brot: keskustelut')
    assert pg.query_selector('.bro-plan [data-a=fb]'), 'sovitussa tapaamisessa ei ole Miten meni -painiketta'
    c('.bro-plan [data-a=fb]',200); check('17b sheet: miten meni')
    c('[data-a=fbq][data-v="how:good"]',200); c('[data-a=fbq][data-v="safe:0"]',200); check('17c sheet: miten meni vastattu')
    c('[data-a=fbsend]',200); check('17d sheet: turvallisuus palautteen jälkeen'); c('[data-a=close]',200)
    assert not pg.query_selector('.bro-plan [data-a=fb]'), 'kysely jäi näkyviin vastauksen jälkeen'
    c('[data-a=seg][data-v=inc]',200); check('18 Brot: pyynnöt'); c('[data-a=acc]',400); check('19 juhlahetki: pyyntö hyväksytty'); c('[data-a=close]')
    c('[data-a=seg][data-v=sent]',200); check('20 Brot: lähetetyt')
    c('[data-a=seg][data-v=grp]',200); check('21 Brot: porukat')
    c('[data-a=nav][data-v=disc]'); c('[data-a=dseg][data-v=g]',200); check('22 Löydä: porukat')
    c('[data-a=gjoin][data-v=kiekko]',2000); check('23 juhlahetki: porukkaan'); c('[data-a=gmchat]'); pg.fill('#mi','Moi'); c('[data-a=gsend]',1700); check('24 porukan chat')
    c('.ui-navbar__identity',200); check('25 porukka (vieras)')
    c('[data-a=back]'); c('[data-a=back]'); c('[data-a=seg][data-v=grp]'); c('[data-a=gchat][data-v=sauna]'); c('.ui-navbar__identity',200); check('26 oma porukka')
    c('[data-a=gstep][data-v="1"]'); c('[data-a=gpro]',1900); check('27 juhlahetki: porukkamätsi'); c('[data-a=close]')
    c('[data-a=sheet][data-v=gmore]',200); check('28 valikko: porukka'); c('[data-a=close]')
    c('[data-a=back]'); c('[data-a=back]')
    c('[data-a=sheet][data-v=newg]'); pg.fill('#gn','Testiporukka'); c('[data-a=ngi][data-v=Sali]'); c('[data-a=ngt][data-v=nh]',200); check('29 sheet: luo porukka')
    c('[data-a=gcreate]',300); check('30 porukka luotu')
    c('[data-a=back]'); c('[data-a=nav][data-v=me]',200); check('31 Minä')
    c('[data-a=edit]',200); check('32 Minä: muokkaus'); c('[data-a=edit]')
    c('[data-a=hka][data-k=min][data-v="1"]',200); check('32b Minä: ikähaku rajattu')
    c('[data-a=sheet][data-v=proto]',200); check('33 sheet: brotokolla'); c('[data-a=close]')
    c('[data-a=nav][data-v=plus]',200); check('34 Broo Plus')
    c('[data-a=trial]',200); check('35 Broo Plus: Bro-bono käynnissä')
    c('[data-a=nav][data-v=disc]'); c('[data-a=dseg][data-v=b]'); c('[data-a=sheet][data-v=filt]',200); check('36 sheet: suodattimet'); c('[data-a=set][data-v=anyd]',200); check('36b sheet: etäisyys ei väliä'); c('[data-a=set][data-v=anyd]',200); c('[data-a=close]')
    c('.bro-card__media'); c('[data-a=sheet][data-v=more]'); c('[data-a=sheet][data-v=report]',200); check('37 sheet: ilmoita'); c('[data-a=rsend]',300)
    c('[data-a=nav][data-v=disc]')
    for _ in range(10):
        if not pg.query_selector('[data-a=skip]'): break
        c('[data-a=skip]',450)
    check('38 Löydä: päivän brot nähty')
    # age gate: under 16 is stopped, 16-17 only meet 16-17, legacy accounts confirm their age
    today=datetime.date.today()
    def restart(state=None):
        pg.evaluate("s=>{localStorage.clear();if(s)localStorage.setItem('bro-v1',s);Storage.prototype.setItem=()=>{}}", state); pg.reload(); pg.wait_for_timeout(400)
    restart(); c('[data-a=ob][data-v="1"]'); c('#obnext'); pg.fill('#obn','Testi'); c('#obnext')
    pg.fill('#obbd',today.replace(year=today.year-12).isoformat()); c('#obnext',200); check('39 alle 16: rekisteröityminen estetty')
    restart(); c('[data-a=ob][data-v="1"]'); c('#obnext'); pg.fill('#obn','Nuori'); c('#obnext')
    pg.fill('#obbd',today.replace(year=today.year-17).isoformat()); c('#obnext'); c('[data-a=obc][data-v=Espoo]'); c('#obnext'); c('[data-a=obt][data-v=peli]'); c('#obnext')
    for i in ['Videopelit','Anime','Koodaus']: c(f'[data-a=obi][data-v="{i}"]')
    c('#obnext'); c('#obnext'); c('#obnext'); c('#obnext'); c('#obnext'); check('40 rekisteröityminen valmis: 16–17')
    c('[data-a=obdone]',300); check('41 Löydä: 16–17 ei samanikäisiä')
    c('[data-a=dseg][data-v=g]',200); check('42 Porukat: 16–17')
    c('[data-a=nav][data-v=me]',200); check('43 Minä: 16–17-haku')
    restart(json.dumps({'me':{'n':'Vanha','city':'Helsinki','ty':['kahvi'],'in':['Kahvi','Sauna','Keikat'],'pe':[50,50,50],'bio':'','photo':None,'art':{'bg':'cobalt','c2':'tomato','sk':'skin-3','h':'short','hc':'coffee','sh':'ink'}},'ob':{'s':7,'d':{}},'v':'disc'}))
    check('44 vanha tili: iän vahvistus')
    pg.fill('#agebd','1990-03-03'); c('#agenext',300); check('45 vanha tili: ikä vahvistettu')

def main():
    report=collections.OrderedDict()
    with sync_playwright() as p:
        b=p.chromium.launch()
        for vw,vh in ((320,568),(390,844),(430,932)):
            for scheme in ('light','dark'):
                for scale in (100,200):
                    key=f'{vw}x{vh} {scheme} {scale}%'
                    pg=b.new_page(viewport={'width':vw,'height':vh},color_scheme=scheme)
                    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
                    pg.add_init_script(AXE_SRC)
                    pg.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='html{font-size:%d%% !important}';document.head.append(s)})"%scale)
                    pg.goto((ROOT/'index.html').as_uri());pg.wait_for_timeout(400)
                    states={}
                    def check(name):
                        pg.wait_for_timeout(350)
                        r=pg.evaluate(CHECK_JS);r['errors']=list(errs);errs.clear();states[name]=r
                        if SHOTS and (scale==200 or vw==320):
                            pg.screenshot(path=f'{SHOTS}/{vw}-{scheme}-{scale}-{name[:2]}.png')
                    try:
                        journey(pg,check)
                    except Exception as e:
                        states['KESKEYTYI: '+str(e).splitlines()[0][:120]]={'covered':[],'coveredCount':0,'errors':[str(e)[:300]],'violations':[],'overflow':[],'overflowCount':0,'clipped':[],'incomplete':[]}
                    report[key]=states;pg.close()
                    v=sum(len(s['violations']) for s in states.values());o=sum(s['overflowCount'] for s in states.values());e=sum(len(s['errors']) for s in states.values());cl=sum(len(s['clipped']) for s in states.values());cv=sum(s['coveredCount'] for s in states.values())
                    print(f'{key:22} states={len(states):2} axe-violations={v:3} overflow={o:3} clipped={cl:3} covered={cv:3} errors={e}')
    if OUT: open(OUT,'w').write(json.dumps(report,indent=1,ensure_ascii=False))
main()
