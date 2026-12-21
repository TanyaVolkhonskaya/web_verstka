document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('projectsList');
  const form = document.getElementById('projectForm');
  const errorEl = document.getElementById('formError');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('searchInput');
  const projectSubmit = document.getElementById('projectSubmit');

  const initial = [
    { title: 'Игра', category: 'web', desc: "Мяу мяу мяу..." },
    { title: 'Приложение', category: 'dev', desc: "Мяу мяу мяу..." },
    { title: 'Галерея', category: 'web',desc: "Мяу мяу мяу..."},
  ];

  function createCard(p) {
    const li = document.createElement('li');
    li.className = 'card';
    li.dataset.category = p.category;

    const img = document.createElement('img');
    img.className = 'card__img';
    img.src = 'assets/images/cat.webp';
    img.alt = `Скриншот проекта «${p.title}»`;
    img.loading = 'lazy';

    const h3 = document.createElement('h3');
    h3.textContent = p.title;

    const desc = document.createElement('p');
    desc.textContent = p.desc;

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn btn--danger';
    del.textContent = 'Удалить';
    del.addEventListener('click', () => li.remove());

    li.append(img, h3, desc, del);
    return li;
  }

  initial.forEach(p => list.append(createCard(p)));

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const f = btn.dataset.filter;
      list.querySelectorAll('.card').forEach(card => {
        const match = f === 'all' || card.dataset.category === f;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    list.querySelectorAll('.card').forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const hide = q !== '' && !title.includes(q);
      card.classList.toggle('is-hidden', hide);
    });
  });

  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      list.querySelectorAll('.card').forEach(c => c.classList.remove('is-hidden'));
    }
  });

  function validateProjectForm() {
    const fd = new FormData(form);
    const title = fd.get('title').trim();
    const category = fd.get('category');
    const desc = fd.get('desc').trim();
    const rating = Number(fd.get('rating'));
    return title.length >= 2 && category && desc.length >= 5 && rating >= 1 && rating <= 5;
  }

  form.addEventListener('input', () => {
    projectSubmit.disabled = !validateProjectForm();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    const title = fd.get('title').trim();
    const category = fd.get('category');
    const desc = fd.get('desc').trim();

    if (title.length < 2) { errorEl.textContent = 'Название минимум 2 символа.'; return; }
    if (!category) { errorEl.textContent = 'Выберите категорию.'; return; }
    if (desc.length < 5) { errorEl.textContent = 'Описание минимум 5 символов.'; return; }

    errorEl.textContent = '';
    list.append(createCard({ title, category, desc, rating }));
    form.reset();
    projectSubmit.disabled = true;
  });

  const tableBody = document.getElementById('tableBody');
  const rows = [
    ['01', 'Проект 1', 'мяу', 'мяу', '-', '-'],
    ['02', 'Проект 2', 'мяу', '-', 'мяу', '-'],
    ['03', 'Проект 3', 'мяу', '-', 'мяу', '-'],
    ['04', 'Проект 4', 'мяу', '-', '-', 'мяу'],
    ['05', 'Проект 5', 'мяу', 'мяу', '-', '-'],
    ['06', 'Проект 6', 'мяу', '-', '-', 'мяу'],
    ['07', 'Проект 7', 'мяу', '-', '-', 'мяу'],
    ['08', 'Проект 8', 'мяу', '-', 'мяу', '-'],
  ];

  rows.forEach(r => {
    const tr = document.createElement('tr');
    r.forEach(cell => {
      const td = document.createElement('td');
      td.textContent = cell;
      tr.append(td);
    });
    const tdAction = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn';
    btn.textContent = 'Выбрать';
    btn.addEventListener('click', e => {
      e.stopPropagation();
      tr.classList.toggle('is-selected');
    });
    tdAction.append(btn);
    tr.append(tdAction);
    tableBody.append(tr);
  });

  // тема
  const themeBtn = document.querySelector('.theme-btn');
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeBtn.textContent = isLight ? 'Ночь' : 'День';
  });

  // контакты
  const contactForm = document.getElementById('contactForm');
  const contactError = document.getElementById('contactError');
  const contactSuccess = document.getElementById('contactSuccess');
  const contactSubmit = document.getElementById('contactSubmit');

  function validateContactForm() {
    const fd = new FormData(contactForm);
    const name = fd.get('name').trim();
    const topic = fd.get('topic');
    const agree = fd.get('agree');
    const message = fd.get('message').trim();
    return name.length >= 2 &&
           topic &&
           agree &&
           message.length >= 10;
  }

  function updateContactButton() {
    contactSubmit.disabled = !validateContactForm();
  }

  contactForm.addEventListener('input', updateContactButton);
  contactForm.addEventListener('change', updateContactButton);

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(contactForm);
    const name = fd.get('name').trim();
    const topic = fd.get('topic');
    const agree = fd.get('agree');

    contactSuccess.textContent = '';
    if (name.length < 2) { contactError.textContent = 'Введите имя.'; return; }
    if (!topic) { contactError.textContent = 'Выберите тему.'; return; }
    if (!agree) { contactError.textContent = 'Нужно согласие.'; return; }
    if (fd.get('message').trim().length < 10) { contactError.textContent = 'Сообщение минимум 10 символов.'; return; }

    contactError.textContent = '';
    contactSuccess.textContent = 'Форма отправлена!';
    contactForm.reset();
    contactSubmit.disabled = true;
  });
});