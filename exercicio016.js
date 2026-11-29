const mouse = 50;
const frete = 15;

const comprar = prompt("Quantas unidades do mouse você deseja comprar?");
const converter = Number(comprar);

const subtotal = mouse * converter;
const totalPagar = subtotal + frete;

console.log(frete);
console.log(subtotal);
console.log(totalPagar);
