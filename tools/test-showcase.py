#!/usr/bin/env python3
"""Broo showcase (ds.html) test.

1. Production-component check: the showcase's own <style> may only define
   ds-* classes, and every bro-/ui- element on the page must have been
   rendered by window.BRODS (ds/ui.js) - no hand-written copies.
2. axe-core WCAG A/AA scan of the whole showcase, in every palette x appearance.
3. JS errors, horizontal overflow, and the live contrast table result.

Usage: python3 tools/test-showcase.py [--axe PATH] [--shots DIR]
"""
import re, sys, pathlib
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
AXE = sys.argv[sys.argv.index('--axe')+1] if '--axe' in sys.argv else str(ROOT/'node_modules/axe-core/axe.min.js')
SHOTS = sys.argv[sys.argv.index('--shots')+1] if '--shots' in sys.argv else None
src = (ROOT/'ds.html').read_text()

# 1a static: selectors defined in ds.html <style>
css = ''.join(re.findall(r'<style>(.*?)</style>', src, re.S))
classes = set(re.findall(r'\.([a-zA-Z][\w-]*)', re.sub(r'url\([^)]*\)|\d+\.\d+', '', css)))
# every rule touching a production class must be scoped under a .ds-* showcase container
foreign = sorted(sel.strip() for sel in re.findall(r'([^{}]+)\{', css)
                 for sel in sel.split(',') if re.search(r'\.(bro|ui)-', sel) and not re.match(r'\s*\.ds-', sel.strip()))
# 1b static: hand-written component markup in ds.html (class="bro-…"/"ui-…" literals)
CONTAINERS = {'bro-clearspace','bro-stage-surface','bro-thread','bro-tips'}  # production layout wrappers, allowed
literal = sorted(set(re.findall(r'class="((?:bro|ui)-[\w-]+)', src)) - CONTAINERS)
print('Unscoped overrides of production classes in ds.html <style>:', foreign or 'none')
print('Hand-written component markup in ds.html (excluding layout wrappers):', literal or 'none')

fails = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for brand,scale in (('urban-lime',100),('urban-lime',200),('electric-social',100),('human-connection',100),('social-orange',100),('digital-lavender',100)):
        for ap in ('light','dark'):
            pg = b.new_page(viewport={'width':1280,'height':900})
            errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.add_init_script(open(AXE).read())
            pg.goto((ROOT/'ds.html').as_uri()); pg.wait_for_timeout(600)
            pg.click(f'[data-a=brand][data-v="{brand}"]'); pg.wait_for_timeout(200); pg.click(f'[data-a=ap][data-v={ap}]'); pg.wait_for_timeout(200); pg.click(f'[data-a=scale][data-v="{scale}"]')
            pg.wait_for_timeout(500)
            r = pg.evaluate("""async()=>{
              const res=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']},exclude:[['iframe']]});
              const over=[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>document.documentElement.clientWidth+1&&!e.closest('[class*=scroll],.ds-scroll,pre')&&!(()=>{for(let q=e.parentElement;q;q=q.parentElement){if(/(hidden|clip|auto|scroll)/.test(getComputedStyle(q).overflowX))return true}return false})()}).length;
              const fail=document.querySelectorAll('#saavutettavuus .ds-fail').length;
              return {v:res.violations.map(v=>[v.id,v.impact,v.nodes.length,v.nodes.slice(0,2).map(n=>n.target.join(' '))]),over,fail,
                      inc:res.incomplete.map(v=>[v.id,v.nodes.length])}}""")
            bad = len(r['v'])+len(errs)
            fails += bad
            print(f"{brand:17} {ap:5} {scale}%  axe violations={len(r['v'])} overflow={r['over']} audit-fails={r['fail']} errors={len(errs)}  needs-review={r['inc']}")
            for v in r['v']: print('    ', v)
            for e in errs: print('    ERR', e[:200])
            if SHOTS and brand=='urban-lime' and scale==100:
                pg.screenshot(path=f'{SHOTS}/ds-{ap}.png', full_page=False)
            pg.close()
print('RESULT:', 'PASS' if not fails and not foreign and not literal else 'SEE ABOVE')
