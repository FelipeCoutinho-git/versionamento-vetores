let pessoas = [];

// Coleta os dados de 9 pessoas
for (let i = 0; i < 9; i++) {
    let nome = prompt(`Digite o nome da pessoa ${i + 1}:`);
    let idade = parseInt(prompt(`Digite a idade de ${nome}:`));
    
    // Salva como um objeto { nome: "João", idade: 15 }
    pessoas.push({ nome: nome, idade: idade });
}          

// Filtra quem tem menos de 18 anos
let menoresDeIdade = pessoas.filter(pessoa => pessoa.idade < 18);

// Exibe o resultado
if (menoresDeIdade.length > 0) {
    // Formata a lista pegando as propriedades direto de cada pessoa
    let resultado = menoresDeIdade.map(pessoa => `${pessoa.nome} - ${pessoa.idade} anos`).join('\n');
    //.map(...): Serve para formatar o texto. Ele tenta juntar o nome com a idade.
    alert(`Pessoas menores de idade:\n\n${resultado}`);
} else {
    alert("Nenhuma pessoa é menor de idade.");
}