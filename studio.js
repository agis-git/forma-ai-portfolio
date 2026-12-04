'use strict';
const forms = ['Orbital Knot', 'Folded Orbit', 'Twisted Loop'];
let form = 0;
const caption = document.querySelector('.specimen figcaption > div');
caption.setAttribute('aria-live', 'polite');
document.querySelector('#cycle').addEventListener('click', () => {
  form = (form + 1) % forms.length;
  document.querySelector('#sculpture').src = 'form-' + (form + 1) + '.webp';
  document.querySelector('#form-name').textContent = 'Sculpture 0' + (form + 1) + ' / 03';
  document.querySelector('#form-title').textContent = forms[form];
});

function drawWaves(canvas, phase) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width = 900, h = canvas.height = 480;
  const fill = ctx.createLinearGradient(0, 0, w, h);
  fill.addColorStop(0, '#1e1222');
  fill.addColorStop(0.55, '#45221f');
  fill.addColorStop(1, '#201522');
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, w, h);
  for (let row = 0; row < 100; row++) {
    const t = row / 100;
    ctx.beginPath();
    for (let x = -4; x <= w + 4; x += 3) {
      const u = x / w;
      const crest = Math.sin(u * 7.6 + t * 5 + phase) * (65 + 52 * Math.cos(t * 4 + u * 5));
      const y = 55 + t * 415 + crest + 64 * Math.cos(u * 4.7 - t * 5.2 + phase * .4) - u * 69;
      if (x === -4) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'hsl(' + (16 + t * 14) + ', 89%, ' + (48 + Math.sin(t * Math.PI) * 25) + '%)';
    ctx.lineWidth = 1.65;
    ctx.stroke();
  }
}
drawWaves(document.querySelector('#wave-thumb'), 0.3);

