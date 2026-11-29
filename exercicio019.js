const nome = prompt("Qual o seu nome?");
const produto = prompt("qual o nome do produto?");
const precoUnitario = prompt("Qual o preço unitário?");
const quantidade = prompt("Qual a quantidade?");

const converterPreco = Number(precoUnitario);
const converterQtde = Number(quantidade);


console.log(nome);
console.log(produto);
console.log(precoUnitario);
console.log(quantidade);


const total = converterPreco * converterQtde;

alert("O total é " + total);

