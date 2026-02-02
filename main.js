'use strict'

const botaoTrocarCor = document.getElementById('trocar-cor')

const cores = {
    'azul': 'blue',
    'amarelo': 'yellow',
    'roxo': 'purple',
}

function trocarCor (){
    const cor = document.getElementById('cor').value
    
    const corNova = cores [cor]
    document.documentElement.style.setProperty('--cor-bg', corNova)

}

botaoTrocarCor.addEventListener('click', trocarCor)

