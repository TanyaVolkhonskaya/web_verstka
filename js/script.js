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

  function getProjectErrors() {
    const fd = new FormData(form);
    const title = fd.get('title').trim();
    const category = fd.get('category');
    const desc = fd.get('desc').trim();
    const rating = Number(fd.get('rating'));
    const errors = [];
    if (title.length < 2) errors.push('Название минимум 2 символа.');
    if (!category) errors.push('Выберите категорию.');
    if (desc.length < 5) errors.push('Описание минимум 5 символов.');
    if (rating < 1 || rating > 5) errors.push('Оценка 1–5.');
    return errors;
  }

  function updateProjectState() {
    const errors = getProjectErrors();
    projectSubmit.disabled = errors.length > 0;
    errorEl.textContent = errors.length ? errors[0] : '';
  }

  form.addEventListener('input', updateProjectState);
  form.addEventListener('change', updateProjectState);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const errors = getProjectErrors();
    if (errors.length) {
      errorEl.textContent = errors[0];
      return;
    }
    const fd = new FormData(form);
    list.append(createCard({
      title: fd.get('title').trim(),
      category: fd.get('category'),
      desc: fd.get('desc').trim(),
      rating: Number(fd.get('rating')),
    }));
    form.reset();
    updateProjectState();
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

  const themeBtn = document.querySelector('.theme-btn');
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeBtn.textContent = isLight ? 'Ночь' : 'День';
  });

  const contactForm = document.getElementById('contactForm');
  const contactError = document.getElementById('contactError');
  const contactSuccess = document.getElementById('contactSuccess');
  const contactSubmit = document.getElementById('contactSubmit');

  function getContactErrors() {
    const fd = new FormData(contactForm);
    const name = fd.get('name').trim();
    const topic = fd.get('topic');
    const agree = fd.get('agree');
    const message = fd.get('message').trim();
    const errors = [];
    if (name.length < 2) errors.push(' ');
    if (!topic) errors.push('Выберите тему.');
    if (!agree) errors.push('Нужно согласие.');
    if (message.length < 10) errors.push('Сообщение минимум 10 символов.');
    return errors;
  }

  function updateContactState() {
    const errors = getContactErrors();
    contactSubmit.disabled = errors.length > 0;
    contactError.textContent = errors.length ? errors[0] : '';
  }

  contactForm.addEventListener('input', updateContactState);
  contactForm.addEventListener('change', updateContactState);

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const errors = getContactErrors();
    contactSuccess.textContent = '';
    if (errors.length) {
      contactError.textContent = errors[0];
      return;
    }
    contactError.textContent = '';
    contactSuccess.textContent = 'Форма отправлена!';
    contactForm.reset();
    updateContactState();
  });
});