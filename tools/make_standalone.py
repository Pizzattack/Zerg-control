"""Produit un fichier HTML autonome (images intégrées en data-URI) à partir de index.html + assets/.
Usage : python3 tools/make_standalone.py [sortie.html]"""
import base64, glob, json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'zerg-control-standalone.html')
data = {}
for f in sorted(glob.glob(R + '/assets/*/*.webp')):
    k = os.path.relpath(f, R + '/assets')[:-5]
    data[k] = 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
s = open(R + '/index.html', encoding='utf-8').read()
marker = '<script>\n/* ====='
assert marker in s
s = s.replace(marker, '<script>window.__ASSET_DATA=' + json.dumps(data) + ';</script>\n' + marker, 1)
open(out, 'w', encoding='utf-8').write(s)
print('ecrit', out, os.path.getsize(out) // 1024, 'Ko')
