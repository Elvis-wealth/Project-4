// This project seeks to build object and data structure

// Student records
let studentRecords = {
  studentName: "Elvis",
  level: "400 level",
  regNo: "1236WAG",
  grade: 70,
};

// if a key exist in an obeject
let existingObjects = "studentName" in studentRecords;
console.log(existingObjects);

// we can also use hasOwnProperty() ie studentRecords.hasOwnProperty("studentName"), this would also return a true boolean

// create a simple contact book
let contactBook = {
  name: "Elvis Okolo",
  phoneNo: "09066211328",
  organization: "Dev and Design",
};

// Object Literals & Calculation of its keys

let shoppingCart = {
  apple: 100,
  oranges: 200,
  bread: 150,
  Agbalumo: 300,
};
let calculatedPrices = Object.values(shoppingCart).reduce(
  (total, items) => total + items,
);
console.log(calculatedPrices);

// shopping cart simulator

let shopCart = {
  cart: {},

  addItem(item, price) {
    this.cart[item] = price;
    return `${item} has been stored.`;
  },

  removeItem(item) {
    if (item in this.cart[item]) {
      delete this.cart[item];
      return `${item} has been deleted`;
    } else {
      return "This item does not exist";
    }
  },

  getCart() {
    return this.cart;
  },
};
shopCart.addItem("Apples", 100);
shopCart.addItem("Agbalumo", 500);
console.log(shopCart);

// Another shop cart simulation
// shopping cart would be an array containing an object literal

let produceCart = [
  {
    item: "Apple",
    price: 100,
  },
  {
    item: "Agbalumo",
    price: 500,
  },
];
// different ways to add and remove items from an array ie push(), pop(), shift(), splice(), Slice()

// Push(), this adds a new object at the end of the array

produceCart.push({ item: "Oranges", price: 200 });

// Pop(), this removes the last object literal in the array.

produceCart.pop();

// UnShift(), this adds a new item to the array

produceCart.unshift({ item: "Watermelon", price: 500 });

produceCart.shift();

produceCart.splice(1, 0, { item: "WaterMelon", price: 1000 });
console.log(produceCart);

produceCart.splice(1, 1);
console.log(produceCart);

// JSON Formatting
// Stringify
let JSONCart = JSON.stringify(produceCart);

console.log(JSONCart);

// Parse

let JSONParse = JSON.parse(JSONCart);

console.log(JSONParse);

// How to find number of Keys in an obeject

let lengthOfCart = Object.keys(shoppingCart).length;
console.log(lengthOfCart);
