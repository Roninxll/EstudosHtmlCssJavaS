const contador = document.getElementById('contador');
const botão = document.getElementById('botao')

function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();

}
function Contarclique() {
    total = total + 1;
    contador.textContent = total;
}

let total = 0;
botão.addEventListener('click',Contarclique);

showTime();
setInterval(showTime, 1000); 