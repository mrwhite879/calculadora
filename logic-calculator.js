 console.log("el js esta cargado correctamente");
 
const pantalla = document.querySelector("#pantalla");

function enviarNumero(valor) {
	
	if (pantalla.innerText=== "0") {
		pantalla.innerText= valor;
	} else {
		pantalla.innerText = pantalla.innerText + valor;
	}
}			
