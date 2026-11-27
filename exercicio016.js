let mouse = 50;
let frete = 15;

const comprar = prompt("Quantas unidades do mouse você deseja comprar?");
const converter = Number(comprar);

let total = mouse * comprar;
let subtotal = frete + total;
let valorFrete = frete + comprar;
let totalPagar = frete + total;

console.log(total);
console.log(subtotal);
console.log(valorFrete);
console.log(totalPagar);

