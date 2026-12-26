const $ = q => document.querySelector(q);
const $$ = q => [...document.querySelectorAll(q)];
const video = $('#rotation');
const stage = $('.stage');
const angle = $('#angle');
const viewer = $('#viewer');
const dialog = $('#explain');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let autoPlay = !reduceMotion.matches;
let isVisible = true;
let drag = null;

function syncPlayback() {
  if (autoPlay && isVisible && !dialog.open && !document.hidden) {
    video.play().catch(() => {});
  } else {
    video.pause();
  }
}
function playbackUI() {
  const playing = !video.paused;
  $('#toggle use').setAttribute('href', playing ? '#pause' : '#play');
  $('#toggle').setAttribute('aria-label', playing ? 'Pause rotation' : 'Play rotation');
}
function drawAngle(a) {
  angle.value = Math.round(a);
  $('.timeline').style.setProperty('--fill', (a / 359 * 100) + '%');
  $('#degrees').textContent = angle.value + '°';
}
function tick() {
  if (video.paused) return;
  if (video.duration) drawAngle(video.currentTime / video.duration * 359);
  requestAnimationFrame(tick);
}
function seek(a) {
  if (!video.duration) return;
  autoPlay = false;
  video.pause();
  drawAngle(a);
  video.currentTime = Math.min(video.duration - 1 / 30, a * video.duration / 360);
}
video.addEventListener('play', () => { playbackUI(); tick(); });
video.addEventListener('pause', playbackUI);
video.addEventListener('seeked', () => {
  if (video.paused && video.duration) drawAngle(video.currentTime / video.duration * 360);
});
video.querySelector('source').addEventListener('error', () => {
  video.hidden = true;
  $('.fallback').hidden = false;
  $('.transport').hidden = true;
  stage.style.cursor = 'default';
});
$('#toggle').onclick = () => {
  autoPlay = video.paused;
  syncPlayback();
};
angle.oninput = () => seek(Number(angle.value));
stage.onpointerdown = e => {
  if (e.target.closest('button') || e.button !== 0 || !video.duration) return;
  stage.setPointerCapture(e.pointerId);
  drag = {x: e.clientX, origin: Number(angle.value)};
  stage.classList.add('drag');
  seek(drag.origin);
};
stage.onpointermove = e => {
  if (!drag) return;
  const delta = 360 * (e.clientX - drag.x) / stage.clientWidth;
  seek(((drag.origin + delta) % 360 + 360) % 360);
};
let current = 1;
const subjects = $$('[data-object]');
function cycle(delta) {
  current = (current + delta + subjects.length) % subjects.length;
  stage.style.setProperty('--shift', (1-current) * 100/3 + '%');
  subjects.forEach((b,i) => b.classList.toggle('current',i===current));
}
$('.subject-prev').onclick = () => cycle(-1);
$('.subject-next').onclick = () => cycle(1);
stage.onlostpointercapture = () => {
  drag = null;
  stage.classList.remove('drag');
};
new IntersectionObserver(([entry]) => {
  isVisible = entry.isIntersecting;
  syncPlayback();
}).observe(viewer);
document.addEventListener('visibilitychange', syncPlayback);
reduceMotion.onchange = () => { autoPlay = !reduceMotion.matches; syncPlayback(); };

function zoomUI() {
  const large = document.fullscreenElement || viewer.classList.contains('expanded');
  $('#zoom use').setAttribute('href', large ? '#shrink' : '#expand');
  $('#zoom').setAttribute('aria-label', large ? 'Close expanded turntable' : 'Expand turntable');
}
$('#zoom').onclick = async () => {
  if (document.fullscreenElement) return document.exitFullscreen();
  if (document.fullscreenEnabled) {
    try { await viewer.requestFullscreen(); return; } catch {}
  }
  viewer.classList.toggle('expanded');
  zoomUI();
};
document.addEventListener('fullscreenchange',zoomUI);
document.addEventListener('keydown',e => {
  if (e.key === 'Escape') { viewer.classList.remove('expanded'); zoomUI(); }
});
$('#details').onclick = () => { dialog.showModal(); syncPlayback(); };
dialog.onclose = syncPlayback;
$('dialog a').onclick = () => dialog.close();

