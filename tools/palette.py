#!/usr/bin/env python3
"""BRO palette generator.

Turns a brand palette (primary, secondary, background, supporting, text) into a
complete, contrast-validated set of brand inputs for light AND dark appearance.
Urban Lime uses the official spec values; alternatives are derived.

  python3 tools/palette.py            -> prints CSS blocks + contrast report
  python3 tools/palette.py --css FILE -> writes the CSS blocks to FILE
"""
import colorsys, json, sys

def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16)/255 for i in (0,2,4))
def toh(c): return '#'+''.join(f'{round(max(0,min(1,x))*255):02x}' for x in c)
def lum(h):
    f=lambda v: v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
    r,g,b=map(f,hx(h)); return .2126*r+.7152*g+.0722*b
def cr(a,b): x,y=sorted([lum(a),lum(b)],reverse=True); return (x+.05)/(y+.05)
def mix(a,b,t):  # t = share of a
    A,B=hx(a),hx(b); return toh(tuple(A[i]*t+B[i]*(1-t) for i in range(3)))
def hls(h): return colorsys.rgb_to_hls(*hx(h))
def fromhls(H,L,S): return toh(colorsys.hls_to_rgb(H,max(0,min(1,L)),max(0,min(1,S))))
def shift(h,dL): H,L,S=hls(h); return fromhls(H,L+dL,S)
def until(h,step,ok,n=400):
    H,L,S=hls(h)
    for i in range(n):
        c=fromhls(H,L+step*i,S)
        if ok(c): return c
    return c

PALETTES={
 'urban-lime':       dict(name='Urban Lime',      primary='#D1F34A',secondary='#243E35',background='#F5F5EF',supporting='#DCE3D7',text='#171B18'),
 'electric-social':  dict(name='Electric Social', primary='#3449DB',secondary='#F8DF83',background='#F5F4F0',supporting='#DFE4FA',text='#171923'),
 'human-connection': dict(name='Human Connection',primary='#28604D',secondary='#F5AC91',background='#F7F3E9',supporting='#D7E5D9',text='#202820'),
 'social-orange':    dict(name='Social Orange',   primary='#F45A32',secondary='#343C35',background='#F7F2E8',supporting='#EAC9AF',text='#242321'),
 'digital-lavender': dict(name='Digital Lavender',primary='#D0B9FA',secondary='#3A2D48',background='#F8F5F1',supporting='#EAE3F3',text='#241D2D'),
}
# Official Urban Lime semantic values (spec §3); validated below, never silently changed.
URBAN={
 'L':dict(bg='#F5F5EF',surface='#FFFFFF',surface2='#E5E9DF',elevated='#FFFFFF',inverse='#243E35',text='#171B18',text2='#606A61',textInv='#F5F5EF',
          action='#D1F34A',onAction='#171B18',pressed='#ADC927',link='#48651D',border='#D5DDD2',profileBg='#243E35',profileFg='#F5F5EF',matchBg='#D1F34A',matchFg='#171B18'),
 'D':dict(bg='#111713',surface='#222D26',surface2='#304039',elevated='#29362E',inverse='#243E35',text='#F5F5EF',text2='#A4B3A7',textInv='#F5F5EF',
          action='#D1F34A',onAction='#171B18',pressed='#ADC927',link='#D1F34A',border='#3A4840',profileBg='#30483C',profileFg='#F5F5EF',matchBg='#D1F34A',matchFg='#171B18'),
}

def best_on(bg,cands): return max(cands,key=lambda c:cr(c,bg))

def derive(p):
    P,Sx,B,Su,T=p['primary'],p['secondary'],p['background'],p['supporting'],p['text']
    L={}; D={}
    # ---------- light ----------
    L['bg']=B; L['surface']='#FFFFFF'; L['elevated']='#FFFFFF'
    L['surface2']=mix(Su,B,.6)
    for t in [x/100 for x in range(40,101)]:
        c=mix(T,B,t)
        if all(cr(c,b)>=4.6 for b in (B,L['surface2'],'#FFFFFF')): L['text2']=c; break
    L['text']=T; L['textInv']=B
    L['inverse']=Sx if lum(Sx)<.08 else (P if lum(P)<.08 else shift(P,-.25) if lum(shift(P,-.25))<.08 else T)
    L['action']=P
    L['onAction']=T if cr(P,T)>=4.5 else ('#FFFFFF' if cr(P,'#FFFFFF')>=4.5 else best_on(P,[T,'#FFFFFF']))
    if cr(P,L['onAction'])<4.5:   # primary too mid-tone: darken until white text passes
        L['action']=until(P,-.005,lambda c:cr(c,'#FFFFFF')>=4.5); L['onAction']='#FFFFFF'
    L['pressed']=next((shift(L['action'],d) for d in (-.08,-.06,-.04,-.02,.06) if cr(shift(L['action'],d),L['onAction'])>=4.5),L['action'])
    L['link']=until(P,-.005,lambda c:all(cr(c,b)>=4.6 for b in (B,L['surface2'],'#FFFFFF')))
    L['border']=mix(T,Su,.07)
    L['profileBg']=next(c for c in [Sx,P,shift(P,-.2),T] if cr(c,B)>=5.5)
    L['profileFg']=B
    L['matchBg']=L['action']; L['matchFg']=L['onAction']
    # ---------- dark ----------
    H,_,S0=hls(L['profileBg']); s=min(S0,.25)
    D['bg']=fromhls(H,.075,s); D['surface']=fromhls(H,.15,s*.9); D['elevated']=fromhls(H,.185,s*.9); D['surface2']=fromhls(H,.225,s*.85)
    D['text']=B; D['textInv']=B
    for t in [x/100 for x in range(40,101)]:
        c=mix(B,D['surface2'],t)
        if all(cr(c,b)>=4.6 for b in (D['bg'],D['surface'],D['surface2'])): D['text2']=c; break
    D['inverse']=L['inverse'] if lum(L['inverse'])<.08 else fromhls(H,.2,s)
    D['action']=P if cr(P,D['bg'])>=3 and cr(P,D['surface'])>=3 else until(P,.005,lambda c:cr(c,D['bg'])>=3 and cr(c,D['surface'])>=3)
    D['onAction']=best_on(D['action'],[T,'#FFFFFF',D['bg']])
    if cr(D['action'],D['onAction'])<4.5: D['action']=until(D['action'],.005,lambda c:cr(c,T)>=4.5); D['onAction']=T
    D['pressed']=next((shift(D['action'],d) for d in (-.08,-.06,-.04,-.02,.06) if cr(shift(D['action'],d),D['onAction'])>=4.5),D['action'])
    D['link']=until(P,.005,lambda c:all(cr(c,b)>=4.6 for b in (D['bg'],D['surface'],D['surface2'])))
    D['border']=fromhls(H,.27,s*.8)
    D['profileBg']=shift(L['profileBg'],.05) if lum(L['profileBg'])<.05 else fromhls(H,.24,s)
    D['profileFg']=B
    D['matchBg']=D['action']; D['matchFg']=D['onAction']
    return L,D

