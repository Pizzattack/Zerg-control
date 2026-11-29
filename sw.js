/* Généré par tools/make_pwa.py - ne pas modifier à la main. */
const VERSION = "v0.23.0";
const CACHE = 'zerg-control-' + VERSION;
const PRECACHE = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "assets/bg/battle1.webp",
 "assets/bg/battle2.webp",
 "assets/bg/battle3.webp",
 "assets/bg/home.webp",
 "assets/fx/acid_puddle.webp",
 "assets/fx/acid_splash.webp",
 "assets/fx/aim_base.webp",
 "assets/fx/aim_cap.webp",
 "assets/fx/aim_edge.webp",
 "assets/fx/aim_fill.webp",
 "assets/fx/boom1.webp",
 "assets/fx/boom2.webp",
 "assets/fx/boom3.webp",
 "assets/fx/hit_lance.webp",
 "assets/fx/hit_mg.webp",
 "assets/fx/mega.webp",
 "assets/fx/muzzle.webp",
 "assets/fx/shock.webp",
 "assets/fx/splat_g.webp",
 "assets/fx/splat_r.webp",
 "assets/icons/add.webp",
 "assets/icons/box.webp",
 "assets/icons/breaker.webp",
 "assets/icons/dmg.webp",
 "assets/icons/dur.webp",
 "assets/icons/hp.webp",
 "assets/icons/lance.webp",
 "assets/icons/mega_burst.webp",
 "assets/icons/mega_lance.webp",
 "assets/icons/mega_mortar.webp",
 "assets/icons/mg.webp",
 "assets/icons/mortar.webp",
 "assets/icons/mult.webp",
 "assets/icons/points.webp",
 "assets/icons/rate.webp",
 "assets/icons/start.webp",
 "assets/rules/r1.webp",
 "assets/rules/r3.webp",
 "assets/rules/r9.webp",
 "assets/sprites/boss.webp",
 "assets/sprites/brood1.webp",
 "assets/sprites/brood2.webp",
 "assets/sprites/brood3.webp",
 "assets/sprites/brute.webp",
 "assets/sprites/brute2.webp",
 "assets/sprites/cloner.webp",
 "assets/sprites/cloner_split.webp",
 "assets/sprites/crate.webp",
 "assets/sprites/crate_acid.webp",
 "assets/sprites/crate_gold.webp",
 "assets/sprites/crate_lance.webp",
 "assets/sprites/crate_mg.webp",
 "assets/sprites/crate_mortar.webp",
 "assets/sprites/crate_open.webp",
 "assets/sprites/crate_vault.webp",
 "assets/sprites/debris.webp",
 "assets/sprites/egg.webp",
 "assets/sprites/leaper.webp",
 "assets/sprites/leaper_jump.webp",
 "assets/sprites/mite.webp",
 "assets/sprites/proj_lance.webp",
 "assets/sprites/proj_mg.webp",
 "assets/sprites/proj_mortar.webp",
 "assets/sprites/runner.webp",
 "assets/sprites/runner2.webp",
 "assets/sprites/soldier1.webp",
 "assets/sprites/soldier2.webp",
 "assets/sprites/soldier3.webp",
 "assets/sprites/soldier_leader.webp",
 "assets/sprites/swarm.webp",
 "assets/sprites/swarm2.webp",
 "assets/sprites/wall1.webp",
 "assets/sprites/wall2.webp",
 "assets/sprites/wall3.webp",
 "assets/ui/badge_l.webp",
 "assets/ui/badge_m.webp",
 "assets/ui/badge_s.webp",
 "assets/ui/bar_frame.webp",
 "assets/ui/bar_top.webp",
 "assets/ui/bar_top_big.webp",
 "assets/ui/btn1_d.webp",
 "assets/ui/btn1_n.webp",
 "assets/ui/btn1_p.webp",
 "assets/ui/btn2_d.webp",
 "assets/ui/btn2_n.webp",
 "assets/ui/btn2_p.webp",
 "assets/ui/btn3_d.webp",
 "assets/ui/btn3_n.webp",
 "assets/ui/btn3_p.webp",
 "assets/ui/btnsq_d.webp",
 "assets/ui/btnsq_n.webp",
 "assets/ui/btnsq_p.webp",
 "assets/ui/c_chk_off.webp",
 "assets/ui/c_chk_on.webp",
 "assets/ui/c_input.webp",
 "assets/ui/c_scroll.webp",
 "assets/ui/c_seg.webp",
 "assets/ui/c_slider.webp",
 "assets/ui/c_slider_p.webp",
 "assets/ui/c_tog_off.webp",
 "assets/ui/c_tog_on.webp",
 "assets/ui/card_common.webp",
 "assets/ui/card_epic.webp",
 "assets/ui/card_rare.webp",
 "assets/ui/chip_elite.webp",
 "assets/ui/chip_info.webp",
 "assets/ui/chip_small.webp",
 "assets/ui/chip_wave.webp",
 "assets/ui/divider.webp",
 "assets/ui/fill_green.webp",
 "assets/ui/fill_orange.webp",
 "assets/ui/fill_red.webp",
 "assets/ui/i_back.webp",
 "assets/ui/i_close.webp",
 "assets/ui/i_continue.webp",
 "assets/ui/i_erase.webp",
 "assets/ui/i_export.webp",
 "assets/ui/i_home.webp",
 "assets/ui/i_import.webp",
 "assets/ui/i_lang.webp",
 "assets/ui/i_music.webp",
 "assets/ui/i_options.webp",
 "assets/ui/i_pause.webp",
 "assets/ui/i_play.webp",
 "assets/ui/i_rules.webp",
 "assets/ui/i_sfx.webp",
 "assets/ui/i_share.webp",
 "assets/ui/i_vibe.webp",
 "assets/ui/logo_claw1.webp",
 "assets/ui/logo_claw2.webp",
 "assets/ui/logo_claw3.webp",
 "assets/ui/logo_plate.webp",
 "assets/ui/logo_word.webp",
 "assets/ui/panel_dialog.webp",
 "assets/ui/panel_full.webp",
 "assets/ui/panel_screen.webp",
 "assets/ui/shield_hp.webp",
 "assets/ui/slot_active.webp",
 "assets/ui/slot_cool.webp",
 "assets/ui/slot_empty.webp",
 "assets/ui/slot_ready.webp",
 "icons/apple-touch-icon.png",
 "icons/favicon-32.png",
 "icons/favicon.ico",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "icons/social-preview.jpg",
 "vendor/pixi.min.js"
];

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
