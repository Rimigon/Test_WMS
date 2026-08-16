// ===== Ссылки на DOM =====
const els = {
  tbody: document.getElementById("tbody"),
  empty: document.getElementById("empty"),
  search: document.getElementById("search"),
  filter: document.getElementById("filter"),
  count: document.getElementById("count"),
  veil: document.getElementById("veil"),
  card: document.getElementById("card"),
  tableWrap: document.getElementById("tableWrap"),
};

// Цветовой класс статуса
function statusClass(status) {
  return {
    "Готов к отгрузке": "st-ready",
    "На хранении": "st-storage",
    "На сборке": "st-picking",
    Списан: "st-scrapped",
  }[status];
}

// Быстрое создание DOM-узла с текстом (без innerHTML → без XSS)
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

// Одна строка таблицы
function makeRow(p, idx) {
  const tr = el("tr");
  tr.addEventListener("click", () => openCard(idx));
  const cells = [
    ["td", "sku", p.sku],
    ["td", "name", p.name],
    ["td", "cell", p.cell],
  ];
  cells.forEach(([tag, cls, text]) => tr.appendChild(el(tag, cls, text)));
  const tdSt = el("td");
  tdSt.appendChild(el("span", `status ${statusClass(p.status)}`, p.status));
  tr.appendChild(tdSt);
  const tdBtn = el("td");
  const btn = el("button", "open-btn", "Открыть");
  btn.type = "button";
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    openCard(idx);
  });
  tdBtn.appendChild(btn);
  tr.appendChild(tdBtn);
  return tr;
}

// Отрисовка видимого списка
function render(list, idxs) {
  els.tbody.replaceChildren(...list.map((p, i) => makeRow(p, idxs[i])));
  els.empty.style.display = list.length ? "none" : "block";
  els.count.textContent = `Найдено: ${list.length}`;
}

// Какие товары видны при текущем поиске и фильтре (глобальные индексы)
function visible() {
  const q = els.search.value.trim().toLowerCase();
  const f = els.filter.value;
  let all = PRODUCTS;
  if (f !== "Все статусы" && f !== "") all = all.filter((p) => p.status === f);
  if (q)
    all = all.filter(
      (p) =>
        p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q),
    );
  return all.map((p) => PRODUCTS.indexOf(p));
}

function apply() {
  const idxs = visible();
  render(
    idxs.map((i) => PRODUCTS[i]),
    idxs,
  );
}

// ===== Карточка товара =====
function field(label, value, isStatus) {
  const row = el("div", "field");
  row.appendChild(el("span", null, label));
  const v = el("span");
  if (isStatus)
    v.appendChild(el("span", `status ${statusClass(value)}`, value));
  else v.textContent = value;
  row.appendChild(v);
  return row;
}

function openCard(globalIdx) {
  const p = PRODUCTS[globalIdx];
  const head = el("div", "card-head");
  const headText = el("div");
  headText.appendChild(el("h2", null, p.name));
  headText.appendChild(el("div", "sku", p.sku));
  const close = el("button", "close-btn", "×");
  close.type = "button";
  close.addEventListener("click", closeCard);
  head.append(headText, close);

  const body = el("div", "card-body");
  body.append(
    field("SKU", p.sku),
    field("Ячейка", p.cell),
    field("Количество", p.qty + " шт."),
    field("Цена", p.price.toLocaleString("ru-RU") + " ₽"),
    field("Статус", p.status, true),
  );

  els.card.replaceChildren(head, body);
  els.veil.classList.add("open");
  els.tableWrap.classList.add("overlay-open");
}

function closeCard() {
  els.veil.classList.remove("open");
  els.tableWrap.classList.remove("overlay-open");
}

// ===== Штрих-код в шапке — статичные полоски разной ширины =====
const BARS = [
  1, 2, 1, 3, 1, 1, 2, 1, 1, 1, 3, 1, 2, 2, 1, 1, 1, 3, 1, 1, 2, 1, 3, 1, 1, 2,
  1, 1, 1, 2,
];
document.querySelector(".barcode").append(
  ...BARS.map((w) => {
    const s = document.createElement("span");
    s.style.width = w + "px";
    return s;
  }),
);

// ===== Фильтр-селект =====
const sel = document.getElementById("filter");
[["", "Все статусы"], ...STATUSES.map((s) => [s, s])].forEach(([v, label]) => {
  const o = el("option", null, label);
  o.value = v;
  sel.appendChild(o);
});

// ===== События и старт =====
els.filter.addEventListener("change", apply);
els.search.addEventListener("input", apply);
els.veil.addEventListener("click", (e) => {
  if (e.target === els.veil) closeCard();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCard();
});

apply();
