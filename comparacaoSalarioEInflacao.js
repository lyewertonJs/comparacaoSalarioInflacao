import dadosEntrada from "readline-sync";

console.log("Escolha uma das alternativas: ");
console.log("\n");

console.log("1 - Listar os salários mínimos de 2010 à 2020");
console.log("2 - Listar o índice IPCA de 2010 à 2020");
console.log("3 - Comparação entre o percentual de aumento salarial e o IPCA");
console.log("\n");

let alternativa = dadosEntrada.question("Digite o numero de sua escolha: ");
let alternativaEscolhida = Number(alternativa);

let dadosPorAno = [
  { ano: 2010, salario: 510, inflacao: 5.91 },
  { ano: 2011, salario: 545, inflacao: 6.5 },
  { ano: 2012, salario: 622, inflacao: 5.84 },
  { ano: 2013, salario: 678, inflacao: 5.91 },
  { ano: 2014, salario: 724, inflacao: 6.41 },
  { ano: 2015, salario: 788, inflacao: 10.67 },
  { ano: 2016, salario: 880, inflacao: 6.29 },
  { ano: 2017, salario: 937, inflacao: 2.95 },
  { ano: 2018, salario: 954, inflacao: 3.75 },
  { ano: 2019, salario: 998, inflacao: 4.31 },
  { ano: 2020, salario: 1045, inflacao: 4.52 },
];

let ano = dadosPorAno.ano;
let salario = dadosPorAno.salario;
let inflacao = dadosPorAno.inflacao;

switch (alternativaEscolhida) {
  case 1:
    for (let contador of dadosPorAno) {
      console.log("Ano: ".padEnd(20, ".") + " " + contador.ano);
      console.log(
        "Salario: ".padEnd(20, ".") + " R$ " + contador.salario + ",00"
      );
      console.log("\n");
    }
    break;
  case 2:
    for (let contador of dadosPorAno) {
      console.log("Ano: ".padEnd(20, ".") + " " + contador.ano);
      console.log("Inflação: ".padEnd(20, ".") + " " + contador.inflacao + "%");
      console.log("\n");
    }
    break;
  case 3:
    for (let contador = 0; contador < dadosPorAno.length; contador++) {
      let anoAtual = dadosPorAno[contador];
      let anoAnterior = dadosPorAno[contador - 1];

      console.log("Ano: ".padEnd(20, ".") + " " + anoAtual.ano);
      console.log(
        "Salario: ".padEnd(20, ".") + " R$ " + anoAtual.salario + ",00"
      );
      console.log("Inflação: ".padEnd(20, ".") + " " + anoAtual.inflacao + "%");

      if (contador > 0) {
        let salarioDiferenca = anoAtual.salario - anoAnterior.salario;
        let crescimento = (salarioDiferenca / anoAnterior.salario) * 100;

        console.log(
          "Crescimentos: ".padEnd(20, ".") + " " + crescimento.toFixed(2) + "%"
        );
      }
      console.log("\n");
    }
    break;
}
