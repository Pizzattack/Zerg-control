"""Réécrit la liste LIST de boot dans index.html à partir du contenu de assets/ (à lancer après ajout d'images)."""
import glob, json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
keys = [os.path.relpath(f, R + '/assets')[:-5] for f in sorted(glob.glob(R + '/assets/*/*.webp'))]
keys = [k for k in keys if not k.startswith('rules/') or True]
s = open(R + '/index.html', encoding='utf-8').read()
s2 = re.sub(r'var LIST = \[[^\]]*\];', 'var LIST = ' + json.dumps(keys) + ';', s, count=1)
open(R + '/index.html', 'w', encoding='utf-8').write(s2); print(len(keys), 'images')