const notes = {
  'PISR': 'Reflective objects photographed from multiple viewpoints. Each test object was held out during training.',
  'NeRSP': 'The hedgehog and squirrel are synthetic. The frog is a real capture. Each example comes from a held-out object.',
  'MVPol-Normals': 'Our capture set uses a fixed object split. Objects in the test set do not appear in training.',
  'DeepSfP': 'These objects were captured outdoors under cloudy skies. Compare broad curvature with the edges of fine relief.',
  'SfPUEL': 'These synthetic examples pair highly reflective surfaces with detailed geometry.',
  'SPW': 'These indoor scenes show a doorway, an atrium sign and a book return. Look for changes in surface orientation along the edges of each panel.'
};
function mark(group,active) {
  $$(group).forEach(b => b.setAttribute('aria-pressed',String(b === active)));
}
function imagePath(key,layer) {
  return './assets/samples/' + key + '-' + layer + '.webp';
}
function setReveal() {
  $('#pair').style.setProperty('--pos', $('#reveal').value + '%');
}
$('#reveal').oninput = setReveal;
function setMode(mode) {
  $('#pair').dataset.mode = mode;
  $('#reveal').disabled = mode !== 'split';
  mark('button[data-mode]', $('button[data-mode="' + mode + '"]'));
}
$$('button[data-mode]').forEach(b => b.onclick = () => setMode(b.dataset.mode));

function showSample(item) {
  const {label, key, dataset, mean, accuracy} = item;
  $('#sample-title').textContent = label;
  $('#sample-set').textContent = item.figure ? dataset + ' · Fig. ' + item.figure : dataset;
  $('#sample-note').textContent = notes[dataset];
  $('#mean').textContent = mean.toFixed(2) + '°';
  $('#accuracy').textContent = accuracy.toFixed(2) + '%';
  $('#intensity').src = imagePath(key,'intensity');
  $('#intensity').alt = 'Intensity preview of ' + label;
  $('#estimate').src = imagePath(key,'normal');
  $('#estimate').alt = 'Predicted surface normals for ' + label;
  mark('#thumbs button',$('[data-key="' + key + '"]'));
  $('#reveal').value = 46;
  setReveal();
}
function chooseDataset(first) {
  mark('#datasets button',$('[data-dataset="' + first.dataset + '"]'));
  $('#thumbs').replaceChildren();
  for (const item of examples.filter(e => e.dataset === first.dataset)) {
    const b = document.createElement('button');
    b.dataset.key = item.key;
    b.setAttribute('aria-label',item.label);
    b.title = item.label;
    const thumb = new Image();
    thumb.alt = '';
    thumb.src = imagePath(item.key,'normal');
    b.append(thumb);
    b.onclick = () => showSample(item);
    $('#thumbs').append(b);
  }
  showSample(first);
}
for (const name of Object.keys(notes)) {
  const b = document.createElement('button');
  b.dataset.dataset = name;
  b.textContent = name;
  b.onclick = () => chooseDataset(examples.find(e => e.dataset === name));
  $('#datasets').append(b);
}
chooseDataset(examples[0]);
setMode('split');
$$('[data-object]').forEach(b => {
  b.title = 'View single-view result';
  b.onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    viewer.classList.remove('expanded');
    zoomUI();
    chooseDataset(examples.find(e => e.key === b.dataset.object));
    setMode('split');
    if (location.hash === '#gallery') $('#gallery').scrollIntoView();
    else location.hash = 'gallery';
  };
});

