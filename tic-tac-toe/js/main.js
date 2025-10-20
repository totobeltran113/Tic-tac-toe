var turn = true; // true = X, false = O
var movimientos = 0;

function turno(button) {
    if (button.value !== "") return;
    button.value = turn ? "X" : "O";
    button.disabled = true;
    movimientos++;
    document.getElementById("status").innerText = `Turno: ${turn ? "O" : "X"}`;
    const resultado = verificador();
    if (resultado.gano) {
        document.getElementById("status").innerText = `¡Ganó: ${turn ? "X" : "O"}!`;
        deshabilitarTablero();
    } else if (movimientos === 9) {
        document.getElementById("status").innerText = "¡Empate!";
    } else {
        turn = !turn;
    }
}

function verificador() {
    const botones = document.querySelectorAll("input[type='button']");
    const table = document.querySelector("table");
    const lineaAnt = document.getElementById("linea-ganadora");
    if (lineaAnt) lineaAnt.remove();

    // Filas
    if (botones[0].value && botones[0].value === botones[1].value && botones[1].value === botones[2].value) {
        let linea = document.createElement("div");
        linea.id = "linea-ganadora";
        linea.className = "linea-ganadora";
        linea.style.width = "370px";
        linea.style.height = "10px";
        linea.style.left = "0px";
        linea.style.top = "60px";
        table.style.position = "relative";
        table.appendChild(linea);
        return {gano: true};
    }
    if (botones[3].value && botones[3].value === botones[4].value && botones[4].value === botones[5].value) {
        let linea = document.createElement("div");
        linea.id = "linea-ganadora";
        linea.className = "linea-ganadora";
        linea.style.width = "370px";
        linea.style.height = "10px";
        linea.style.left = "0px";
        linea.style.top = "180px";
        table.style.position = "relative";
        table.appendChild(linea);
        return {gano: true};
    }
    if (botones[6].value && botones[6].value === botones[7].value && botones[7].value === botones[8].value) {
        let linea = document.createElement("div");
        linea.id = "linea-ganadora";
        linea.className = "linea-ganadora";
        linea.style.width = "370px";
        linea.style.height = "10px";
        linea.style.left = "0px";
        linea.style.top = "300px";
        table.style.position = "relative";
        table.appendChild(linea);
        return {gano: true};
    }
    // Columnas
    if (botones[0].value && botones[0].value === botones[3].value && botones[3].value === botones[6].value) {
        let linea = document.createElement("div");
        linea.id = "linea-ganadora";
        linea.className = "linea-ganadora";
        linea.style.width = "10px";
        linea.style.height = "370px";
        linea.style.left = "60px";
        linea.style.top = "0px";
        table.style.position = "relative";
        table.appendChild(linea);
        return {gano: true};
    }
    if (botones[1].value && botones[1].value === botones[4].value && botones[4].value === botones[7].value) {
        let linea = document.createElement("div");
        linea.id = "linea-ganadora";
        linea.className = "linea-ganadora";
        linea.style.width = "10px";
        linea.style.height = "370px";
        linea.style.left = "180px";
        linea.style.top = "0px";
        table.style.position = "relative";
        table.appendChild(linea);
        return {gano: true};
    }
    if (botones[2].value && botones[2].value === botones[5].value && botones[5].value === botones[8].value) {
        let linea = document.createElement("div");
        linea.id = "linea-ganadora";
        linea.className = "linea-ganadora";
        linea.style.width = "10px";
        linea.style.height = "370px";
        linea.style.left = "300px";
        linea.style.top = "0px";
        table.style.position = "relative";
        table.appendChild(linea);
        return {gano: true};
    }
    // Diagonales
    if (botones[0].value && botones[0].value === botones[4].value && botones[4].value === botones[8].value) {
        let linea = document.createElement("div");
        linea.id = "linea-ganadora";
        linea.className = "linea-ganadora";
        linea.style.width = "400px";
        linea.style.height = "10px";
        linea.style.left = "-10px";
        linea.style.top = "185px";
        linea.style.transform = "rotate(45deg)";
        table.style.position = "relative";
        table.appendChild(linea);
        return {gano: true};
    }
    if (botones[2].value && botones[2].value === botones[4].value && botones[4].value === botones[6].value) {
        let linea = document.createElement("div");
        linea.id = "linea-ganadora";
        linea.className = "linea-ganadora";
        linea.style.width = "400px";
        linea.style.height = "10px";
        linea.style.left = "-10px";
        linea.style.top = "185px";
        linea.style.transform = "rotate(-45deg)";
        table.style.position = "relative";
        table.appendChild(linea);
        return {gano: true};
    }
    return {gano: false};
}

function deshabilitarTablero() {
    const botones = document.querySelectorAll("input[type='button']");
    botones.forEach(btn => btn.disabled = true);
}

function reiniciar() {
    const botones = document.querySelectorAll("input[type='button']");
    botones.forEach(btn => {
        btn.value = "";
        btn.disabled = false;
    });
    turn = true;
    movimientos = 0;
    document.getElementById("status").innerText = "Turno: X";
    const linea = document.getElementById("linea-ganadora");
    if (linea) linea.remove();
}