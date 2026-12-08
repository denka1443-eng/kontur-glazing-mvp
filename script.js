"use strict";

const previewMode = document.documentElement.hasAttribute("data-preview");

// Данные компании и тарифы, которые меняются при адаптации демо.
const company = {
  name: "Контур",
  city: "Екатеринбург",
  cityIn: "Екатеринбурге",
  phone: "",
  hours: "",
  address: "",
  inn: "",
  ogrn: "",
  whatsapp: "",
  telegram: "",
  installationDiscount: 0,
};

const services = [
  ["Остекление балконов и лоджий", "Тёплый или холодный контур, отделка и утепление.", 6900, "loggia", ["Профиль ПВХ или алюминий", "Стекло или стеклопакет по проекту", "Монтаж остекления"]],
  ["Пластиковые и алюминиевые окна", "Окна по размерам проёма с удобным открыванием.", 7400, "window", ["Оконный профиль", "Стеклопакет и фурнитура", "Установка и настройка створок"]],
  ["Панорамное остекление", "Большие светопрозрачные проёмы для дома и лоджии.", 11900, "panorama", ["Профиль под высоту проёма", "Стеклопакет или безопасное стекло", "Монтаж и герметизация"]],
  ["Перегородки и душевые", "Стекло по размеру в ванную, офис или жилую комнату.", 9800, "glass", ["Закалённое стекло", "Крепления и уплотнители", "Установка конструкции"]],
  ["Ремонт окон и стеклопакеты", "Замена стеклопакета и настройка оконной фурнитуры.", 4700, "before", ["Подбор стеклопакета или детали", "Замена повреждённых элементов", "Регулировка створок"]],
  ["Остекление веранд и террас", "Защита от ветра и осадков с видом на сад.", 10900, "terrace", ["Профиль для выбранной системы", "Стекло и комплект фурнитуры", "Монтаж и настройка"]],
];

const works = [
  ["balcony", "Холодное остекление балкона", "Пример задачи по замене старых рам на лёгкие раздвижные секции. На изображении исходное состояние.", "3 дня", 49000, "before"],
  ["windows", "Окна в спальне", "Белый профиль ПВХ и новый подоконник.", "3 дня", 38000, "window"],
  ["windows panoramic", "Панорамные окна в доме", "Остекление фасада с выходом в сад.", "10 дней", 148000, "panorama"],
  ["glass", "Стеклянная душевая", "Прозрачное стекло и фурнитура в чёрном цвете.", "5 дней", 54000, "glass"],
  ["glass panoramic", "Остеклённая терраса", "Высокие раздвижные секции для летней веранды.", "9 дней", 126000, "terrace"],
];

const reviewExamples = [
  ["Лоджия, Академический", "Показали два варианта профиля, помогли выбрать тёплый. После установки на лоджии стало заметно тише."],
  ["Окна, Уралмаш", "На замере объяснили, как будут открываться створки. После монтажа проверили каждую вместе со мной."],
  ["Душевая, ВИЗ", "Стекло встало ровно по плитке. Мастер показал, как ухаживать за уплотнителями."],
];

const objects = [
  ["Балкон / лоджия", 1],
  ["Квартира / окна", 1.05],
  ["Частный дом / коттедж", 1.15],
  ["Офис / витрина", 1.2],
  ["Перегородки / душевые", 1.12],
];

const glazingTypes = [
  ["Тёплое ПВХ", 9100],
  ["Холодное алюминиевое", 6900],
  ["Панорамное / безрамное", 11900],
  ["Замена стеклопакетов", 4700],
];

const extras = [
  ["Утепление", 2400, "area"],
  ["Отделка под ключ", 3800, "area"],
  ["Москитные сетки", 3500, "fixed"],
  ["Вывоз мусора", 2500, "fixed"],
];

const money = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const formatPrice = (value) => money.format(value) + " ₽";
const setText = (selector, value) => {
  document.querySelectorAll(selector).forEach((item) => { item.textContent = value; });
};

