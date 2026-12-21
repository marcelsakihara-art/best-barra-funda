'use strict';

const experience = id('tour');
const experienceBody = id('experience-body');
const experienceTabs = [...experience.querySelectorAll('[data-scene]')];
const experienceFrame = id('experience-plan-frame');
const experiencePicker = id('experience-type');
const experienceRooms = id('experience-rooms');
const experiencePreview = id('experience-preview');
const experienceLeisurePicker = id('experience-leisure-picker');
const experienceSections = {
  fachada: id('experience-facade'),
  modelo: id('experience-model'),
  planta: id('experience-plan'),
  lazer: id('experience-leisure'),
  bairro: id('experience-location'),
  ambiente: id('experience-room')
};

let experienceScene = 'fachada';
let experiencePlan = 'a';
let experienceRoom = null;
let experienceLeisure = 0;
let experienceTrigger = null;

function transitionScene(section) {
  section.classList.remove('experience-transition');
  void section.offsetWidth;
  section.classList.add('experience-transition');
}

function showScene(scene) {
  experienceScene = scene;
  Object.entries(experienceSections).forEach(([name, element]) => {
    element.hidden = name !== scene;
  });
  experienceTabs.forEach((button) => {
    const active = scene === 'ambiente' ? 'planta' : scene;
    button.setAttribute('aria-pressed', String(button.dataset.scene === active));
  });
  const labels = {
    fachada: 'Fachada ilustrada', modelo: 'Maquete 3D ilustrativa', planta: 'Toque em um ponto da planta',
    lazer: 'Galeria de lazer', bairro: 'Localização', ambiente: 'Detalhe da planta'
  };
  id('experience-status').textContent = labels[scene];
  experienceBody.scrollTop = 0;
  if (scene === 'modelo') {
    if (modelType.value !== experiencePlan || !modelWorld.hasChildNodes()) renderModel(experiencePlan);
    updateCamera();
  }
  transitionScene(experienceSections[scene]);
}

function getRoomCrop(index) {
  return `assets/ambiente-${experiencePlan}-${index + 1}.webp`;
}

function updatePreview(index) {
  experienceRoom = index;
  experienceRooms.value = index === null ? '' : String(index);
  experiencePreview.hidden = index === null;
  experienceFrame.querySelectorAll('button').forEach((button) => {
    const active = Number(button.dataset.index) === index;
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-expanded', String(active));
  });
  if (index === null) return;
  id('experience-room-preview').textContent = rooms[index][0];
  id('experience-crop-image').src = getRoomCrop(index);
}

function renderExperiencePlan(key) {
  experiencePlan = key;
  experiencePicker.value = key;
  const plan = plans[key];
  const title = `Tipo ${key.toUpperCase()} · ${plan.area} m²`;
  id('experience-plan-title').textContent = title;
  const image = id('experience-plan-image');
  image.alt = `Planta ilustrada do ${title}`;
  image.src = `assets/planta-${key}.webp`;
  experienceFrame.style.setProperty('--art-ratio', plan.ratio);
  experienceFrame.style.setProperty('--art-max', key === 'c' ? '760px' : '515px');
  experienceFrame.querySelectorAll('button').forEach((button) => button.remove());
  plan.pins.forEach(([x, y], index) => {
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'marker';
    marker.dataset.index = index;
    marker.style.setProperty('--x', `${x}%`);
    marker.style.setProperty('--y', `${y}%`);
    marker.textContent = index + 1;
    marker.setAttribute('aria-label', rooms[index][0]);
    marker.setAttribute('aria-controls', 'experience-preview');
    marker.addEventListener('click', () => {
      if (experienceRoom === index) {
        showRoom(index);
      } else {
        updatePreview(index);
        if (matchMedia('(max-width: 700px)').matches) {
          experiencePreview.scrollIntoView({block: 'nearest'});
        }
      }
    });
    experienceFrame.append(marker);
  });
  updatePreview(null);
}

