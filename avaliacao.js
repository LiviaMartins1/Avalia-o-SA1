const readline = require ('readline-sync')


console.log  ('---------- PERFIl DO FUNCIONÁRIO -----------')

let nomefuncionario = readline.question('Nome do Funcionário:')

let cargo = readline.question('Qual o cargo do funcionário:')

let salario = readline.questionFloat('Valor do sálario base:')

let resultadoAlcancado = readline.questionFloat('Resultado alcançado no período:')

console.log ('------------ META -----------')

let metaMensal = 10.000

let percentual = (resultadoAlcancado/metaMensal) * 100

let diferenca = (100 - percentual)

if (resultadoAlcancado >= metaMensal ){
    console.log ('Parabéns você alcançou a meta!!')
    }else{
        console.log('Você não alcançou a meta!')
        console.log(`Você alcançou só ${percentual}% da meta, mas falta ${Math.abs(diferenca)}% `)
    }
    

    console.log('----------- DESEMPENHO -----------')
 

if(percentual < 70){
    console.log('Insuficiente')
}else if (percentual < 100){
    console.log('Satisfatorio')
}else{
    console.log('Excelente')
}

console.log ('----------- ACRÉSCIMO SALARIAL (BÔNUS) ------------')

if(percentual <70){
    console.log('sem bônus')
}else if (percentual<100){
    console.log('bônus de 5% sobre o salário base')
}else{
    console.log('bônus de 10% sobre o salário base')
}