function configureCompany() {
  setText("[data-company]", company.name);
  setText("[data-city]", company.city);
  const optionalFields = {
    address: company.address,
    hours: company.hours,
    inn: company.inn,
    ogrn: company.ogrn,
  };
  Object.entries(optionalFields).forEach(([field, value]) => {
    if (!value) return;
    document.querySelectorAll("[data-" + field + "]").forEach((item) => {
      item.textContent = value;
      item.hidden = false;
    });
  });
  const telephone = company.phone.replace(/[^+\d]/g, "");
  document.querySelectorAll("[data-phone]").forEach((link) => {
    if (telephone) {
      link.href = "tel:" + telephone;
      link.textContent = company.phone;
    }
  });
  document.title = "Остекление балконов и лоджий в " + company.cityIn + " — " + company.name;
  const description = document.querySelector('meta[name="description"]');
  description.content = description.content.replace("Екатеринбурге", company.cityIn);
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    description: description.content,
    areaServed: { "@type": "City", name: company.city },
  };
  if (telephone) business.telephone = telephone;
  if (company.address) {
    business.address = {
      "@type": "PostalAddress",
      addressCountry: "RU",
      addressLocality: company.city,
      streetAddress: company.address,
    };
  }
  const schema = document.createElement("script");
  schema.type = "application/ld+json";
  schema.textContent = JSON.stringify(business);
  document.head.append(schema);
}

