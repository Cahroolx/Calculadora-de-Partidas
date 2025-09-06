let derrota = 50;
let vitoria = 100;
let saldoVitoria = subtrai(vitoria, derrota);

function subtrai(d, v){
    let resultado = d - v;
    return resultado;
}

if (saldoVitoria < 10){
    console.log("O heroi tem de saldo " + saldoVitoria + " e está no nivel Ferro" );
}
else if (saldoVitoria >= 11 && saldoVitoria <= 20){
    console.log("O heroi tem de saldo " + saldoVitoria + " e está no nivel Bronze" )
}
else if (saldoVitoria >= 21 && saldoVitoria <= 50){
    console.log("O heroi tem de saldo " + saldoVitoria + " e está no nivel Prata" )
}
else if (saldoVitoria >= 51 && saldoVitoria <= 80){
    console.log("O heroi tem de saldo " + saldoVitoria + " e está no nivel Ouro" )
}
else if (saldoVitoria >= 81 && saldoVitoria <= 90){
    console.log("O heroi tem de saldo " + saldoVitoria + " e está no nivel Diamante" )
}
else if (saldoVitoria >= 91 && saldoVitoria <= 100){
    console.log("O heroi tem de saldo " + saldoVitoria + " e está no nivel Lendario" )
}
else if (saldoVitoria >= 101){
    console.log("O heroi tem de saldo " + saldoVitoria + " e está no nivel Imortal" )
}