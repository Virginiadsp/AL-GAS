function calcularMelhorPreco () {
    let precoAlcool = parseFloat(document.getElementById ('alcool').value)
    let precoGasolina = parseFloat(document.getElementById ('gasolina').value)

    if (precoAlcool != ""){
        if (precoGasolina != "" ){

            let resultado = precoAlcool / precoGasolina
            if (resultado >= 0.7){
                //alert('Melhor utilizar gasolina')
                document.getElementById ('resultado').innerHTML = "Melhor utilizar gasolina"
            }else{
                //alert('Melhor utilizar alcool')
                document.getElementById ('resultado').innerHTML = "Melhor utilizar álcool"
            }

        }else  {
            alert('Preencha o preço da gasolina')
        }
    }else{
        alert('Preencha o preço do Álcool')
    }
} 