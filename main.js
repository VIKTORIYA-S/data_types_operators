'use strict';

let a = 0.1;
let b = 0.2;
let c = alert(`${a} + ${b} = ${Number((a + b).toFixed(1))}`);


let d = '1';
let e = 2;
let f = alert(`${d} + ${e} = ${parseInt(d) + e}`);




const gb = 1024;
let g = prompt('Введите размер флешки в гигабайтах');
alert(`На флешку ${g} ГБ Вы можете записать ${Math.trunc((g * gb)/820)} файла`);


let h = prompt('Введите трехзначное число');

let result = h % 10;
let result_1 = Math.floor(h / 10) % 10;
let result_2 = Math.floor(h / 100);
console.log(result_2);

alert(`Перевернутое число: ${result}${result_1}${result_2}`);

// function getReversedNum(num) {
//   let result = 0;
//   while (num) {
//     result = result * 10 + num % 10;
//     num = Math.floor(num / 10);
//   }

//   return result;
// }

// alert(`Перевернутое число: ${getReversedNum(h)}`);


let sum = prompt('Введіть суму грошей в гаманці');
let cost = prompt('Введіть ціну однієї шоколадки');

alert(`Ви можете купити ${Math.trunc(sum / cost)} шоколадок. Залишок: ${sum % cost} грн`);

let l = 0 === -0;
console.log(l);
