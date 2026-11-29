#!/usr/bin/env python3
"""Génère sw.js (liste de pré-cache + nom de cache versionné), version.json et tamponne la version dans index.html.

Usage :  python3 tools/make_pwa.py [--version v23]      (sans option : lit "version" dans package.json)
À relancer à chaque publication : un nouveau numéro de version = un nouveau cache = la mise à jour est proposée aux joueurs.
"""
import argparse, datetime, glob, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SW = r"""/* Généré par tools/make_pwa.py - ne pas modifier à la main. */
const VERSION = %(version)s;
const CACHE = 'zerg-control-' + VERSION;
const PRECACHE = %(files)s;

self.addEventListener('install', (e) => {
  // addAll échoue en bloc si un fichier manque : on les ajoute un par un pour être tolérant.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(PRECACHE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('zerg-control-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// La nouvelle version attend (le joueur n'est jamais rechargé en plein combat) jusqu'au clic sur « Mettre à jour ».
self.addEventListener('message', (e) => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (url.pathname.endsWith('/version.json')) return; // toujours depuis le réseau
    if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
      // page : réseau d'abord (3 s max), cache en secours -> fonctionne hors ligne
      e.respondWith(
        Promise.race([fetch(req), new Promise((_, rej) => setTimeout(rej, 3000))])
          .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); return r; })
          .catch(() => caches.match('./index.html').then((r) => r || caches.match(req)))
      );
      return;
    }
    // fichiers du jeu : cache d'abord
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((n) => { const copy = n.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return n; })));
    return;
  }
  // polices / CDN : on sert le cache tout en le rafraîchissant (le jeu a des polices de secours)
  e.respondWith(
    caches.open(CACHE).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((n) => { if (n && (n.ok || n.type === 'opaque')) c.put(req, n.clone()); return n; }).catch(() => hit);
      return hit || net;
    }))
  );
});
"""

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--version'); a = ap.parse_args()
    version = a.version
    if not version:
        version = 'v' + json.load(open(os.path.join(ROOT, 'package.json')))['version']
    files = ['./', 'index.html', 'manifest.webmanifest']
    files += sorted(os.path.relpath(f, ROOT).replace(os.sep, '/') for pat in ('icons/*', 'vendor/*', 'assets/*/*') for f in glob.glob(os.path.join(ROOT, pat)) if os.path.isfile(f))
    open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8').write(SW % {'version': json.dumps(version), 'files': json.dumps(files, indent=1)})
    json.dump({'version': version, 'built': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), 'files': len(files)}, open(os.path.join(ROOT, 'version.json'), 'w'))
    p = os.path.join(ROOT, 'index.html'); s = open(p, encoding='utf-8').read()
    s2 = re.sub(r'(<meta name="build" content=")[^"]*(")', lambda m: m.group(1) + version + m.group(2), s, count=1)
    open(p, 'w', encoding='utf-8').write(s2)
    print('sw.js :', len(files), 'fichiers, version', version)

if __name__ == '__main__':
    main()
