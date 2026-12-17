#!/usr/bin/env python3
"""Stamp a new build id into play/index.html and play/version.json.
Run before every release so installed copies notice the update and reload."""
import re, time, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
b = time.strftime('%Y%m%d%H%M%S')
p = root / 'play' / 'index.html'
s = p.read_text()
s, n = re.subn(r"const BUILD='[^']*';", "const BUILD='%s';" % b, s)
assert n == 1
p.write_text(s)
(root / 'play' / 'version.json').write_text(json.dumps({'b': b}) + '\n')
print('stamped', b)