function showRoom(index) {
  const [title, description] = rooms[index];
  const detailImage = id('experience-detail-image');
  detailImage.src = getRoomCrop(index);
  detailImage.alt = `${title} na planta ilustrada do tipo ${experiencePlan.toUpperCase()}`;
  id('experience-room-ref').textContent = `Recorte da planta · Tipo ${experiencePlan.toUpperCase()}`;
  id('experience-room-title').textContent = title;
  id('experience-room-text').textContent = description;
  const entering = experienceScene !== 'ambiente';
  updatePreview(index);
  showScene('ambiente');
  if (entering) id('experience-back-plan').focus({preventScroll: true});
}

function renderExperienceLeisure(index) {
  experienceLeisure = (index + gallery.length) % gallery.length;
  const [asset, title, description] = gallery[experienceLeisure];
  id('experience-leisure-text').textContent = description || '';
  const src = `assets/${asset}.webp`;
  const image = id('experience-leisure-image');
  image.src = src;
  image.alt = `Perspectiva ilustrada: ${title}`;
  id('experience-leisure-backdrop').src = src;
  id('experience-leisure-title').textContent = title;
  experienceLeisurePicker.value = String(experienceLeisure);
  transitionScene(image);
}

function openExperience() {
  if (experience.open) return;
  experienceTrigger = document.querySelector('a[href="#tour"]');
  renderExperiencePlan(currentPlan);
  renderExperienceLeisure(galleryIndex);
  id('experience-location-image').src = 'assets/regiao.webp';
  experience.showModal();
  showScene('fachada');
  id('experience-enter').focus({preventScroll: true});
}

function followExperienceHash() {
  if (location.hash === '#tour') {
    openExperience();
  } else if (experience.open) {
    experience.close();
  }
}

experienceTabs.forEach((button) => button.addEventListener('click', () => showScene(button.dataset.scene)));
function exitExperience() {
  if (location.hash === '#tour') {
    history.replaceState(null, '', location.pathname + location.search);
  }
  experience.close();
  experienceTrigger?.focus({preventScroll: true});
}

id('experience-close').addEventListener('click', exitExperience);
experience.addEventListener('cancel', (event) => {
  event.preventDefault();
  exitExperience();
});
window.addEventListener('hashchange', followExperienceHash);
id('experience-enter').addEventListener('click', () => {
  showScene('modelo');
  modelType.focus({preventScroll: true});
});
id('experience-pool').addEventListener('click', () => {
  renderExperienceLeisure(0);
  showScene('lazer');
  experienceLeisurePicker.focus({preventScroll: true});
});
experiencePicker.addEventListener('change', () => {
  renderExperiencePlan(experiencePicker.value);
  transitionScene(experienceFrame);
});
experienceRooms.append(...rooms.map(([name], index) => new Option(name, index)));
experienceRooms.addEventListener('change', () => {
  updatePreview(experienceRooms.value === '' ? null : Number(experienceRooms.value));
  if (!experiencePreview.hidden) experiencePreview.scrollIntoView({block: 'nearest'});
});
id('experience-detail').addEventListener('click', () => {
  if (experienceRoom !== null) showRoom(experienceRoom);
});
id('experience-preview-close').addEventListener('click', () => {
  experienceFrame.querySelector(`[data-index="${experienceRoom}"]`)?.focus({preventScroll: true});
  updatePreview(null);
});
id('experience-back-plan').addEventListener('click', () => {
  showScene('planta');
  experienceFrame.querySelector(`[data-index="${experienceRoom}"]`)?.focus({preventScroll: true});
});
id('experience-room-prev').addEventListener('click', () => showRoom((experienceRoom - 1 + rooms.length) % rooms.length));
id('experience-room-next').addEventListener('click', () => showRoom((experienceRoom + 1) % rooms.length));
experienceLeisurePicker.replaceChildren(...gallery.map(([, name], index) => new Option(name, index)));
experienceLeisurePicker.addEventListener('change', () => renderExperienceLeisure(Number(experienceLeisurePicker.value)));
id('experience-leisure-prev').addEventListener('click', () => renderExperienceLeisure(experienceLeisure - 1));
id('experience-leisure-next').addEventListener('click', () => renderExperienceLeisure(experienceLeisure + 1));
id('experience-route').href = document.querySelector('#localizacao a').href;
id('experience-contact').addEventListener('click', () => {
  setPlan(experiencePlan);
  location.hash = 'contato';
  experience.close();
  document.querySelector('#contato').scrollIntoView();
});

