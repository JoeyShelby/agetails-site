(function(){var root=document.querySelector('[data-gf-tool="dog-age-calculator"]');if(!root)return;try{(function(root){
const SIZE_DATA = {
  toy: { short: 'under 10 lb', midpoint: 5, slope: 4, life: [14, 16] },
  small: { short: '10–25 lb', midpoint: 17.5, slope: 5, life: [12, 16] },
  medium: { short: '25–50 lb', midpoint: 37.5, slope: 5.5, life: [10, 14] },
  large: { short: '50–90 lb', midpoint: 70, slope: 6, life: [9, 13] },
  giant: { short: '90+ lb', midpoint: 110, slope: 6.5, life: [7, 11] }
};

const WEIGHT_ANCHORS = [
  { lb: 5, slope: 4 },
  { lb: 17.5, slope: 5 },
  { lb: 37.5, slope: 5.5 },
  { lb: 70, slope: 6 },
  { lb: 110, slope: 6.5 }
];

const BREEDS = {
  'labrador-retriever': { name: 'Labrador Retriever', size: 'large', life: [10, 12] },
  'golden-retriever': { name: 'Golden Retriever', size: 'large', life: [10, 12] },
  'german-shepherd': { name: 'German Shepherd', size: 'large', life: [9, 13] },
  'french-bulldog': { name: 'French Bulldog', size: 'small', life: [10, 12] },
  poodle: { name: 'Poodle', size: 'medium', life: [12, 15] },
  beagle: { name: 'Beagle', size: 'medium', life: [12, 15] },
  'border-collie': { name: 'Border Collie', size: 'medium', life: [12, 15] },
  'siberian-husky': { name: 'Siberian Husky', size: 'medium', life: [12, 14] },
  'pembroke-welsh-corgi': { name: 'Pembroke Welsh Corgi', size: 'medium', life: [12, 15] },
  'shiba-inu': { name: 'Shiba Inu', size: 'small', life: [13, 16] },
  chihuahua: { name: 'Chihuahua', size: 'toy', life: [14, 18] },
  pomeranian: { name: 'Pomeranian', size: 'toy', life: [12, 16] },
  'doberman-pinscher': { name: 'Doberman Pinscher', size: 'large', life: [10, 12] },
  'great-dane': { name: 'Great Dane', size: 'giant', life: [8, 10] },
  rottweiler: { name: 'Rottweiler', size: 'large', life: [8, 10] },
  pug: { name: 'Pug', size: 'small', life: [12, 15] },
  schnauzer: { name: 'Schnauzer', size: 'small', life: [12, 15] },
  samoyed: { name: 'Samoyed', size: 'medium', life: [12, 14] },
  'alaskan-malamute': { name: 'Alaskan Malamute', size: 'large', life: [10, 14] },
  'mixed-breed': { name: 'Mixed breed', size: 'medium', life: [10, 14] }
};

const BREED_PARAM_ALIASES = { labrador: 'labrador-retriever' };
const BREED_URL_ALIASES = { 'labrador-retriever': 'labrador' };

const STAGES = [
  { name: 'Puppy', range: 'ages 0–1', min: 0, max: 1, copy: 'A fast-growth stage built around safe exploration, social learning, and a complete vaccination plan.', actions: ['Finish the puppy vaccine visits your veterinarian has scheduled.', 'Feed a complete puppy formula in portions matched to steady growth.', 'Practice short, positive handling and socialization sessions every day.'] },
  { name: 'Junior', range: 'ages 1–2', min: 1, max: 3, copy: 'Physical growth is slowing while adult routines, training, and body condition are still taking shape.', actions: ['Book an annual wellness exam and discuss spay or neuter timing.', 'Transition to an adult maintenance formula when your vet recommends it.', 'Use daily sniffing walks and joint-safe play to build lasting fitness.'] },
  { name: 'Adult', range: 'ages 3–6', min: 3, max: 7, copy: 'The prime adult years, when consistent prevention and a lean body condition protect long-term health.', actions: ['Schedule a wellness exam every 12 months.', 'Keep meals measured and adjust portions before the ribs disappear.', 'Ask about dental cleaning and every preventive due this year.'] },
  { name: 'Mature', range: 'ages 7–10', min: 7, max: 11, copy: 'Early aging changes can be subtle, so mobility, weight, dental health, and lab results deserve closer attention.', actions: ['Schedule a wellness exam every 6–12 months.', 'Ask your vet about senior bloodwork and a urine test this year.', 'Discuss joint support and lower-impact exercise if play is slowing down.'] },
  { name: 'Senior', range: 'ages 11–14', min: 11, max: 15, copy: 'A higher-risk life stage where routine screening can catch pain, organ changes, and dental disease sooner.', actions: ['Schedule a wellness exam every 6 months.', 'Review dental care plus kidney, heart, and joint screening at this visit.', 'Change to a senior formula only after a veterinary or nutrition review.'] },
  { name: 'Geriatric', range: 'ages 15+', min: 15, max: Infinity, copy: 'An exceptional age that calls for close comfort monitoring, frequent checkups, and practical daily support.', actions: ['Schedule a checkup every 4–6 months or sooner if appetite changes.', 'Track weight, water intake, and mobility every week.', 'Ask your vet for a comfort plan and a food texture your dog can chew easily.'] }
];

const PUPPY_STAGES = [
  { name: 'Neonate', range: 'weeks 0–2', min: 0, max: 2, copy: 'Eyes and ears are mostly closed; warmth, feeding, and gentle handling dominate this stage.' },
  { name: 'Transitional', range: 'weeks 2–4', min: 2, max: 3, copy: 'Eyes and ears open, and early balance, movement, and social exposure begin.' },
  { name: 'Socialization', range: 'weeks 3–16', min: 3, max: 16.01, copy: 'A key window for safe, positive exposure to people, sounds, surfaces, handling, and other dogs.' },
  { name: 'Juvenile', range: 'weeks 16–26', min: 16.01, max: 26, copy: 'Puppy teeth are giving way to adult teeth, and household routines and training should become more consistent.' },
  { name: 'Adolescent', range: 'months 6–18', min: 26, max: 78.01, copy: 'Growth continues while confidence, training, and social behavior are tested; consistency matters more than perfection.' }
];

const PUPPY_MILESTONES = [
  'Eyes open around 10–14 days after birth.',
  'Weaning begins around 6–8 weeks.',
  'Vaccinations commonly start at 6–8 weeks.',
  'Socialization window is broadly 3–16 weeks.',
  'Baby teeth are usually replaced around 12–16 weeks.',
  'Sexual maturity varies by body size, roughly 6–18 months.'
];

const calc = root.querySelector('.agecalc');
if (calc) {
  const modeButtons = Array.from(root.querySelectorAll('[data-calc-mode]'));
  const modePanels = Array.from(root.querySelectorAll('[data-calc-panel]'));
  const modeLabel = root.querySelector('#agecalc-mode-label');
  const yearsInput = root.querySelector('#dog-age-years');
  const monthsInput = root.querySelector('#dog-age-months');
  const humanYearsInput = root.querySelector('#human-age-years');
  const humanMonthsInput = root.querySelector('#human-age-months');
  const puppyWeeksInput = root.querySelector('#puppy-age-weeks');
  const puppyMonthsInput = root.querySelector('#puppy-age-months');
  const breedSelect = root.querySelector('#dog-breed');
  const sizeButtons = Array.from(root.querySelectorAll('[data-size]'));
  const weightValue = root.querySelector('#dog-weight-value');
  const weightUnitLabel = root.querySelector('#weight-unit-label');
  const weightUnitButtons = Array.from(root.querySelectorAll('[data-weight-unit]'));
  const estimateSelects = [root.querySelector('#self-teeth'), root.querySelector('#self-eyes'), root.querySelector('#self-coat')];
  const estimatedRangeOutput = root.querySelector('#estimated-range');
  const resultLabel = root.querySelector('#result-label');
  const humanOutput = root.querySelector('#human-years');
  const resultUnit = root.querySelector('#result-unit');
  const stageOutput = root.querySelector('#life-stage');
  const stageRange = root.querySelector('#life-stage-range');
  const stageCopy = root.querySelector('#life-stage-copy');
  const contextOutput = root.querySelector('#dog-age-context');
  const weightBasis = root.querySelector('#weight-basis');
  const progressLabel = root.querySelector('#life-progress-label');
  const progressBar = root.querySelector('#life-progress-bar');
  const progressCopy = root.querySelector('#life-progress-copy');
  const actionLabel = root.querySelector('#action-label');
  const actionsOutput = root.querySelector('#stage-actions');
  const breedNote = root.querySelector('#breed-note');
  const copyButton = root.querySelector('#copy-result');
  const saveButton = root.querySelector('#save-image');
  const copyStatus = root.querySelector('#copy-status');
  let currentMode = 'dog';
  let currentSize = 'medium';
  let currentBreed = '';
  let weightUnit = 'lb';
  let estimatedRange = null;
  let lastCalculation = null;

  const validSize = (size) => Boolean(SIZE_DATA[size]);
  const validBreed = (breed) => Boolean(BREEDS[breed]);
  const cleanNumber = (value, fallback, max, min = 0) => {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
  };
  const formatNumber = (value, decimals = 1) => {
    const rounded = Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  };
  const dogToHuman = (age, slope) => age <= 0 ? 0 : age <= 1 ? 15 * age : age <= 2 ? 15 + 9 * (age - 1) : 24 + slope * (age - 2);
  const humanToDog = (age, slope) => age <= 0 ? 0 : age <= 15 ? age / 15 : age <= 24 ? 1 + (age - 15) / 9 : 2 + (age - 24) / slope;
  const stageForAge = (age) => STAGES.find((stage) => age >= stage.min && age < stage.max) || STAGES[STAGES.length - 1];
  const puppyStageForWeeks = (weeks) => PUPPY_STAGES.find((stage) => weeks >= stage.min && weeks < stage.max) || PUPPY_STAGES[PUPPY_STAGES.length - 1];

  function sizeFromWeight(lb) {
    if (lb < 10) return 'toy';
    if (lb <= 25) return 'small';
    if (lb <= 50) return 'medium';
    if (lb <= 90) return 'large';
    return 'giant';
  }

  function slopeFromWeight(lb) {
    if (lb <= WEIGHT_ANCHORS[0].lb) return WEIGHT_ANCHORS[0].slope;
    if (lb >= WEIGHT_ANCHORS[WEIGHT_ANCHORS.length - 1].lb) return WEIGHT_ANCHORS[WEIGHT_ANCHORS.length - 1].slope;
    for (let index = 0; index < WEIGHT_ANCHORS.length - 1; index += 1) {
      const left = WEIGHT_ANCHORS[index];
      const right = WEIGHT_ANCHORS[index + 1];
      if (lb <= right.lb) {
        return left.slope + (lb - left.lb) / (right.lb - left.lb) * (right.slope - left.slope);
      }
    }
    return SIZE_DATA[currentSize].slope;
  }

  function exactWeightLb() {
    const value = Number.parseFloat(weightValue.value);
    if (!Number.isFinite(value) || value <= 0) return null;
    return weightUnit === 'kg' ? value * 2.2046226218 : value;
  }

  function currentWeightModel() {
    const exactLb = exactWeightLb();
    if (exactLb) {
      const band = sizeFromWeight(exactLb);
      return {
        band,
        slope: slopeFromWeight(exactLb),
        exactLb,
        basis: 'Weight basis: exact ' + formatNumber(Number.parseFloat(weightValue.value), 1) + ' ' + weightUnit + ' (' + formatNumber(exactLb, 1) + ' lb); slope ' + formatNumber(slopeFromWeight(exactLb), 1) + ' by linear interpolation.'
      };
    }
    return {
      band: currentSize,
      slope: SIZE_DATA[currentSize].slope,
      exactLb: null,
      basis: 'Weight basis: ' + SIZE_DATA[currentSize].short + ' band midpoint, slope ' + formatNumber(SIZE_DATA[currentSize].slope, 1) + '.'
    };
  }

  function updateSizeButtons() {
    sizeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.size === currentSize)));
    weightUnitButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.weightUnit === weightUnit)));
    weightUnitLabel.textContent = weightUnit;
  }

  function updateMode(mode) {
    currentMode = mode;
    modeButtons.forEach((button) => button.setAttribute('aria-selected', String(button.dataset.calcMode === mode)));
    modePanels.forEach((panel) => { panel.hidden = panel.dataset.calcPanel !== mode; });
    modeLabel.textContent = mode === 'dog' ? 'Dog profile' : mode === 'human' ? 'Human age input' : 'Puppy profile';
    update();
  }

  function syncUrl(age) {
    if (currentMode !== 'dog' || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    params.set('age', formatNumber(Number(age.toFixed(2)), 2));
    params.set('size', currentSize);
    if (currentBreed) params.set('breed', BREED_URL_ALIASES[currentBreed] || currentBreed);
    else params.delete('breed');
    window.history.replaceState({}, '', window.location.pathname + '?' + params.toString());
  }

  function setActions(items) {
    actionsOutput.replaceChildren();
    items.forEach((action) => {
      const item = document.createElement('li');
      item.textContent = action;
      actionsOutput.appendChild(item);
    });
  }

  function setNumber(value, unit, isRange) {
    humanOutput.textContent = value;
    humanOutput.classList.toggle('agecalc-number-range', Boolean(isRange));
    resultUnit.textContent = unit;
  }

  function update() {
    const model = currentWeightModel();
    currentSize = model.band;
    updateSizeButtons();
    const size = SIZE_DATA[model.band];
    const breed = currentBreed ? BREEDS[currentBreed] : null;
    const lifespan = breed ? breed.life : size.life;
    let ageForStage = 0;
    let ageForProgress = 0;
    let displayValue = '0';
    let displayUnit = 'human years';
    let displayLabel = 'Human-equivalent age';
    let context = '';
    let stage;
    let actions;

    if (currentMode === 'human') {
      const humanAge = cleanNumber(humanYearsInput.value, 0, 150) + Math.floor(cleanNumber(humanMonthsInput.value, 0, 11)) / 12;
      const dogAge = humanToDog(humanAge, model.slope);
      const dogYears = Math.floor(dogAge);
      const dogMonths = Math.round((dogAge - dogYears) * 12);
      ageForStage = dogAge;
      ageForProgress = dogAge;
      displayValue = formatNumber(dogAge, 1);
      displayUnit = 'dog years';
      displayLabel = 'Equivalent dog age';
      context = '≈ ' + dogYears + ' years ' + dogMonths + ' months · Reverse-solved with the same formula on this page.';
      stage = stageForAge(dogAge);
      actions = stage.actions;
    } else if (currentMode === 'puppy') {
      const puppyWeeks = Math.min(78, cleanNumber(puppyWeeksInput.value, 0, 78) + cleanNumber(puppyMonthsInput.value, 0, 18) * 4.345);
      const puppyYears = puppyWeeks / 52.1775;
      ageForStage = puppyYears;
      ageForProgress = puppyYears;
      displayValue = formatNumber(15 * puppyYears, 1);
      displayUnit = 'human years';
      displayLabel = 'Human-equivalent age';
      context = formatNumber(puppyWeeks, 1) + ' weeks old · Development milestone view';
      stage = puppyStageForWeeks(puppyWeeks);
      actions = PUPPY_MILESTONES;
    } else {
      const years = Math.floor(cleanNumber(yearsInput.value, 0, 30));
      const months = Math.floor(cleanNumber(monthsInput.value, 0, 11));
      const dogAge = Math.min(30, years + months / 12);
      const midpoint = estimatedRange ? (estimatedRange.low + estimatedRange.high) / 2 : dogAge;
      ageForStage = estimatedRange ? midpoint : dogAge;
      ageForProgress = estimatedRange ? midpoint : dogAge;
      if (estimatedRange) {
        const humanLow = Math.round(dogToHuman(estimatedRange.low, model.slope));
        const humanHigh = Math.round(dogToHuman(estimatedRange.high, model.slope));
        displayValue = humanLow === humanHigh ? String(humanLow) : humanLow + '–' + humanHigh;
        context = 'Estimated dog age ' + formatNumber(estimatedRange.low, 1) + '–' + formatNumber(estimatedRange.high, 1) + ' years · midpoint used for stage and progress.';
      } else {
        displayValue = String(Math.round(dogToHuman(dogAge, model.slope)));
        context = (dogAge === 0 ? 'Less than 1 year old' : formatNumber(dogAge, 2) + '-year-old dog') + ' · ' + size.short + (breed ? ' · ' + breed.name : '');
      }
      stage = stageForAge(ageForStage);
      actions = stage.actions;
    }

    const progress = Math.min(100, Math.max(0, Math.round(ageForProgress / ((lifespan[0] + lifespan[1]) / 2) * 100)));
    resultLabel.textContent = displayLabel;
    setNumber(displayValue, displayUnit, displayValue.includes('–'));
    contextOutput.textContent = context;
    weightBasis.textContent = model.basis;
    stageOutput.textContent = stage.name;
    stageRange.textContent = stage.range;
    stageCopy.textContent = stage.copy;
    progressLabel.textContent = progress + '%';
    progressBar.style.width = progress + '%';
    progressCopy.textContent = 'About ' + progress + '% of a typical ' + lifespan[0] + '–' + lifespan[1] + ' year lifespan' + (breed ? ' for this breed.' : ' for this size.');
    actionLabel.textContent = currentMode === 'puppy' ? 'Puppy milestones' : 'What to do in this stage';
    setActions(actions);
    breedNote.textContent = breed ? 'Typical lifespan: ' + lifespan[0] + '–' + lifespan[1] + ' years. Size starts at the breed default and can be adjusted.' : 'Choose a breed to use its typical lifespan and default size.';
    lastCalculation = { mode: currentMode, label: displayLabel, value: displayValue, unit: displayUnit, context, stage: stage.name, stageRange: stage.range, progress, progressCopy: progressCopy.textContent, weightBasis: model.basis, actions };
    syncUrl(ageForProgress);
  }

  function resetEstimate() {
    estimatedRange = null;
    estimatedRangeOutput.textContent = 'Choose all three clues';
    estimateSelects.forEach((select) => { select.value = ''; });
  }

  function applyEstimate() {
    const chosen = estimateSelects.map((select) => select.options[select.selectedIndex]);
    if (chosen.some((option) => !option || !option.dataset.min)) {
      estimatedRangeOutput.textContent = 'Choose all three clues';
      estimatedRange = null;
      update();
      return;
    }
    const lows = chosen.map((option) => Number(option.dataset.min));
    const highs = chosen.map((option) => Number(option.dataset.max));
    let low = Math.max(...lows);
    let high = Math.min(...highs);
    let mixed = false;
    if (low >= high) {
      low = Math.min(...lows);
      high = Math.max(...highs);
      mixed = true;
    }
    estimatedRange = { low, high, mixed };
    estimatedRangeOutput.textContent = formatNumber(low, 1) + '–' + formatNumber(high, 1) + ' years' + (mixed ? ' (broad range)' : '');
    const midpoint = (low + high) / 2;
    yearsInput.value = String(Math.floor(midpoint));
    monthsInput.value = String(Math.round((midpoint - Math.floor(midpoint)) * 12));
    update();
  }

  modeButtons.forEach((button) => {
    button.addEventListener('click', () => updateMode(button.dataset.calcMode));
  });

  sizeButtons.forEach((button) => button.addEventListener('click', () => {
    if (!validSize(button.dataset.size)) return;
    currentSize = button.dataset.size;
    weightValue.value = '';
    estimatedRange = null;
    update();
  }));

  [yearsInput, monthsInput].forEach((input) => input.addEventListener('input', () => { estimatedRange = null; update(); }));
  [humanYearsInput, humanMonthsInput, puppyWeeksInput, puppyMonthsInput, weightValue].forEach((input) => input.addEventListener('input', update));

  weightUnitButtons.forEach((button) => button.addEventListener('click', () => {
    const nextUnit = button.dataset.weightUnit;
    if (nextUnit === weightUnit) return;
    const currentValue = Number.parseFloat(weightValue.value);
    if (Number.isFinite(currentValue)) {
      weightValue.value = formatNumber(nextUnit === 'kg' ? currentValue / 2.2046226218 : currentValue * 2.2046226218, 1);
    }
    weightUnit = nextUnit;
    update();
  }));

  estimateSelects.forEach((select) => select.addEventListener('change', applyEstimate));

  breedSelect.addEventListener('change', () => {
    currentBreed = validBreed(breedSelect.value) ? breedSelect.value : '';
    if (currentBreed && !exactWeightLb()) currentSize = BREEDS[currentBreed].size;
    update();
  });

  copyButton.addEventListener('click', async () => {
    const summary = [
      'AgeTails dog age estimate',
      contextOutput.textContent,
      resultLabel.textContent + ': ' + humanOutput.textContent + ' ' + resultUnit.textContent,
      (currentMode === 'puppy' ? 'Development stage: ' : 'Life stage: ') + stageOutput.textContent + ' (' + stageRange.textContent + ')',
      progressCopy.textContent,
      weightBasis.textContent,
      actionLabel.textContent + ':',
      ...Array.from(actionsOutput.querySelectorAll('li')).map((item) => '- ' + item.textContent),
      'Estimate from AgeTails.com'
    ].join('\n');
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(summary);
      else throw new Error('clipboard unavailable');
    } catch (error) {
      const helper = document.createElement('textarea');
      helper.value = summary;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      helper.remove();
    }
    copyStatus.textContent = 'Copied';
    window.setTimeout(() => { copyStatus.textContent = ''; }, 1800);
  });

  function drawCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#FBF8F3';
    ctx.fillRect(0, 0, 1200, 630);
    ctx.fillStyle = '#F3EEE5';
    ctx.beginPath();
    ctx.arc(1080, 76, 210, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2F6B4F';
    ctx.beginPath();
    ctx.roundRect(78, 60, 52, 52, 12);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px system-ui, sans-serif';
    ctx.fillText('A', 95, 98);
    ctx.fillStyle = '#23201C';
    ctx.font = '700 28px system-ui, sans-serif';
    ctx.fillText('AgeTails', 146, 96);
    ctx.fillStyle = '#6E675E';
    ctx.font = '700 18px system-ui, sans-serif';
    ctx.fillText(lastCalculation ? lastCalculation.label.toUpperCase() : 'HUMAN-EQUIVALENT AGE', 78, 178);
    const value = lastCalculation ? lastCalculation.value : humanOutput.textContent;
    const unit = lastCalculation ? lastCalculation.unit : resultUnit.textContent;
    ctx.fillStyle = '#23201C';
    ctx.font = (value.length > 5 ? '700 112px' : '700 156px') + ' system-ui, sans-serif';
    ctx.fillText(value, 75, 322);
    const valueWidth = ctx.measureText(value).width;
    ctx.fillStyle = '#958D82';
    ctx.font = '400 24px system-ui, sans-serif';
    ctx.fillText(unit, 75 + valueWidth + 16, 314);
    ctx.fillStyle = '#23201C';
    ctx.font = '700 29px system-ui, sans-serif';
    ctx.fillText(stageOutput.textContent, 80, 386);
    ctx.fillStyle = '#6E675E';
    ctx.font = '400 18px system-ui, sans-serif';
    ctx.fillText(stageRange.textContent, 80 + ctx.measureText(stageOutput.textContent).width + 76, 386);
    ctx.fillStyle = '#23201C';
    ctx.font = '700 16px system-ui, sans-serif';
    ctx.fillText('ESTIMATED LIFE JOURNEY', 80, 446);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#2F6B4F';
    ctx.fillText(progressLabel.textContent, 1120, 446);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#E7E0D5';
    ctx.beginPath();
    ctx.roundRect(80, 464, 1040, 12, 6);
    ctx.fill();
    ctx.fillStyle = '#2F6B4F';
    const barWidth = Math.max(12, 1040 * (lastCalculation ? lastCalculation.progress : 0) / 100);
    ctx.beginPath();
    ctx.roundRect(80, 464, barWidth, 12, 6);
    ctx.fill();
    ctx.fillStyle = '#6E675E';
    ctx.font = '400 17px system-ui, sans-serif';
    ctx.fillText(progressCopy.textContent, 80, 510);
    ctx.fillStyle = '#23201C';
    ctx.font = '700 18px system-ui, sans-serif';
    ctx.fillText('AgeTails', 80, 575);
    ctx.fillStyle = '#6E675E';
    ctx.font = '400 17px system-ui, sans-serif';
    ctx.fillText('agetails.com', 162, 575);
    return canvas;
  }

  saveButton.addEventListener('click', () => {
    const canvas = drawCanvas();
    if (!canvas) {
      copyStatus.textContent = 'Image unavailable';
      return;
    }
    canvas.toBlob((blob) => {
      if (!blob) {
        copyStatus.textContent = 'Image unavailable';
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'agetails-dog-age.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      copyStatus.textContent = 'Image saved';
      window.setTimeout(() => { copyStatus.textContent = ''; }, 1800);
    }, 'image/png');
  });

  const params = new URLSearchParams(window.location.search);
  const rawAge = Number.parseFloat(params.get('age'));
  const paramAge = Number.isFinite(rawAge) ? Math.min(30, Math.max(0, rawAge)) : 7;
  yearsInput.value = String(Math.floor(paramAge));
  monthsInput.value = String(Math.round((paramAge - Math.floor(paramAge)) * 12));
  const paramSize = params.get('size');
  const rawBreed = params.get('breed') || '';
  const paramBreed = BREED_PARAM_ALIASES[rawBreed] || rawBreed;
  if (validBreed(paramBreed)) {
    currentBreed = paramBreed;
    breedSelect.value = paramBreed;
    currentSize = BREEDS[paramBreed].size;
  }
  if (validSize(paramSize)) currentSize = paramSize;
  updateSizeButtons();
  updateMode('dog');
}
})(root)}catch(e){console.error('tool dog-age-calculator',e)}})();