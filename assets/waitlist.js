(function () {
  var form = document.getElementById('waitlist');
  if (!form) return;
  var msg = document.getElementById('wl-msg');
  var button = document.getElementById('wl-submit');
  var cfg = window.NURIVO_CONFIG;
  var client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  function show(text, ok) {
    msg.textContent = text;
    msg.className = ok ? 'ok' : 'err';
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var name = document.getElementById('wl-name').value.trim();
    var email = document.getElementById('wl-email').value.trim();
    var consent = document.getElementById('wl-consent').checked;
    if (!name) return show('Please enter your first name.', false);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return show('Please enter a valid email address.', false);
    if (!consent) return show('Please tick the box so we can email you.', false);

    button.disabled = true;
    button.textContent = 'Joining…';
    var result = await client.rpc('join_founding_families', { p_first_name: name, p_email: email, p_consent: true });
    button.disabled = false;
    button.textContent = 'Join the founding families';
    if (result.error) return show(result.error.message || 'Something went wrong. Please try again.', false);
    form.reset();
    show('Thank you, ' + name + '! You’re on the list – we’ll be in touch before launch.', true);
  });
})();
