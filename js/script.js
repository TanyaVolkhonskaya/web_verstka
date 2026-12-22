<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Итоговый проект</title>
  <meta name="description" content="Сайт-портфолио студента: проекты, фильтры, таблица, форма обратной связи.">
  <meta property="og:title" content="Портфолио Ивана Иванова">
  <meta property="og:description" content="Проекты, таблица, форма обратной связи.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="assets/images/avatar.webp">
  <link rel="icon" href="assets/images/favicon.wepb" type="image/x-icon">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header class="header">
    <div class="container header__inner">
      <a class="logo" href="#top">Портфолио</a>
      <nav aria-label="Навигация">
        <ul class="nav">
          <li><a href="#about">Обо мне</a></li>
          <li><a href="#projects">Проекты</a></li>
          <li><a href="#table">Таблица</a></li>
          <li><a href="#contacts">Контакты</a></li>
        </ul>
      </nav>
      <button class="theme-btn" type="button" aria-label="Сменить тему">День</button>
    </div>
  </header>

  <main id="top">
    <section class="hero" id="about">
      <div class="container hero__inner">
        <div>
          <h1>Волхонская Татьяна</h1>
          <p>Умница, красавица, комсомолка</p>
          <a class="btn" href="#projects">Смотреть проекты</a>
        </div>
        <img class="hero__avatar" src="assets/images/avatar.webp"
             alt="Фото Волхонской Татьяны" loading="lazy">
      </div>
    </section>

    <section class="section" id="projects">
      <div class="container">
        <h2>Моя гордость</h2>

        <div class="filters">
          <button class="filter-btn is-active" type="button" data-filter="all">Все</button>
          <button class="filter-btn" type="button" data-filter="web">Сайты</button>
          <button class="filter-btn" type="button" data-filter="dev">Программы</button>
        </div>

        <input type="search" id="searchInput" class="search-input"
               placeholder="Поиск по проектам...">

        <ul class="projects" id="projectsList"></ul>

        <form class="form" id="projectForm" novalidate>
          <h3>Добавить проект</h3>
          <label>Название
            <input type="text" name="title" placeholder="мяу мяу мяу..." required minlength="2">
          </label>
          <label>Категория
            <select name="category" required>
              <option value="">Выберите</option>
              <option value="web">Сайты</option>
              <option value="dev">Программы</option>
            </select>
          </label>
          <label>Описание
            <textarea name="desc" placeholder="мяу мяу мяу..." required minlength="5"></textarea>
          </label>
          <label class="check">
            <input type="checkbox" name="featured" checked> Просто тык!
          </label>
          <p class="error" id="formError"></p>
          <button class="btn" type="submit" id="projectSubmit" disabled>Добавить</button>
        </form>
      </div>
    </section>

    <section class="section" id="table">
      <div class="container">
        <h2>Таблица проектов</h2>
        <table class="table">
          <thead>
            <tr>
              <th>№</th>
              <th>Проект</th>
              <th>Категория</th>
              <th>Стек</th>
              <th>Год</th>
              <th>Статус</th>
              <th>Действие</th>
            </tr>
          </thead>
          <tbody id="tableBody"></tbody>
          <tfoot>
            <tr>
              <td class="table__total" colspan="6">Итого проектов:</td>
              <td class="table__total">8</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>

    <section class="section" id="contacts">
      <div class="container">
        <h2>Контакты</h2>
        <form class="form" id="contactForm" novalidate>
          <label>Имя
            <input type="text" name="name" placeholder="Ваше имя" required minlength="2">
          </label>
          <label>Тема
            <select name="topic" required>
              <option value="">Выберите</option>
              <option value="job">Работа</option>
              <option value="question">Вопрос</option>
            </select>
          </label>
          <fieldset class="radio-group">
            <legend>Связь</legend>
            <label><input type="radio" name="contact" value="email" checked> Email</label>
            <label><input type="radio" name="contact" value="phone"> Телефон</label>
          </fieldset>
          <label class="check">
            <input type="checkbox" name="agree" required> Согласен с обработкой данных
          </label>
          <label>Сообщение
            <textarea name="message" placeholder="Сообщение" required minlength="10"></textarea>
          </label>
          <p class="error" id="contactError"></p>
          <p class="success" id="contactSuccess"></p>
          <button class="btn" type="submit" id="contactSubmit" disabled>Отправить</button>
        </form>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container"><p>© 2026 Волхонская Татьяна</p></div>
  </footer>

  <script src="js/script.js"></script>
</body>
</html>
