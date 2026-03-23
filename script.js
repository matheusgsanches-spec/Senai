const prompt = require("prompt-sync")();

// const etanol = 2.6;
// let gasolina = 6.6;
// const gastoMedio = 9;
// const distancia = 200;
// let necessarioCombustivel = distancia / gastoMedio;
// let valorNecessarioEtanol = necessarioCombustivel * etanol;
// let valorNecessarioGasolina = necessarioCombustivel * gasolina;

// const combustivel = prompt("Qual combustivel será usado?");

// if (combustivel == "etanol") {
//   console.log(
//     `Será necessario: ${valorNecessarioEtanol} litros de combustivel`
//   );
// } else {
//   console.log(`Será necessario: ${valorNecessarioGasolina}`);
// }

//1

// let nota1 = Number(prompt("Qual a nota1?"));
// let nota2 = Number(prompt("Qual a nota2?"));
// let nota3 = Number(prompt("Qual a nota3?"));

// let media = (nota1 / nota2 / nota3) * 3;

// if (media > 7) {
//   console.log("passou de semestre");
// } else if (media > 4 && media < 6) {
//   console.log("Recuperação");
// } else {
//   console.log("reprovado");
// }

//2

// let peso = Number(prompt("Qual seu peso?"));
// let altura = Number(prompt("Qual sua altura?"));

// let formula = peso / (altura * altura);

// if (formula < 18.5) {
//   console.log("Abaixo do peso");
// } else if (formula > 18.5 && formula < 25) {
//   console.log("Peso ideal!");
// } else if (formula > 25 && formula < 30) {
//   console.log("Acima do peso");
// } else if (formula > 30 && formula < 40) {
//   console.log("OBESO");
// } else if (formula > 40) {
//   console.log("ROliço");
// }

//3

let produto = Number(prompt("Qual valor do produto? "));

console.log(
  "\n1 - À vista Débito, recebe 10% de desconto; (1x10%)\n2 - À vista no Dinheiro ou PIX, recebe 15% de desconto(1x15%)\n3- Em duas vezes, preço normal de etiqueta sem juros;(2x)\n4=Acima de duas vezes, preço normal de etiqueta mais juros de 10%(2x10%)"
);

let metodoPagamentoProduto = prompt("Qual método de pagamento? ");

let taxa = 0.1;
let metodo1 = produto - produto * 0.1;
let metodo2 = produto - produto * 0.15;
let metodo3 = produto;
let metodo4 = produto + produto * taxa;

if (metodoPagamentoProduto == "1") {
  console.log(`Valor total: ${metodo1}`);
} else if (metodoPagamentoProduto == "2") {
  console.log(`Valor total: ${metodo2}`);
} else if (metodoPagamentoProduto == "3") {
  console.log(`Valor total: ${metodo3 / 2} por mês`);
} else if (metodoPagamentoProduto == "4") {
  console.log(`valor total: ${metodo4}`);
}
