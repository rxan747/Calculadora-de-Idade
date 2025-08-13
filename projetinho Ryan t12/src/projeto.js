let anonasc = document.getElementById("ano")
let button = document.getElementById("calcular")
let resposta = document.querySelector("p#resposta")
const anoAtual = new Date().getFullYaer();
let idade = 0;
function calcularIdade(anonasc){
    anonasc = Number(anonasc.value);
    if(ano < 1900 || isNaN(anonasc) || ano > anoAtual){
        resposta.innerText ="inform um ao valido"
    }else{
        
        idade = anoAtual - anonasc;
        resposta.innerText ='voce tem '${idade} 'anos.'
    }
}
btncalcular.addEventListener("click",fuction(){calcularIdade(anonasc)
    Event.preventDefault()
    calcularIdade(anonasc)
})