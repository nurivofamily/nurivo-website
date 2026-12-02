(function () {
  var cfg = window.NURIVO_CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  function show(id) {
    ['checking', 'form', 'done', 'invalid'].forEach(function (s) {
      $(s).hidden = s !== id;
    });
  }

  // Links that expired or were already used arrive with an error in the URL.
  var hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  var query = new URLSearchParams(window.location.search);
  if (hash.get('error') || query.get('error')) {
    show('invalid');
    return;
  }

  var client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
    auth: { detectSessionInUrl: true, persistSession: false, flowType: 'implicit' },
  });

  var ready = false;
  client.auth.onAuthStateChange(function (event, session) {
    if (session && (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) {
      ready = true;
      show('form');
    }
  });

  setTimeout(function () {
    if (!ready) show('invalid');
  }, 4000);

  $('reset-form').addEventListener('submit', async function (e) {
    e.preventDefault();
    var pw = $('password').value;
    var confirm = $('confirm').value;
    var msg = $('message');
    msg.textContent = '';

    if (pw.length < 10) { msg.textContent = 'Please use at least 10 characters. A short phrase of three or four words works well.'; return; }
    if (pw !== confirm) { msg.textContent = 'The two passwords do not match.'; return; }

    var button = $('save');
    button.disabled = true;
    button.textContent = 'Saving…';

    var result = await client.auth.updateUser({ password: pw });

    if (result.error) {
      button.disabled = false;
      button.textContent = 'Save new password';
      var code = result.error.code || '';
      if (code === 'same_password') {
        msg.textContent = 'That is the same as your current password. Please choose a different one, or go back to the app and sign in with it.';
      } else if (code === 'weak_password') {
        msg.textContent = 'That password is too easy to guess. Please choose a stronger one (mix letters, numbers and symbols).';
      } else if (code === 'session_expired' || code === 'session_not_found' || result.error.status === 401 || result.error.status === 403) {
        msg.textContent = 'This link has expired. Please ask for a new one from the app.';
      } else {
        msg.textContent = 'Your password could not be changed (' + (result.error.message || 'unknown reason') + '). Please try again or ask for a new link from the app.';
      }
      return;
    }

    await client.auth.signOut();
    show('done');
  });
})();
