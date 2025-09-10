function EX_A() {
    
let cor;

alert("Digite uma cor");
cor = prompt("Digite uma cor:");

if (cor === "amarelo" || cor === "Amarelo" || cor === "AMARELO") {
    alert("Atenção !");
} else if (cor === "vermelho" || cor === "Vermelho" || cor === "VERMELHO") {
    alert("Pare !");
} else if (cor === "verde" || cor === "Verde" || cor === "VERDE") {
    alert("Siga adiante !");
} else {
    alert("Cor Inválida !");
}

}