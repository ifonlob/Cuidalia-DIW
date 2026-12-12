const CLAVE_ASIGNACION = "cuidalia-asignacion-simulada";

export const inicializarAsignacion = () => {
  const botones = [...document.querySelectorAll(".tabla-trabajadores__boton")];
  const botonConfirmar = document.querySelector("[data-confirmar-asignacion]");
  const mensaje = document.querySelector("[data-mensaje-asignacion]");
  const volver = document.querySelector("[data-volver-cuadrantes]");
  let botonSeleccionado = null;
  let confirmada = false;

  const limpiarConfirmacion = () => {
    confirmada = false;
    if (mensaje) mensaje.hidden = true;
    if (volver) volver.textContent = "Cancelar";
    sessionStorage.removeItem(CLAVE_ASIGNACION);
  };

  botones.forEach((boton) => {
    boton.setAttribute("aria-pressed", "false");

    boton.addEventListener("click", () => {
      if (confirmada) limpiarConfirmacion();

      const yaEstabaSeleccionado = botonSeleccionado === boton;

      botones.forEach((otroBoton) => {
        otroBoton.setAttribute("aria-pressed", "false");
        otroBoton.textContent = "ASIGNAR";
      });

      botonSeleccionado = yaEstabaSeleccionado ? null : boton;

      if (botonSeleccionado) {
        botonSeleccionado.setAttribute("aria-pressed", "true");
        botonSeleccionado.textContent = "SELECCIONADO";
      }

      if (botonConfirmar) botonConfirmar.disabled = !botonSeleccionado;
    });
  });

  botonConfirmar?.addEventListener("click", () => {
    if (!botonSeleccionado || confirmada) return;

    const fila = botonSeleccionado.closest("tr");
    const trabajador =
      fila?.querySelector(".tabla-trabajadores__nombre")?.textContent.trim() || "";
    const usuaria =
      document.querySelector(".tarjeta-usuario__nombre")?.textContent.trim() || "";
    const tiempos = [...document.querySelectorAll(".detalle-turno time")];
    const datos = {
      trabajador,
      usuaria,
      fecha: tiempos[0]?.textContent.trim() || "",
      horaInicio: tiempos[1]?.textContent.trim() || "",
      horaFin: tiempos[2]?.textContent.trim() || "",
    };

    sessionStorage.setItem(CLAVE_ASIGNACION, JSON.stringify(datos));
    confirmada = true;
    botonConfirmar.disabled = true;

    if (mensaje) {
      mensaje.textContent =
        `Asignación simulada registrada para ${trabajador}. El cuadrante no se ha actualizado.`;
      mensaje.hidden = false;
    }
    if (volver) volver.textContent = "Volver a cuadrantes";
  });
};