def finish(L,D,p):
    for M,base in ((L,'L'),(D,'D')):
        dark=base=='D'
        M['lineControl']=until(M['text2'],(.004 if not dark else -.004),lambda c:all(cr(c,b)>=3 for b in (M['surface'],M['bg'],M['surface2'])),n=1) if all(cr(M['text2'],b)>=3 for b in (M['surface'],M['bg'],M['surface2'])) else M['text2']
        M['lineControl']=M['text2'] if dark else mix(M['text2'],M['bg'],.85)
        if not all(cr(M['lineControl'],b)>=3 for b in (M['surface'],M['bg'],M['surface2'])): M['lineControl']=M['text2']
        M['profileShape']=shift(M['profileBg'],.08)
        M['brand']=p['primary']
        M['onBrand']=best_on(p['primary'],[p['text'],'#FFFFFF'])
        M['logoDot']=M['link'] if not dark else (p['primary'] if cr(p['primary'],M['bg'])>=3 else M['link'])
        M['supporting']=p['supporting'] if not dark else M['profileShape']
        M['elevated2']=M['surface'] if not dark else shift(M['elevated'],.04)
        M['bubble']=M['surface2']
        M['segThumb']='#FFFFFF' if not dark else shift(M['surface2'],.06)
        M['canvas']=mix(M['surface2'],'#000000',.9) if not dark else '#050706'
        M['focus']=M['link']
        M['sheet']=M['bg'] if not dark else M['elevated']
    return L,D

CHECKS=[('text','bg',4.5),('text','surface2',4.5),('text2','bg',4.5),('text2','surface',4.5),('text2','surface2',4.5),('link','bg',4.5),('link','surface',4.5),('link','surface2',4.5),
        ('onAction','action',4.5),('onAction','pressed',4.5),('matchFg','matchBg',4.5),('profileFg','profileBg',4.5),('textInv','inverse',4.5),('text','bubble',4.5),
        ('lineControl','surface',3),('focus','bg',3),('focus','surface',3),('logoDot','bg',3),('onBrand','brand',4.5)]

def build():
    out={}
    for key,p in PALETTES.items():
        if key=='urban-lime':
            L,D=dict(URBAN['L']),dict(URBAN['D'])
        else:
            L,D=derive(p)
        L,D=finish(L,D,p)
        rep={m:[(a,b,round(cr(M[a],M[b]),2),mn) for a,b,mn in CHECKS] for m,M in (('light',L),('dark',D))}
        out[key]=dict(p=p,L=L,D=D,report=rep)
    return out

VARS=['bg','surface','surface2','elevated','elevated2','inverse','text','text2','textInv','action','onAction','pressed','link','border','lineControl','profileBg','profileFg','profileShape','matchBg','matchFg','brand','onBrand','logoDot','supporting','bubble','segThumb','canvas','focus','sheet']
def css(out):
    lines=[]
    for i,(key,o) in enumerate(out.items()):
        sel=(':root,' if key=='urban-lime' else '')+f'[data-brand={key}]'
        tag='production default' if key=='urban-lime' else 'experimental'
        lines.append(f'/* {o["p"]["name"]} ({tag}) */\n{sel}{{')
        for v in VARS:
            name='--b-'+''.join('-'+c.lower() if c.isupper() else c for c in v)
            lines.append(f'  {name}:light-dark({o["L"][v]},{o["D"][v]});')
        lines.append('}')
    return '\n'.join(lines)

if __name__=='__main__':
    out=build()
    fails=[]
    for k,o in out.items():
        for m,rows in o['report'].items():
            for a,b,r,mn in rows:
                if r<mn: fails.append(f'{k} {m}: {a} on {b} = {r} < {mn}')
    if '--css' in sys.argv:
        open(sys.argv[sys.argv.index('--css')+1],'w').write(css(out)+'\n')
    if '--json' in sys.argv:
        open(sys.argv[sys.argv.index('--json')+1],'w').write(json.dumps({k:dict(name=o['p']['name'],light=o['L'],dark=o['D'],report=o['report']) for k,o in out.items()},indent=1))
    print('\n'.join(fails) if fails else 'All palettes pass WCAG AA checks in light and dark.')
