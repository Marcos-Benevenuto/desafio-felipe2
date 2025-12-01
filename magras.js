// 1. Laço de Repetição e Variáveis
// Criamos uma lista (array) de heróis. O laço 'for...of' vai passar por cada um deles.
const listaDeHerois = [
    { nome: "Aragorn", xp: 8500 },
    { nome: "Gandalf", xp: 12000 },
    { nome: "Frodo", xp: 1500 },
    { nome: "Legolas", xp: 9500 },
    { nome: "Gimli", xp: 6500 },
    { nome: "Sauron", xp: 999 } // Um herói iniciante
];

console.log("--- CLASSIFICADOR DE NÍVEL DE HERÓI ---");

// O laço 'for...of' é ideal para percorrer listas.
// A cada volta, a variável 'heroi' receberá um dos objetos da 'listaDeHerois'.
for (const heroi of listaDeHerois) {
    
    // Acessamos as propriedades 'nome' e 'xp' do herói atual
    const nome = heroi.nome;
    const xp = heroi.xp;
    
    // Variável para armazenar o nível, começando vazia.
    let nivel = "";

    // 2. Operadores e Estruturas de Decisão
    // Usamos 'if/else if/else' para classificar o XP.
    if (xp < 1000) {
        nivel = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        nivel = "Prata";
    } else if (xp >= 5001 && xp <= 7000) {
        nivel = "Ouro";
    } else if (xp >= 7001 && xp <= 8000) {
        nivel = "Platina";
    } else if (xp >= 8001 && xp <= 9000) {
        nivel = "Ascendente";
    } else if (xp >= 9001 && xp <= 10000) {
        nivel = "Imortal";
    } else { // Se for maior ou igual a 10001
        nivel = "Radiante";
    }

    // 3. Saída
    // Exibe a mensagem formatada para cada herói do laço.
    console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);
}

console.log("--- FIM DA CLASSIFICAÇÃO ---");