// Wall traces use the coordinate system of each illustrated floor plan.
// Wall height is schematic so rooms remain visible during the camera move.
const models = {
  a: { aspect: 1100 / 1194, walls: [
    [3,4,97,4],[97,4,97,96],[97,96,38,96],[38,96,38,87],[38,87,2,87],[2,87,3,4],
    [37,4,37,24],[37,30,37,50],[37,58,37,87],[3,39,37,39],
    [37,25,46,25],[52,25,67,25],[67,25,67,4],[72,53,72,81],[72,81,63,81]
  ] },
  b: { aspect: 1100 / 1317, walls: [
    [2,2,98,2],[98,2,98,94],[98,94,62,94],[62,94,62,98],[62,98,25,98],
    [25,98,25,73],[25,73,2,73],[2,73,2,2],[33,2,33,26],[33,26,44,26],
    [51,26,64,26],[64,26,64,2],[63,26,62,35],[62,42,98,42],
    [62,42,62,52],[62,58,62,85],[2,48,27,48],[27,48,27,73],[28,86,34,86],[55,86,60,86]
  ] },
  c: { aspect: 780 / 1500, walls: [
    [5,1,94,1],[94,1,94,84],[94,84,76,84],[76,84,76,99],[76,99,24,99],
    [24,99,24,54],[24,54,5,54],[5,54,5,1],[39,1,39,28],[39,37,39,53],
    [24,53,39,53],[39,29,47,29],[53,29,62,29],[62,29,62,1],
    [49,48,49,98],[49,48,44,48],[76,55,76,83],[76,55,94,55],[71,83,76,83]
  ] }
};
const modelViewport = id('model-viewport');
const modelOrbit = id('model-orbit');
const modelWorld = id('model-world');
const modelType = id('model-type');
const modelRooms = id('model-rooms');
const modelWidth = 520;
let modelRoom = null;
let modelYaw = -20;
let modelDrag = null;

function renderModel(key) {
  modelType.value = key;
  const model = models[key];
  const height = modelWidth * model.aspect;
  modelWorld.style.width = `${modelWidth}px`;
  modelWorld.style.height = `${height}px`;
  id('model-title').textContent = `Tipo ${key.toUpperCase()} · ${plans[key].area} m²`;
  const floor = document.createElement('img');
  floor.className = 'model-floor';
  floor.src = `assets/planta-${key}.webp`;
  floor.alt = '';
  const walls = model.walls.map(([x1, y1, x2, y2]) => {
    const wall = document.createElement('div');
    const dx = (x2 - x1) * modelWidth / 100;
    const dy = (y2 - y1) * height / 100;
    wall.className = 'model-wall';
    wall.style.left = `${x1}%`;
    wall.style.top = `${y1}%`;
    wall.style.width = `${Math.hypot(dx, dy)}px`;
    wall.style.transform = `rotateZ(${Math.atan2(dy, dx)}rad) rotateX(90deg)`;
    return wall;
  });
  const points = plans[key].pins.map(([x, y], index) => {
    const button = document.createElement('button');
    button.className = 'model-point';
    button.type = 'button';
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    button.textContent = index + 1;
    button.setAttribute('aria-label', rooms[index][0]);
    button.addEventListener('click', () => focusModelRoom(index));
    return button;
  });
  modelWorld.replaceChildren(floor, ...walls, ...points);
  focusModelRoom(null);
}

