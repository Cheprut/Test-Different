import productAll from "./produks.js";
import productBuildHTML from "./makeproductcard.js";
import getPokemonbyID from "./api.js";

const productsElementsAll = productAll.map(productBuildHTML);
// console.log(productsElementsAll);
const box = document.querySelector(".box");

box.append(...productsElementsAll);

const form = document.querySelector(".find-pokemon");
form.addEventListener("submit", onSearch);
function onSearch(event) {
  event.preventDefault();
  const searchInput = document.querySelector(".search-pokemon").value;

  getPokemonbyID(searchInput).then(renderPokemon);
}

const renderPokemon = (pokemon) => {
  console.log(pokemon);

  const html = `
    <div class='pokemon'> 
      <img src='${pokemon.sprites.back_default}'>
      <h1>Name: ${pokemon.name}</h1> 
      <p>Weight: ${pokemon.weight} kg</p>
      <p>Height: ${pokemon.height}</p>
      <ul>
        ${pokemon.abilities
          .map((ability) => `<li>${ability.ability.name}</li>`)
          .join("")}
      </ul>
    </div>
  `;

  document.querySelector(".box").innerHTML = html;
};

/*
 * Работаем с коллекцией товаров в корзине:
 * - getItems()
 * - add(product)
 * - remove(productName)
 * - clear()
 * - countTotalPrice()
 * - increaseQuantity(productName)
 * - decreaseQuantity(productName)
 * { name: 'apple', price: 50 }
 * { name: 'banana', price: 70 }
 * { name: 'kiwi', price: 60 }
 * { name: 'mango', price: 110 }
 */

const cart = {
  items: [],
  add(product) {
    // this.items.push(product);

    // если продукт есть в корзине. то увеоичиваем его на 1
    for (const item of this.items) {
      if (item.name === product.name) {
        item.quantity += 1;
        return;
      }
    }

    const newProduсt = {
      ...product,
      quantity: 1,
    };
    this.items.push(newProduсt);=
  },

  remove(productName) {
    this.items = this.items.filter((item) => item.name !== productName);
  },

  getItems() {
    return this.items;
  },

  clear() {
    this.items = [];
  },

  countTotalPrice() {
    let total = 0;
    for (const item of this.items) {
      total += item.price * item.quantity;
    }
    return total;
  },

  increaseQuantity(productName) {
    for (const item of this.items) {
      if (item.name === productName) {
        item.quantity += 1;
        return;
      }
    }
  },

  decreaseQuantity(productName) {
    for (const item of this.items) {
      if (item.name === productName) {
        if (item.quantity === 1) {
          this.items = this.items.filter((i) => i.name !== productName);
          return;
        }

        item.quantity -= 1;
        return;
      }
    }
  },
};

cart.add({ name: "apple", price: 50 });
cart.add({ name: "banana", price: 70 });
cart.add({ name: "kiwi", price: 60 });
cart.add({ name: "mango", price: 110 });
cart.add({ name: "apple", price: 50 });
cart.increaseQuantity("apple");
cart.increaseQuantity("apple");
cart.increaseQuantity("apple");
// cart.remove("apple");
// cart.clear();
console.log(cart.countTotalPrice());
console.log(cart.getItems());
console.log(cart.decreaseQuantity("mango"));
console.log(cart.getItems());
