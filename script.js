if (window.lucide) window.lucide.createIcons();
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#nav');
function closeMenu(returnFocus = false) {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
  navigation.classList.toggle('open', !open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) {
    closeMenu();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 700 && menuButton.getAttribute('aria-expanded') === 'true') closeMenu();
});
const solutions = {
  hospitality: {image:'assets/concept-cafe.jpg',alt:'Illustrative café interior',label:'01 / HOSPITALITY',title:"Give guests a taste<br>of what's waiting.",description:'A beautiful home for your menu, your space, and the details that turn curiosity into a visit.',features:['Menus','Reservations','Local discovery']},
  education: {image:'assets/concept-education.jpg',alt:'Illustrative learning studio',label:'02 / EDUCATION',title:'Make the next step<br>feel possible.',description:'Help students and parents discover your courses, understand your approach, and enquire with confidence.',features:['Courses','Enquiries','Mobile friendly']},
  services: {image:'assets/concept-wellness.jpg',alt:'Illustrative wellness studio',label:'03 / LOCAL SERVICES',title:'Build trust before<br>the first hello.',description:'Showcase your services, your people, and your space, with a clear path to get in touch.',features:['Services','Appointments','Local discovery']},
  business: {image:'assets/startup-founders-concept.jpg',alt:'Illustration of two founders working together in a creative business studio',label:'04 / GROWING BRANDS',title:'Give your next idea<br>room to grow.',description:'Bring your vision to life with a distinctive digital home that makes your offer clear and compelling.',features:['Brand story','Lead generation','Flexible design']}
};
document.querySelectorAll('.solution-tab').forEach(button => button.addEventListener('click', () => {
  const item = solutions[button.dataset.kind];
  document.querySelectorAll('.solution-tab').forEach(tab => { const active = tab === button; tab.classList.toggle('active',active); tab.setAttribute('aria-pressed',String(active)); });
  const image = document.querySelector('#solution-image'); image.src = item.image; image.alt = item.alt;
  document.querySelector('#solution-label').textContent = item.label;
  document.querySelector('#solution-title').innerHTML = item.title;
  document.querySelector('#solution-description').textContent = item.description;
  document.querySelector('#solution-features').replaceChildren(...item.features.map(feature => {const span = document.createElement('span');span.textContent = feature;return span;}));
}));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {if (entry.isIntersecting) {entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});
  document.querySelectorAll('.service-card,.solution-shell,.process-list article,.studio-inner,.faq-list,.contact form').forEach(element => {element.classList.add('reveal');observer.observe(element);});
}
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const fields = [...event.currentTarget.querySelectorAll('input, textarea')];
  for (const field of fields) {
    field.value = field.value.trim();
    if (!field.value) {
      field.setCustomValidity('Please enter a value.');
      field.reportValidity();
      return;
    }
    field.setCustomValidity('');
  }
  const data = new FormData(event.currentTarget);
  const message = `Hello ServeSite! I'd like to discuss a website project.\n\nName: ${data.get('name')}\nBusiness: ${data.get('business')}\nProject: ${data.get('project')}`;
  window.location.href = `https://wa.me/917011748831?text=${encodeURIComponent(message)}`;
});
document.querySelectorAll('#contact-form input, #contact-form textarea').forEach(field => {
  field.addEventListener('input', () => field.setCustomValidity(''));
});
