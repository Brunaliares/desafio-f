//Objetivo: criar uma variável para armazenar o nome e a quantidade de experiencia (XP) de um herói, depois utilizar uma estrutura de decisão para apresentar alguma das mensagens abaixo

let heroi =[
{nome: "Brandow", xp: 6000}
];

//Laço de repetição
for (let repeticao=0; repeticao < heroi.length; repeticao++){
    let nomeHeroi = heroi[repeticao].nome
    let xpHeroi= heroi [repeticao].xp
    let nivel ="";

// Estrutura de decisão
if (xpHeroi < 1000) {
    nivel = "Ferro";
} else if (xpHeroi >= 1001 && xpHeroi < 2000) {
    nivel = "Bronze";
} else if (xpHeroi >= 2001 && xpHeroi < 5000) {
    nivel = "Prata";
} else if (xpHeroi >= 5001 && xpHeroi < 7000) {
    nivel = "Ouro";
} else if (xpHeroi >= 7001 && xpHeroi < 8000) {
    nivel = "Platina";
} else if (xpHeroi >= 8001 && xpHeroi < 9000) {
    nivel = "Ascendente";
} else if (xpHeroi >= 9001 && xpHeroi < 10000) {
    nivel = "Imortal";
} else  {
    nivel= "Radiante"
}

// Saída
console.log(
    "O heroi" + nomeHeroi + " está no nível " + nivel)
};