function element(tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function cardPhoto(file, alt) {
  const media = element("div", "", "card-media");
  const photo = document.createElement("img");
  photo.src = "assets/" + file + ".webp";
  photo.alt = alt;
  photo.width = 768;
  photo.height = 341;
  photo.loading = "lazy";
  media.append(photo);
  return media;
}

function cardButton(label, title, context, type) {
  const button = element("button", label, "button button-outline");
  button.type = "button";
  button.dataset.dialog = title;
  button.dataset.context = context;
  button.dataset.leadType = type;
  return button;
}

document.querySelector("#services-grid").append(...services.map(([title, description, price, photo, included]) => {
  const article = element("article", "", "service-card");
  const copy = element("div", "", "card-copy");
  const contents = element("div", "", "service-contents");
  const list = element("ul");
  list.append(...included.map((item) => element("li", item)));
  contents.append(element("p", "Что входит", "service-contents-title"), list);
  copy.append(element("h3", title), element("p", description),
    contents,
    element("p", "от " + formatPrice(price) + "/м²", "price"),
    cardButton("Узнать точную цену", "Узнать точную цену", title, "service"));
  article.append(cardPhoto(photo, title), copy);
  return article;
}));

document.querySelector("#work-grid").append(...works.map(([category, title, description, duration, price, photo]) => {
  const article = element("article", "", "work-card");
  article.dataset.category = category;
  const copy = element("div", "", "card-copy");
  copy.append(element("h3", title), element("p", description),
    element("p", "Пример сметы · " + duration + " · " + formatPrice(price), "work-meta"),
    cardButton("Хочу так же", "Хочу остекление как в примере", title, "portfolio"));
  article.append(cardPhoto(photo, title), copy);
  return article;
}));

document.querySelector("#reviews-list").append(...reviewExamples.map(([source, quote]) => {
  const article = element("article", "", "review");
  article.append(element("blockquote", "«" + quote + "»"), element("p", source + " · пример отзыва"));
  return article;
}));

function addOptions(target, group, choices, type) {
  const isRadio = type === "radio";
  document.querySelector(target).append(...choices.map(([label], index) => {
    const option = element("label", "", "option");
    const input = document.createElement("input");
    input.type = type;
    input.name = group;
    input.value = String(index);
    input.required = isRadio;
    input.checked = isRadio && index === 0;
    option.append(input, element("span", label));
    return option;
  }));
}

addOptions("#object-options", "object", objects, "radio");
addOptions("#type-options", "glazing", glazingTypes, "radio");
addOptions("#extra-options", "extras", extras, "checkbox");

const quiz = document.querySelector("#quiz-form");
const steps = [...quiz.querySelectorAll("[data-step]")];
const quizBack = document.querySelector("#quiz-back");
const quizNext = document.querySelector("#quiz-next");
const quizResult = document.querySelector("#quiz-result");
const quizProgress = document.querySelector("#quiz-progress");
const quizStep = document.querySelector("#quiz-step");
const area = document.querySelector("#area");
let currentStep = 0;

function showStep(index, focus = true) {
  currentStep = index;
  quiz.hidden = false;
  quizResult.hidden = true;
  steps.forEach((fieldset, position) => {
    fieldset.hidden = position !== index;
    fieldset.disabled = position !== index;
  });
  quizProgress.value = index + 1;
  quizStep.textContent = "Шаг " + (index + 1) + " из " + steps.length;
  quizBack.hidden = index === 0;
  quizNext.textContent = index === steps.length - 1 ? "Рассчитать стоимость" : "Далее";
  if (focus) steps[index].querySelector("legend").focus({ preventScroll: true });
}

function showEstimate() {
  const object = objects[Number(quiz.querySelector('[name="object"]:checked').value)];
  const glazing = glazingTypes[Number(quiz.querySelector('[name="glazing"]:checked').value)];
  const squareMeters = Number(area.value);
  const additional = Array.from(quiz.querySelectorAll('[name="extras"]:checked')).reduce((total, input) => {
    const [, price, unit] = extras[Number(input.value)];
    return total + price * (unit === "area" ? squareMeters : 1);
  }, 0);
  const base = squareMeters * glazing[1] * object[1] + additional;
  const low = Math.floor(base * .9 / 1000) * 1000;
  const high = Math.ceil(base * 1.15 / 1000) * 1000;

  document.querySelector("#estimate").textContent = formatPrice(low) + " – " + formatPrice(high);
  document.querySelector("#estimate-details").textContent = object[0] + " · " + glazing[0] + " · " + squareMeters + " м²";
  quizStep.textContent = "Расчёт готов";
  quiz.hidden = true;
  quizResult.hidden = false;
  document.querySelector("#result-heading").focus({ preventScroll: true });
}

quiz.addEventListener("submit", (event) => {
  event.preventDefault();
  if (quiz.elements.namedItem("user_nickname").value !== "") return;
  if (currentStep === steps.length - 1) showEstimate();
  else showStep(currentStep + 1);
});
quizBack.addEventListener("click", () => showStep(currentStep - 1));
document.querySelector("#quiz-edit").addEventListener("click", () => showStep(0));
area.addEventListener("input", () => setText("#area-value", area.value));
if (company.installationDiscount > 0) {
  document.querySelector("#estimate-cta").textContent = "Запросить скидку " + company.installationDiscount + "% на монтаж";
}
showStep(0, false);

const filters = document.querySelector("#work-filters");
const workGrid = document.querySelector("#work-grid");
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  const category = button.dataset.filter;
  filters.querySelectorAll("button").forEach((item) => {
    item.setAttribute("aria-pressed", String(item === button));
  });
  const cards = [...document.querySelectorAll("#works [data-category]")];
  cards.forEach((work) => {
    work.hidden = category !== "all" && !work.dataset.category.split(" ").includes(category);
  });
  workGrid.hidden = !workGrid.querySelector(".work-card:not([hidden])");
  workGrid.classList.toggle("filtered", category !== "all");
  setText("#work-count", "Показано работ: " + cards.filter((work) => !work.hidden).length);
});