const dialog = document.querySelector('#demo');
dialog.setAttribute('aria-labelledby', 'demo-title');
const body = document.querySelector('#demo-body');
function artDemo() {
  body.innerHTML = '<canvas aria-label="Interactive landscape made of orange lines"></canvas><label class="control">Wave phase <input type="range" min="0" max="100" value="10"></label>';
  const range = body.querySelector('input');
  const update = () => drawWaves(body.querySelector('canvas'), Number(range.value) * .03);
  range.addEventListener('input', update);
  update();
}
function codeDemo() {
  body.innerHTML = '<div class="sample"><strong>Studio Forma</strong>Component preview</div><p>Choose a swatch to change the CSS color value.</p><div class="palette"></div><code class="snippet" aria-live="polite"></code>';
  const colors = [['#93afff', 'Blue'], ['#b2edc0', 'Green'], ['#ffc79d', 'Orange']];
  const palette = body.querySelector('.palette');
  function choose(color, active) {
    body.querySelector('.sample').style.setProperty('--sample', color);
    body.querySelector('code').textContent = 'color: ' + color + ';';
    for (const button of palette.children) {
      button.setAttribute('aria-pressed', String(button === active));
      button.textContent = button === active ? '✓' : '';
    }
  }
  for (const [color, label] of colors) {
    const button = document.createElement('button');
    button.className = 'swatch';
    button.style.background = color;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => choose(color, button));
    palette.append(button);
  }
  choose(colors[0][0], palette.firstChild);
}
function flowDemo() {
  body.innerHTML = '<p>Start with this sample note and follow it through to a finished brief.</p><div class="brief" aria-live="polite"><strong></strong><p></p></div><button class="primary button"></button>';
  const steps = [
    ['Original note', '“I need a page for the exhibition. People should be able to browse the artwork on their phones and see when the show opens.”', 'Identify the goal'],
    ['Goal and audience', 'Exhibition visitors browsing on their phones need a preview of the artwork and the opening hours.', 'Create the brief'],
    ['Final brief', 'Design a mobile-first exhibition page with a gallery, artwork captions, dates, and opening hours.', 'Start again']
  ];
  let step = 0;
  const button = body.querySelector('button');
  function render() {
    body.querySelector('.brief strong').textContent = steps[step][0];
    body.querySelector('.brief p').textContent = steps[step][1];
    button.textContent = steps[step][2];
  }
  button.addEventListener('click', () => { step = (step + 1) % steps.length; render(); });
  render();
}
function makePoster(canvas, title, ink) {
  canvas.width = 700;
  canvas.height = 880;
  const g = canvas.getContext('2d');
  g.fillStyle = '#f1ead6';
  g.fillRect(0, 0, 700, 880);
  g.fillStyle = ink;
  g.fillRect(35, 40, 630, 572);
  g.save();
  g.beginPath();
  g.rect(35, 40, 630, 572);
  g.clip();
  g.translate(351, 330);
  g.rotate(-0.49);
  for (let x = -410; x < 410; x += 8) {
    const height = 145 + 110 * Math.cos(x / 88) + 32 * Math.sin(x / 38);
    g.strokeStyle = '#f1ead6';
    g.lineWidth = 3.8;
    g.beginPath();
    g.moveTo(x, -height);
    g.bezierCurveTo(x + 135, -88, x - 135, 85, x, height);
    g.stroke();
  }
  g.restore();
  g.fillStyle = '#20201c';
  g.font = '17px Consolas, monospace';
  g.fillText('FORMA / AI', 37, 661);
  g.textAlign = 'right';
  g.fillText('STUDIO EDITIONS', 663, 661);
  g.textAlign = 'left';
  const display = title.trim() || 'Afterimage';
  let size = 108;
  do { g.font = 'italic ' + size + 'px Georgia, serif'; size--; } while (g.measureText(display).width > 628 && size > 12);
  g.fillText(display, 32, 792, 628);
  g.fillRect(36, 825, 628, 2);
}
function downloadCanvas(canvas, filename) {
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = filename;
  link.click();
}
function posterDemo() {
  body.innerHTML = '<canvas class="poster-preview" aria-label="Custom art print preview"></canvas><label class="field">Print title<input id="print-title" type="text" value="Afterimage" maxlength="36"></label><div class="poster-controls"><label class="field">Print ink<select id="ink"><option value="#4759a8">Ultramarine</option><option value="#b34927">Burnt orange</option><option value="#34634b">Forest green</option></select></label><button class="button primary">Download PNG</button></div>';
  const canvas = body.querySelector('canvas'), title = body.querySelector('input'), ink = body.querySelector('select');
  const paint = () => makePoster(canvas, title.value, ink.value);
  title.addEventListener('input', paint);
  ink.addEventListener('change', paint);
  body.querySelector('button').addEventListener('click', () => downloadCanvas(canvas, 'forma-art-print.png'));
  paint();
}
function paintPosterCover() {
  const c = document.querySelector('#poster-thumb');
  c.width = 900; c.height = 469;
  const g = c.getContext('2d');
  g.fillStyle = '#a4a7b3'; g.fillRect(0, 0, c.width, c.height);
  for (const [x, y, angle, shade, title] of [[295, 261, -.24, '#aa492d', 'Overtone'], [590, 234, .13, '#4658a4', 'Afterimage']]) {
    const sheet = document.createElement('canvas');
    makePoster(sheet, title, shade);
    g.save(); g.translate(x, y); g.rotate(angle);
    g.shadowColor = '#1c1b2a80'; g.shadowBlur = 19; g.shadowOffsetY = 12;
    g.drawImage(sheet, -172, -216, 344, 432); g.restore();
  }
}
function paintSignalCover() {
  const c = document.querySelector('#signal-thumb');
  c.width = 900; c.height = 469;
  const g = c.getContext('2d');
  g.fillStyle = '#1e332b'; g.fillRect(0, 0, c.width, c.height);
  for (let x = 7; x < c.width; x += 13) for (let y = 7; y < c.height; y += 13) {
    g.fillStyle = '#536758'; g.fillRect(x, y, 1.5, 1.5);
  }
  for (let i = 0; i < 58; i++) {
    g.beginPath();
    for (let x = -5; x <= 910; x += 3) {
      const t = x / 900, peak = Math.pow(Math.sin(Math.PI * Math.max(0,Math.min(1,t))), 1.15);
      const y = 250 + (i - 29) * 2.9 + peak * (104 * Math.sin(t * 14 + i * .06) + 40 * Math.sin(t * 23 - i * .11));
      if(x === -5) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.strokeStyle = 'hsl(' + (66 + i * .5) + ' 45% ' + (50 + i * .55) + '%)';
    g.lineWidth = 1.9; g.stroke();
  }
}
const sequence = [
  [true,false,false,false,true,false,false,false],
  [false,false,true,false,false,false,true,false],
  [false,true,false,false,false,true,false,true],
  [false,false,false,true,false,false,false,false]
];
function soundDemo() {
  body.innerHTML = '<p>Toggle notes on the grid, then play the loop. Each column is one eighth note.</p><div class="audio-grid" role="group" aria-label="Eight-step sequencer"></div><label class="control">Tempo <input type="range" min="60" max="170" value="104"><output>104 BPM</output></label><button class="button primary">Play loop</button><p class="audio-status" role="status"></p>';
  const pattern = sequence.map(row => [...row]);
  const grid = body.querySelector('.audio-grid'), tempo = body.querySelector('input'), toggle = body.querySelector('.primary');
  const notes = [['C4',261.63], ['E4',329.63], ['G4',392], ['B4',493.88]];
  const keys = [];
  let context, timer, active = false, step = 0;
  notes.forEach(([name], row) => {
    const label = document.createElement('span'); label.textContent = name; grid.append(label);
    pattern[row].forEach((enabled, col) => {
      const key = document.createElement('button');
      key.setAttribute('aria-label', name + ', step ' + (col + 1));
      key.setAttribute('aria-pressed', String(enabled)); grid.append(key); keys.push(key);
      key.addEventListener('click', () => {
        pattern[row][col] = !pattern[row][col];
        key.setAttribute('aria-pressed', String(pattern[row][col]));
      });
    });
  });
  tempo.addEventListener('input', () => { body.querySelector('output').value = tempo.value + ' BPM'; });
  function tick() {
    if (!active) return;
    keys.forEach((key, index) => key.classList.toggle('playing', index % 8 === step));
    notes.forEach(([,frequency], row) => {
      if (!pattern[row][step]) return;
      const voice = context.createOscillator(), envelope = context.createGain();
      const now = context.currentTime;
      voice.type = 'sine'; voice.frequency.value = frequency;
      envelope.gain.setValueAtTime(.0001, now);
      envelope.gain.exponentialRampToValueAtTime(.1, now + .012);
      envelope.gain.exponentialRampToValueAtTime(.0001, now + .22);
      voice.connect(envelope); envelope.connect(context.destination);
      voice.onended = () => { voice.disconnect(); envelope.disconnect(); };
      voice.start(now); voice.stop(now + .24);
    });
    step = (step + 1) % 8;
    timer = setTimeout(tick, 30000 / Number(tempo.value));
  }
  function stop() {
    active = false; clearTimeout(timer); step = 0;
    keys.forEach(key => key.classList.remove('playing')); toggle.textContent = 'Play loop';
  }
  toggle.addEventListener('click', async () => {
    if (active) { stop(); return; }
    toggle.disabled = true;
    try {
      context ??= new AudioContext();
      await context.resume();
      if (!dialog.open || !toggle.isConnected) return;
      active = true; toggle.textContent = 'Stop loop'; tick();
    } catch { body.querySelector('.audio-status').textContent = 'Audio is unavailable in this browser.'; }
    finally { toggle.disabled = false; }
  });
  dialog.addEventListener('close', () => { stop(); if (context && context.state !== 'closed') context.close().catch(() => {}); }, {once:true});
}
function colorAt(h, s, l) {
  const a = s * Math.min(l, 1-l);
  const channel = n => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k-3, 9-k, 1)))).toString(16).padStart(2,'0');
  };
  return '#' + channel(0) + channel(8) + channel(4);
}
function colorsFor(hue) {
  return [[0,.42,.18],[16,.50,.34],[35,.56,.52],[63,.58,.72],[85,.42,.86]].map(([offset,s,l]) => colorAt((hue + offset) % 360,s,l));
}
function paletteDemo() {
  body.innerHTML = '<div class="color-band" aria-label="Generated palette"></div><label class="control">Base hue <input type="range" min="0" max="359" value="9"><output>9°</output></label><button class="button secondary">Copy hex colors</button><span class="sr" role="status"></span>';
  const range = body.querySelector('input'), band = body.querySelector('.color-band'), button = body.querySelector('button');
  function paint() {
    button.textContent = 'Copy hex colors';
    body.querySelector('output').value = range.value + '°'; band.replaceChildren();
    colorsFor(Number(range.value)).forEach((hex,i) => {
      const chip = document.createElement('span'); chip.style.backgroundColor = hex; chip.style.color = i < 2 ? '#fff' : '#171813'; chip.textContent = hex; band.append(chip);
    });
  }
  range.addEventListener('input',paint);
  button.addEventListener('click', async () => {
    const ok = await copyText(colorsFor(Number(range.value)).join(', '));
    button.textContent = ok ? 'Copied' : 'Select the hex codes above';
    body.querySelector('[role=status]').textContent = button.textContent;
  });
  paint();
}
function paintPaletteCover() {
  const c = document.querySelector('#palette-thumb');
  c.width = 900; c.height = 469;
  const g = c.getContext('2d'), colors = colorsFor(9);
  g.fillStyle = '#dfd4c2'; g.fillRect(0,0,900,469);
  colors.forEach((hex,i) => {
    g.save(); g.translate(170 + i*136,257 + Math.cos(i)*20); g.rotate((i-2)*.09);
    g.shadowColor = '#231e2b55'; g.shadowBlur = 13; g.shadowOffsetY = 9;
    g.fillStyle = '#f5efdf'; g.fillRect(-76,-137,153,276); g.shadowColor = 'transparent';
    g.fillStyle = hex; g.fillRect(-65,-126,131,204);
    g.fillStyle = '#302c29'; g.font = '19px Consolas, monospace'; g.fillText(hex.toUpperCase(), -62,112); g.restore();
  });
}
async function copyText(value) {
  try { await navigator.clipboard.writeText(value); return true; } catch {}
  const field = document.createElement('textarea');
  const container = dialog.open ? dialog : document.body, previous = document.activeElement;
  field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
  field.value = value; container.append(field); field.select();
  try { return document.execCommand('copy'); } finally { field.remove(); previous?.focus(); }
}
paintPosterCover();
paintSignalCover();
paintPaletteCover();