function updateCamera() {
  if (experienceScene !== 'modelo') return;
  const plan = plans[modelType.value];
  const height = modelWidth * models[modelType.value].aspect;
  const [x, y] = modelRoom === null ? [50, 50] : plan.pins[modelRoom];
  const fit = Math.min(modelViewport.clientWidth / 740, modelViewport.clientHeight / 450, 1.5);
  const zoom = fit * (modelRoom === null ? 1 : 1.47);
  modelOrbit.style.transform = `scale(${zoom}) rotateX(56deg) rotateZ(${modelYaw}deg) translate3d(${(50 - x) * modelWidth / 100}px, ${(50 - y) * height / 100}px, 0)`;
}

function focusModelRoom(index) {
  modelRoom = index;
  modelRooms.value = index === null ? '' : String(index);
  id('model-description').textContent = index === null
    ? 'Arraste para girar e toque em um ponto para aproximar a câmera.'
    : `${rooms[index][0]} · ${rooms[index][1]}`;
  modelWorld.querySelectorAll('button').forEach((button, point) => {
    button.setAttribute('aria-pressed', String(index === point));
  });
  updateCamera();
}

function stepModelRoom(direction) {
  const current = modelRoom ?? (direction > 0 ? -1 : 0);
  focusModelRoom((current + direction + rooms.length) % rooms.length);
}

modelType.addEventListener('change', () => {
  setPlan(modelType.value);
  renderExperiencePlan(modelType.value);
  renderModel(modelType.value);
});
modelRooms.replaceChildren(new Option('Visão geral', ''), ...rooms.map(([label], index) => new Option(label, index)));
modelRooms.addEventListener('change', () => focusModelRoom(modelRooms.value === '' ? null : Number(modelRooms.value)));
id('model-prev').addEventListener('click', () => stepModelRoom(-1));
id('model-next').addEventListener('click', () => stepModelRoom(1));
id('model-left').addEventListener('click', () => { modelYaw -= 35; updateCamera(); });
id('model-right').addEventListener('click', () => { modelYaw += 35; updateCamera(); });
id('model-home').addEventListener('click', () => { modelYaw = -20; focusModelRoom(null); });
modelViewport.addEventListener('pointerdown', (event) => {
  if (event.target.closest('button') || !event.isPrimary || event.button !== 0) return;
  modelDrag = { x: event.clientX, yaw: modelYaw, pointer: event.pointerId };
  modelViewport.setPointerCapture(event.pointerId);
  modelOrbit.classList.add('dragging');
});
modelViewport.addEventListener('pointermove', (event) => {
  if (modelDrag?.pointer !== event.pointerId) return;
  modelYaw = modelDrag.yaw + (event.clientX - modelDrag.x) * .62;
  updateCamera();
});
modelViewport.addEventListener('lostpointercapture', () => {
  modelDrag = null;
  modelOrbit.classList.remove('dragging');
});
new ResizeObserver(updateCamera).observe(modelViewport);
function addSwipe(element, onSwipe) {
  let start = null;
  element.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse') return;
    start = { x: event.clientX, y: event.clientY };
  });
  element.addEventListener('pointerup', (event) => {
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) onSwipe(dx < 0 ? 1 : -1);
  });
  element.addEventListener('pointercancel', () => { start = null; });
}
addSwipe(id('experience-leisure-image'), (step) => renderExperienceLeisure(experienceLeisure + step));
addSwipe(document.querySelector('.experience-room-visual'), (step) => showRoom((experienceRoom + step + rooms.length) % rooms.length));

experience.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  if (event.target.closest('select, input, textarea')) return;
  const step = event.key === 'ArrowRight' ? 1 : -1;
  if (experienceScene === 'lazer') renderExperienceLeisure(experienceLeisure + step);
  else if (experienceScene === 'ambiente') showRoom((experienceRoom + step + rooms.length) % rooms.length);
  else if (experienceScene === 'modelo') stepModelRoom(step);
  else return;
  event.preventDefault();
});

followExperienceHash();