const compare = document.querySelector("#compare-range");
compare.addEventListener("input", () => {
  document.querySelector("#comparison").style.setProperty("--split", compare.value + "%");
});

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
function setMenu(isOpen) {
  navigation.classList.toggle("open", isOpen);
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

const leadDialog = document.querySelector("#lead-dialog");
const infoDialog = document.querySelector("#info-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const dialogContext = document.querySelector("#dialog-context");
const success = document.querySelector("#form-success");
const modalPhone = document.querySelector("#dialog-phone");
const modalForm = modalPhone.form;
const leadForms = [...document.querySelectorAll(".lead-form")];
const formStates = new WeakMap();
const cooldownKey = "glazing-lead-next-at";
const cooldownMs = 60_000;
let nextAllowedAt = 0;
let countdown;
let isSending = false;
let tokenQueue = Promise.resolve();

function formatPhone(field) {
  const value = field.value;
  let digits = value.replace(/\D/g, "");
  if (value.startsWith("+7")) digits = digits.slice(1);
  if (digits.length === 11 && /^[78]/.test(digits)) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  let masked = digits ? "+7 (" + digits.slice(0, 3) : "";
  if (digits.length > 3) masked += ") " + digits.slice(3, 6);
  if (digits.length > 6) masked += "-" + digits.slice(6, 8);
  if (digits.length > 8) masked += "-" + digits.slice(8, 10);
  field.value = masked;
  field.removeAttribute("aria-invalid");
}

document.querySelectorAll('input[type="tel"]').forEach((field) => {
  field.inputMode = "tel";
  field.addEventListener("input", () => formatPhone(field));
  field.addEventListener("keydown", (event) => {
    if (event.key !== "Backspace" || field.selectionStart !== field.selectionEnd || field.selectionEnd !== field.value.length) return;
    if (field.value === "+7 (") {
      event.preventDefault();
      field.value = "";
      formatPhone(field);
    }
  });
});

function setFormStatus(form, message) {
  const status = form.querySelector(".form-status");
  status.textContent = message;
  status.hidden = !message;
}

function readCooldown() {
  try {
    const stored = Number(localStorage.getItem(cooldownKey));
    if (Number.isFinite(stored) && stored <= Date.now() + 600_000) {
      nextAllowedAt = Math.max(nextAllowedAt, stored);
    }
  } catch {
    // Если хранилище недоступно, ограничение работает в текущей вкладке.
  }
}

function refreshButtons() {
  clearTimeout(countdown);
  const remaining = nextAllowedAt - Date.now();
  leadForms.forEach((form) => {
    form.querySelector('[type="submit"]').disabled = isSending || remaining > 0;
    const notice = form.querySelector(".form-cooldown");
    const state = formStates.get(form);
    const text = remaining > 0
      ? (state?.cooldownMessage || "Отправка временно ограничена.") + " Повторите через " + Math.ceil(remaining / 1000) + " сек."
      : "";
    if (notice.textContent !== text) notice.textContent = text;
    notice.hidden = !text;
  });
  if (remaining > 0) countdown = setTimeout(refreshButtons, Math.min(remaining, 1000));
}

function setCooldown(seconds) {
  nextAllowedAt = Math.max(nextAllowedAt, Date.now() + seconds * 1000);
  try {
    localStorage.setItem(cooldownKey, String(nextAllowedAt));
  } catch {
    // Серверный лимит действует и при отключённом localStorage.
  }
  refreshButtons();
}

function reserveClientMinute(form, state) {
  const reserve = () => {
    if (formStates.get(form) !== state || (form === modalForm && !leadDialog.open)) return false;
    readCooldown();
    if (Date.now() < nextAllowedAt) return false;
    setCooldown(cooldownMs / 1000);
    return true;
  };
  // Web Locks атомарно резервирует минуту между вкладками одного сайта.
  return navigator.locks ? navigator.locks.request(cooldownKey, reserve) : reserve();
}

async function postJson(endpoint, payload) {
  const response = await fetch(endpoint, {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
    redirect: "error",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(12_000),
    body: JSON.stringify(payload),
  });
  const body = response.headers.get("Content-Type")?.includes("application/json") ? await response.json() : null;
  return { response, body };
}

function prepareForm(form, openedAt = performance.now()) {
  const state = { openedAt, type: form.dataset.leadType, tokenAt: 0, ttl: 0 };
  formStates.set(form, state);
  const tokenField = form.elements.namedItem("csrf_token");
  tokenField.value = "";
  if (!["http:", "https:"].includes(location.protocol)) {
    state.ready = Promise.resolve(false);
    return state;
  }
  // Первый запрос устанавливает cookie. Последовательность исключает гонку
  // и создание нескольких сессий при одновременной инициализации форм.
  state.ready = tokenQueue.then(async () => {
    if (formStates.get(form) !== state) return false;
    const { response, body } = await postJson("csrf.php", { type: state.type });
    if (!response.ok || body?.code !== "token" || !/^\d{13}\.[a-f0-9]{64}$/.test(body.token)
      || !Number.isInteger(body.ttl) || body.ttl <= 0 || formStates.get(form) !== state) return false;
    tokenField.value = body.token;
    state.tokenAt = performance.now();
    state.ttl = body.ttl * 1000;
    return true;
  }).catch(() => false);
  tokenQueue = state.ready;
  return state;
}

function showLeadSuccess(form) {
  const token = form.elements.namedItem("csrf_token");
  const savedToken = token.value;
  form.reset();
  token.value = savedToken;
  form.elements.namedItem("phone").removeAttribute("aria-invalid");
  const message = previewMode
    ? "Демо: форма заполнена. Данные не отправлены."
    : "Заявка отправлена. Мы свяжемся с вами по указанному номеру.";
  if (form === modalForm) {
    if (!leadDialog.open) return;
    dialogTitle.textContent = previewMode ? "Демо-заявка" : "Заявка отправлена";
    dialogContent.hidden = true;
    success.textContent = message;
    success.hidden = false;
    leadDialog.querySelector("[data-close]").focus();
  } else {
    setFormStatus(form, message);
  }
}

document.querySelectorAll("[data-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    dialogTitle.textContent = button.dataset.dialog;
    dialogContext.textContent = button.dataset.context || "";
    dialogContext.hidden = !dialogContext.textContent;
    dialogContent.hidden = false;
    success.hidden = true;
    modalForm.reset();
    modalPhone.removeAttribute("aria-invalid");
    modalForm.dataset.leadType = button.dataset.leadType || "callback";
    document.querySelector("#modal-measurement-note").hidden = modalForm.dataset.leadType !== "measurement";
    setFormStatus(modalForm, "");
    if (!previewMode) {
      prepareForm(modalForm);
      readCooldown();
      refreshButtons();
    }
    leadDialog.showModal();
    modalPhone.focus();
  });
});

