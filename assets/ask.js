// "Ask me anything about NURIVO" – website assistant (16 Dec 2026).
// Sends the visitor's question to NURIVO's ask-nurivo function. Nothing is saved
// in the browser and the conversation disappears when the page is closed.
(function () {
  var cfg = window.NURIVO_CONFIG;
  var openers = document.querySelectorAll('[data-ask-open]');
  var panel = document.getElementById('ask-panel');
  if (!cfg || !panel || !openers.length) return;
  var log = document.getElementById('ask-log');
  var form = document.getElementById('ask-form');
  var input = document.getElementById('ask-input');
  var send = document.getElementById('ask-send');
  var closeBtn = document.getElementById('ask-close');
  var fab = document.getElementById('ask-fab');
  var history = [];
  var busy = false;

  function add(role, text) {
    var b = document.createElement('div');
    b.className = 'ask-msg ' + role;
    b.textContent = text; // plain text only – never HTML
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
    return b;
  }

  function open() {
    panel.hidden = false;
    fab.hidden = true;
    if (!log.children.length) {
      add('bot', 'Hi! 👋 Ask me anything about NURIVO – what it does, prices, privacy or when it launches.');
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() {
    panel.hidden = true;
    fab.hidden = false;
    fab.focus();
  }
  openers.forEach(function (el) { el.addEventListener('click', function (e) { e.preventDefault(); open(); }); });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) close(); });

  document.querySelectorAll('[data-ask-q]').forEach(function (chip) {
    chip.addEventListener('click', function () { input.value = chip.getAttribute('data-ask-q'); form.requestSubmit(); });
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q || busy) return;
    busy = true;
    send.disabled = true;
    input.value = '';
    add('me', q);
    var thinking = add('bot thinking', 'Thinking…');
    var answer;
    try {
      var res = await fetch(cfg.supabaseUrl + '/functions/v1/ask-nurivo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: cfg.supabasePublishableKey },
        body: JSON.stringify({ question: q, history: history.slice(-6) }),
      });
      var data = await res.json().catch(function () { return {}; });
      answer = data.answer || data.error || 'Sorry, something went wrong. Please email hello@nurivofamily.com.';
      if (data.answer) {
        history.push({ role: 'user', content: q }, { role: 'assistant', content: data.answer });
      }
    } catch (err) {
      answer = 'Sorry, I couldn’t connect. Please check your internet and try again.';
    }
    thinking.className = 'ask-msg bot';
    thinking.textContent = answer;
    log.scrollTop = log.scrollHeight;
    busy = false;
    send.disabled = false;
    input.focus();
  });
})();
