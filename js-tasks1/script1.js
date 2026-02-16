// ЗАДАЧА 1: Строка 'abcde'
console.log("ЗАДАЧА 1");
let str = 'abcde';
alert(str[0]);
alert(str[1]);
alert(str[4]);

// ЗАДАЧА 2: Хотя бы одно число > 0
console.log("ЗАДАЧА 2");
let a = parseInt(prompt("Введите первое число:"));
let b = parseInt(prompt("Введите второе число:"));
let result = a > 0 || b > 0;
console.log("Введены числа:", a, "и", b);
console.log("Хотя бы одно больше 0?", result);

// ЗАДАЧА 3: Совершеннолетние
console.log("ЗАДАЧА 3");
let age = parseInt(prompt("Введите ваш возраст:"));
if (age >= 18) {console.log("Совершеннолетний");} else {console.log("Несовершеннолетний");}