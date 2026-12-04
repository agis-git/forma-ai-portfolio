'use strict';
const projectCards = Array.from(document.querySelectorAll('.card'));
const searchBox = document.querySelector('#project-search');
const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
let category = 'All';
const notes = {
  'ghostnet': ['GhostNet Tactical is an Android project. This edition documents the identity of its 0.3.45 test build.', 'The project artwork uses the launcher icon packaged with the Android build. The pale ghost is shown against a dark field so it also reads at app-icon size.', ['Android', 'APK', 'Test build 0.3.45']],
  'dpl-seo-audit-site': ['DPL brings technical SEO and accessibility checks together so a site owner can review a page and decide what to fix first.', 'The inspector reviews titles, descriptions, headings, image alternatives, and internal links. Its search preview shows how metadata might appear in search results, and the findings can be exported as a PDF.', ['Python', 'FastAPI', 'PDF reports']],
  'site-security': ['Site Security is the project behind CyberInspector, a dashboard for reviewing the security posture of a website.', 'The dashboard brings TLS information, website configuration findings, and a summary grade into one view. A local history makes earlier reviews available for comparison.', ['Python', 'Go', 'SQLite', 'Web dashboard']],
  'trashly': ['Trashly is a Discord bot that brings community activities, utilities, and moderation into the server where members already spend their time.', 'Commands cover announcements, moderation, channel statistics, and AI-assisted questions. A separate web interface introduces the bot and organizes its command directory.', ['JavaScript', 'Node.js', 'Discord']],
  'aegis-antivirus': ['Aegis is a Windows security project for taking a second look at suspicious files and reviewing local scan findings.', 'The desktop console brings together scan profiles, scheduling, and quarantine. The project includes a Rust scanning engine and a Windows interface built with .NET.', ['Windows', 'Rust', '.NET', 'WPF']],
  'gnc-visuals': ['GNC Visuals is my YouTube channel for cinematic 3D work. The three pieces here study movement through a gyroscope, a camera, and the NYX hypercar.', 'The production workflow moves from building and lighting a 3D scene to rendering, editing, and preparing a vertical cut. This silent reel pairs short excerpts from three finished exports.', ['3D motion', 'Blender', 'Video editing', 'YouTube']],
  'landscapes-in-lines': ['This landscape is made of lines. Moving a single control changes which ridges appear to rise from the surface.', 'A canvas draws a family of curves from layered waves. Adjust the phase to move the crests across the frame.', ['Canvas 2D', 'JavaScript']],
  'from-code-to-color': ['A small playground for seeing how a single design decision travels from code to a component.', 'Each swatch updates a CSS custom property. The component and the displayed declaration change together.', ['CSS variables','JavaScript']],
  'from-note-to-brief': ['A sample exhibition request starts as a loose note. Follow it through the questions that turn it into a usable design brief.', 'The walkthrough uses three prepared stages so you can compare the original wording, the audience and goal, and the final design request.', ['Workflow design','JavaScript']],
  'poster-press': ['Poster Press turns a title and an ink color into a print composition built around a field of curved lines.', 'A canvas redraws the artwork as you edit. The title is fitted to the available space, and the finished 700 × 880 pixel sheet can be saved as a PNG.', ['Canvas 2D','Typography','PNG export']],
  'signal-garden': ['An eight-step instrument for sketching a repeating melody. Try removing a note and listen to how the space changes the rhythm.', 'Four rows control four pitches. Each active cell triggers a sine wave with a short envelope, and the tempo control sets how quickly the sequence advances.', ['Web Audio','Step sequencer']],
  'chromatic-index': ['Start with one hue and find a small family of colors to use across a design.', 'Moving the slider recalculates five swatches with different hue offsets, saturation, and lightness. Copy the resulting hex values directly into another tool.', ['Color theory','HSL','Hex colors']],
  'material-studies': ['Three sculptural forms explore how repeated folds catch a silver highlight and an amber reflection.', 'Cycle through the series to compare silhouettes. Each object is a rendered parametric mesh with a ridged surface and a fixed studio light setup.', ['Python','Parametric geometry','WebP']],
  'prompt-workbench': ['A writing tool for turning a subject into a prompt that is ready to take into an image, interface, or sound tool.', 'The workbench combines your subject with a medium-specific instruction and a chosen direction. The text updates locally and can be copied into another application.', ['Prompt design','JavaScript','Clipboard']]
};
function slugFor(card) { return card.hash.slice('#project/'.length); }
function filterProjects() {
  const query = searchBox.value.trim().toLowerCase();
  let visible = 0;
  for (const card of projectCards) {
    const terms = [card.textContent, card.dataset.category, ...notes[slugFor(card)][2]].join(' ').toLowerCase();
    card.hidden = (category !== 'All' && category !== card.dataset.category) || !terms.includes(query);
    if (!card.hidden) visible++;
  }
  document.querySelectorAll('[data-collection]').forEach(group => { group.hidden = !group.querySelector('.card:not([hidden])'); });
  document.querySelector('.no-projects').hidden = visible !== 0;
  document.querySelector('#filter-status').textContent = visible + (visible === 1 ? ' project' : ' projects');
}
function setCategory(value) {
  category = value;
  filterButtons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.filter === value)));
  filterProjects();
}
filterButtons.forEach(button => button.addEventListener('click', () => setCategory(button.dataset.filter)));
searchBox.addEventListener('input', filterProjects);
document.querySelector('#reset-projects').addEventListener('click', () => {searchBox.value = ''; setCategory('All'); searchBox.focus();});
filterProjects();

