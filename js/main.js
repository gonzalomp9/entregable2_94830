alert("Bienvenido al simulador de pedidos de ladrillos de vidrio.");

// comentarios en forma guia
// creamos las variables para el ingresoo
const usuarioValido = "gonza";
const claveValida = "1234";
const maxIntentos = 3;

let intentosRealizados = 0;
let accesoConcedido = false;

// hacemos ingreso con usuario y contraseña identificando los intentos , ademas usamos el while para generar el bucle de ingresos
while (intentosRealizados < maxIntentos && !accesoConcedido) {
  const usuarioIngresado = prompt("Ingresá tu usuario:");
  const claveIngresada = prompt("Ingresá tu contraseña:");

  if (usuarioIngresado === usuarioValido && claveIngresada === claveValida) {
    accesoConcedido = true;
    console.log("Acceso concedido " + usuarioIngresado);
    alert("Acceso concedido.");
  } else {
    intentosRealizados++;
    const intentosRestantes = maxIntentos - intentosRealizados;
    console.log("Credenciales incorrectas. Intentos restantes: " + intentosRestantes);
    alert("Usuario o contraseña incorrectos. Intentos restantes: " + intentosRestantes);
  }
}

// evaluamos si no se dio el acceso para bloquear
if (!accesoConcedido) {
  console.log("Acceso bloqueado por superar el máximo de intentos.");
  alert("Superaste el máximo de intentos. Se bloqueó el acceso.");
} else {
  let totalGeneralUsd = 0;
  let cantidadPedidos = 0;
  let continuarCargando = "";

  // Realizamos un bucle do while
  do {
    const opcionModelo = prompt(
      "Elegí el tipo de ladrillo de vidrio:\n" +
      "1 - Nube (4 USD)\n" +
      "2 - Relieve (8 USD)\n" +
      "3 - Color interior (10 USD)\n" +
      "4 - Color exterior (15 USD)"
    ); // usamos el \n para salto de linea ya que quedaba todo juntito si no

    let nombreModelo = "";
    let precioUnitarioUsd = 0;
    let modeloValido = true;

    // creamos un menu mediante switch
    switch (opcionModelo) {
      case "1":
        nombreModelo = "Nube";
        precioUnitarioUsd = 4;
        break;
      case "2":
        nombreModelo = "Relieve";
        precioUnitarioUsd = 8;
        break;
      case "3":
        nombreModelo = "Color interior";
        precioUnitarioUsd = 10;
        break;
      case "4":
        nombreModelo = "Color exterior";
        precioUnitarioUsd = 15;
        break;
      default:
        modeloValido = false;
        console.log("Opción de modelo no válida: " + opcionModelo);
        alert("Opción inválida. Elegí entre 1 y 4.");
        break;
    }

    if (modeloValido) {
      const cantidadLadrillos = parseInt(prompt("¿Cuántos ladrillos de modelo " + nombreModelo + " querés cargar?"), 10);

      if (isNaN(cantidadLadrillos) || cantidadLadrillos <= 0) {
        console.log("Cantidad inválida ingresada: " + cantidadLadrillos);
        alert("Ingresá una cantidad válida mayor a 0.");
      } else {
        // adicionalmente le agregamos un descuento
        let porcentajeDescuento = 0;

        if (cantidadLadrillos >= 50) {
          porcentajeDescuento = 0.05;
        } else if (cantidadLadrillos >= 20) {
          porcentajeDescuento = 0.02;
        } else if (cantidadLadrillos >= 10) {
          porcentajeDescuento = 0.01;
        }

        const subtotalUsd = precioUnitarioUsd * cantidadLadrillos;
        const montoDescuentoUsd = subtotalUsd * porcentajeDescuento;
        const totalPedidoUsd = subtotalUsd - montoDescuentoUsd;

        totalGeneralUsd += totalPedidoUsd;
        cantidadPedidos++;

        console.log("Detalle del pedido #" + cantidadPedidos);
        console.log("Modelo: " + nombreModelo + " (" + precioUnitarioUsd + " USD c/u)");
        console.log("Cantidad: " + cantidadLadrillos);
        console.log("Subtotal USD: " + subtotalUsd);
        console.log("Descuento aplicado: " + (porcentajeDescuento * 100) + "% (" + montoDescuentoUsd + " USD)");
        console.log("Total pedido USD: " + totalPedidoUsd);

        alert(
          "Pedido cargado (" + nombreModelo + " x" + cantidadLadrillos + ")\n" +
          "Descuento: " + (porcentajeDescuento * 100) + "%\n" +
          "Total del pedido: " + totalPedidoUsd + " USD"
        );
      }
    }

    const respuestaContinuar = prompt("¿Querés cargar otro pedido? Escribí 'si' para continuar o 'no' para finalizar:");

    if (respuestaContinuar) {
      continuarCargando = respuestaContinuar.toLowerCase(); // pasa todo a minusculas para aceptar 'si', 'Si' o 'SI'
    } else {
      continuarCargando = "no"; // si aprietan Cancelar (null), corta el bucle sin tirar error
    }
  } while (continuarCargando === "si");

  console.log("RESUMEN FINAL");
  console.log("Pedidos válidos cargados: " + cantidadPedidos);
  console.log("Total general acumulable: " + totalGeneralUsd + " USD");
  alert("Simulación finalizada. Total general: " + totalGeneralUsd + " USD (" + cantidadPedidos + " pedidos).");
}