// Service worker de la variante « Actualisation et notifications » : affiche les notifications Edge / Windows demandées par
// content.js (création, relance, clôture de ticket) ou par le panneau (test), et ouvre le bon écran de RG System au clic.
// Aucun appel réseau, rien n'est lu : il ne reçoit des messages que de cette extension (identifiant vérifié).
const BASE = 'https://dashboard.rg-supervision.com/dashboard';
const HASH_OK = /^#\/node\/[A-Za-z0-9-]+\/page\/[a-z]+(\/[a-z]+)*$/;   // seule forme de lien acceptée (ex. #/node/240097/page/ticket)

// Affiche les notifications ; renvoie une promesse { ok, error } (la création peut échouer : autorisation retirée, etc.).
function show(items) {
  const jobs = [];
  for (const it of items.slice(0, 5)) {
    if (!it || typeof it.title !== 'string') continue;
    const hash = HASH_OK.test(it.hash || '') ? it.hash : '';
    const id = 'rgx|' + encodeURIComponent(hash) + '|' + Date.now() + Math.random().toString(36).slice(2, 6);   // le lien voyage dans l'identifiant : rien à mémoriser si le worker s'endort
    jobs.push(new Promise((resolve) => {
      chrome.notifications.create(id, {
        type: 'basic',
        iconUrl: 'icons/icon-128.png',
        title: it.title.slice(0, 80),
        message: String(it.message || '').slice(0, 220),
        priority: 2,
        requireInteraction: !!it.sticky,
      }, () => resolve(chrome.runtime.lastError ? { ok: false, error: chrome.runtime.lastError.message } : { ok: true }));
    }));
  }
  return Promise.all(jobs).then((r) => r.find((x) => !x.ok) || { ok: true });
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (!sender || sender.id !== chrome.runtime.id || !msg) return;
  if (msg.type === 'rgx-notify' && Array.isArray(msg.items)) { show(msg.items).then(reply); return true; }
  if (msg.type === 'rgx-diag') { chrome.notifications.getPermissionLevel((level) => reply({ level })); return true; }
});

// À l'installation : une notification pour vérifier tout de suite que Windows les affiche.
chrome.runtime.onInstalled.addListener((d) => {
  if (d && d.reason === 'install') show([{ title: 'Notifications actives', message: 'Vous serez prévenu des créations, relances et clôtures de tickets (gardez un onglet RG System ouvert).', hash: '' }]);
});

chrome.notifications.onClicked.addListener(async (id) => {
  chrome.notifications.clear(id);
  const hash = decodeURIComponent(id.split('|')[1] || '');
  const tabs = await chrome.tabs.query({ url: 'https://dashboard.rg-supervision.com/*' });
  if (tabs.length) {
    const tab = tabs.find((t) => t.active) || tabs[0];
    await chrome.tabs.update(tab.id, { active: true });
    await chrome.windows.update(tab.windowId, { focused: true });
    if (HASH_OK.test(hash)) chrome.tabs.sendMessage(tab.id, { type: 'rgx-open', hash }).catch(() => {});
  } else {
    chrome.tabs.create({ url: BASE + (HASH_OK.test(hash) ? hash : '') });
  }
});
