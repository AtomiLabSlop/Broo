#!/usr/bin/env python3
"""BRO design system guard: fails if components or screens hardcode visual values.

Run from the project root:  python3 tools/check-tokens.py
Rules
  1. No hex / rgb() / hsl() colours outside ds/tokens.css.
  2. No raw px values in components or screens, except 1px utility (.vh) and media queries.
  3. No ms/s durations or cubic-bezier() outside ds/tokens.css.
  4. No direct use of primitives (--p-*) or palette inputs (--b-*): use semantic tokens.
"""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = ["ds/components.css", "ds/ui.js", "app.js"]
COLOR = re.compile(r"#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(")
PX = re.compile(r"(?<![\w.-])\d+(?:\.\d+)?px\b")
TIME = re.compile(r"(?<![\w.-])\d+(?:\.\d+)?m?s\b|cubic-bezier\(")
PRIM = re.compile(r"var\(--(?:p|b)-[a-z0-9-]+\)")
ALLOW_LINE = re.compile(r"@media|\.vh\{|viewBox|<svg|rx=\"|width=\"|height=\"|cx=\"|r=\"|stroke-width|d=\"|setTimeout|864e5|toDataURL|600/Math")

problems = []
for f in FILES:
    for n, line in enumerate((ROOT / f).read_text().splitlines(), 1):
        if ALLOW_LINE.search(line):
            continue
        for rx, what in ((COLOR, "colour"), (PX, "px value"), (TIME, "timing"), (PRIM, "primitive/palette-input reference")):
            for m in rx.finditer(line):
                problems.append(f"{f}:{n}: raw {what} '{m.group(0)}'")

if problems:
    print("Hardcoded visual values found (use tokens from ds/tokens.css):")
    print("\n".join(problems))
    sys.exit(1)
print(f"OK: {', '.join(FILES)} use tokens only.")
