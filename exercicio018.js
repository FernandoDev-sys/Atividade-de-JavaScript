console.log(Number("5"));
console.log(Number(""));
console.log(Number(" "));
console.log(Number(null));
console.log(Number("abc"));
console.log(Number("2,5"));
console.log(Number("2.5"));
console.log(Number("-3"));

/*
Duas entradas com aspas e uma com  null foram convertidas em zero
abc e 2,5 produziram NaN
O operador decimal que funcionou é o ponto
Uma conversão bem-sucedida não garante uma quantidade adequada para comprar unidades de um produto,
Porque o Number() apenas converte valores, ele não verifica se a quantidade é válida
*/

