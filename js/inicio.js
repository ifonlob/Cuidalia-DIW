import { inicializarBuscadores, normalizarTexto } from "./comun.js";

export const inicializarInicio = () => {
  const fecha = document.querySelector(".encabezado-pagina__fecha time");

  if (fecha) {
    const hoy = new Date();
    const textoFecha = new Intl.DateTimeFormat("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(hoy);
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    fecha.textContent = textoFecha.charAt(0).toUpperCase() + textoFecha.slice(1);
    fecha.dateTime = `${hoy.getFullYear()}-${mes}-${dia}`;
  }

  const turnos = [...document.querySelectorAll(".lista-turnos__elemento")];
  const mensaje = document.querySelector("[data-sin-resultados]");

  const filtrarTurnos = (valor) => {
    const busqueda = normalizarTexto(valor);
    let visibles = 0;

    turnos.forEach((turno) => {
      const coincide = !busqueda || normalizarTexto(turno.textContent).includes(busqueda);
      turno.hidden = !coincide;
      if (coincide) visibles += 1;
    });

    if (mensaje) {
      mensaje.hidden = visibles !== 0;
    }
  };

  inicializarBuscadores(filtrarTurnos);
};
