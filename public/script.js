// 1. Dados iniciais
let nome = prompt("Digite seu nome:");

let renda;
while (true) {
    renda = Number(prompt("Digite sua renda mensal:"));
    if (!isNaN(renda)) break;
    alert("Digite um número válido!");
}

let quantidade;
while (true) {
    quantidade = Number(prompt("Quantas despesas deseja informar? (1 a 5)"));
    if (!isNaN(quantidade)) break;
    alert("Digite um número válido!");
}

// Limitar entre 1 e 5
if (quantidade < 1) quantidade = 1;
if (quantidade > 5) quantidade = 5;


// 3. Lançamento de despesas
let totalDespesas = 0;

for (let i = 1; i <= quantidade; i++) {
    let despesa;

    while (true) {
        despesa = Number(prompt(`Digite o valor da despesa ${i}:`));
        if (!isNaN(despesa)) break;
        alert("Digite um número válido!");
    }

    totalDespesas += despesa;
}


// 4. Análise
let mensagem = "";
let sobra = renda - totalDespesas;

if (totalDespesas > renda) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
    if (sobra >= renda * 0.3) {
        mensagem = "✅ Ótimo: boa margem de sobra.";
    } else {
        mensagem = "🙂 Ok: dá para melhorar a sobra.";
    }
}


// 5. Saída final
let resultado = `
Nome: ${nome}
Renda: R$ ${renda.toFixed(2)}
Despesas: R$ ${totalDespesas.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}

${mensagem}
`;

alert(resultado);
console.log("===== RESULTADO DO ORÇAMENTO =====");
console.log(resultado);