const resultadoDiv = document.getElementById('resultado');
const calcularBtn = document.getElementById('calcularBtn');

calcularBtn.addEventListener('click', calcularPortafolio);

function calcularPortafolio() {
    resultadoDiv.classList.add('oculto');

    const nombreCliente = document.getElementById('cliente').value.trim();
    const capital = parseFloat(document.getElementById('capital').value);

    if (!nombreCliente) {
        alert(" El nombre del cliente es obligatorio.");
        return;
    }
    if (!capital || capital <= 0) {
        alert(" El capital total debe ser mayor a 0.");
        return;
    }

    const instrumentoDivs = document.querySelectorAll('.instrumento');
    let sumaPorcentajes = 0;
    let rentabilidadPonderada = 0;
    let html = "<h2>Resultados para " + nombreCliente + "</h2>";

    for (let i = 0; i < instrumentoDivs.length; i++) {
        const div = instrumentoDivs[i];
        const nombre = div.querySelector('.nombre').value.trim();
        const porcentaje = parseFloat(div.querySelector('.porcentaje').value);
        const rentabilidad = parseFloat(div.querySelector('.rentabilidad').value);

        if (isNaN(porcentaje) || porcentaje < 0 || porcentaje > 100) {
            alert(" El % asignado al instrumento " + (i+1) + " debe estar entre 0 y 100.");
            return;
        }
        if (isNaN(rentabilidad) || rentabilidad < -20 || rentabilidad > 50) {
            alert(" La rentabilidad del instrumento " + (i+1) + " debe estar entre -20 y 50.");
            return;
        }

        sumaPorcentajes += porcentaje;

        const monto = (capital * porcentaje) / 100;
        const montoFormateado = monto.toLocaleString('es-CL', { minimumFractionDigits: 2 });

        html += "<p><strong>" + nombre + ":</strong> $" + montoFormateado + 
                " (" + porcentaje + "% - " + rentabilidad + "%)</p>";

        rentabilidadPonderada += (porcentaje * rentabilidad) / 100;
    }

    if (sumaPorcentajes !== 100) {
        alert(" Los porcentajes deben sumar 100% (actual: " + sumaPorcentajes + "%)");
        return;
    }

    const valorFinal = capital * (1 + rentabilidadPonderada / 100);
    const valorFinalFormateado = valorFinal.toLocaleString('es-CL', { minimumFractionDigits: 2 });

    // Categoría
    let categoria = "";
    let clase = "";
    if (rentabilidadPonderada >= 10) {
        categoria = "Portafolio Agresivo";
        clase = "agresivo";
    } else if (rentabilidadPonderada >= 5) {
        categoria = "Portafolio Equilibrado";
        clase = "equilibrado";
    } else if (rentabilidadPonderada >= 0) {
        categoria = "Portafolio Conservador";
        clase = "conservador";
    } else {
        categoria = "Portafolio en Riesgo";
        clase = "riesgo";
    }

    html += "<hr>";
    html += "<p><strong>Rentabilidad Ponderada:</strong> " + rentabilidadPonderada.toFixed(2) + "%</p>";
    html += "<p><strong>Valor Final del Portafolio:</strong> $" + valorFinalFormateado + "</p>";
    html += "<h3>" + categoria + "</h3>";

    resultadoDiv.innerHTML = html;
    resultadoDiv.className = "resultado " + clase;
    resultadoDiv.classList.remove('oculto');
}
