const orders = [
  {
    id: 1,
    customer: "Jhon",
    items: [
      { name: "Ноутбук",  price: 50000, quantity: 1 },
      { name: "Мышь",     price: 1500,  quantity: 2 }
    ]
  },
  {
    id: 2,
    customer: "Alan",
    items: [
      { name: "Телефон", price: 30000, quantity: 1 },
      { name: "Чехол",   price: 1000,  quantity: 3 }
    ]
  },
  {
    id: 3,
    customer: "Jane",
    items: [
      { name: "Клавиатура", price: 2500,  quantity: 1 },
      { name: "Монитор",    price: 12000, quantity: 1 }
    ]
  }
];

for (let i = 0; i < orders.length; i++) {
  let order = orders[i];
  let total = 0;

  for (let j = 0; j < order.items.length; j++) {
    let item = order.items[j];
    total += item.price * item.quantity;
  }

  console.log("Заказ №" + order.id + " (" + order.customer + "): " + total + "₽");
}

let totalIncome = 0;

for (let i = 0; i < orders.length; i++) {
  let order = orders[i];

  for (let j = 0; j < order.items.length; j++) {
    let item = order.items[j];
    totalIncome += item.price * item.quantity;
  }
}

console.log("Общий доход магазина:", totalIncome + "₽");

let maxOrder = 0;
let topCustomer = "";

for (let i = 0; i < orders.length; i++) {
  let order = orders[i];
  let sum = 0;

  for (let j = 0; j < order.items.length; j++) {
    let item = order.items[j];
    sum += item.price * item.quantity;
  }

  if (sum > maxOrder) {
    maxOrder = sum;
    topCustomer = order.customer;
  }
}

console.log("Самый дорогой заказ сделал:", topCustomer, "(" + maxOrder + "₽)");

let products = {};

for (let i = 0; i < orders.length; i++) {
  let order = orders[i];

  for (let j = 0; j < order.items.length; j++) {
    let item = order.items[j];

    if (!products[item.name]) {
      products[item.name] = 0;
    }

    products[item.name] += item.quantity;
  }
}

console.log("Все товары и их количество:", products);

let popularName = "";
let popularCount = 0;

for (let name in products) {
  if (products[name] > popularCount) {
    popularCount = products[name];
    popularName = name;
  }
}

console.log("Самый популярный товар:", popularName, "(" + popularCount + " шт.)");