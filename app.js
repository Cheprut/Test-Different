// const objectA = {
//   a: 10,
//   b: 20
// };

// const objectB = objectA;
// objectB.c = '100';

// console.log(objectB);

// function a() {
//     console.log ('hello bro')
// }

// a()=100
// a()

const a = 10;
const b = "hello";
const c = [1, 2, "hello", 4, 5];
const e = {};
const x = null;

let f;

let j = true;

//  console.log(x)

//  let myName = 'misha'
//  let age = 25

//  console.log('myName ' + myName + ', age ' + age)
// console.log(`myName ${myName}, age ${age}`)
// console.table(c)
// console.log(c)
// for(let i=0; i < c.length; i++) {

//   console.log(c[i])
// }

// const k = [1, 2, 3, 4, 5];

// for (const number of k) {
//   if (number % 2 === 0) {
//     console.log(`${number} — кратное 2`);
//   } else {
//     console.log(`${number} — не кратное 2`);
//   }
// }

function sum(a, b) {
  return a + b;
}

console.log(sum(1, 4));

console.log(sum(2, 5));

console.log(sum(3, 6));

console.log(sum(4, 7));

console.log(sum(5, 8));

function minus(a, b = 1) {
  return a - b;
}

// console.log(minus(2,5))

// let z =5
// let result = z + sum(1,2)

// // console.log(result)

// // console.log(del(4,2))

// const del =(a,b) => a/b

// console.log(del1(4,4))

// function del1 (a,b){

//   return a/b
// }
// console.log(del(4,2))

// let name = prompt("Як вас звати?", "");
//     alert(name);

// const age = 5;

// if (age >= 18) {
//   console.log('Is adult');
// }

// if (age >= 12 && age < 18) {
//   console.log('Is teenager');
// }

// if (age < 12) {
//   console.log('Is child');
// }

//  const printNumbers = (lastNumber) => {
//   // i — это счётчик, начинаем с 1
//   let i = 1;

//   // Цикл будет повторяться, пока i меньше или равно lastNumber
//   while (i <= lastNumber) {
//     console.log(i); // выводим текущее значение i
//     i = i + 1;      // увеличиваем i на 1
//   }

//   console.log('finished!'); // когда цикл закончился
// }

// printNumbers(3);

/*
 * Напиши функцию calculateTotalPrice(items)
 * которая принимает массив цен (чисел) и возвращает их сумму
 */

// const cart = [54, 28, 105, 70, 92, 17, 120, 12, 25, 90];

// function calculateTotalPrice (cart_new){
//   //  console.log(cart_new)

//   let total=0
//   for (const value of cart_new){
//     total = total + value

//   }
//   return total
// }
//  console.log(calculateTotalPrice(cart));

/*
 * Напиши функцию findLogin(allLogins, login) для поиска логина
 * - Если логина нет, вывести сообщение 'Пользователь [логин] не найден'
 * - Если нашли логин, вывести сообщение 'Пользователь [логин] найден'
 * - Метод includes() с тернарным оператором
 */

// const logins = ['qwerty', 'login', 'adminlogin', 'loginadmin', 'passwordlogin'];

// function findLogin(allLogins, findlogin){

//  let massage = `user ${findlogin} not found`
//  for (const login of allLogins){

//  if (login===findogin)
//  return massage = `user ${findlogin} found`

//  }

//   return massage
// }

// console.log(findLogin(logins,'qwerty'))

const input1 = document.querySelector("input[name=num1]");

const input2 = document.querySelector("input[name=num2]");

const allbutoms = document.querySelectorAll("input[type=button");

for (let i = 0; i < allbutoms.length; i++) {
  allbutoms[i].onclick = function () {
    let buttonvalue = this.getAttribute("value");
    console.log(buttonvalue);

    canculateform(buttonvalue);
  };
}

const buttonwhite = document.querySelector(".white");

buttonwhite.onclick = function () {
  alert("hello");
};

// const inputsum = document.querySelector('input[name=min]')

// const inputplus = document.querySelector('input[name=plus]')

// const inputdiv = document.querySelector('input[name=div]')

// const inputmult = document.querySelector('input[name=mult]')

const result = document.querySelector(".result");

// inputplus.onclick = function (){
//    canculateform('+')
// }

// inputsum.onclick = function (){
//    canculateform('-')
// }

// inputdiv.onclick = function (){
//    canculateform('/')
// }

// inputmult.onclick = function (){
//    canculateform('*')
// }

function canculateform(operation) {
  const a = parseInt(input1.value) || 0;
  const b = parseInt(input2.value) || 0;

  let res;

  //  if(operation === '+'){
  //   res = a+b;
  //  }
  //  else if(operation === '-'){
  //   res = a-b;
  //  }
  //  else if(operation === '*'){
  //   res = a*b;
  //  }
  //  else if(operation === '/'){
  //   res = a/b;
  //  }
  //  else{
  //   res = 'Странная операция'
  //  }

  switch (operation) {
    case "+":
      res = a + b;
      break;

    case "-":
      res = a - b;
      break;

    case "*":
      res = a * b;
      break;

    case "/":
      res = b === 0 ? "Делить на 0 нельзя" : a / b;
      break;

    default:
      res = "Странная операция";
  }

  result.innerHTML = res;
}