const promptForms = {
  Image: ['Create an image of', 'Use a single clear focal point and describe the surface, framing, and light.'],
  Interface: ['Design an interface for', 'Define the primary action, its feedback, and how the layout adapts to a phone.'],
  Sound: ['Compose a short sound piece inspired by', 'Describe the tempo, instrument textures, and how the loop returns to its first beat.']
};
const directions = {
  Minimal: ['Use negative space, soft side lighting, and a restrained palette.', 'Use a quiet layout with generous spacing.', 'Leave space between notes and work with two contrasting timbres.'],
  Cinematic: ['Use a wide frame, deep shadows, and a warm rim light.', 'Use dramatic scale and a focused visual hierarchy.', 'Build from a low drone to a layered melodic peak.'],
  Playful: ['Use unexpected scale, saturated colors, and an off-center composition.', 'Use bold color pairings and responsive, playful controls.', 'Use syncopated rhythms and short call-and-response phrases.']
};
const subjects = {Image:'A sculpture made of folded metal', Interface:'An archive of independent art prints', Sound:'Rain falling on a glass roof'};
const medium = document.querySelector('#medium'), direction = document.querySelector('#direction'), subject = document.querySelector('#subject'), promptOutput = document.querySelector('#prompt-output'), copyButton = document.querySelector('#copy-prompt');
const copyLabel = copyButton.innerHTML;
let previousMedium = medium.value;
function refreshPrompt() {
  const [verb, instruction] = promptForms[medium.value], topic = subject.value.trim();
  const modeIndex = Object.keys(promptForms).indexOf(medium.value);
  promptOutput.textContent = topic ? verb + ' ' + topic.replace(/[.!?]+$/, '') + '. ' + directions[direction.value][modeIndex] + ' ' + instruction : 'Enter a subject to build your prompt.';
  copyButton.disabled = !topic; copyButton.innerHTML = copyLabel; document.querySelector('#copy-status').textContent = '';
}
medium.addEventListener('change', () => {
  if(subject.value === subjects[previousMedium]) subject.value = subjects[medium.value];
  previousMedium = medium.value; refreshPrompt();
});
direction.addEventListener('change',refreshPrompt);
subject.addEventListener('input',refreshPrompt);
copyButton.addEventListener('click', async () => {
  const ok = await copyText(promptOutput.textContent);
  copyButton.textContent = ok ? 'Copied' : 'Copy';
  document.querySelector('#copy-status').textContent = ok ? 'Prompt copied.' : 'Select the preview text to copy it.';
  if(!ok){const range=document.createRange();range.selectNodeContents(promptOutput);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);}
});
refreshPrompt();
const menu = document.querySelector('.menu'), nav = document.querySelector('#navigation');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));}
menu.addEventListener('click',() => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',() => setMenu(false));
document.addEventListener('keydown',event => {if(event.key === 'Escape' && nav.classList.contains('open')){setMenu(false);menu.focus();}});

