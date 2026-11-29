/* InteractUp Reimagined — vanilla JS. No libraries, no tracking. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- reveal on scroll ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$('section, .booth, .card, .steps-grid li').forEach(function (el) { el.classList.add('reveal'); io.observe(el); });

  /* ---------- initiatives data (real names from interactup.in) ---------- */
  var INITIATIVES = [
    { name: 'Stage Anxiety Annihilator', track: 'speak', tag: 'Speak', desc: 'The flagship cure for stage fear: weekly certified fluency batches that turn shaky first-timers into steady speakers.', fact: '300+ students have beaten stage anxiety here' },
    { name: '30-Second Speaker Booth', track: 'speak', tag: 'Speak', desc: 'Get a spontaneous Gen-Z topic, speak for 30 seconds, get an instant confidence diagnostic. The booth on this page is the idea, live.', fact: 'Try it above — no sign-up' },
    { name: 'Fluency Sessions', track: 'speak', tag: 'Speak', desc: 'Coach-led speaking practice in batches capped at 4 people, so everyone speaks every single session.', fact: 'Batches capped at 4 members' },
    { name: 'Weekly Debate Showcases', track: 'speak', tag: 'Speak', desc: 'Impromptu debates and stage-presence battles in front of a live, supportive audience.', fact: '120+ public speaking & debate showcases' },
    { name: 'Mind Nutrients', track: 'lead', tag: 'Lead', desc: 'Groups of 6–7 pick a complex modern topic — operations, casing, startups, valuation — study it, then teach it in 10 minutes.', fact: '400+ casing outlines solved together' },
    { name: 'Inspire Talk', track: 'lead', tag: 'Lead', desc: 'Exclusive sessions with founders and experts who share the unfiltered story behind their work.', fact: 'Founder & expert sessions' },
    { name: 'University Immersion Program', track: 'lead', tag: 'Lead', desc: 'Institutional experiential learning: pedagogy, market sprints, mind games and cultural immersion. New Delhi edition live.', fact: 'New Delhi edition' },
    { name: 'InteractUP Professionals', track: 'lead', tag: 'Lead', desc: 'Domain-based networking and city meetups for students, MBAs, CAs and young professionals.', fact: 'City chapters across India' },
    { name: 'Blueprint Syndicate', track: 'build', tag: 'Build', desc: 'An execution-focused space to build real ventures — weekly check-ins, early feedback, launch roadblocks removed.', fact: 'Build in public, with peers' },
    { name: 'Start-Up Group', track: 'build', tag: 'Build', desc: 'Founders with mentorship and VC connects. Co-create early-stage products and track operational checklists.', fact: 'Mentorship + VC connects' },
    { name: 'Startup Launchpad', track: 'build', tag: 'Build', desc: 'Turn theories into execution: MVP testing, co-founder matchmaking and venture pitching in safe weekend showcases.', fact: 'MVP → pitch → launch' },
    { name: 'LinkedIn Personal Branding Group', track: 'build', tag: 'Build', desc: 'Turn upskilling streaks and weekly casing wins into personal-branding content that actually gets read.', fact: 'Peer-supported branding' },
    { name: 'Connect Circle', track: 'calm', tag: 'Wellness', desc: 'Small curated groups for real friendships and emotional well-being. Strangers become deep family.', fact: 'City chapters, e.g. Bangalore' },
    { name: 'Wellness Support Circles', track: 'calm', tag: 'Wellness', desc: 'Curated wellness circles that provide absolute life support — the quiet backbone of the community.', fact: 'Support, not small talk' }
  ];
  var cardsEl = $('#cards');
  function renderCards(f) {
    cardsEl.innerHTML = '';
    INITIATIVES.filter(function (i) { return f === 'all' || i.track === f; }).forEach(function (i) {
      var d = document.createElement('article');
      d.className = 'card reveal in';
      d.innerHTML = '<span class="tag"></span><h3></h3><p></p><p class="fact"></p>';
      d.querySelector('.tag').textContent = i.tag;
      d.querySelector('h3').textContent = i.name;
      d.querySelector('p').textContent = i.desc;
      d.querySelector('.fact').textContent = i.fact;
      cardsEl.appendChild(d);
    });
  }
  renderCards('all');
  $$('.filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.filters button').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      renderCards(b.getAttribute('data-f'));
    });
  });

  /* ---------- circle matcher ---------- */
  var MATCH = {
    speak: { name: 'Fluency Sessions', why: 'You want to speak without fear — start where every rep is small, coached, and capped at 4 people so you actually get the mic.', also: 'Stage Anxiety Annihilator · 30-Second Speaker Booth' },
    lead: { name: 'Mind Nutrients', why: 'You want to lead and think on your feet — teach a complex topic to 6 peers in 10 minutes. Nothing builds impromptu thinking faster.', also: 'Inspire Talk · University Immersion Program' },
    build: { name: 'Blueprint Syndicate', why: 'You want to build — this is the execution room: weekly check-ins, early feedback, and peers who hold you to shipping.', also: 'Start-Up Group · Startup Launchpad' },
    calm: { name: 'Connect Circle', why: 'You want friends and calm — small curated circles where strangers become deep family, plus wellness support when life gets loud.', also: 'Wellness Support Circles · InteractUP Professionals' }
  };
  var answers = {};
  $$('#quiz .opts').forEach(function (group) {
    var q = group.getAttribute('data-q');
    $$('button', group).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', group).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        answers[q] = b.getAttribute('data-v');
        if (answers.goal && answers.style && answers.time) showMatch();
      });
    });
  });
  function showMatch() {
    var m = MATCH[answers.goal] || MATCH.speak;
    $('#match-name').textContent = m.name;
    $('#match-why').textContent = m.why;
    $('#match-also').textContent = m.also;
    var box = $('#match');
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ---------- speaker booth ---------- */
  var TOPICS = [
    'Should AI write your college essays?',
    'Is “main character energy” healthy or delusional?',
    'Pitch a startup that sells silence.',
    'Would you rather be famous for a day or respected for a decade?',
    'Defend the group-project freeloader.',
    'Is LinkedIn just Instagram in a blazer?',
    'Your phone dies for 30 days. What changes?',
    'Should attendance be optional in college?',
    'Argue that procrastination is a skill.',
    'Pitch a dating app for introverts.',
    'Is hustle culture a scam?',
    'Convince a stranger to join InteractUp in 30 seconds.',
    'Should every student learn to code — or to speak?',
    'Your best friend wants to drop out to start up. Advise them.',
    'Is “networking” just friendship with an agenda?',
    'Defend pineapple on pizza to a room full of Italians.',
    'Should social media have a daily time limit by law?',
    'Pitch a college fest with zero budget.',
    'Would you take ₹1 crore now or ₹10 lakh a month for life?',
    'Argue that exams measure memory, not learning.',
    'Your startup failed. Pitch the lesson, not the loss.',
    'Should AI replace teachers — or just bad lectures?',
    'Convince your parents that a gap year is not a wasted year.',
    'If you could ban one app forever, which one — and why?'
  ];
  var FILLERS = ['um', 'uh', 'like', 'you know', 'basically', 'actually', 'so', 'you know what'];
  var topicEl = $('#topic-text'), timerEl = $('#timer'), ringFg = $('#ring-fg'),
      wave = $('#wave'), waveNote = $('#wave-note'),
      btnStart = $('#btn-start'), btnTopic = $('#btn-topic'), btnStop = $('#btn-stop'),
      controls = $('#booth-controls'), scorecard = $('#scorecard');
  var DURATION = 30, CIRC = 326.7;
  var state = 'idle', remaining = DURATION, tickId = null, startAt = 0,
      fillers = { um: 0, uh: 0, like: 0, youknow: 0 },
      words = 0, transcript = '', micMode = 'off', audioCtx = null, analyser = null,
      stream = null, rafId = null, recog = null, lastEnergy = 0, pauses = 0, energySamples = [];

  function pickTopic() {
    var t = TOPICS[Math.floor(Math.random() * TOPICS.length)];
    topicEl.textContent = '“' + t + '”';
    return t;
  }
  btnTopic.addEventListener('click', pickTopic);
  pickTopic();

  function drawWave(data) {
    var ctx = wave.getContext('2d');
    var W = wave.width, H = wave.height;
    ctx.clearRect(0, 0, W, H);
    if (!data) { ctx.fillStyle = '#2e2e38'; ctx.fillRect(0, H / 2 - 1, W, 2); return; }
    ctx.fillStyle = '#ffb224';
    var n = 64, bw = W / n;
    for (var i = 0; i < n; i++) {
      var v = data ? data[i] / 255 : 0;
      var h = Math.max(3, v * H);
      ctx.fillRect(i * bw + 1, (H - h) / 2, bw - 2, h);
    }
  }
  function demoWave(t) {
    var data = [];
    for (var i = 0; i < 64; i++) data.push(90 + 70 * Math.abs(Math.sin(i * 0.35 + t / 300)) * Math.abs(Math.sin(t / 700 + i * 0.1)));
    drawWave(data);
  }
  function liveWave() {
    if (!analyser) return;
    var buf = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(buf);
    var data = [];
    for (var i = 0; i < 64; i++) data.push(buf[Math.floor(i * buf.length / 64)]);
    drawWave(data);
    var energy = buf.reduce(function (a, b) { return a + b; }, 0) / buf.length;
    energySamples.push(energy);
    if (lastEnergy > 14 && energy < 6) pauses++;
    lastEnergy = energy;
    if (state === 'running') rafId = requestAnimationFrame(liveWave);
  }
  function demoLoop(t) {
    if (state !== 'running' || micMode !== 'demo') return;
    demoWave(t || 0);
    rafId = requestAnimationFrame(demoLoop);
  }

  function startRecog() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try {
      recog = new SR();
      recog.lang = 'en-IN';
      recog.interimResults = true;
      recog.continuous = true;
      recog.onresult = function (e) {
        var text = '';
        for (var i = 0; i < e.results.length; i++) text += e.results[i][0].transcript + ' ';
        transcript = text;
        words = text.trim().split(/\s+/).filter(Boolean).length;
        var low = text.toLowerCase();
        FILLERS.forEach(function (f) {
          var re = new RegExp('\\b' + f.replace(' ', '\\s+') + '\\b', 'g');
          var m = low.match(re);
          var key = f === 'you know' ? 'youknow' : f;
          if (m && fillers[key] !== undefined) fillers[key] = Math.max(fillers[key], m.length);
        });
        syncFillerCounts();
      };
      recog.start();
    } catch (e) { recog = null; }
  }

  function syncFillerCounts() {
    $('#c-um').textContent = fillers.um;
    $('#c-uh').textContent = fillers.uh;
    $('#c-like').textContent = fillers.like;
    $('#c-youknow').textContent = fillers.youknow;
  }

  $$('.filler-btns button').forEach(function (b) {
    b.addEventListener('click', function () {
      if (state !== 'running') return;
      var k = b.getAttribute('data-filler');
      fillers[k]++;
      syncFillerCounts();
    });
  });

  function setTimerUI() {
    timerEl.innerHTML = Math.ceil(remaining) + '<span>s</span>';
    ringFg.style.strokeDashoffset = (CIRC * (1 - remaining / DURATION)).toFixed(1);
  }

  function startBooth() {
    if (state === 'running') return;
    state = 'running';
    remaining = DURATION; startAt = Date.now();
    fillers = { um: 0, uh: 0, like: 0, youknow: 0 };
    words = 0; transcript = ''; pauses = 0; energySamples = []; lastEnergy = 0;
    syncFillerCounts();
    scorecard.hidden = true;
    controls.hidden = false;
    btnStart.disabled = true;
    btnStart.textContent = '● Speaking…';
    setTimerUI();
    if (topicEl.textContent.indexOf('Tap') === 0) pickTopic();
    // mic: live waveform + speech recognition; fall back to demo wave
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        if (state !== 'running') { s.getTracks().forEach(function (t) { t.stop(); }); return; }
        stream = s;
        micMode = 'live';
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        var src = audioCtx.createMediaStreamSource(s);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        waveNote.textContent = 'Mic live — waveform is your real voice. Fillers are counted automatically; you can also tap them.';
        liveWave();
        startRecog();
      }).catch(function () {
        micMode = 'demo';
        waveNote.textContent = 'Mic unavailable — demo waveform shown. Your timer, topic and manual filler counter still work fully.';
        demoLoop();
      });
    } else {
      micMode = 'demo';
      demoLoop();
    }
    tickId = setInterval(function () {
      remaining = DURATION - (Date.now() - startAt) / 1000;
      if (remaining <= 0) { remaining = 0; setTimerUI(); stopBooth(true); return; }
      setTimerUI();
    }, 100);
  }

  function stopBooth(auto) {
    if (state !== 'running') return;
    state = 'done';
    clearInterval(tickId);
    if (rafId) cancelAnimationFrame(rafId);
    if (recog) { try { recog.stop(); } catch (e) {} }
    if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
    if (audioCtx) audioCtx.close().catch(function () {});
    var elapsed = Math.max(5, (Date.now() - startAt) / 1000);
    var totalFillers = fillers.um + fillers.uh + fillers.like + fillers.youknow;
    var wpm = words > 0 ? Math.round(words / (elapsed / 60)) : null;
    var fluency = Math.max(35, Math.min(99, 96 - totalFillers * 4 - Math.min(pauses, 6) * 2));
    var avgEnergy = energySamples.length ? energySamples.reduce(function (a, b) { return a + b; }, 0) / energySamples.length : 0;
    var confidence = Math.max(40, Math.min(98, Math.round(fluency * 0.7 + Math.min(avgEnergy, 40) * 0.75)));
    $('#sc-fluency').textContent = fluency + '/100';
    $('#sc-pace').textContent = wpm ? wpm + ' WPM' : '— (mic off)';
    $('#sc-fillers').textContent = totalFillers + (transcript ? ' (auto)' : ' (tapped)');
    $('#sc-conf').textContent = confidence + '/100';
    var verdict;
    var paceNote = wpm ? ('at ' + wpm + ' WPM') : '';
    if (totalFillers === 0 && (!wpm || (wpm >= 120 && wpm <= 170))) verdict = 'Clean and steady' + (paceNote ? ' ' + paceNote : '') + ' — that sounded stage-ready. Your first win is already on the board.';
    else if (totalFillers <= 2) verdict = 'Strong round, almost no fillers' + (paceNote ? ' at a good pace' : '') + '. One more round like this and the room is yours.';
    else if (totalFillers <= 5) verdict = 'Good courage — you finished. Now cut the fillers: pause instead of “um”, and the same 30 seconds will sound twice as confident.';
    else verdict = 'You showed up — that is the hardest rep. Slow down 10%, pause instead of filling the silence, and speak again.';
    $('#sc-verdict').textContent = verdict;
    $('#score-topic').textContent = 'Topic: ' + topicEl.textContent;
    $('#sc-note').textContent = (auto ? 'Time! ' : '') + 'Scored in your browser only — nothing was recorded or uploaded. Ideal pace is 130–160 WPM; fillers are counted ' + (transcript ? 'from your speech.' : 'from your taps (allow mic for auto-count).');
    controls.hidden = true;
    scorecard.hidden = false;
    btnStart.disabled = false;
    btnStart.textContent = '▶ Start 30s — speak now';
    scorecard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  btnStart.addEventListener('click', startBooth);
  btnStop.addEventListener('click', function () { stopBooth(false); });
  $('#btn-again').addEventListener('click', function () {
    scorecard.hidden = true;
    remaining = DURATION;
    setTimerUI();
    drawWave(null);
    pickTopic();
    $('#booth-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  setTimerUI();
  drawWave(null);

  /* ---------- streak ladder ---------- */
  var KEY = 'iu-demo-streak';
  var streak = parseInt(localStorage.getItem(KEY) || '0', 10) || 0;
  function paintStreak() {
    $('#demo-streak').textContent = streak;
    $$('#ladder li').forEach(function (li) {
      var rung = parseInt(li.getAttribute('data-rung'), 10);
      var need = [1, 5, 10, 25, 50][rung];
      li.classList.toggle('done', streak >= need);
      li.classList.toggle('on', streak >= need);
    });
  }
  $('#btn-win').addEventListener('click', function () { streak++; localStorage.setItem(KEY, streak); paintStreak(); });
  $('#btn-loss').addEventListener('click', function () { paintStreak(); });
  $$('#ladder li button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#ladder li').forEach(function (x) { x.classList.remove('on'); });
      b.parentElement.classList.add('on');
    });
  });
  paintStreak();

  /* ---------- join form -> WhatsApp (real published number) ---------- */
  var form = $('#join-form'), err = $('#jf-error'), done = $('#join-done');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#jf-name').value.trim();
    var contact = $('#jf-contact').value.trim();
    var goal = $('#jf-goal').value;
    var msg = '';
    if (name.length < 2) msg = 'Please tell us your name (at least 2 characters).';
    else if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^[+\d][\d\s-]{7,14}$/.test(contact))) msg = 'That contact doesn\'t look like an email or a WhatsApp number — check it and try again.';
    if (msg) { err.textContent = msg; err.hidden = false; return; }
    err.hidden = true;
    var text = 'Hi InteractUp! I\'m ' + name + ' (' + contact + '). I want to join — my goal: ' + goal + '. I just tried the 30-Second Speaker Booth on the new website. Please confirm my circle and first batch slot!';
    var url = 'https://wa.me/918383848516?text=' + encodeURIComponent(text);
    $('#jd-name').textContent = name;
    $('#jd-wa').href = url;
    form.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  $('#jd-edit').addEventListener('click', function () { done.hidden = true; form.hidden = false; });
})();
