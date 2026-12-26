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

rl.question("Nombre completo: ", (nombre) => {  // Solicita el nombre del cliente 
    nombreCliente = nombre.trim();
/*Reglas de negocio:
1) Disponibilidad: la fecha y el horario elegido no debe estar ya reservado.
2) El valor final debe ser calculado según el servicio elegido y el cupón ingresado (si corresponde).
*/

    // Muestra los servicios disponibles y solicita la elección del cliente, en este caso pide que ingresenun valor númerico y se castea antes de seguir
    mostrarLista("Servicios disponibles", tiposDeServicios);
    rl.question("Elegí un servicio (número): ", (opServicio) => {
        const idxServicio = Number(opServicio.trim()) - 1;
        servicioSeleccionado = tiposDeServicios[idxServicio];

        if (!servicioSeleccionado) {
            console.log("Opción de servicio inválida.");
            rl.close();
            return;
        }

        mostrarLista("Días disponibles", rangoDiasDisponibles);
        rl.question("Elegí un día (número): ", (opDia) => {
            const idxDia = Number(opDia.trim()) - 1;
            fechaTurno = rangoDiasDisponibles[idxDia];

            if (!fechaTurno) {
                console.log("Opción de día inválida.");
                rl.close();
                return;
            }

            mostrarLista("Horarios disponibles", rangoHorariosDisponibles);
            rl.question("Elegí un horario (número): ", (opHora) => {
                const idxHora = Number(opHora.trim()) - 1;
                horaTurno = rangoHorariosDisponibles[idxHora];

                if (!horaTurno) {
                    console.log("Opción de horario inválida.");
                    rl.close();
                    return;
                }

                rl.question("Cupón (opcional, Enter para omitir): ", (cupon) => {
                    codigoCupon = cupon.trim().toUpperCase();

                    // Disponibilidad (que no esté ya reservado exacto), si no está disponible se guarda sino se muestra un mensaje
                    const yaReservado = agendaReservas.some(
                        (r) => r.fecha === fechaTurno && r.hora === horaTurno
                    ); //si todos los operadores  lógicos se cumplen es true 
                    hayDisponibilidad = !yaReservado;
//Recorre el array de reservas guardadas y devuelve true apenas encuentra al menos
//  una que cumpla la condición (o false si no hay ninguna).
                    if (hayDisponibilidad === false) {
                        console.log("Horario no disponible.");
                        rl.close();
                        return;
                    }

                    // Precio base y duración
                    if (servicioSeleccionado === "Corte basico") {
                        precioBase = 10000;
                        duracionMinutos = 45;
                    } else if (servicioSeleccionado === "Corte a eleccion") {
                        precioBase = 15000;
                        duracionMinutos = 60;
                    } else if (servicioSeleccionado === "Corte + perfilado") {
                        precioBase = 17000;
                        duracionMinutos = 80;
                    }

                    //  Cupón y precio final
                    if (codigoCupon !== "" && cuponesValidos.includes(codigoCupon)) {
                        cuponValido = true;
                        porcentajeDescuento = descuentosCupones[codigoCupon];
                    }

                    montoDescuento = precioBase * porcentajeDescuento;
                    precioFinal = precioBase - montoDescuento;

                    //Confirmar y guardar en agenda
                    turnoConfirmado = true;
                    agendaReservas.push({
                        cliente: nombreCliente,
                        servicio: servicioSeleccionado,
                        fecha: fechaTurno,
                        hora: horaTurno,
                        precioFinal
                    });

                    console.log("\n-----------------------------------------");
                    console.log(`Reserva confirmada para ${nombreCliente}`);
                    console.log(`Servicio: ${servicioSeleccionado} (${duracionMinutos} min)`);
                    console.log(`Fecha y hora: ${fechaTurno} - ${horaTurno}`);
                    console.log(`Base: $${precioBase} | Descuento: -$${montoDescuento} | Total: $${precioFinal}`);
                    console.log("-----------------------------------------");

                    rl.close();
                });
            });
        });
    });
});