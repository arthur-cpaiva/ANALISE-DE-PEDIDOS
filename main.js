let aprovadoAutomaticamente, revisãoManual, Rejeitado, valor, total

aprovadoAutomaticamente = 0
revisãoManual = 0
Rejeitado = 0

valor = Number(prompt("Qual o valor do pedido?"))

while (valor != 0) {
    if (valor <= 500) {
        alert("Aprovado  Automaticamente")
        aprovadoAutomaticamente++;
        valor = Number(prompt("Qual o valor do pedido?"))
    } else {
        if (valor >= 501 && valor < 1000) {
            alert("Revisão Manual");
            revisãoManual++;
            valor = Number(prompt("Qual o valor do pedido?"))
        } else {
            alert("Rejeitado")
            Rejeitado++;
            valor = Number(prompt("Qual o valor do pedido?"))

        }
    }
}

alert("O total de pedidos Aprovados Automaticamente:" + aprovadoAutomaticamente)
alert("O total de pedidos pra Revisão Manual é de:" +  revisãoManual)
alert("O total de pedidos Rejeitados é de:" + Rejeitado)