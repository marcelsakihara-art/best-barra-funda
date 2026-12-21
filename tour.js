'use strict';

const plans = {
  a: { area: '42,17', type: 'Ponta', unit: '01', ratio: '1194 / 1100',
    pins: [[55, 67], [85, 38], [20, 65], [20, 21], [52, 16], [67, 88], [84, 73]] },
  b: { area: '37,38', type: 'Ponta', unit: '11', ratio: '1317 / 1100',
    pins: [[44, 73], [19, 29], [78, 70], [79, 20], [48, 14], [43, 92], [15, 58]] },
  c: { area: '37,30', type: 'Meio', unit: '06', ratio: '1500 / 780',
    pins: [[62, 65], [80, 39], [21, 27], [33, 74], [50, 15], [63, 90], [81, 70]] }
};

const rooms = [
  ['Sala', 'A planta ilustra estar e jantar no mesmo ambiente, com acesso ao terraço pela sala.'],
  ['Cozinha', 'A bancada e os equipamentos ilustrados ajudam a visualizar a posição da cozinha em relação à sala.'],
  ['Dormitório 1', 'A planta mostra uma sugestão de disposição com cama de casal e armário.'],
  ['Dormitório 2', 'A planta mostra uma sugestão de disposição com cama de solteiro e armário.'],
  ['Banheiro', 'Veja a posição de pia, vaso e box na planta ilustrada.'],
  ['Terraço', 'Localize o terraço junto à sala e confira as dimensões indicadas no desenho ampliado.'],
  ['Área de serviço', 'Localize o tanque e o espaço ilustrado para a máquina de lavar.']
];

const gallery = [
  ['piscina', 'Piscinas e solário', 'Piscina adulta com deck molhado e piscina infantil.'],
  ['churrasqueira', 'Churrasqueira', 'Bancada com churrasqueira e banquetas, mesas ao ar livre e pergolado ao fundo.'],
  ['quadra', 'Quadra recreativa', 'Quadra cercada por alambrado, com cesta de basquete e trave de futebol.'],
  ['playground', 'Playground', 'Escorregador e gangorras sobre piso emborrachado colorido, ao ar livre.'],
  ['brinquedoteca', 'Brinquedoteca', 'Sala para as crianças com piscina de bolinhas, cabana e mesinhas.'],
  ['beauty', 'Beauty Care', 'Espaço com cadeiras de salão e espelhos para cuidar do cabelo sem sair do condomínio.'],
  ['fitness', 'Fitness', 'Academia com esteiras, bicicleta ergométrica e TV.'],
  ['fitness-externo', 'Fitness externo', 'Área ao ar livre para treino funcional, com pista, caixotes e cones.'],
  ['festas', 'Salão de festas', 'Salão com mesas para os convidados e acabamento em madeira clara.'],
  ['gourmet', 'Espaço gourmet', 'Mesa longa, sofá e mesas de apoio para receber os amigos.'],
  ['jogos', 'Salão de jogos', 'Mesa de pingue-pongue, pebolim e sofás.'],
  ['pet', 'Pet place', 'Gramado com túnel, rampa e obstáculos para os cães. O condomínio também tem dog wash.'],
  ['coworking', 'Coworking', 'Mesas de trabalho, estante e mesa redonda para reuniões rápidas.']
];

const id = (name) => document.getElementById(name);
const planImage = id('plan-image');
const planArt = id('plan-art');
const planButtons = [...document.querySelectorAll('[data-plan]')];
const roomList = id('room-list');
const viewer = id('viewer');
const galleryImage = id('gallery-image');
const gallerySelect = id('gallery-select');
let currentPlan = 'a';
let galleryIndex = 0;

function animate(element) {
  element.classList.remove('enter');
  void element.offsetWidth;
  element.classList.add('enter');
}

function setRoom(index) {
  const [title, description] = rooms[index];
  id('plan-selection').textContent = `${index + 1} · ${title}`;
  id('room-title').textContent = title;
  id('room-description').textContent = description;
  document.querySelectorAll('[data-room]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.room) === index));
  });
}

