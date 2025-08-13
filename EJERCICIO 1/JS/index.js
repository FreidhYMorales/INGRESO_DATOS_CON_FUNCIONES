//La funcion de abajo permite acceder a la informacion de etiquetas especificas usando el nombre de la etiqueta o usando el id, para el id se usa #nombre_id
//document.querySelectorAll("#nombre_id nombre_etiqueta")
const filas = document.querySelectorAll("#tabla tbody tr");

//Declaracion de una funcion
function calcularTotal() {
  let granTotal = 0;
  
  for(let i = 0; i < filas.length; i++) {
    
    let fila = filas[i];
    let celdas = fila.querySelectorAll("td"); // Cambié el nombre a 'celdas' para más claridad
    let cantidad = parseFloat(celdas[1].textContent) || 0;
    let precio = parseFloat(celdas[2].textContent) || 0; // Corregido: había "pparseFloat"

    let total = cantidad * precio;
    celdas[3].textContent = total.toFixed(2);
    granTotal += parseFloat(celdas[3].textContent)
  }
  document.getElementById("total_general").textContent = granTotal.toFixed(2);
}

// Configurar eventos para celdas editables
const celdasEditables = document.querySelectorAll("#tabla tbody td[contenteditable]"); // Corregido: "contendeditable" -> "contenteditable"
for(let j = 0; j < celdasEditables.length; j++) {
    celdasEditables[j].addEventListener("input", calcularTotal);
}


// Calcular totales iniciales
calcularTotal();