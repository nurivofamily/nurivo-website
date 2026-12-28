// "Ask me anything about NURIVO" – free instant answers (16 Dec 2026, expanded 28 Dec 2026).
// Everything runs in the visitor's browser: questions are matched to ready-written
// answers below and are never sent anywhere or saved. No AI, no cost.
// Keep the answers up to date when features, prices or dates change.
// Each answer: id (for our tests), k = words that point to it (word starts are enough:
// "grand" matches grandma, grandparents), p = phrases that point to it strongly.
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
  var A = [
    // ---- The big questions: why, worth it, doubts ----
    { id: 'why', k: 'why should choose reason reasons benefit benefits point helps helpful useful advantage advantages sell problem problems solve easier', p: ['why should', 'why use', 'why would', 'why do i need', 'what are the benefits', 'how will it help', 'how does it help', 'whats the point', 'what is the point', 'sell it to me', 'tell me more', 'good reason', 'one reason', 'whats good', 'any good', 'how can it help', 'help my children', 'help my kids', 'help my family'],
      a: 'Because children do best when the adults around them are calm and on the same page. NURIVO puts everything about your child in one place every home can see – who’s looking after them and when, health and medicines, school dates, the handover bag, gift lists and calm, clear messages. No more lost texts, mixed-up weekends or “I didn’t know”. Less stress for you, and your child never has to carry messages between homes. Try it free for 14 days and see the difference.' },
    { id: 'notconvinced', k: 'convinced unsure sure doubt doubts sceptical skeptical hesitant hesitate maybe', p: ['not convinced', 'still not convinced', 'not sure', 'im not sure', 'i dont know', 'why bother', 'dont see the point', 'not for me'],
      a: 'That’s fair – try it before you decide. The 14-day free trial costs nothing, you get a reminder 2 days before it ends, and you can cancel in a couple of taps. You’ll soon see the difference – the first time a weekend swap is agreed in one tap, or the inhaler comes back in the handover bag.' },
    { id: 'worth', k: 'worth value money expensive cheap afford affordable justify', p: ['is it worth', 'worth it', 'worth the money', 'too expensive', 'value for money', 'cant afford'],
      a: 'One subscription covers the whole family – £9.99 a month or £89.99 a year, and everyone you invite joins free. That’s less than a takeaway coffee a week for the whole family, and the first 25 founding families pay half price for their first year. Try it free for 14 days first.' },
    { id: 'whatsapp', k: 'whatsapp text texts texting sms imessage messenger facebook email emails emailing notes group chat google already', p: ['why not just use whatsapp', 'why not whatsapp', 'why not text', 'why not email', 'we already use', 'group chat', 'just text', 'google calendar', 'paper diary', 'notebook'],
      a: 'WhatsApp, texts and email are great for chatting – but things get lost in long threads, messages can be deleted, and nobody can find the dentist date or who said yes to which weekend. NURIVO keeps each child’s information organised in one place: a care plan everyone sees, requests with a clear Agree or Decline, health info, school dates and a record that can’t be edited. It’s built for co-parenting, not chat.' },
    { id: 'different', k: 'different difference compare compared comparison alternative alternatives competitor competitors better unique special stand ourfamilywizard appclose 2houses coparently cozi', p: ['what makes it different', 'how is it different', 'other apps', 'other co-parenting apps', 'better than', 'compared to', 'just another', 'another app', 'what makes nurivo special'],
      a: 'NURIVO is built for the whole family, not just two parents – step-parents, grandparents and carers join free, and you choose exactly what each person sees. It’s calm by design (a gentle tone check, no editing or deleting messages), it’s UK-made with UK school life built in, and it covers the everyday things other apps miss: the handover bag, gift lists for birthdays and Christmas, the emergency card and a clear “who’s looking after” plan.' },
    { id: 'exwont', k: 'refuse refuses refusing wont wouldnt nightmare difficult awkward stubborn uncooperative reluctant convince persuade', p: ['will my ex use it', 'my ex wont', 'what if my ex', 'other parent wont', 'wont join', 'doesnt want to', 'refuses to', 'wont use it', 'not interested', 'get my ex'],
      a: 'You don’t need everyone on board to start. You can set up your children, care plan, health info and calendar on your own, and invite grandparents or carers straight away. When you invite the other parent it’s free for them, they only see what’s about their child, and it often makes life easier for them too – no more chasing texts. The calm, neutral design is there to make joining feel easy, not like a battle.' },
    { id: 'notwork', k: 'fail fails', p: ['what if it doesnt work', 'doesnt work for us', 'if we stop using', 'what happens if', 'dont like it', 'if i dont like'],
      a: 'Then you cancel – no hard feelings. The 14-day free trial means you can see if it suits your family before paying anything, and you can cancel any time after that. You can also download your family record before you go.' },
    // ---- What it is / who it's for ----
    { id: 'what', k: 'what nurivo about app explain does do purpose idea describe summary overview features feature', p: ['what is nurivo', 'what does it do', 'what is it', 'how does it work', 'how does this work', 'what can it do', 'what features', 'tell me about'],
      a: 'NURIVO is a UK app that helps all the adults in a child’s life – parents, step-parents, grandparents and carers – work together calmly, whether the child lives in one home or two. It brings together a shared care plan, family calendar, calm messages, requests and swaps, health and emergency info, school planner, handover pack, gift lists, routines and milestones – all in one secure place.' },
    { id: 'who', k: 'separated divorced divorce blended suitable single coparent coparenting split separation mums mum dads dad mothers fathers', p: ['who is it for', 'is it for me', 'is it right for', 'would it suit'],
      a: 'NURIVO is for any family where more than one adult helps raise a child – separated or blended families, children living across two homes, children with different parents, and families where grandparents and carers play a big part.' },
    { id: 'together', k: 'together married still same house home one living', p: ['not separated', 'still together', 'live together', 'same house', 'one home', 'married couple'],
      a: 'Absolutely – NURIVO works for families in one home too. It’s great for keeping grandparents, childminders and carers in the loop, sharing school dates and health info, and keeping everything about your children in one calm place.' },
    { id: 'kids', k: 'baby babies toddler toddlers teen teens teenager teenagers age ages old older young newborn', p: ['how old', 'what age', 'age range'],
      a: 'NURIVO works for children of any age – from babies (feeds, medicines, appointments) to teenagers (school, clubs, money and plans). You add each child and keep their information up to date as they grow.' },
    { id: 'childaccess', k: 'accounts', p: ['can my child use', 'year old use', 'can children use', 'do kids get', 'can my kids see', 'can my child see', 'child account'],
      a: 'NURIVO is for the adults in a child’s life – children don’t have their own accounts, so they never see adult conversations. The adults use it to make life calmer for them.' },
    { id: 'howmany', k: 'limit limits maximum max', p: ['how many children', 'how many people', 'how many kids', 'is there a limit', 'how many adults'],
      a: 'One subscription covers your whole family – add all your children and invite all the adults who help raise them. Everyone you invite joins free.' },
    // ---- Prices ----
    { id: 'price', k: 'cost costs price prices pricing much pay paying subscription fee fees monthly month year yearly annual £ pounds plan plans', p: ['how much', 'what does it cost', 'how much is it', 'family plan', 'monthly or yearly', 'monthly to yearly'],
      a: 'One subscription covers the whole family: £9.99 a month or £89.99 a year (the yearly plan saves about 25%). There’s a 14-day free trial, and everyone you invite joins free. The first 25 founding families get half price for their first year.' },
    { id: 'whopays', k: 'pays', p: ['who pays', 'do both parents pay', 'does everyone pay', 'do we both pay', 'does my ex pay', 'do grandparents pay', 'have to pay', 'pay for my', 'cost anything for', 'for the other parent', 'free for the', 'split the cost'],
      a: 'Only one person pays – usually whoever sets up the family. Everyone they invite (the other parent, grandparents, carers) joins free. If you like, you can share the cost between yourselves using the money requests in the app.' },
    { id: 'trial', k: 'free trial try before test', p: ['free trial', 'is it free', 'try it', 'try before', 'after the trial', 'trial ends'],
      a: 'Yes – there’s a 14-day free trial. Nothing is paid until the trial ends, and you get a reminder 2 days before. Everyone you invite always joins free.' },
    { id: 'founding', k: 'founding founder families 25 half discount discounts deal deals promo code voucher place places waitlist 72 hold', p: ['half price', 'founding families', 'waiting list', 'any discount', 'founding offer', 'special offer'],
      a: 'The first 25 families on the waiting list get half price for their first year – £4.99 a month for 12 months, or £44.99 for the year. Places go in the order people join. When NURIVO opens, each founding family gets a personal link by email and their place is held for 72 hours; if it isn’t used, it passes to the next family on the list – so it’s still worth joining even after the 25 are taken.' },
    { id: 'payhow', k: 'pay debit credit paypal payment method methods apple google play billing bill charged', p: ['how do i pay', 'how to pay', 'payment method', 'pay by card'],
      a: 'You pay through your phone’s app store – Apple on iPhone, Google Play on Android – using whatever payment method you already have set up there. NURIVO never sees your card details.' },
    { id: 'cancel', k: 'cancel cancelling cancellation unsubscribe refund refunds contract tie tied commitment', p: ['how do i cancel', 'can i cancel', 'tied in', 'is there a contract', 'change plan', 'change my plan', 'pause my subscription', 'pause the subscription'],
      a: 'There’s no contract – cancel any time. Subscriptions go through Apple or Google Play, so you cancel in your phone’s subscription settings, at least 24 hours before the next payment. Refunds are handled by Apple or Google under their rules. You can also delete your NURIVO account in the app (More → Delete my account).' },
    { id: 'ads', k: 'ads adverts advert advertising advertisements sponsored', p: ['are there ads', 'any adverts'],
      a: 'No – NURIVO has no adverts and never sells your information. It’s paid for by the family subscription, so you are the customer, not the product.' },
    // ---- Launch / devices ----
    { id: 'when', k: 'when launch launching available availability release released date out ready open opening 2027 soon today appstore store', p: ['when can i get', 'when is it out', 'when does it launch', 'when will it be available', 'can i download'],
      a: 'NURIVO opens to founding families in early 2027 on iPhone, with Android following soon after. Everyone on the waiting list hears first – you can join the list on this page.' },
    { id: 'android', k: 'android samsung google pixel motorola oneplus xiaomi huawei', p: ['on android', 'android phone'],
      a: 'Yes – NURIVO is coming to Android too, following soon after the iPhone launch in early 2027. Join the waiting list, choose Android, and we’ll let you know as soon as it’s ready.' },
    { id: 'iphone', k: 'iphone ipad apple ios', p: ['on iphone'],
      a: 'NURIVO is coming to iPhone in early 2027, with Android soon after. On iPhone, subscriptions go through Apple, so you can manage or cancel them in your Apple ID settings.' },
    { id: 'mixed', k: 'mixed iphone android', p: ['i have iphone and my ex has android', 'different phones', 'iphone and android', 'android and iphone', 'work together'],
      a: 'Yes – iPhone and Android users can share the same family in NURIVO. It doesn’t matter which phone each person has.' },
    { id: 'computer', k: 'computer laptop desktop pc mac website browser web online tablet', p: ['on my computer', 'on a laptop', 'web version', 'use it online'],
      a: 'NURIVO is a phone app for iPhone and Android, so it’s always in your pocket when you need it – at the school gate, at handover or at the doctor’s.' },
    { id: 'uk', k: 'based office located uk england scotland wales northern ireland abroad international outside country countries overseas usa america australia europe ireland', p: ['outside the uk', 'other countries', 'live abroad', 'different country'],
      a: 'NURIVO is built for UK families – UK school life, UK English and UK pounds – and launches in the UK first. If one parent lives abroad, they can still join your family in the app.' },
    { id: 'language', k: 'language languages english polish urdu spanish translate translation welsh', p: ['other languages', 'in polish', 'in welsh'],
      a: 'NURIVO is in English at launch. Tell us which language you’d like at hello@nurivofamily.com – it helps us plan.' },
    { id: 'easy', k: 'easy simple difficult technical tech techy confusing complicated friendly elderly', p: ['is it easy', 'easy to use', 'not good with technology', 'not very techy', 'my mum isnt good with', 'hard to use', 'how long to set up'],
      a: 'Yes – NURIVO is designed to be calm and simple, with big clear buttons and plain English. Setting up takes a few minutes: add your children, then invite the people who help. Grandparents only see what you share with them, so there’s nothing confusing for them to wade through.' },
    { id: 'setup', k: 'begin setup onboarding started', p: ['how do i start', 'how do i set up', 'getting started', 'first step', 'add my children', 'add a child', 'add another child', 'second child', 'add my kids'],
      a: 'It’s simple: 1) create your account, 2) add your children, 3) invite the other adults (they join free) and choose what each person can see, 4) add your care plan, health info and dates. Everyone then sees the same up-to-date information on their own phone.' },
    // ---- People & control ----
    { id: 'invite', k: 'invite invited inviting grand nan nanny nana grandad grandpa grandma granny grandparents aunt auntie uncle carer carers childminder babysitter sitter sister brother nephew niece cousin godparent godmother godfather relative relatives friend', p: ['can grandparents join', 'can i invite', 'add someone', 'add my mum'],
      a: 'Anyone you invite joins free – the other parent, step-parents, grandparents, aunts and uncles, or a childminder. You choose which children each person is linked to and what they can see.' },
    { id: 'steppartner', k: 'step stepmum stepdad stepparent partner boyfriend girlfriend husband wife new', p: ['new partner', 'step parent', 'my exs new partner', 'step-parent'],
      a: 'Step-parents and new partners can join free if they’re invited, and they only see what they’re given access to. The person who sets up the family decides who joins and what each person sees, and a child’s parents always see the core information about their own child.' },
    { id: 'control', k: 'control permission permissions access hide hidden visible restrict', p: ['who can see', 'what can they see', 'can my ex see', 'can i hide', 'keep private', 'see what my ex', 'see what they'],
      a: 'You stay in control. The person who sets up the family decides who joins, which children each person is linked to and what they can see – health, school, calendar, messages, milestones and more. A child’s parents always see the core information about their own child. Access can be paused or ended at any time.' },
    { id: 'admin', k: 'admin admins administrator', p: ['in charge', 'who runs the family', 'runs the family', 'main account', 'who sets up'],
      a: 'The person who sets up the family runs it – they decide who joins, which children each person is linked to and what they can see. A child’s parents always see the core information about their own child.' },
    { id: 'remove', k: 'remove removing block kick pause revoke ban', p: ['remove someone', 'block someone', 'stop them seeing', 'take away access'],
      a: 'The person who runs the family can pause or end anyone’s access at any time, and change what they can see. A child’s parents keep the core information about their own child.' },
    { id: 'multifamily', k: 'multiple two several families switch switching different second', p: ['more than one family', 'two families', 'children with different', 'kids with different dads', 'kids with different mums'],
      a: 'Yes – if you belong to more than one family (for example a child with an ex-partner and another with a new partner), you can switch between families in the app, and each person only sees the family they belong to.' },
    // ---- Features ----
    { id: 'messages', k: 'message messages messaging chat talk talking communicate communication argue arguing argument arguments conflict calm tone row rows fight fighting', p: ['stop arguing', 'less arguing', 'how do messages work'],
      a: 'Messages are about a specific child and only go to the right people. You can send text, voice notes, photos and PDFs. Messages can’t be edited or deleted, so arrangements stay clear, and a gentle calm-tone check can suggest softer wording if a message sounds heated – it suggests, it never blocks.' },
    { id: 'record', k: 'edit edited deleted proof evidence court export pdf lie lies lying', p: ['can messages be deleted', 'can i download', 'use in court', 'keep a record'],
      a: 'Messages can’t be edited or deleted, so everyone has the same clear record of what was agreed. You can download a family record PDF (messages, requests, payments, check-ins) for up to 12 months. NURIVO doesn’t give legal advice – for court matters please speak to a solicitor or mediator.' },
    { id: 'calendar', k: 'calendar schedule schedules rota custody arrangement arrangements care plan who has looking after weekend weekends week contact time', p: ['who has the kids', 'every other weekend', 'care plan', 'whos looking after', 'phone calendar', 'iphone calendar', 'google calendar sync', 'sync'],
      a: 'The “Who’s looking after” care plan shows who has the children when – including repeating plans like every other weekend – and appears on everyone’s home screen. There’s a shared family calendar for handovers, appointments and school dates, which you can also copy into your phone’s calendar.' },
    { id: 'swap', k: 'swap swapping change changes request requests plans holiday holidays agree decline', p: ['swap a weekend', 'change plans', 'ask for a swap'],
      a: 'You can send a request to swap a weekend or change plans, and the other person taps Agree or Decline – so there’s a clear answer, in writing, with no back-and-forth.' },
    { id: 'money', k: 'money costs payment payments contribution contributions maintenance split bills shoes trip trips expense expenses receipt receipts uniform clubs', p: ['split costs', 'share costs', 'child maintenance', 'school uniform'],
      a: 'You can ask for a contribution towards costs like shoes, trips or clubs, mark it paid and confirm it was received, with a running summary. NURIVO never moves money itself – payments happen however you normally pay. It doesn’t calculate child maintenance – the Child Maintenance Service can help with that.' },
    { id: 'handover', k: 'handover handovers drop off dropoff pick pickup collect collected collection bag things teddy left behind forgot forgotten belongings clothes', p: ['left at the other house', 'forgot the', 'handover bag', 'drop off', 'pick up', 'picked up', 'dropped off'],
      a: 'Tap “I’ve collected” or “I’ve dropped off” so the other home knows. The Handover pack lists your child’s things (teddy, medicines, school shoes) with photos if you like – tick what went at drop-off, get a reminder before handover, and flag anything left behind.' },
    { id: 'health', k: 'health medical medicine medicines medication allergy allergies doctor gp dentist appointment appointments inhaler asthma condition conditions info information vaccinations jabs', p: ['health info', 'medical information'],
      a: 'Each child has a health section for medicines, allergies, appointments, injuries and notes, so whoever is looking after them knows what matters. The Emergency card shows allergies, medicines and emergency contacts clearly with call buttons.' },
    { id: 'emergency', k: 'emergency urgent 999 danger accident hospital a&e', p: ['in an emergency'],
      a: 'In an emergency always call 999 – NURIVO is not an emergency service. In the app, the Emergency card shows a child’s allergies, medicines and contacts, and anyone looking after the child can send an urgent alert to the parents, which comes through even during quiet hours.' },
    { id: 'school', k: 'school schools planner nonuniform non uniform nativity inset term classdojo arbor teacher teachers homework report reports', p: ['school dates', 'school events'],
      a: 'The school planner keeps school events, theme days (like non-uniform day), trips, deadlines and costs in one place both homes can see. There are quick links to ClassDojo and Arbor (no data is shared with them).' },
    { id: 'gifts', k: 'gift gifts present presents birthday birthdays christmas xmas communion christening eid diwali hanukkah occasion occasions list wishlist santa', p: ['gift list', 'buy presents', 'christmas presents'],
      a: 'Gift lists cover birthdays, Christmas, Holy Communion, Eid, Diwali and other special days. Add gift ideas with shop links, tap “I’ll get this” so nothing is bought twice, agree a main present between parents, keep a sizes card for relatives, and a thank-you list after the day. NURIVO earns nothing from shop links.' },
    { id: 'routines', k: 'routine routines bedtime bedtimes houses homes bed screen screens food rules consistent consistency discipline', p: ['screen time', 'same rules'],
      a: 'Shared routines let both homes agree things like bedtimes, screen time and food, so everyone looking after the child can read them.' },
    { id: 'notify', k: 'notified notification notifications notify alert alerts quiet night disturb buzz reminders reminder remind', p: ['quiet hours', 'do not disturb'],
      a: 'You can set quiet hours so messages and requests don’t buzz you at certain times – urgent alerts still come through. Notifications never show a child’s name on your lock screen.' },
    { id: 'milestones', k: 'milestone milestones memories memory photo photos pictures achievement achievements first firsts proud', p: ['first steps', 'lost a tooth'],
      a: 'You can save milestones, achievements and memories for each child – first tooth, swimming badge, school awards – so every home can celebrate them together.' },
    { id: 'calls', k: 'call calls calling video facetime', p: ['video call', 'phone call', 'can i call'],
      a: 'NURIVO doesn’t do phone or video calls at the moment – it focuses on calm, clear written messages and voice notes, so everything stays organised. The Emergency card has quick call buttons for a child’s emergency contacts.' },
    { id: 'location', k: 'location gps track tracking tracker where whereabouts find', p: ['track my child', 'see where', 'location sharing'],
      a: 'No – NURIVO never tracks anyone’s location. It shows who is looking after the children from the care plan and check-ins, not GPS.' },
    { id: 'professional', k: 'mediator mediators solicitor solicitors social worker professional professionals cafcass guardian', p: ['can my solicitor see', 'give my mediator access'],
      a: 'At the moment, only family members you invite can join. You can download a family record PDF to share with a solicitor or mediator if you choose. NURIVO doesn’t give legal advice.' },
    // ---- Safety, privacy, trust ----
    { id: 'otherparent', k: 'download downloads install', p: ['other parent need', 'does my ex need', 'do they need to download', 'does the other parent', 'do they need the app', 'how do they join', 'how does my ex join'],
      a: 'Yes – each person downloads NURIVO free on their own phone (iPhone or Android) and joins using your invite. They don’t pay anything, and they only see what you’ve given them access to.' },
    { id: 'joinlist', k: 'signup register registration', p: ['join the waiting list', 'join the list', 'sign up', 'how do i join', 'how can i join', 'where do i sign', 'put my name down'],
      a: 'Scroll to “Join the founding families” on this page, enter your first name and email, choose iPhone or Android, tick the box and press Join. You’ll get a welcome email with your place on the list – the first 25 families get half price for their first year.' },
    { id: 'catch', k: 'catch hidden scam genuine legit legitimate trick small print', p: ['whats the catch', 'is there a catch', 'too good to be true', 'is it a scam', 'is this legit'],
      a: 'No catch. NURIVO is a paid family subscription (£9.99 a month or £89.99 a year) with a 14-day free trial – no adverts, no selling your data, no contract. Invited family members join free. It’s run by a registered UK company, Nurivo Family Resources Ltd, which is registered with the Information Commissioner’s Office.' },
    { id: 'docs', k: 'upload uploads document documents file files passport certificate certificates scan scans letter letters', p: ['upload documents', 'store documents', 'share documents'],
      a: 'You can share photos and PDFs (like school letters or appointment letters) in messages, and keep notes in each child’s health and school sections, so the important things are always to hand.' },
    { id: 'demo', k: 'demo demos screenshot screenshots preview video videos look looks example', p: ['see a demo', 'what does it look like', 'see the app', 'see inside'],
      a: 'You can see real in-app footage in our videos – follow @nurivofamily on Instagram and TikTok, or search NURIVO on Facebook. Founding families on the waiting list are the first to get the app itself.' },
    { id: 'offline', k: 'offline internet wifi signal connection', p: ['without internet', 'no signal', 'work offline'],
      a: 'NURIVO needs an internet connection (Wi-Fi or mobile data) so every home sees the same up-to-date information. It uses very little data.' },
    { id: 'password', k: 'forgot forgotten reset login log signin sign', p: ['lost my password', 'forgot my password', 'forgotten password', 'reset my password', 'cant log in', 'cant sign in', 'locked out'],
      a: 'On the sign-in screen, enter your email address and tap “Forgot password?” – we’ll email you a link to set a new one. Still stuck? Email support@nurivofamily.com.' },
    { id: 'name', k: 'meaning mean means name called', p: ['what does nurivo mean', 'why is it called', 'where does the name'],
      a: 'NURIVO is our name for one calm place for every home your child lives in – short, warm and easy to remember.' },
    { id: 'privacy', k: 'privacy private data safe safety secure security stored sold sell selling tracking gdpr encrypted encryption hack hacked hackers trust servers server', p: ['is it safe', 'is my data safe', 'who sees my data', 'is it secure'],
      a: 'Your family’s information is stored securely in the EU and is never sold or used for adverts – there’s no tracking. Only people you approve can join your family space, and notifications never show a child’s name on the lock screen. NURIVO is registered with the Information Commissioner’s Office. Full details: nurivofamily.com/privacy.' },
    { id: 'delete', k: 'delete deleting remove account close data erase leave', p: ['delete my account', 'delete my data'],
      a: 'You can delete your account at any time in the app (More → Delete my account). For any other data request, email privacy@nurivofamily.com.' },
    { id: 'lock', k: 'face id lock password passcode fingerprint secure locked pin', p: ['face id', 'app lock'],
      a: 'You can turn on App lock with Face ID (or fingerprint and face unlock on Android), and downloading a family record needs a separate record password.' },
    { id: 'abuse', k: 'abuse abusive unsafe safeguarding concern concerned report harassment harass controlling coercive violent violence scared afraid threat threatening domestic', p: ['domestic abuse', 'i feel unsafe', 'my ex is abusive', 'worried about a child'],
      a: 'If you or a child are in danger, call 999. For support: the National Domestic Abuse Helpline (0808 2000 247, free, 24 hours) and the NSPCC (0808 800 5000) if you’re worried about a child. In the app you can use Report to NURIVO, or email report@nurivofamily.com. The person who runs the family can pause or end anyone’s access at any time, and messages can’t be edited or deleted.' },
    { id: 'legal', k: 'legal law advice solicitor lawyer court order orders mediation dispute disputes rights', p: ['legal advice', 'court order', 'grandparents rights'],
      a: 'NURIVO doesn’t give legal advice or decide disputes. It helps families keep clear, calm records. For legal questions, please speak to a solicitor, a family mediator or Citizens Advice.' },
    { id: 'stress', k: 'stress stressed stressful anxious anxiety hard tough struggling overwhelmed upset sad lonely exhausted tired', p: ['its so hard', 'finding it hard', 'struggling with'],
      a: 'Co-parenting can be really hard, and you’re not alone in feeling that way. NURIVO is designed to take some of the strain away – fewer messages to chase, clearer plans, calmer conversations. If you need someone to talk to, Samaritans are there day or night on 116 123 (free).' },
    { id: 'police', k: 'police government authorities authority council', p: ['share data with', 'can the police', 'give my data'],
      a: 'We never sell or share your family’s information. We will only share it if the law requires it – for example a court order – or to protect a child from serious harm. Full details: nurivofamily.com/privacy.' },
    { id: 'lostphone', k: 'lose lost stolen broken smashed', p: ['lose my phone', 'lost my phone', 'new phone', 'change phone', 'phone is broken', 'phone stolen'],
      a: 'Don’t worry – your family’s information isn’t only on your phone. Install NURIVO on your new phone, sign in, and everything is there. If your phone was lost or stolen, you can also change your password.' },
    { id: 'giftsub', k: 'gifting', p: ['gift it', 'as a gift', 'buy it for', 'pay for someone', 'pay for my daughter', 'pay for my son', 'buy nurivo for'],
      a: 'You can’t buy NURIVO as a gift just yet – but you can share the waiting list with them, and anyone invited into a family joins free.' },
    { id: 'inclusive', k: 'foster fostering kinship adopt adoption adopted adoptive same sex gay lesbian lgbt lgbtq guardian guardianship special', p: ['two mums', 'two dads', 'same sex', 'foster carer', 'foster carers'],
      a: 'Yes – NURIVO is for every kind of family: adoptive families, same-sex parents, kinship carers, special guardians and more. Foster carers should follow their agency’s guidance on what information can be shared.' },
    { id: 'access', k: 'accessible accessibility blind visually impaired partially sighted deaf dyslexia dyslexic font text size bigger larger dark mode voiceover talkback screen reader', p: ['dark mode', 'font size', 'text size', 'screen reader'],
      a: 'NURIVO is designed with clear, high-contrast text and big buttons, follows your phone’s text size setting, and works with screen readers like VoiceOver and TalkBack. There’s no dark mode at the moment. If anything isn’t easy for you to use, tell us at hello@nurivofamily.com.' },
    { id: 'rude', k: 'useless rubbish stupid rubbish terrible awful crap hate pointless dumb', p: ['you are useless', 'youre useless', 'not helpful'],
      a: 'Sorry I couldn’t help with that one! I only know about NURIVO. Email hello@nurivofamily.com and a real person from the team will answer your question.' },
    // ---- About us ----
    { id: 'company', k: 'company behind made built founder founders owner owners owns owned british business ltd team charity nonprofit established history', p: ['who made', 'who is behind', 'who built', 'who runs', 'who owns', 'how long have you', 'been around'],
      a: 'NURIVO is made by a UK family business, Nurivo Family Resources Ltd (registered in England and Wales, company number 17621342). It grew out of our own family’s experience of children growing up across more than one home – you can read the story on our Facebook page.' },
    { id: 'reviews', k: 'review reviews rating ratings testimonials users customers popular trustpilot', p: ['how many users', 'any reviews', 'who uses it'],
      a: 'NURIVO opens to families in early 2027, so reviews will follow once families are using it. Join the waiting list to be one of the first 25 founding families – and to have your say.' },
    { id: 'contact', k: 'contact email support speak human person team phone number reach', p: ['speak to someone', 'contact you', 'talk to a person', 'customer service'],
      a: 'You can email hello@nurivofamily.com for anything, support@nurivofamily.com for help with the app, or privacy@nurivofamily.com about your data. We aim to reply within 5 working days, usually much sooner.' },
    { id: 'social', k: 'instagram tiktok facebook social media follow socials', p: ['social media'],
      a: 'Follow us @nurivofamily on Instagram and TikTok, and search NURIVO on Facebook, for calm co-parenting tips and news.' },
    { id: 'test', k: 'tester testers beta testing feedback suggest suggestion idea ideas feature request', p: ['can i test', 'i have an idea', 'suggest a feature'],
      a: 'We love hearing ideas – email hello@nurivofamily.com. If you’d like to help shape NURIVO, join the waiting list on this page and mention it in an email.' },
    { id: 'work', k: 'job jobs career careers invest investor investment partner partnership press media journalist collaborate collaboration influencer', p: ['work with you', 'work for you'],
      a: 'Thanks for your interest! Please email hello@nurivofamily.com and the team will get back to you.' },
    { id: 'bot', k: 'ai artificial intelligence bot chatgpt robot real human who are you name', p: ['are you a bot', 'are you real', 'who are you', 'whats your name'],
      a: 'I’m NURIVO’s little helper with ready-written answers – I don’t use AI and I don’t save your questions. For anything I can’t answer, email hello@nurivofamily.com.' },
    { id: 'hi', k: 'hi hello hey hiya morning afternoon evening howdy', p: ['good morning', 'how are you'],
      a: 'Hello! 👋 Ask me anything about NURIVO – what it does, prices, privacy, who can join or when it launches.' },
    { id: 'thanks', k: 'thanks thank cheers ta great brilliant perfect lovely ok okay cool', p: ['thank you'],
      a: 'You’re welcome! 💚 If you’d like to be one of the first 25 founding families (half price for a year), you can join the waiting list on this page.' },
  ];

  var STOP = 'a an the is are am i im me my we our you your it its whats to of in on for and or can do does how what when where why will with be this that there have has if at as so just about nurivo app would could should please tell know want like need get'.split(' ');
  // Keep "why", "should", "need" etc. inside phrases – they only drop out of the single-word matching.
  function clean(t) { return ' ' + t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9£& ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' '; }
  function words(t) { return clean(t).split(' ').filter(function (w) { return w && STOP.indexOf(w) < 0; }); }
  A.forEach(function (x) { x.w = x.k.split(' '); x.p = (x.p || []).map(function (p) { return clean(p); }); });

  function match(q) {
    var cq = clean(q), qw = words(q);
    var best = null, bestScore = 0;
    A.forEach(function (x) {
      var score = 0;
      x.p.forEach(function (p) { if (cq.indexOf(p) >= 0) score += 4 + 2 * (p.trim().split(' ').length); }); // longer phrases count more
      qw.forEach(function (w) {
        var hit = 0;
        x.w.forEach(function (k) {
          if (w === k) hit = Math.max(hit, 3);
          else if (w.length >= 4 && k.length >= 4 && (w.indexOf(k) === 0 || k.indexOf(w) === 0)) hit = Math.max(hit, 2);
        });
        score += hit;
      });
      if (score > bestScore) { bestScore = score; best = x; } // earlier answers win ties
    });
    return bestScore >= 2 ? best : null;
  }
  var FALLBACK = 'Good question! I don’t have a ready answer for that one, but here’s the short version: NURIVO keeps everything about your child – care plan, health, school, handovers and calm messages – in one place every home can see. Try asking about prices, privacy, who can join or when it launches – or email ' + EMAIL + ' and the team will answer you personally.';
  function answer(q) { var m = match(q); return m ? m.a : FALLBACK; }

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
    if (!log.children.length) add('bot', 'Hi! 👋 Ask me anything about NURIVO – why families use it, what it does, prices, privacy or when it launches.');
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
  window.__nurivoMatch = function (q) { var m = match(q); return m ? m.id : null; }; // tests only
})();
