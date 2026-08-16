// Данные без backend — обычный массив
const PRODUCTS = [
  {
    sku: "WB-001",
    name: "Футболка базовая",
    cell: "A-14-02",
    status: "Готов к отгрузке",
    qty: 45,
    price: 990,
  },
  {
    sku: "WB-002",
    name: "Кроссовки",
    cell: "B-03-01",
    status: "На хранении",
    qty: 120,
    price: 4990,
  },
  {
    sku: "WB-003",
    name: "Рюкзак",
    cell: "B-05-02",
    status: "На сборке",
    qty: 8,
    price: 2490,
  },
  {
    sku: "WB-004",
    name: "Кепка",
    cell: "A-12-04",
    status: "Списан",
    qty: 0,
    price: 690,
  },
  {
    sku: "WB-005",
    name: "Джоггеры",
    cell: "C-02-11",
    status: "На хранении",
    qty: 60,
    price: 1990,
  },
  {
    sku: "WB-006",
    name: "Носки спортивные",
    cell: "D-01-05",
    status: "Готов к отгрузке",
    qty: 210,
    price: 350,
  },
  {
    sku: "WB-007",
    name: "Шорты",
    cell: "C-04-08",
    status: "На сборке",
    qty: 3,
    price: 1290,
  },
];

// Список возможных статусов (для фильтра)
const STATUSES = ["Готов к отгрузке", "На хранении", "На сборке", "Списан"];
