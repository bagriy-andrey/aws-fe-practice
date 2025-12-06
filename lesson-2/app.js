// Простейший "роутер" на чистом JS
const appRoot = document.getElementById("app");
const navButtons = document.querySelectorAll(".nav-btn");

// состояние для счётчика (будет жить пока не перезагрузишь страницу)
let counterValue = 0;

// --- Роуты ---

function renderHome() {
  appRoot.innerHTML = `
    <section class="card">
      <div class="badge">Главная</div>
      <h1 class="card-title">Простое SPA без фреймворков</h1>
      <p class="card-text">
        Это небольшое single-page приложение на чистом JavaScript.
        Здесь нет перезагрузки страницы при переключении между разделами —
        просто меняется содержимое внутри блока <code>&lt;main id="app"&gt;</code>.
      </p>
      <ul class="card-list">
        <li>Один HTML-файл: <strong>index.html</strong></li>
        <li>Один CSS-файл: <strong>styles.css</strong></li>
        <li>Один JS-файл: <strong>app.js</strong></li>
        <li>Один файл-картинка: <strong>logo.svg</strong></li>
      </ul>
    </section>
  `;
}

function renderAbout() {
  appRoot.innerHTML = `
    <section class="card">
      <div class="badge">О проекте</div>
      <h2 class="card-title">Что здесь происходит?</h2>
      <p class="card-text">
        Это пример очень минималистичного SPA: без React, Vue или других фреймворков.
        Роутинг реализован через простую функцию <code>navigate(route)</code>, которая
        в зависимости от "маршрута" рендерит нужный шаблон в <code>#app</code>.
      </p>
      <p class="card-text" style="margin-top: 10px;">
        Такой подход можно использовать для простых админок, лендингов с динамическими
        блоками или прототипов, когда подключать тяжёлый фреймворк нет смысла.
      </p>
    </section>
  `;
}

function renderCounter() {
  appRoot.innerHTML = `
    <section class="card">
      <div class="badge">Демо</div>
      <h2 class="card-title">Счётчик состояния</h2>
      <div class="counter">
        <div class="counter-value" id="counter-value">${counterValue}</div>
        <div class="counter-buttons">
          <button class="counter-btn primary" id="btn-inc">+1</button>
          <button class="counter-btn" id="btn-dec">-1</button>
          <button class="counter-btn" id="btn-reset">Сброс</button>
        </div>
      </div>
    </section>
  `;

  // Вешаем обработчики уже после рендера
  document.getElementById("btn-inc").addEventListener("click", () => {
    counterValue++;
    updateCounterView();
  });

  document.getElementById("btn-dec").addEventListener("click", () => {
    counterValue--;
    updateCounterView();
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    counterValue = 0;
    updateCounterView();
  });
}

function updateCounterView() {
  const el = document.getElementById("counter-value");
  if (el) {
    el.textContent = counterValue;
  }
}

// --- Простая навигация ---

function setActiveButton(route) {
  navButtons.forEach((btn) => {
    if (btn.getAttribute("data-route") === route) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function navigate(route) {
  setActiveButton(route);

  switch (route) {
    case "home":
      renderHome();
      break;
    case "about":
      renderAbout();
      break;
    case "counter":
      renderCounter();
      break;
    default:
      renderHome();
  }
}

// навешиваем события на кнопки навигации
navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const route = btn.getAttribute("data-route");
    navigate(route);
  });
});

// начальный рендер
navigate("home");