let restorePanel = null;
function movePanel(selector) {
  const panel = document.querySelector(selector);
  const place = document.createComment('Project placement');
  panel.before(place);
  body.replaceChildren(panel);
  restorePanel = () => place.replaceWith(panel);
}
const imageCaptions = {
  'ghostnet': 'GhostNet launcher artwork from the Android test build.',
  'dpl-seo-audit-site': 'The technical SEO and accessibility inspector.',
  'site-security': 'CyberInspector’s Security Surface Monitor.',
  'trashly': 'The Trashly bot landing page.',
  'aegis-antivirus': 'The Aegis desktop project mark.'
};
function showImage(src, alt) {
  const image = new Image();
  image.src = src; image.alt = alt;
  const caption = document.createElement('figcaption'); caption.textContent = alt;
  const figure = document.createElement('figure'); figure.className = 'project-figure';
  figure.append(image, caption); body.replaceChildren(figure);
}
function showFilmProject() {
  const reel = [
    ['Studio reel','projects/gnc-reel.mp4','A silent reel from Gyroscope, Camera, and NYX Hypercar.'],
    ['Gyroscope','projects/gnc-gyro.webp','A still from the Gyroscope render.'],
    ['Camera','projects/gnc-camera.webp','A still from the Camera render.'],
    ['NYX Hypercar','projects/gnc-car.webp','A still from the NYX Hypercar render.'],
    ['Channel art','projects/gnc-banner.webp','GNC Visuals channel artwork.']
  ];
  const figure = document.createElement('figure'); figure.className = 'project-figure';
  const tabs = document.createElement('div'); tabs.className = 'reel-tabs'; tabs.setAttribute('role','group'); tabs.setAttribute('aria-label','View film or still');
  function choose(index) {
    const [,src,captionText] = reel[index];
    const medium = document.createElement(index ? 'img' : 'video');
    if(index) medium.alt = captionText;
    else {medium.controls = true; medium.playsInline = true; medium.preload = 'metadata'; medium.poster = 'projects/gnc-gyro.webp'; medium.setAttribute('aria-label','GNC Visuals studio reel');}
    medium.src = src;
    const caption = document.createElement('figcaption'); caption.textContent = captionText;
    figure.replaceChildren(medium,caption);
    Array.from(tabs.children).forEach((tab,i) => tab.setAttribute('aria-pressed', String(i === index)));
  }
  reel.forEach(([label],index) => {const button = document.createElement('button'); button.textContent = label; button.addEventListener('click', () => choose(index)); tabs.append(button);});
  body.replaceChildren(figure,tabs); choose(0);
}
const studioDemos = [artDemo, codeDemo, flowDemo, posterDemo, soundDemo, paletteDemo, () => movePanel('.specimen'), () => movePanel('.bench-panel')];
let activeCard = null;
function renderProject(card) {
  const slug = slugFor(card), [concept,method,tools] = notes[slug];
  document.querySelector('#demo-title').textContent = card.querySelector('h3').textContent;
  document.querySelector('#demo-tag').textContent = card.querySelector('small').textContent.trim();
  document.querySelector('#project-concept').textContent = concept;
  document.querySelector('#project-method').textContent = method;
  const stack = document.querySelector('#project-stack');
  stack.replaceChildren(...tools.map(tool => {const tag = document.createElement('span'); tag.textContent = tool; return tag;}));
  const demo = studioDemos[Number(card.dataset.demo)];
  if(demo) demo(); else if(slug === 'gnc-visuals') showFilmProject(); else showImage(card.querySelector('.project-cover').src, imageCaptions[slug]);
  activeCard = card;
  dialog.showModal();
  dialog.scrollTop = 0;
}
function syncProject() {
  const next = projectCards.find(card => card.hash === location.hash);
  if (dialog.open && activeCard !== next) { dialog.close(); return; }
  if (next && !dialog.open && !activeCard) renderProject(next);
}
function leaveProject() {
  if(history.state?.formaProject) history.back();
  else {history.replaceState(null,'','#work'); syncProject(); document.querySelector('#work').scrollIntoView();}
}
projectCards.forEach(card => card.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  history.pushState({formaProject:true},'',card.hash);
  syncProject();
}));
dialog.addEventListener('cancel', event => {event.preventDefault(); leaveProject();});
dialog.querySelector('.close').addEventListener('click', leaveProject);
dialog.addEventListener('click', event => {
  if(event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) leaveProject();
});
dialog.addEventListener('close', () => {
  if(restorePanel) {restorePanel(); restorePanel = null;}
  body.querySelector('video')?.pause();
  body.replaceChildren(); activeCard = null;
  queueMicrotask(syncProject);
});
window.addEventListener('hashchange', syncProject);
syncProject();
