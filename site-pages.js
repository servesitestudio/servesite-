if (window.lucide) window.lucide.createIcons();

const mobileMenu = document.querySelector('.page-mobile-menu');
if (mobileMenu) {
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileMenu.open) {
      mobileMenu.open = false;
      mobileMenu.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', event => {
    if (mobileMenu.open && !mobileMenu.contains(event.target)) mobileMenu.open = false;
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll('[data-pricing-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const market = button.dataset.pricingToggle;
    document.querySelectorAll('[data-pricing-toggle]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('[data-pricing-market]').forEach(section => section.hidden = section.dataset.pricingMarket !== market);
  });
});

const projectValue = document.querySelector('#project-value');
if (projectValue) {
  const formatInr = value => new Intl.NumberFormat('en-IN', {maximumFractionDigits: 0}).format(value);
  const updatePayment = () => {
    const total = Math.max(0, Number(projectValue.value.replace(/[^0-9.]/g, '')) || 0);
    document.querySelector('#advance-amount').textContent = `₹${formatInr(total * .3)}`;
    document.querySelector('#approval-amount').textContent = `₹${formatInr(total * .4)}`;
    document.querySelector('#handover-amount').textContent = `₹${formatInr(total * .3)}`;
  };
  projectValue.addEventListener('input', updatePayment);
  updatePayment();
}

const planner = document.querySelector('[data-planner]');
if (planner) {
  const selections = {business: '', goal: '', stage: '', market: 'india'};
  const resultTitle = document.querySelector('#planner-title');
  const resultCopy = document.querySelector('#planner-copy');
  const resultList = document.querySelector('#planner-list');
  const resultPackage = document.querySelector('#planner-package');
  const resultWhatsApp = document.querySelector('#planner-whatsapp');
  const plannerError = document.querySelector('#planner-error');
  let hasRecommendation = false;
  planner.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.choice;
      selections[key] = button.dataset.value;
      planner.querySelectorAll(`[data-choice="${key}"]`).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      plannerError.textContent = '';
      if (hasRecommendation) makeRecommendation();
    });
  });
  const details = {
    landing: {title: 'A focused landing page', india: 'Launch · ₹4,999', global: 'Landing page · $149–249', copy: 'A concise, mobile-first page designed to make one clear action easy—an enquiry, WhatsApp message, quote request, or appointment.', list: ['Custom single-page design', 'WhatsApp or contact integration', 'Google Maps and basic search foundations', 'Domain and hosting setup guidance']},
    business: {title: 'A custom business website', india: 'Growth · ₹9,999', global: 'Business website · $299–499', copy: 'A flexible multi-page website to introduce your business, services, proof, and the next step for customers.', list: ['Up to five focused pages', 'Custom responsive design', 'Enquiry flow and analytics setup', 'Local SEO foundations']},
    redesign: {title: 'A website redesign', india: 'From ₹9,999', global: 'From $299', copy: 'A clearer, more useful version of your existing presence—without carrying forward the parts that confuse customers.', list: ['Existing website and content review', 'Improved pages and calls to action', 'Mobile-first design refresh', 'Performance and basic SEO review']},
    dynamic: {title: 'A dynamic website with admin tools', india: 'Professional · ₹19,999+', global: 'Advanced website · $599–999+', copy: 'A custom scope for businesses that need bookings, changing content, dashboards, or a more complex customer journey.', list: ['Custom multipage website', 'Admin, booking, or appointment integration', 'Advanced functionality agreed in scope', 'Launch plan and support handover']},
    restaurant: {title: 'A restaurant or café website', india: 'Professional · ₹19,999+', global: 'Business website · $299–499', copy: 'A story-led website that helps diners understand your menu, atmosphere, location, and reservation options.', list: ['Menu and location experience', 'Reservation or enquiry integration', 'Google Maps and local discovery basics', 'Mobile-first layout for guests on the move']}
  };
  const makeRecommendation = () => {
    if (!selections.business || !selections.goal || !selections.stage) {
      plannerError.textContent = 'Choose one option in each section to see a recommendation.';
      return;
    }
    let type = 'business';
    if (selections.stage === 'redesign') type = 'redesign';
    else if (selections.stage === 'dashboard' || selections.goal === 'manage') type = 'dynamic';
    else if (selections.business === 'restaurant' && selections.goal === 'book') type = 'restaurant';
    else if (selections.stage === 'starting' && selections.goal === 'lead') type = 'landing';
    const recommendation = details[type];
    resultTitle.textContent = recommendation.title;
    resultCopy.textContent = recommendation.copy;
    resultList.replaceChildren(...recommendation.list.map(text => { const item = document.createElement('li'); item.textContent = text; return item; }));
    resultPackage.innerHTML = `<small>INTRODUCTORY STARTING POINT</small><strong>${recommendation[selections.market]}</strong><span>Final scope and third-party costs are confirmed in writing.</span>`;
    const marketLabel = selections.market === 'india' ? 'India' : 'International';
    const choiceLabel = (key, value) => planner.querySelector(`[data-choice="${key}"][data-value="${value}"]`).firstChild.textContent.trim();
    const businessLabel = choiceLabel('business', selections.business);
    const goalLabel = choiceLabel('goal', selections.goal);
    const stageLabel = choiceLabel('stage', selections.stage);
    const notes = document.querySelector('#planner-notes').value.trim();
    const notesLine = notes ? `\nAdditional requirement: ${notes}\n` : '';
    const message = `Hello ServeSite! I used the Website Planner.\n\nBusiness: ${businessLabel}\nMain goal: ${goalLabel}\nCurrent stage: ${stageLabel}\nMarket: ${marketLabel}${notesLine}\nRecommended starting point: ${recommendation.title}\n\nI'd like to discuss this.`;
    resultWhatsApp.href = `https://wa.me/917011748831?text=${encodeURIComponent(message)}`;
    resultWhatsApp.hidden = false;
    plannerError.textContent = '';
    hasRecommendation = true;
  };
  document.querySelector('#planner-submit').addEventListener('click', () => {
    makeRecommendation();
    if (hasRecommendation && !plannerError.textContent) {
      const result = document.querySelector('.planner-result');
      result.focus({preventScroll: true});
      result.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
    }
  });
  document.querySelector('#planner-notes').addEventListener('input', () => {
    if (hasRecommendation) makeRecommendation();
  });
}