// const list = document.querySelector('#myList');
// const items = list.querySelectorAll('li');

// items.forEach(function(item) {
//   console.log(item.textContent);
// });

const tabs = document.querySelector(".tabs-header");
const tab_h = document.querySelectorAll(".tab-h");

const tab_b = document.querySelectorAll(".tab-b");

tabs.onclick = function (e) {
  if (e.target.classList.contains("tab-h")) {
    const dataTabIndex = e.target.dataset.tab;
    console.log(dataTabIndex);

    for (const tab of tab_h) {
      tab.classList.remove("active");
    }

    e.target.classList.add("active");

    for (let i = 0; i < tab_b.length; i++) {
      if (dataTabIndex == i) {
        tab_b[i].classList.add("active");
      } else {
        tab_b[i].classList.remove("active");
      }
    }
  }
};

// let userName = prompt('Хто там?', '');

// if (userName === 'Admin') {

//   let pass = prompt('Пароль?', '');

//   if (pass === 'Господар') {
//     alert( 'Ласкаво просимо!' );
//   } else if (pass === '' || pass === null) {
//     alert( 'Скасовано' );
//   } else {
//     alert( 'Неправильний пароль' );
//   }

// } else if (userName === '' || userName === null) {
//   alert( 'Скасовано' );
// } else {
//   alert( 'Я вас не знаю' );
// }

const form = document.querySelector("form");
const massage = document.querySelector("#block");
const inputs = document.querySelectorAll(".check");

form.onsubmit = function (e) {
  e.preventDefault();
  let error = false;

  for (const inputform of inputs) {
    if (inputform.value == "") {
      error = true;
      inputform.classList.add("err");
    } else {
      inputform.classList.remove("err");
    }
  }
  if (error) {
    massage.innerText = "please , fill in the fields";
  } else {
    massage.innerText = "your massage was send";
    const allFormData = new FormData(form);
    console.log(allFormData);
    console.log(...allFormData);

    setInterval(function () {
      massage.innerText = "";
      form.reset();
    }, 3000);
  }
};

let listusers = document.querySelector(".list");
let buttonload = document.querySelector(".loduser");

buttonload.onclick = usersLoaded;

// function usersLoaded(){

//   const url = 'https://jsonplaceholder.typicode.com/users'

//   fetch(url).then(function(response){

//     return response.json()

//   }) .then(function(users){
//      const html = users.map(function(user){

//       return `<li> ${user.id} ${user.name} ${user.email} </li>`

//      })
//      console.log(html)
//      listusers.innerHTML = html.join('')
//   })

// }

async function usersLoaded() {
  const url = "https://jsonplaceholder.typicode.com/users";
  const response = await fetch(url);
  const users = await response.json();

  const html = users.map(function (user) {
    return `<li> ${user.id} ${user.name} ${user.email} </li>`;
  });

  listusers.innerHTML = html.join("");
}


const ulList = document.querySelector('.site-nav')
// const firstLi = ulList.querySelector('.site-nav__item')
const firstLi = ulList.firstElementChild
// console.log(firstLi)
// console.log(ulList.children)

const titleH1 = document.createElement('h1')
titleH1.classList.add('title')
titleH1.textContent = 'hello world'
console.log(titleH1)

document.body.appendChild(titleH1)

const imageNew = document.createElement('img')
imageNew.src = 'https://788498b1-c7d6-465f-99bd-fb737d3f8a8b.mdnplay.dev/shared-assets/images/examples/grapefruit-slice.jpg';
imageNew.width = 640

document.body.appendChild(imageNew)

const googleLi = document.createElement('li')
googleLi.classList.add('site-nav__item')
const liA = document.createElement('a')
liA.textContent = 'hello world'
liA.href = 'https://www.google.com/webhp?hl=ru&sa=X&ved=0ahUKEwiUs46ZksqQAxVFWkEAHYi_DRoQPAgJ'

googleLi.appendChild(liA) 
ulList.insertBefore(googleLi,ulList.lastElementChild)

const colorPickerOptions = [
  { label: 'red', color: '#F44336' },
  { label: 'green', color: '#4CAF50' },
  { label: 'blue', color: '#2196F3' },
  { label: 'grey', color: '#607D8B' },
  { label: 'pink', color: '#E91E63' },
  { label: 'indigo', color: '#3F51B%' },
];

// const elements = []

// for(let i=0; i < colorPickerOptions.length; i++){
//   const btn = document.createElement('button')
//   btn.type = 'button'
//   const index = colorPickerOptions[i]
//   btn.textContent = index.label
//   btn.style.backgroundColor = index.color
//   elements.push(btn)

// }

// console.log(elements)
 
// const htmlButton = document.querySelector('.buttons')
// htmlButton.append(...elements)

const elements = colorPickerOptions.map(option => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = option.label;
  btn.style.backgroundColor = option.color;
  return btn;
});

const htmlButton = document.querySelector('.buttons');
htmlButton.append(...elements);