function roomButton(index, label, marker = false) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.room = index;
  button.textContent = label;
  if (marker) {
    button.className = 'marker';
    button.setAttribute('aria-label', rooms[index][0]);
  }
  button.addEventListener('click', () => setRoom(index));
  return button;
}

function setPlan(key) {
  currentPlan = key;
  const plan = plans[key];
  const label = key.toUpperCase();
  planButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.plan === key)));
  id('plan-ref').textContent = `Tipo ${label} · ${plan.type}`;
  id('plan-area').textContent = `${plan.area} m²`;
  id('plan-unit').textContent = `2 dormitórios com terraço · Torre A, final ${plan.unit}`;
  planArt.style.setProperty('--plan-ratio', plan.ratio);
  planArt.toggleAttribute('data-wide', key === 'c');
  planImage.src = `assets/planta-${key}.webp`;
  planImage.alt = `Planta ilustrada tipo ${label}, ${plan.area} m²`;
  planArt.querySelectorAll('.marker').forEach((marker) => marker.remove());
  plan.pins.forEach(([x, y], index) => {
    const marker = roomButton(index, index + 1, true);
    marker.style.setProperty('--x', `${x}%`);
    marker.style.setProperty('--y', `${y}%`);
    planArt.append(marker);
  });
  setRoom(0);
  updateContact();
  animate(planArt);
}

function setGallery(index) {
  galleryIndex = (index + gallery.length) % gallery.length;
  const [asset, title, description] = gallery[galleryIndex];
  id('gallery-title').textContent = title;
  id('gallery-count').textContent = `${String(galleryIndex + 1).padStart(2, '0')} / ${gallery.length}`;
  const descriptionElement = id('gallery-description');
  descriptionElement.textContent = description || '';
  descriptionElement.hidden = !description;
  galleryImage.src = `assets/${asset}.webp`;
  galleryImage.alt = `Perspectiva ilustrada: ${title}`;
  gallerySelect.value = String(galleryIndex);
  animate(galleryImage);
}

function showImage(src, title) {
  const image = id('viewer-image');
  id('viewer-title').textContent = title;
  image.src = src;
  image.alt = title;
  viewer.showModal();
  viewer.querySelector('.viewer-scroller').scrollTo(0, 0);
}

function updateContact() {
  const config = window.BEST_TOUR_CONTACT || {};
  const link = id('contact-link');
  const label = id('contact-label');
  const copy = id('contact-copy');
  const number = String(config.whatsappNumber || '').trim();
  if (/^[1-9]\d{7,14}$/.test(number)) {
    const plan = plans[currentPlan];
    const message = `${config.whatsappMessage || 'Olá! Gostaria de informações sobre o BEST Barra Funda.'} Tenho interesse na planta tipo ${currentPlan.toUpperCase()} (${plan.area} m²).`;
    link.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    label.textContent = config.whatsappLabel || 'Conversar pelo WhatsApp';
    copy.textContent = 'Converse sobre a planta selecionada e peça informações atualizadas.';
    return;
  }
  if (typeof config.fallbackUrl === 'string' && /^https:\/\//i.test(config.fallbackUrl)) {
    link.href = config.fallbackUrl;
  }
  label.textContent = config.fallbackLabel || 'Consultar na Econ';
}

roomList.replaceChildren(...rooms.map(([name], index) => roomButton(index, name)));
planButtons.forEach((button) => button.addEventListener('click', () => setPlan(button.dataset.plan)));
gallerySelect.replaceChildren(...gallery.map(([, label], index) => new Option(label, index)));
gallerySelect.addEventListener('change', () => setGallery(Number(gallerySelect.value)));
id('gallery-prev').addEventListener('click', () => setGallery(galleryIndex - 1));
id('gallery-next').addEventListener('click', () => setGallery(galleryIndex + 1));
id('expand-plan').addEventListener('click', () => showImage(planImage.src, planImage.alt));
id('expand-gallery').addEventListener('click', () => showImage(galleryImage.src, galleryImage.alt));
id('expand-site').addEventListener('click', () => showImage('assets/implantacao.webp', 'Implantação ilustrada do condomínio'));
id('close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
setPlan('a');
