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
    fachada: 'Fachada ilustrada', planta: 'Toque em um ponto da planta',
    lazer: 'Galeria de lazer', bairro: 'Localização', ambiente: 'Detalhe da planta'
  };
  id('experience-status').textContent = labels[scene];
  experienceBody.scrollTop = 0;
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
  const [asset, title] = gallery[experienceLeisure];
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
  showScene('planta');
  experiencePicker.focus({preventScroll: true});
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
followExperienceHash();
