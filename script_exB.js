function EX_B() {

let valorHora;
let horasTrabalhadas;
let salarioBruto;
let imposto;
let salarioLiquido;

alert("Informe o valor da hora trabalhada:");
valorHora = parseFloat(prompt("Digite o valor da hora trabalhada:"));

alert("Informe o número de horas trabalhadas no mês:");
horasTrabalhadas = parseInt(prompt("Digite o número de horas trabalhadas:"), 10);

salarioBruto = valorHora * horasTrabalhadas;

if (salarioBruto > 2000) {
    imposto = salarioBruto * 0.05;
} else {
    imposto = 0;
}

salarioLiquido = salarioBruto - imposto;

alert("Salário Líquido: R$ " + salarioLiquido.toFixed(2));
alert("Imposto pago: R$ " + imposto.toFixed(2));

}