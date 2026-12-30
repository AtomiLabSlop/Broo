#!/usr/bin/env python3
"""Aurora Field checks (locked profile card background).

Generator: deterministic, interest order irrelevant, ids differ, values in range,
no field centre in the bottom name zone (> 62 % height), centres apart.
Rendering: no raster/network requests; name + location text contrast against the
composited background (text hidden, brightest pixel behind each text box)
for every sample profile at 390 and 320 px, light and dark app theme.
  python3 tools/test-aurora.py
"""
import pathlib, sys, io, math
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
R = {'a': dict(x=(-5, 35), y=(-10, 24), w=(58, 76), h=(52, 70), b=(42, 56), o=(.40, .52)),
     'b': dict(x=(65, 105), y=(0, 42), w=(50, 68), h=(56, 76), b=(44, 60), o=(.25, .36)),
     'c': dict(x=(24, 78), y=(26, 54), w=(62, 82), h=(32, 48), b=(48, 64), o=(.20, .30), r=(-24, 24))}
fails = []
def check(ok, msg):
    if not ok: fails.append(msg)
def lum(c):
    f = lambda v: v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4
    r, g, b = (x/255 for x in c[:3]); return .2126*f(r)+.7152*f(g)+.0722*f(b)
def cr(a, b): x, y = sorted([lum(a), lum(b)], reverse=True); return (x+.05)/(y+.05)
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': 390, 'height': 900})
    reqs = []; pg.on('request', lambda r: reqs.append(r.url))
    pg.goto((ROOT/'index.html').as_uri()); pg.wait_for_timeout(300)
    pg.add_style_tag(content="*,*::before,*::after{animation:none!important;transition:none!important}")
    src = (ROOT/'app.js').read_text().splitlines()
    a = next(i for i, l in enumerate(src) if l.startswith('const P=['))
    b = next(i for i, l in enumerate(src) if l.startswith('const by='))
    pg.evaluate("s=>{window.__P=new Function(s+';return P')()}", '\n'.join(src[a:b]))
    people = pg.evaluate("__P.map(p=>({id:p.id,in:p.in}))")
    F = lambda i, ins: pg.evaluate("([i,ins])=>BRODS.auroraFields(i,ins)", [i, ins])
    seen = set(); minsep = 99
    for pr in people:
        f = F(pr['id'], pr['in'])
        check(f == F(pr['id'], pr['in']), f"{pr['id']}: not deterministic")
        check(f == F(pr['id'], list(reversed(pr['in']))), f"{pr['id']}: interest order changes result")
        for k, rng in R.items():
            for prop, (lo, hi) in rng.items():
                v = f[k][prop]; check(lo-1e-9 <= v <= hi+1e-9, f"{pr['id']}.{k}.{prop}={v} outside {lo}..{hi}")
            check(f[k]['y'] <= 62, f"{pr['id']}.{k} centre in name zone")
        cs = [f[k] for k in 'abc']
        for i in range(3):
            for j in range(i+1, 3): minsep = min(minsep, math.hypot(cs[i]['x']-cs[j]['x'], cs[i]['y']-cs[j]['y']))
        check(min(math.hypot(cs[i]['x']-cs[j]['x'], cs[i]['y']-cs[j]['y']) for i in range(3) for j in range(i+1,3)) >= 22*math.sqrt(2)-.01, f"{pr['id']}: field centres too close")
        seen.add(tuple(round(f[k]['x']) for k in 'abc'))
    check(len(seen) == len(people), f"only {len(seen)} distinct layouts for {len(people)} people")
    check(F('x', []) != F('y', []), "different ids give same field")
    check(F('x', []) is not None, "empty interests fail")
    print(f"generator: {len(people)} people, {len(seen)} distinct layouts, min centre distance {minsep:.1f} % (min 31.1)")
    worst = (99, '')
    for theme in ('light', 'dark'):
        for w in (390, 320):
            pg.set_viewport_size({'width': w, 'height': 900})
            pg.evaluate("t=>document.documentElement.dataset.appearance=t", theme)
            for pr in people:
                pg.evaluate("""id=>{const P0=__P.find(p=>p.id===id);document.body.innerHTML=`<main style="padding:0 16px"><div class="bro-card"><div class="bro-card__media">${BRODS.BRO.profileReveal({person:P0,name:BRODS.BRO.cardName?'' :`<div class="bro-reveal__name"><h2>${P0.n}, ${P0.a}</h2><div class="bro-reveal__meta"><span>${P0.ar} · ${P0.km} km</span></div></div>`})}</div></div></main>`}""", pr['id'])
                boxes = pg.evaluate("""()=>{const r=e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height]};return [r(document.querySelector('.bro-reveal__name h2')),r(document.querySelector('.bro-reveal__meta span'))]}""")
                fg = pg.evaluate("()=>getComputedStyle(document.querySelector('.bro-reveal__name h2')).color")
                fgc = tuple(int(v) for v in fg[fg.index('(')+1:-1].split(',')[:3])
                pg.evaluate("()=>{const s=document.createElement('style');s.id='hide';s.textContent='.bro-reveal__name *{color:transparent!important;text-shadow:none!important}.bro-reveal__name svg{visibility:hidden}';document.head.append(s)}")
                img = Image.open(io.BytesIO(pg.screenshot())).convert('RGB'); pg.evaluate("()=>document.getElementById('hide').remove()")
                for (x, y, bw, bh), need, lbl in zip(boxes, (3.0, 4.5), ('name', 'location')):
                    crop = img.crop((int(x), int(y), int(x+bw), int(y+bh)))
                    brightest = max(list(crop.get_flattened_data()) if hasattr(crop,'get_flattened_data') else list(crop.getdata()), key=lum)
                    c = cr(fgc, brightest); worst = min(worst, (c, f"{pr['id']} {lbl} {w}px {theme}"))
                    check(c >= need, f"{pr['id']} {lbl} {w}px {theme}: contrast {c:.2f} < {need}")
    print(f"contrast: worst {worst[0]:.2f}:1 ({worst[1]})")
    # groups: card title over a flipped field (calm top), hero text over a calm field
    g0 = next(i for i, l in enumerate(src) if l.startswith('const G=['))
    g1 = next(i for i, l in enumerate(src) if l.startswith('const GACC='))
    gsrc = '\n'.join(src[g0:g1]).replace('const G=', 'G=', 1)
    pg.evaluate("s=>{window.__G=new Function('let G;'+s+';return G')()}", gsrc)
    groups = pg.evaluate("__G.map(g=>g.id)")
    gworst = (99, '')
    for theme in ('light', 'dark'):
        pg.set_viewport_size({'width': 320, 'height': 900})
        pg.evaluate("t=>document.documentElement.dataset.appearance=t", theme)
        for gid in groups:
            pg.evaluate("""id=>{const g=__G.find(x=>x.id===id);document.body.innerHTML=`<main>${BRODS.BRO.groupCard({group:g,score:80,count:'4 jäsentä',reasons:[],tags:'',members:'',primary:''})}<div class="bro-group-hero" style="min-height:260px">${BRODS.BRO.aurora({id:g.id,interests:g.in,mod:'calm'})}<h1>${g.n}</h1><p class="bro-group-hero__meta t-subhead">4 jäsentä · ${g.ar}</p></div></main>`}""", gid)
            boxes = pg.evaluate("()=>['.bro-group__name','.bro-group-hero h1','.bro-group-hero__meta'].map(q=>{const e=document.querySelector(q),b=e.getBoundingClientRect(),c=getComputedStyle(e).color;return [b.x,b.y,b.width,b.height,c,q]})")
            pg.evaluate("()=>{const s=document.createElement('style');s.id='hide';s.textContent='.bro-group__name,.bro-group-hero h1,.bro-group-hero__meta{color:transparent!important}';document.head.append(s)}")
            img = Image.open(io.BytesIO(pg.screenshot(full_page=True))).convert('RGB'); pg.evaluate("()=>document.getElementById('hide').remove()")
            for x, y, bw, bh, col, q in boxes:
                fgc = tuple(int(v) for v in col[col.index('(')+1:-1].split(',')[:3])
                crop = img.crop((int(x), int(y), int(x+bw), int(y+bh)))
                data = list(crop.get_flattened_data()) if hasattr(crop, 'get_flattened_data') else list(crop.getdata())
                c = cr(fgc, max(data, key=lum)); gworst = min(gworst, (c, f"{gid} {q} {theme}"))
                check(c >= 4.5, f"{gid} {q} {theme}: contrast {c:.2f} < 4.5")
    print(f"groups: {len(groups)} groups, worst {gworst[0]:.2f}:1 ({gworst[1]})")
    bad = [u for u in reqs if not u.startswith(('file:', 'data:', 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'))]  # app fonts are not part of the card
    imgs = [u for u in reqs if u.split('?')[0].lower().endswith(('.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif'))]
    check(not bad, f"network requests: {bad[:3]}"); check(not imgs, f"raster requests: {imgs[:3]}")
    print(f"requests: {len(bad)} network, {len(imgs)} raster", bad[:3])
for f in fails[:20]: print('FAIL', f)
print('RESULT:', 'PASS' if not fails else f'FAIL ({len(fails)})'); sys.exit(1 if fails else 0)