const maps = $('#maps');
const mapLabels = {
  gt: 'Ground truth', 'sfp-wild': 'SfP-Wild', sfpuel: 'SfPUEL', sfpsnet: 'SfPSNet',
  ours: 'PolarDiTNormals-H', marigold: 'Marigold V2', moge: 'MoGe-2', metric3d: 'Metric3D-V2'
};
function zoomMaps(active, x = 0.5, y = 0.5) {
  // At 2.5x, center the selected point without exposing blank borders.
  const origin = v => Math.max(0, Math.min(1, (2.5 * v - 0.5) / 1.5)) * 100 + '%';
  maps.style.setProperty('--origin', origin(x) + ' ' + origin(y));
  maps.classList.toggle('zoomed', active);
  for (const b of maps.children) b.setAttribute('aria-pressed', String(active));
  $('#zoom-hint').textContent = active ? '2.5× · Select any map to reset.' : 'Select a detail to zoom all maps together.';
}
function showComparison(item, button) {
  const {key, label, mean} = item;
  mark('#compare-sets button', button);
  $('#view-name').textContent = item.figure ? label + ' · Fig. ' + item.figure : label;
  maps.replaceChildren();
  for (const [id, name] of Object.entries(mapLabels)) {
    const b = document.createElement('button');
    b.dataset.map = id;
    const frame = document.createElement('span');
    const img = new Image();
    img.src = id === 'ours' ? imagePath(key, 'normal') : './assets/comparisons/' + key + '-' + id + '.webp';
    img.alt = '';
    img.draggable = false;
    frame.append(img);
    const caption = document.createElement('span');
    const score = document.createElement('strong');
    const error = id === 'ours' ? mean : comparisonScores[key][id];
    score.textContent = id === 'gt' ? 'Reference' : error.toFixed(2) + '°';
    caption.append(name, score);
    b.append(frame, caption);
    b.onclick = e => {
      if (maps.classList.contains('zoomed')) return zoomMaps(false);
      if (!e.detail || e.target !== frame) return zoomMaps(true);
      const box = frame.getBoundingClientRect();
      zoomMaps(true, (e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    };
    maps.append(b);
  }
  zoomMaps(false);
}
for (const key of Object.keys(comparisonScores)) {
  const item = examples.find(example => example.key === key);
  const b = document.createElement('button');
  b.textContent = item.dataset;
  b.onclick = () => showComparison(item, b);
  $('#compare-sets').append(b);
}
$('#compare-sets button').click();

// PolarDiTNormals-H in Table 1 of the English manuscript.
const results = [
  [7.35,83.47,12.51,73.76,9.94,71.70,143.94],
  [7.01,84.64,12.39,74.40,10.15,70.45,174.07],
  [7.04,84.70,12.38,74.49,10.56,67.77,205.42],
  [7.14,84.56,12.40,74.52,10.94,65.01,236.00]
];
function displayScores(b) {
  mark('.steps button',b);
  const values = results[Number(b.dataset.step)-1];
  $('#latency').textContent = values[6].toFixed(2) + ' ms per image on SfPUEL';
  $('#scores').replaceChildren();
  ['SfPUEL','SPW','DeepSfP'].forEach((set,i) => {
    const row = $('#scores').insertRow();
    const header = document.createElement('th');
    header.scope = 'row';
    header.textContent = set;
    row.append(header);
    for (const j of [0,1]) {
      const val = values[2*i+j];
      const width = 100*val/(j ? 100 : 15);
      row.insertCell().innerHTML = '<div class="value"><strong>' + val.toFixed(2) + (j ? '%' : '°') +
        '</strong><span aria-hidden="true" class="track"><i style="width:' + width + '%"></i></span></div>';
    }
  });
}
$$('.steps button').forEach(b => b.onclick = () => displayScores(b));
displayScores($('[data-step="3"]'));
function sectionNav() {
  let current = 'overview';
  for (const id of ['gallery','comparisons','benchmarks']) {
    if ($('#'+id).getBoundingClientRect().top <= innerHeight*.36) current = id;
  }
  if (innerHeight+scrollY >= document.documentElement.scrollHeight-2) current = 'benchmarks';
  for (const link of $$('nav a')) {
    if(link.hash === '#'+current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll',sectionNav,{passive:true});
sectionNav();
