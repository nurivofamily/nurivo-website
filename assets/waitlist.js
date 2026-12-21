(function () {
  var form = document.getElementById('waitlist');
  if (!form) return;
  var msg = document.getElementById('wl-msg');
  var button = document.getElementById('wl-submit');
  var placesEls = document.querySelectorAll('[data-places]');
  var cfg = window.NURIVO_CONFIG;
  var client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  function show(text, ok) {
    msg.textContent = text;
    msg.className = ok ? 'ok' : 'err';
  }

  // "X of 25 founding places left" (a number only – nobody's details).
  async function showPlaces() {
    if (!placesEls.length) return;
    var r = await client.rpc('founding_places_left');
    if (r.error || typeof r.data !== 'number') return;
    placesEls.forEach(function (el) {
      el.textContent = '';
      if (r.data > 0) {
        var live = document.createElement('span');
        live.className = 'live';
        live.textContent = 'Live';
        var c = document.createElement('span');
        c.className = 'count';
        c.textContent = String(r.data);
        el.appendChild(live);
        el.appendChild(c);
        el.appendChild(document.createTextNode(' of 25 founding places left'));
      } else {
        el.textContent = 'All 25 founding places are taken – join the list to be offered one if a place comes free.';
      }
      el.hidden = false;
    });
  }
  showPlaces();

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var name = document.getElementById('wl-name').value.trim();
    var email = document.getElementById('wl-email').value.trim();
    var consent = document.getElementById('wl-consent').checked;
    var phoneEl = form.querySelector('input[name="wl-phone"]:checked');
    var phone = phoneEl ? phoneEl.value : '';
    if (!name) return show('Please enter your first name.', false);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return show('Please enter a valid email address.', false);
    if (!phone) return show('Please choose iPhone or Android.', false);
    if (!consent) return show('Please tick the box so we can email you.', false);

    button.disabled = true;
    button.textContent = 'Joining…';
    var result = await client.rpc('join_founding_families', { p_first_name: name, p_email: email, p_consent: true, p_phone_type: phone });
    button.disabled = false;
    button.textContent = 'Join the founding families';
    if (result.error) return show(result.error.message || 'Something went wrong. Please try again.', false);
    form.reset();
    show('Thank you, ' + name + '! You’re on the list. Look out for an email from hello@nurivofamily.com within 10 minutes with your place number (check your junk folder too).', true);
    setTimeout(showPlaces, 1500);
  });
})();
