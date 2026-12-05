// RG System – Actualisation et notifications (variante sans habillage).
// Ne change RIEN à l'apparence de RG System. Deux fonctions seulement :
//  1. « Actualisation auto » de la liste des tickets : tant que le bouton d'origine est activé, la liste est rafraîchie à la
//     fréquence du widget (30 ou 60 s) quand vous êtes inactif, sans recharger la plateforme ; un compte à rebours s'affiche près du bouton ;
//  2. notifications Windows (via Edge) à la création, à la relance et à la clôture d'un ticket.
// Réglages et état dans chrome.storage.local (panneau de l'extension). Aucun envoi de données hors de RG System.
(function () {
  'use strict';
  try { main(); } catch (e) { console.error('[RG actualisation] erreur au démarrage :', e); }

  function main() {
    if (typeof chrome === 'undefined' || !chrome.runtime || !chrome.runtime.id || !chrome.storage || !chrome.storage.local) return;
    const store = chrome.storage.local;
    const cfg = { autoReload: true, notify: true, nNew: true, nRaise: true, nClose: true };
    const safe = (fn) => { try { return fn(); } catch (e) { return undefined; } };   // extension rechargée pendant que la page vit : les appels chrome.* lèvent une erreur, on les ignore
    safe(() => store.get(Object.keys(cfg), (r) => { Object.assign(cfg, r || {}); }));
    safe(() => chrome.storage.onChanged.addListener((c, area) => {
      if (area !== 'local') return;
      for (const k of Object.keys(cfg)) if (c[k]) cfg[k] = c[k].newValue !== false;
    }));
    console.info('[RG actualisation] extension démarrée sur', location.href);

    // ------------------------------------------------------------------------------------------------
    // 1. Actualisation auto de la liste des tickets.
    // Le widget d'origine ne rafraîchit pas la liste (il faut un vrai F5). Un clic sur l'entrée « Tickets » du menu refait le rendu
    // de la page des tickets (liste, filtres, widget) SANS recharger la plateforme (arborescence, menu, onglets restent en place).
    // ------------------------------------------------------------------------------------------------
    const AR = { sel: 'button.refresh-widget', key: 'rgx.autoTickets', idleMs: 8000 };
    const ss = {
      get: () => { try { return sessionStorage.getItem(AR.key) === '1'; } catch (e) { return false; } },
      set: (v) => { try { sessionStorage.setItem(AR.key, v ? '1' : '0'); } catch (e) { /* stockage indisponible */ } },
    };
    const onTicketRoute = () => /\/page\/ticket(\/|$|\?)/.test(location.hash);
    let lastInput = Date.now();
    let lastRun = Date.now();
    ['mousemove', 'keydown', 'mousedown', 'wheel', 'touchstart'].forEach((t) => document.addEventListener(t, () => { lastInput = Date.now(); }, { passive: true, capture: true }));
    document.addEventListener('click', (e) => {
      const b = e.target && e.target.closest ? e.target.closest(AR.sel) : null;
      if (b && e.isTrusted) { ss.set(!ss.get()); lastRun = Date.now(); }   // le clic de l'utilisateur bascule l'état voulu (et relance le décompte)
    }, true);
    // Entrée « Tickets » du menu : menu React actuel (lien #/node/…/page/ticket), ancien menu (#menu-tickets) en repli.
    const ticketsLink = () => document.querySelector('#menu-details a[href$="/page/ticket"]') || document.querySelector('#menu-tickets > a');
    const freqOf = (btn) => Math.max(15, parseInt(btn.getAttribute('data-frequency'), 10) || 60) * 1000;

    function arTick() {
      if (!cfg.autoReload || !onTicketRoute()) return;
      const btn = document.querySelector(AR.sel);
      if (!btn || !ss.get()) return;
      if (!btn.classList.contains('active')) {   // nouvelle page (ou rendu refait) : réactive le bouton par le gestionnaire d'origine
        btn.click();
        return;
      }
      if (Date.now() - lastRun < freqOf(btn) || document.hidden) return;
      if (Date.now() - lastInput < AR.idleMs) return;   // vous êtes en train d'agir : on repousse
      const a = document.activeElement;
      if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
      if (document.querySelector('.modal.in, .modal.show, .bootstrap-datetimepicker-widget, tr.ticket-detail-open-top')) return;   // détail ou fenêtre ouverts : on ne les écrase pas
      const link = ticketsLink();
      if (!link) return;
      lastRun = Date.now();
      console.info('[RG actualisation] actualisation de la liste des tickets');
      link.click();
    }
    setInterval(arTick, 4000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) arTick(); });

    // Le cadran : « 42 s » avant la prochaine actualisation, « … » si elle attend que vous ayez fini d'agir.
    function arPaint() {
      const btn = document.querySelector(AR.sel);
      if (!btn) return;
      const on = cfg.autoReload && onTicketRoute() && ss.get() && btn.classList.contains('active');
      if (!on) { if (btn.hasAttribute('data-rgx-ar')) btn.removeAttribute('data-rgx-ar'); return; }
      const left = Math.ceil((lastRun + freqOf(btn) - Date.now()) / 1000);
      btn.setAttribute('data-rgx-ar', left > 0 ? left + ' s' : '…');
    }
    setInterval(arPaint, 1000);

    // ------------------------------------------------------------------------------------------------
    // 2. Notifications : création, relance et clôture de tickets.
    // Toutes les 60 s, on demande à RG la liste des tickets actifs du nœud racine, avec la MÊME requête que celle que RG envoie pour
    // l'afficher (GET /action/page/ticket/filter?node=…&page=N, même origine, cookies de la session), depuis n'importe quelle page de RG.
    // La liste est lue dans un document inerte (DOMParser : aucun script exécuté), comparée à l'état mémorisé, puis les différences
    // sont envoyées à background.js qui affiche la notification.
    //   création = numéro inconnu ; relance = compteur « Relances » en hausse ; clôture = ticket absent de la liste active.
    // Rien n'est notifié au premier relevé ni après plus de 6 h d'absence. Un seul onglet interroge RG à la fois (navigator.locks).
    // ------------------------------------------------------------------------------------------------
    const NT = { every: 60000, maxAge: 6 * 3600 * 1000, maxPages: 10 };
    const stGet = (keys) => new Promise((res) => { try { store.get(keys, (r) => res(r || {})); } catch (e) { res({}); } });
    const stSet = (obj) => new Promise((res) => { try { store.set(obj, () => res()); } catch (e) { res(); } });
    // Nœud racine : première ligne de l'arborescence React (data-node-id), ancien arbre (li[id]) en repli, puis dernier identifiant connu
    // (l'arborescence est virtualisée : la racine n'est pas toujours dans le DOM). Mémorisé pour les pages sans arborescence chargée.
    let rootId = '';
    safe(() => store.get(['root'], (r) => { if (r && /^\d+$/.test(r.root || '')) rootId = rootId || r.root; }));
    const ntRootNode = () => {
      const el = document.querySelector('#tree [data-testid="tree-node"][data-node-id]') || document.querySelector('#tree-widget li[id], #tree li[id]');
      const id = el ? (el.getAttribute('data-node-id') || el.id) : '';
      if (/^\d+$/.test(id) && (!el.closest || !el.closest('[role="treeitem"]') || el.closest('[role="treeitem"]').getAttribute('aria-level') === '1')) {
        if (id !== rootId) { rootId = id; safe(() => store.set({ root: id })); }
      }
      return rootId;
    };
    const ntDate = (s) => { const m = /(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})/.exec(s || ''); return m ? new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5]).getTime() : 0; };
    function ntParse(html) {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      if (!doc.getElementById('pagination')) return null;   // pas une page de la liste des tickets (session expirée, erreur…) : on ne touche à rien
      const table = doc.querySelector('table.ticket-table');
      const items = {};
      let last = '';
      if (table) {
        const heads = [...table.querySelectorAll('tr:first-child > th')].map((th) => th.textContent.replace(/\s+/g, ' ').trim().toLowerCase());
        const col = (name) => heads.findIndex((h) => h.startsWith(name));
        const ix = { num: col('numéro'), node: col('nœud'), agent: col('agent'), date: col('date'), title: col('titre'), raise: col('relance') };
        table.querySelectorAll('tr.ticket[data-ticket]').forEach((tr) => {
          const td = tr.children, txt = (i) => (i >= 0 && td[i] ? td[i].textContent.replace(/\s+/g, ' ').trim() : '');
          const nodeA = ix.node >= 0 && td[ix.node] ? td[ix.node].querySelector('a[href^="#/node/"]') : null;
          const crit = /criticality-color-critical/.test(tr.innerHTML) ? 3 : /criticality-color-medium/.test(tr.innerHTML) ? 2 : 1;
          last = tr.getAttribute('data-ticket');
          items[last] = { n: txt(ix.num), t: txt(ix.title), nd: txt(ix.node), h: nodeA ? nodeA.getAttribute('href') : '', a: txt(ix.agent), c: crit, r: parseInt(txt(ix.raise), 10) || 0, d: ntDate(txt(ix.date)) };
        });
      }
      const next = doc.querySelector('#pagination a[data-pagination="next"]');   // dans RG, « li.active » = bouton désactivé
      const more = !!next && !next.parentElement.classList.contains('active') && !next.parentElement.classList.contains('disabled') && !!last;
      return { items, last, more };
    }
    async function ntFetchAll(node) {
      const items = {};
      let last = '';
      for (let page = 1; page <= NT.maxPages; page++) {
        const url = '/action/page/ticket/filter?node=' + node + '&criticality=all&state=active&eventTypes=all&agentTypes=all&page=' + page + (last ? '&lastTicket=' + encodeURIComponent(last) : '') + '&_=' + Date.now();
        const r = await fetch(url, { credentials: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest' } });
        if (!r.ok) return { error: 'RG a répondu ' + r.status };
        const p = ntParse(await r.text());
        if (!p) return { error: "RG n'a pas renvoyé la liste (session expirée ?)" };
        Object.assign(items, p.items);
        last = p.last;
        if (!p.more) return { items, truncated: false };
      }
      return { items, truncated: true };   // plus de NT.maxPages pages : la liste est incomplète, on ne conclut pas à des clôtures
    }
    const ntLabel = (it) => (it.nd && it.a ? it.nd + ' · ' + it.a : it.nd || it.a);
    const ntLink = (it, fallback) => { const m = /^#\/node\/([A-Za-z0-9-]+)/.exec(it.h || ''); return m ? '#/node/' + m[1] + '/page/ticket' : fallback; };
    const CRIT = { 3: 'critique', 2: 'moyenne', 1: 'faible' };
    function ntDiff(prev, cur, truncated) {
      const out = { created: [], raised: [], closed: [] };
      const newest = Math.max(0, ...Object.values(prev).map((x) => x.d));
      for (const [id, it] of Object.entries(cur)) {
        const old = prev[id];
        if (!old) { if (!truncated || it.d >= newest) out.created.push(it); }   // liste tronquée : un ticket plus ancien qui « entre » dans la page n'est pas un nouveau ticket
        else if (it.r > old.r) out.raised.push(it);
      }
      if (!truncated) for (const [id, it] of Object.entries(prev)) if (!cur[id]) out.closed.push(it);
      return out;
    }
    function ntMessages(diff, rootHash) {
      const msgs = [];
      const group = (list, on, kind, one, many) => {
        if (!list.length || !on) return;
        if (list.length > 3) {
          msgs.push({ title: list.length + ' ' + many, message: list.slice(0, 3).map((i) => i.t || i.n).join(' · ') + ' …', hash: rootHash });
          return;
        }
        for (const it of list) msgs.push({ title: one + ' — ' + (ntLabel(it) || it.n), message: (it.t || it.n) + (kind === 'new' ? ' · criticité ' + CRIT[it.c] : kind === 'raise' ? ' · relance n° ' + it.r : ''), hash: ntLink(it, rootHash) });
      };
      group(diff.created, cfg.nNew, 'new', 'Nouveau ticket', 'nouveaux tickets');
      group(diff.raised, cfg.nRaise, 'raise', 'Relance', 'tickets relancés');
      group(diff.closed, cfg.nClose, 'close', 'Ticket clôturé', 'tickets clôturés');
      return msgs;
    }
    function ntSend(msgs) {
      if (!msgs.length) return;
      safe(() => { const p = chrome.runtime.sendMessage({ type: 'rgx-notify', items: msgs }); if (p && p.catch) p.catch(() => {}); });
    }
    async function ntRun() {
      const node = ntRootNode();
      const mem = await stGet(['last', 'snap']);
      if (!node || Date.now() - (mem.last || 0) < NT.every - 2000) return;
      await stSet({ last: Date.now() });
      let cur;
      try { cur = await ntFetchAll(node); } catch (e) { cur = { error: 'requête impossible (' + (e && e.message ? e.message : 'réseau') + ')' }; }
      if (cur.error) { await stSet({ status: { t: Date.now(), error: cur.error } }); return; }
      const prev = mem.snap || null;
      await stSet({ snap: { t: Date.now(), node, items: cur.items }, status: { t: Date.now(), count: Object.keys(cur.items).length, more: cur.truncated } });
      if (!prev || prev.node !== node || Date.now() - prev.t > NT.maxAge) return;   // premier relevé (ou trop ancien) : état de départ, aucune notification
      if (cfg.notify) ntSend(ntMessages(ntDiff(prev.items, cur.items, cur.truncated), '#/node/' + node + '/page/ticket'));
    }
    function ntTick() {
      if (!cfg.notify) return;
      if (navigator.locks && navigator.locks.request) navigator.locks.request('rgx-ticket-watch', { ifAvailable: true }, (lock) => (lock ? ntRun() : null));
      else ntRun();
    }
    setInterval(ntTick, 15000);
    setTimeout(ntTick, 8000);
    safe(() => chrome.runtime.onMessage.addListener((m) => {   // clic sur une notification : on ouvre l'écran du ticket
      if (m && m.type === 'rgx-open' && /^#\/node\/[A-Za-z0-9-]+\/page\/[a-z]+(\/[a-z]+)*$/.test(m.hash || '')) location.hash = m.hash;
    }));
  }
})();
