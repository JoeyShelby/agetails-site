(function(){var root=document.querySelector('[data-gf-tool="cat-age-calculator"]');if(!root)return;try{(function(root){
var $ = function (s) { return root.querySelector(s); };
var $$ = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };

var HOMES = {
  indoor: { range: [13, 17], mid: 15, label: '13–17 years' },
  mixed: { range: [11, 16], mid: 13.5, label: '11–16 years' },
  outdoor: { range: [5, 10], mid: 7.5, label: '5–10 years' }
};

var STAGES = [
  { name: 'Kitten', range: '0–1 cat years', min: 0, max: 1, per: 15, copy: 'The first year is the steepest part of the curve: a kitten reaches roughly 15 human years by its first birthday.', actions: ['Book the kitten vaccine series and the deworming visits your vet schedules.', 'Feed a complete kitten formula; growth needs the calories, so offer small meals often.', 'Keep play short and frequent, and block off cords, plants and small swallowable objects.'] },
  { name: 'Junior', range: '1–3 cat years', min: 1, max: 3, per: 9, copy: 'Growth is finishing while adult body shape, routines and social habits settle in.', actions: ['Switch to measured adult meals and check body condition once a month.', 'Book an annual wellness exam and ask about spay or neuter timing.', 'Add vertical space — a tall post or shelf — before energy turns into climbing.'] },
  { name: 'Adult', range: '3–7 cat years', min: 3, max: 7, per: 4, copy: 'The long prime: each cat year adds roughly four human years, and body condition decides how well the next decade goes.', actions: ['Schedule one wellness exam a year and keep vaccines current.', 'Weigh monthly; a lean cat at 5 is far easier to keep lean at 12.', 'Ask about dental scaling and start tooth brushing if your cat tolerates it.'] },
  { name: 'Mature', range: '7–11 cat years', min: 7, max: 11, per: 4, copy: 'Early aging is quiet in cats: weight, thirst and jumping height change before anything looks wrong.', actions: ['Ask your vet about senior bloodwork, blood pressure and a urine test this year.', 'Watch for weight loss and increased drinking — both are early kidney and thyroid signals.', 'Put a low step next to favourite high spots if the cat starts hesitating.'] },
  { name: 'Senior', range: '11–15 cat years', min: 11, max: 15, per: 4, copy: 'Health checks get closer together, and small home changes prevent a lot of discomfort.', actions: ['Move to a checkup every 6 months with bloodwork and blood pressure each time.', 'Keep food, water and litter on one floor, and add night lights.', 'Track weight weekly; muscle loss is easier to slow when it is caught early.'] },
  { name: 'Geriatric', range: '15+ cat years', min: 15, max: Infinity, per: 4, copy: 'An exceptional age that calls for comfort-first care and closer monitoring.', actions: ['Book a checkup every 4 months, or sooner if appetite or grooming changes.', 'Use warm bedding, low-sided litter trays and raised bowls to cut daily effort.', 'Ask your vet to review pain, kidney, thyroid and dental status together.'] }
];

var state = { mode: 'cat', home: 'indoor' };

function clamp(v, min, max, fallback) {
  var n = parseFloat(v);
  if (isNaN(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function toHuman(catYears) {
  if (catYears <= 0) return 0;
  if (catYears <= 1) return 15 * catYears;
  if (catYears <= 2) return 15 + 9 * (catYears - 1);
  return 24 + 4 * (catYears - 2);
}

function toCat(humanYears) {
  if (humanYears <= 0) return 0;
  if (humanYears <= 15) return humanYears / 15;
  if (humanYears <= 24) return 1 + (humanYears - 15) / 9;
  return 2 + (humanYears - 24) / 4;
}

function stageOf(catYears) {
  for (var i = STAGES.length - 1; i >= 0; i--) {
    if (catYears >= STAGES[i].min) return STAGES[i];
  }
  return STAGES[0];
}

function round1(n) { return Math.round(n * 10) / 10; }
function nice(n) { return n >= 100 ? Math.round(n) : round1(n); }

function yearsLabel(y) {
  if (y < 1) return Math.max(1, Math.round(y * 12)) + ' months';
  var whole = Math.floor(y);
  var months = Math.round((y - whole) * 12);
  if (months === 12) { whole += 1; months = 0; }
  return whole + ' year' + (whole === 1 ? '' : 's') + (months ? ' ' + months + ' mo' : '');
}

function buildGauge(catYears) {
  var wrap = $('#cc-gauge');
  if (!wrap.childNodes.length) {
    for (var i = 1; i <= 21; i++) {
      var cell = document.createElement('i');
      wrap.appendChild(cell);
    }
  }
  var lit = Math.min(21, Math.max(0, Math.round(catYears)));
  if (catYears > 0 && lit === 0) lit = 1;
  $$('.catcalc-gauge i').forEach(function (cell, idx) {
    var age = idx + 1;
    cell.setAttribute('data-lit', age <= lit ? '1' : '0');
    cell.setAttribute('data-past', age > 15 ? '1' : '0');
    cell.setAttribute('data-now', age === lit ? '1' : '0');
  });
  $('#cc-gauge-caption').textContent = lit + ' of 21 ticks lit · tick 1 = age 1, orange past 15';
}

function render() {
  var catYears, humanYears, label, detail;
  var home = HOMES[state.home];

  if (state.mode === 'kitten') {
    var months = clamp($('#cc-kitten').value, 0, 24, 6);
    catYears = months / 12;
    humanYears = toHuman(catYears);
    label = 'A ' + months + '-month-old kitten is about';
    detail = 'Kitten stage · about 1.25 human years per month in year one';
    $('#cc-mode-label').textContent = 'Kitten profile';
  } else if (state.mode === 'human') {
    var h = clamp($('#cc-human-in').value, 0, 120, 56);
    catYears = toCat(h);
    humanYears = h;
    label = 'A ' + h + '-year-old human is about';
    detail = 'That is roughly ' + yearsLabel(catYears) + ' in cat years';
    $('#cc-mode-label').textContent = 'Human age';
  } else {
    var y = clamp($('#cc-years').value, 0, 30, 7);
    var m = clamp($('#cc-months').value, 0, 11, 0);
    catYears = y + m / 12;
    humanYears = toHuman(catYears);
    label = 'A ' + yearsLabel(catYears) + '-old cat is about';
    var st = stageOf(catYears);
    detail = st.name + ' stage · about ' + st.per + ' human years per cat year here';
    $('#cc-mode-label').textContent = 'Cat profile';
  }

  humanYears = Math.max(0, humanYears);
  catYears = Math.max(0, catYears);

  $('#cc-result-label').textContent = label;
  $('#cc-human-out').textContent = humanYears < 10 ? round1(humanYears) : Math.round(humanYears);
  $('#cc-sub').textContent = detail;

  var stage = stageOf(catYears);
  $('#cc-stage').textContent = stage.name + ' · ' + stage.range;
  var list = $('#cc-actions');
  list.innerHTML = '';
  stage.actions.forEach(function (a) {
    var li = document.createElement('li');
    li.textContent = a;
    list.appendChild(li);
  });

  buildGauge(catYears);

  var pct = Math.min(100, Math.round((catYears / home.mid) * 100));
  $('#cc-bar').style.width = pct + '%';
  $('#cc-life-range').textContent = home.label;
  $('#cc-progress-note').textContent = 'Age ' + yearsLabel(catYears) + ' measured against a ' + home.mid + '-year ' + state.home + ' benchmark (' + pct + '% used).';

  state.catYears = catYears;
  state.humanYears = humanYears;
  state.stage = stage;
}

function setMode(mode) {
  state.mode = mode;
  $$('.catcalc-tabs button').forEach(function (b) {
    b.setAttribute('aria-selected', b.getAttribute('data-mode') === mode ? 'true' : 'false');
  });
  $$('.catcalc-panel').forEach(function (p) {
    var on = p.getAttribute('data-panel') === mode;
    if (on) { p.removeAttribute('hidden'); } else { p.setAttribute('hidden', ''); }
  });
  render();
}

$$('.catcalc-tabs button').forEach(function (b) {
  b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
});

$$('.catcalc-home-grid button').forEach(function (b) {
  b.addEventListener('click', function () {
    state.home = b.getAttribute('data-home');
    $$('.catcalc-home-grid button').forEach(function (o) {
      o.setAttribute('aria-pressed', o === b ? 'true' : 'false');
    });
    render();
  });
});

['#cc-years', '#cc-months', '#cc-kitten', '#cc-human-in'].forEach(function (sel) {
  var el = $(sel);
  if (el) el.addEventListener('input', render);
});

function updateEstimate() {
  var picks = ['#cc-teeth', '#cc-eyes', '#cc-coat'].map(function (s) { return $(s); });
  var chosen = picks.filter(function (s) { return s.value !== ''; });
  var out = $('#cc-estimate');
  if (chosen.length < 3) {
    out.textContent = chosen.length === 0 ? 'Choose all three clues' : chosen.length + ' of 3 clues chosen';
    return;
  }
  var lo = 0, hi = 0;
  chosen.forEach(function (s) {
    var o = s.options[s.selectedIndex];
    lo = Math.max(lo, parseFloat(o.getAttribute('data-min')));
    hi = hi === 0 ? parseFloat(o.getAttribute('data-max')) : Math.min(hi, parseFloat(o.getAttribute('data-max')));
  });
  if (hi < lo) { var t = lo; lo = hi; hi = t; }
  out.textContent = 'About ' + yearsLabel(lo) + ' to ' + yearsLabel(hi) + ' old';
}

['#cc-teeth', '#cc-eyes', '#cc-coat'].forEach(function (s) {
  var el = $(s);
  if (el) el.addEventListener('change', updateEstimate);
});

function flash(msg) {
  var el = $('#cc-status');
  el.textContent = msg;
  setTimeout(function () { el.textContent = ''; }, 2200);
}

function resultText() {
  return 'Cat age calculator: ' + $('#cc-human-out').textContent + ' human years (' +
    $('#cc-stage').textContent + '). ' + $('#cc-progress-note').textContent + ' https://agetails.com/cat-age-calculator/';
}

function copyText(text, okMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { flash(okMsg); }, function () { flash('Copy failed — select the number instead.'); });
  } else {
    var ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); flash(okMsg); } catch (e) { flash('Copy failed — select the number instead.'); }
    document.body.removeChild(ta);
  }
}

$('#cc-copy').addEventListener('click', function () { copyText(resultText(), 'Result copied'); });
$('#cc-link').addEventListener('click', function () {
  var url = new URL(window.location.href);
  url.searchParams.set('mode', state.mode);
  url.searchParams.set('home', state.home);
  if (state.mode === 'kitten') url.searchParams.set('months', $('#cc-kitten').value);
  else if (state.mode === 'human') url.searchParams.set('human', $('#cc-human-in').value);
  else {
    url.searchParams.set('years', $('#cc-years').value);
    url.searchParams.set('mo', $('#cc-months').value);
  }
  history.replaceState(null, '', url.toString());
  copyText(url.toString(), 'Link copied');
});

(function initFromUrl() {
  var p = new URLSearchParams(window.location.search);
  var home = p.get('home');
  if (home && HOMES[home]) {
    state.home = home;
    $$('.catcalc-home-grid button').forEach(function (o) {
      o.setAttribute('aria-pressed', o.getAttribute('data-home') === home ? 'true' : 'false');
    });
  }
  if (p.get('years')) $('#cc-years').value = p.get('years');
  if (p.get('mo')) $('#cc-months').value = p.get('mo');
  if (p.get('months')) $('#cc-kitten').value = p.get('months');
  if (p.get('human')) $('#cc-human-in').value = p.get('human');
  var mode = p.get('mode');
  setMode(mode === 'kitten' || mode === 'human' ? mode : 'cat');
})();
})(root)}catch(e){console.error('tool cat-age-calculator',e)}})();