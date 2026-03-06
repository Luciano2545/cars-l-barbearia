function agendar(){

let nome = document.getElementById("nome").value
let barbeiro = document.getElementById("barbeiro").value
let servico = document.getElementById("servico").value
let data = document.getElementById("data").value
let hora = document.getElementById("hora").value

let agendamento = {
nome,
barbeiro,
servico,
data,
hora
}

let lista = JSON.parse(localStorage.getItem("agenda")) || []

lista.push(agendamento)

localStorage.setItem("agenda", JSON.stringify(lista))

alert("Agendamento realizado!")

}