async function submitLead(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const nickname = form.elements.namedItem("user_nickname").value;
  if (nickname !== "") {
    showLeadSuccess(form);
    return;
  }

  const phoneField = form.elements.namedItem("phone");
  const phone = phoneField.value.replace(/\D/g, "");
  if (!/^7[3489]\d{9}$/.test(phone)) {
    phoneField.setAttribute("aria-invalid", "true");
    setFormStatus(form, "Проверьте номер. Укажите российский телефон из 11 цифр.");
    phoneField.focus();
    return;
  }
  if (previewMode) {
    showLeadSuccess(form);
    return;
  }
  let state = formStates.get(form);
  if (!state) return;
  if (performance.now() - state.openedAt < 3000) {
    setFormStatus(form, "Подождите несколько секунд и повторите отправку.");
    return;
  }
  readCooldown();
  if (Date.now() < nextAllowedAt) {
    refreshButtons();
    return;
  }
  if (isSending) return;

  isSending = true;
  refreshButtons();
  setFormStatus(form, "Отправляем заявку…");
  try {
    const ready = await state.ready;
    if (formStates.get(form) !== state || (form === modalForm && !leadDialog.open)) return;
    if (!ready || performance.now() - state.tokenAt > state.ttl - 5000) {
      state = prepareForm(form, state.openedAt);
      if (!await state.ready) {
        if (formStates.get(form) === state) setFormStatus(form, "Не удалось подключиться к форме. Попробуйте позже.");
        return;
      }
    }
    if (formStates.get(form) !== state || (form === modalForm && !leadDialog.open)) return;
    if (performance.now() - state.tokenAt < 3000) {
      setFormStatus(form, "Форма обновилась. Подождите несколько секунд и повторите отправку.");
      return;
    }
    if (!await reserveClientMinute(form, state)) {
      if (formStates.get(form) === state) setFormStatus(form, "");
      return;
    }

    const type = state.type;
    const context = type === "estimate"
      ? document.querySelector("#estimate-details").textContent + " · " + document.querySelector("#estimate").textContent
      : (form === modalForm ? dialogContext.textContent : "");
    const { response, body } = await postJson("send.php", {
      phone,
      type,
      context,
      messenger: form.elements.namedItem("messenger")?.value || "",
      csrf_token: form.elements.namedItem("csrf_token").value,
      user_nickname: nickname,
    });
    if (response.status === 429) {
      const seconds = Number(response.headers.get("Retry-After"));
      setCooldown(Number.isInteger(seconds) && seconds > 0 ? Math.min(seconds, 600) : 60);
    }
    if (formStates.get(form) !== state) return;
    if (response.ok && body?.code === "accepted") {
      showLeadSuccess(form);
    } else if (response.status === 429) {
      state.cooldownMessage = "Слишком много заявок.";
      setFormStatus(form, "");
    } else if (response.status === 400 && body?.code === "phone") {
      phoneField.setAttribute("aria-invalid", "true");
      setFormStatus(form, "Проверьте номер телефона и повторите попытку.");
    } else if (response.status === 403 && body?.code === "csrf") {
      prepareForm(form);
      setFormStatus(form, "Время заполнения истекло. Форма обновлена, повторите отправку через минуту.");
    } else if (response.status === 400 && body?.code === "too_fast") {
      setFormStatus(form, "Заявка отклонена. Подождите минуту и повторите отправку.");
    } else {
      setFormStatus(form, "Сервис заявок временно недоступен. Попробуйте позже.");
    }
  } catch {
    if (formStates.get(form) === state) setFormStatus(form, "Не удалось подтвердить отправку. Попробуйте позже.");
  } finally {
    isSending = false;
    refreshButtons();
  }
}

