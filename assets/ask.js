// "Ask me anything about NURIVO" – free instant answers (16 Dec 2026).
// Everything runs in the visitor's browser: questions are matched to ready-written
// answers below and are never sent anywhere or saved. No AI, no cost.
// Keep the answers up to date when features, prices or dates change.
(function () {
  var panel = document.getElementById('ask-panel');
  var openers = document.querySelectorAll('[data-ask-open]');
  if (!panel || !openers.length) return;
  var log = document.getElementById('ask-log');
  var form = document.getElementById('ask-form');
  var input = document.getElementById('ask-input');
  var closeBtn = document.getElementById('ask-close');
  var fab = document.getElementById('ask-fab');

  var EMAIL = 'hello@nurivofamily.com';
  // k = words that point to this answer (word starts are enough: "grand" matches grandma, grandparents).
  var A = [
    { k: 'what nurivo about app explain does do purpose idea', a: 'NURIVO is a UK app that helps all the adults in a child’s life – parents, step-parents, grandparents and carers – work together calmly, whether the child lives in one home or two. Important information about each child is kept in one secure place, and messages stay clear and calm, so children never have to carry messages between homes.' },
    { k: 'who for users join joining separated divorced blended step family families suitable right me single parent parents coparent coparenting co-parenting', a: 'NURIVO is for any family where more than one adult helps raise a child – separated or blended families, children living across two homes, children with different parents, and families where grandparents and carers play a big part.' },
    { k: 'cost price much pay paying subscription fee monthly month year yearly annual expensive £ pounds', a: 'One subscription covers the whole family: £9.99 a month or £89.99 a year (the yearly plan saves about 25%). There’s a 14-day free trial, and everyone you invite joins free. The first 25 founding families get half price for their first year.' },
    { k: 'free trial try before', a: 'Yes – there’s a 14-day free trial. Nothing is paid until the trial ends, and you get a reminder 2 days before. Everyone you invite always joins free.' },
    { k: 'invite invited join free grand nan nanny grandad grandma granny grandparents aunt uncle carer childminder other parent ex partner dad mum mother father step', a: 'Anyone you invite joins free – the other parent, step-parents, grandparents, aunts and uncles, or a childminder. You choose which children each person is linked to and what they can see.' },
    { k: 'founding founder families 25 half offer discount place places list waiting waitlist', a: 'The first 25 families on the waiting list get half price for their first year – £4.99 a month for 12 months, or £44.99 for the year. Places go in the order people join. When NURIVO opens, each founding family gets a personal link by email and their place is held for 72 hours; if it isn’t used, it passes to the next family on the list – so it’s still worth joining even after the 25 are taken.' },
    { k: 'when launch available release date out ready open start 2027 download get', a: 'NURIVO is being tested now. We’re aiming to open to founding families on iPhone in early 2027, with Android following soon after. Everyone on the waiting list hears first. You can join the list on this page.' },
    { k: 'android samsung google pixel phone', a: 'Yes – NURIVO is coming to Android too, following soon after the iPhone launch in early 2027. Join the waiting list, choose Android, and we’ll let you know as soon as it’s ready.' },
    { k: 'iphone ipad apple ios', a: 'NURIVO is coming to iPhone first, aiming for early 2027, with Android soon after. On iPhone, subscriptions go through Apple, so you can manage or cancel them in your Apple ID settings.' },
    { k: 'cancel cancelling unsubscribe refund subscription', a: 'Subscriptions go through Apple, so you can cancel any time in your Apple ID settings, at least 24 hours before the next payment. You can also delete your NURIVO account in the app (More → Delete my account).' },
    { k: 'see sees who what control permission permissions access hide private share sharing visible ex', a: 'You stay in control. The person who sets up the family decides who joins, which children each person is linked to and what they can see – health, school, calendar, messages, milestones and more. A child’s parents always see the core information about their own child. Access can be paused or ended at any time.' },
    { k: 'privacy private data safe secure security stored where sold sell advert adverts ads tracking gdpr', a: 'Your family’s information is stored securely in the EU and is never sold or used for adverts – there’s no tracking. Only people you approve can join your family space, and notifications never show a child’s name on the lock screen. Full details: nurivofamily.com/privacy.' },
    { k: 'delete deleting remove account close data erase', a: 'You can delete your account at any time in the app (More → Delete my account). For any other data request, email privacy@nurivofamily.com.' },
    { k: 'message messages messaging chat talk text communicate communication argue arguing argument conflict calm tone', a: 'Messages are about a specific child and only go to the right people. You can send text, voice notes, photos and PDFs. Messages can’t be edited or deleted, so arrangements stay clear, and a gentle calm-tone check can suggest softer wording if a message sounds heated – it suggests, it never blocks.' },
    { k: 'edit edited delete deleted message proof record evidence court', a: 'Messages can’t be edited or deleted, so everyone has the same clear record of what was agreed. You can download a family record PDF (messages, requests, payments, check-ins) for up to 12 months. NURIVO doesn’t give legal advice – for court matters please speak to a solicitor or mediator.' },
    { k: 'calendar schedule rota custody arrangement arrangements care plan who has looking after', a: 'The “Who’s looking after” care plan shows who has the children when – including repeating plans like every other weekend – and appears on everyone’s home screen. There’s a shared family calendar for handovers, appointments and school dates, which you can also copy into your phone’s calendar.' },
    { k: 'swap swapping change request requests plans holiday holidays agree decline weekend weekends', a: 'You can send a request to swap a weekend or change plans, and the other person taps Agree or Decline – so there’s a clear answer, in writing, with no back-and-forth.' },
    { k: 'money cost costs pay payment payments contribution contributions maintenance split share bills shoes trip', a: 'You can ask for a contribution towards costs like shoes, trips or clubs, mark it paid and confirm it was received, with a running summary. NURIVO never moves money itself – payments happen however you normally pay.' },
    { k: 'handover drop off dropoff pick collect collected collection bag things teddy left behind forgot', a: 'Tap “I’ve collected” or “I’ve dropped off” so the other home knows. The Handover pack lists your child’s things (teddy, medicines, school shoes) with photos if you like – tick what went at drop-off, get a reminder before handover, and flag anything left behind.' },
    { k: 'health medical medicine medicines allergy allergies doctor appointment appointments inhaler asthma condition info information', a: 'Each child has a health section for medicines, allergies, appointments, injuries and notes, so whoever is looking after them knows what matters. The Emergency card shows allergies, medicines and emergency contacts clearly with call buttons.' },
    { k: 'emergency urgent 999 danger accident hospital', a: 'In an emergency always call 999 – NURIVO is not an emergency service. In the app, the Emergency card shows a child’s allergies, medicines and contacts, and anyone looking after the child can send an urgent alert to the parents, which comes through even during quiet hours.' },
    { k: 'school planner nonuniform non uniform nativity trip trips inset term classdojo arbor teacher homework', a: 'The school planner keeps school events, theme days (like non-uniform day), trips, deadlines and costs in one place both homes can see. There are quick links to ClassDojo and Arbor (no data is shared with them).' },
    { k: 'gift gifts present presents birthday christmas communion christening eid diwali hanukkah occasion occasions list wishlist', a: 'Gift lists cover birthdays, Christmas, Holy Communion, Eid, Diwali and other special days. Add gift ideas with shop links, tap “I’ll get this” so nothing is bought twice, agree a main present between parents, keep a sizes card for relatives, and a thank-you list after the day. NURIVO earns nothing from shop links.' },
    { k: 'routine routines bedtime bedtimes houses homes bed screen time food rules consistent consistency', a: 'Shared routines let both homes agree things like bedtimes, screen time and food, so everyone looking after the child can read them.' },
    { k: 'notification notifications quiet hours night disturb buzz', a: 'You can set quiet hours so messages and requests don’t buzz you at certain times – urgent alerts still come through. Notifications never show a child’s name on your lock screen.' },
    { k: 'milestone milestones memories memory photo photos achievement achievements first', a: 'You can save milestones, achievements and memories for each child, so every home can celebrate them together.' },
    { k: 'more than one multiple two families new partner several children different', a: 'Yes – if you belong to more than one family (for example a child with an ex-partner and another with a new partner), you can switch between families in the app, and each person only sees the family they belong to.' },
    { k: 'face id lock password secure locked', a: 'You can turn on App lock with Face ID, and downloading a family record needs Face ID and a separate record password.' },
    { k: 'abuse unsafe safeguarding concern report harassment controlling', a: 'If you’re worried about a child, call 999 in an emergency or the NSPCC helpline on 0808 800 5000. NURIVO has a Report to NURIVO option in the app, and you can email report@nurivofamily.com. The administrator can pause or end anyone’s access at any time.' },
    { k: 'legal advice solicitor lawyer court order mediation mediator dispute cafcass', a: 'NURIVO doesn’t give legal advice or decide disputes. It helps families keep clear, calm records. For legal questions, please speak to a solicitor, a family mediator or Citizens Advice.' },
    { k: 'company who behind made built founder owner uk british business ltd', a: 'NURIVO is run by Nurivo Family Resources Ltd, a UK company registered in England and Wales (company number 17621342). It’s registered with the Information Commissioner’s Office.' },
    { k: 'contact email help support speak human person team phone', a: 'You can email hello@nurivofamily.com for anything, support@nurivofamily.com for help with the app, or privacy@nurivofamily.com about your data.' },
    { k: 'test tester beta testing feedback', a: 'NURIVO is being tested now with a small group of families. If you’d like to be involved, join the waiting list on this page or email hello@nurivofamily.com.' },
    { k: 'ai artificial intelligence bot chatgpt robot real', a: 'I’m a simple helper with ready-written answers about NURIVO – I don’t use AI and I don’t save your questions. For anything I can’t answer, email hello@nurivofamily.com.' },
    { k: 'hi hello hey morning evening thanks thank cheers', a: 'Hello! 👋 Ask me anything about NURIVO – prices, features, privacy or when it launches.' },
  ];

  var STOP = 'a an the is are am i me my we our you your it its to of in on for and or can do does how what when where why will with be this that there have has if at as so just about nurivo app'.split(' ');
  function words(t) {
    return t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9£ ]+/g, ' ').split(/\s+/)
      .filter(function (w) { return w && STOP.indexOf(w) < 0; });
  }
  A.forEach(function (x) { x.w = x.k.split(' '); });

  function answer(q) {
    var qw = words(q);
    var best = null, bestScore = 0;
    A.forEach(function (x, i) {
      var score = 0;
      qw.forEach(function (w) {
        x.w.forEach(function (k) {
          if (w === k) score += 3;
          else if (w.length >= 4 && k.length >= 4 && (w.indexOf(k) === 0 || k.indexOf(w) === 0)) score += 2;
        });
      });
      if (score > bestScore) { bestScore = score; best = x; } // earlier answers win ties
    });
    if (best && bestScore >= 2) return best.a;
    return 'Sorry, I don’t have an answer for that one yet. Please email ' + EMAIL + ' and the team will get back to you.';
  }

  function add(role, text) {
    var b = document.createElement('div');
    b.className = 'ask-msg ' + role;
    b.textContent = text;
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
  }
  function open() {
    panel.hidden = false;
    fab.hidden = true;
    if (!log.children.length) add('bot', 'Hi! 👋 Ask me anything about NURIVO – what it does, prices, privacy or when it launches.');
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { panel.hidden = true; fab.hidden = false; fab.focus(); }
  openers.forEach(function (el) { el.addEventListener('click', function (e) { e.preventDefault(); open(); }); });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) close(); });
  document.querySelectorAll('[data-ask-q]').forEach(function (chip) {
    chip.addEventListener('click', function () { input.value = chip.getAttribute('data-ask-q'); form.requestSubmit(); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim().slice(0, 300);
    if (!q) return;
    input.value = '';
    add('me', q);
    setTimeout(function () { add('bot', answer(q)); }, 250);
  });
  if (location.hash === '#ask') open();
  window.addEventListener('hashchange', function () { if (location.hash === '#ask') open(); });
  window.__nurivoAnswer = answer; // used by our own tests only
})();
