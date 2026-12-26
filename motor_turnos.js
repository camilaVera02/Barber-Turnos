// =========================================================================
// MOTOR DE TURNOS - BARBERTURNOS
// =========================================================================

const readline = require("readline"); // Lee líneas de consola y emite salida

// Variables definidas por el barbero
const nombreNegocio = "BarberTurnos";
let rangoDiasDisponibles = ["2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"];
let rangoHorariosDisponibles = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
let tiposDeServicios = ["Corte basico", "Corte a eleccion", "Corte + perfilado"];
let cuponesValidos = ["PROMO20", "PROMO30", "PROMO50"];
let descuentosCupones = {
    "PROMO20": 0.20,
    "PROMO30": 0.30,
    "PROMO50": 0.50
};
let agendaReservas = [];

// Variables del turno
let nombreCliente;
let fechaTurno;
let horaTurno;
let servicioSeleccionado;
let codigoCupon;

let precioBase = 0;
let duracionMinutos = 0;
let porcentajeDescuento = 0;
let montoDescuento = 0;
let precioFinal = 0;
let hayDisponibilidad = false;
let cuponValido = false;
let turnoConfirmado = false;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function mostrarLista(titulo, lista) {
    console.log(`\n${titulo}:`);
    lista.forEach((item, i) => {
        console.log(`  ${i + 1}. ${item}`); //esta línea va ennumerando cada opcion de la lista que se le pase
    });
}

console.log(`=== ${nombreNegocio} ===`);
