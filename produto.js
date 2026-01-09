function cartoes() { const saldo = prompt("Qual seu saldo bancario para realizar essa compra?");
    const valorcompra = Number(prompt("Qual o valor do produto que vc deseja comprar?"));
    if ( Number(saldo) >= Number(valorcompra) ){
      document.querySelector("#pagamentos").innerHTML = "<h3>Compra aprovada!</h3> ";
    }
    else{
       document.querySelector("#pagamentos").innerHTML = "<h3>Vc não tem saldo para isso!</h3> ";
    }
}




