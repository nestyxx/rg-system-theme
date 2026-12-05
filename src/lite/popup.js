// Panneau de l'extension. Les réglages vivent dans chrome.storage.local (aucun onglet RG nécessaire pour les changer) ;
// content.js les relit à chaque changement. Le panneau affiche aussi le dernier relevé des tickets (diagnostic) et l'autorisation d'Edge.
const $ = (id) => document.getElementById(id);
const DEFAULTS = { autoReload: true, notify: true, nNew: true, nRaise: true, nClose: true };

function ago(t) {
  const s = Math.max(0, Math.round((Date.now() - t) / 1000));
  return s < 90 ? 'il y a ' + s + ' s' : s < 5400 ? 'il y a ' + Math.round(s / 60) + ' min' : 'il y a ' + Math.round(s / 3600) + ' h';
}

(async () => {
  $('ver').textContent = 'Version ' + chrome.runtime.getManifest().version;
  const s = Object.assign({}, DEFAULTS, await chrome.storage.local.get(Object.keys(DEFAULTS)));
  for (const k of Object.keys(DEFAULTS)) {
    $(k).checked = !!s[k];
    $(k).addEventListener('change', (e) => {
      chrome.storage.local.set({ [k]: e.target.checked });
      if (k === 'notify') $('kinds').hidden = !e.target.checked;
    });
  }
  $('kinds').hidden = !s.notify;

  const paintStatus = async () => {
    const { status } = await chrome.storage.local.get('status');
    if (!status) return;
    $('status').textContent = status.error
      ? 'Dernier relevé ' + ago(status.t) + ' : ' + status.error
      : 'Dernier relevé ' + ago(status.t) + ' : ' + status.count + ' ticket(s) actif(s)' + (status.more ? ' (liste tronquée)' : '') + '.';
    $('status').className = status.error ? 'hint bad' : 'hint';
  };
  paintStatus();
  chrome.storage.onChanged.addListener((c) => { if (c.status) paintStatus(); });

  chrome.runtime.sendMessage({ type: 'rgx-diag' }, (r) => {
    if (chrome.runtime.lastError || !r) return;
    $('perm').textContent = r.level === 'granted' ? 'Autorisation Edge : accordée.' : 'Autorisation Edge : REFUSÉE (edge://settings/content/notifications ou paramètres Windows).';
    $('perm').className = r.level === 'granted' ? 'hint' : 'hint bad';
  });

  $('test').addEventListener('click', () => {
    const out = $('testResult');
    out.hidden = false; out.className = 'hint'; out.textContent = 'Envoi…';
    chrome.runtime.sendMessage({ type: 'rgx-notify', items: [{ title: 'Notification de test', message: 'Les notifications de tickets fonctionnent : vous serez prévenu des créations, relances et clôtures.', hash: '' }] }, (r) => {
      if (chrome.runtime.lastError || !r) { out.className = 'hint bad'; out.textContent = 'Échec : ' + (chrome.runtime.lastError ? chrome.runtime.lastError.message : 'pas de réponse'); return; }
      out.className = r.ok ? 'hint' : 'hint bad';
      out.textContent = r.ok ? 'Envoyée à Windows. Si rien n\'apparaît : Windows › Système › Notifications › Microsoft Edge, et « Ne pas déranger » désactivé.' : 'Échec : ' + r.error;
    });
  });
})();