leadForms.forEach((form) => {
  // Ловушка обрабатывается раньше проверки номера, пользователь видит текстовую ошибку в форме.
  form.noValidate = true;
  form.addEventListener("submit", submitLead);
  if (previewMode) {
    form.append(element("p", "Демо · данные из формы не отправляются.", "form-status"));
    return;
  }
  const notice = element("p", "", "form-status form-cooldown");
  notice.hidden = true;
  form.append(notice);
  if (form !== modalForm) prepareForm(form);
});
if (!previewMode) {
  window.addEventListener("storage", (event) => {
    if (event.key === cooldownKey) {
      readCooldown();
      refreshButtons();
    }
  });
  readCooldown();
  refreshButtons();
}

function showInfo(title, message) {
  setText("#info-title", title);
  setText("#info-message", message);
  infoDialog.showModal();
}

document.querySelector("#privacy-open").addEventListener("click", () => showInfo(
  "Политика конфиденциальности",
  previewMode
    ? "В публичном демо телефон обрабатывается в браузере для проверки формы. Данные не сохраняются и не отправляются."
    : "При отправке заявки телефон и выбранные параметры передаются компании для ответа на обращение."
));

const messengerWidget = document.querySelector("#messenger-widget");
document.addEventListener("click", (event) => {
  if (messengerWidget.open && !messengerWidget.contains(event.target)) messengerWidget.open = false;
});
messengerWidget.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && messengerWidget.open) {
    messengerWidget.open = false;
    messengerWidget.querySelector("summary").focus();
  }
});

document.querySelectorAll("[data-messenger]").forEach((link) => {
  const messenger = link.dataset.messenger;
  const allowedHosts = messenger === "whatsapp" ? ["wa.me", "api.whatsapp.com"] : ["t.me"];
  let url;
  try {
    url = new URL(company[messenger]);
  } catch {
    // Пустой или некорректный адрес оставляет локальную подсказку.
  }
  if (url?.protocol === "https:" && !url.username && !url.password && !url.port && allowedHosts.includes(url.hostname)) {
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showInfo(messenger === "whatsapp" ? "WhatsApp" : "Telegram", "Ссылка для связи появится после подключения контактов компании.");
    });
  }
  if (messengerWidget.contains(link)) {
    link.addEventListener("click", () => {
      messengerWidget.querySelector("summary").focus();
      messengerWidget.open = false;
    }, { capture: true });
  }
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

document.querySelectorAll(".faq details").forEach((item, _, all) => {
  item.addEventListener("toggle", () => {
    if (item.open) all.forEach((other) => { if (other !== item) other.open = false; });
  });
});

configureCompany();
