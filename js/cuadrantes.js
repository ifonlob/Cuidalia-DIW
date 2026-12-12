import { inicializarBuscadores, normalizarTexto } from "./comun.js";

const CLAVE_ASIGNACION = "cuidalia-asignacion-simulada";

const convertirEnIdentificador = (texto) =>
  normalizarTexto(texto)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const inicializarCuadrantes = () => {
  const selectorSemana = document.querySelector('[name="semana"]');
  const selectorTrabajador = document.querySelector('[name="trabajador"]');
  const selectorUsuaria = document.querySelector('[name="usuario"]');
  const mensaje = document.querySelector("[data-mensaje-cuadrantes]");
  const avisoAsignacion = document.querySelector("[data-asignacion-simulada]");

  try {
    const asignacion = JSON.parse(sessionStorage.getItem(CLAVE_ASIGNACION));

    if (asignacion?.trabajador && asignacion?.usuaria && avisoAsignacion) {
      avisoAsignacion.textContent =
        `Asignación simulada registrada: ${asignacion.trabajador} atenderá a ${asignacion.usuaria}` +
        (asignacion.fecha ? ` el ${asignacion.fecha}` : "") +
        ". El cuadrante no se ha actualizado.";
      avisoAsignacion.hidden = false;
    }
    sessionStorage.removeItem(CLAVE_ASIGNACION);
  } catch {
    sessionStorage.removeItem(CLAVE_ASIGNACION);
  }

  const filas = [...document.querySelectorAll(".tabla-cuadrantes tbody tr")].map(
    (fila) => {
      const nombreTrabajador =
        fila.querySelector(".tabla-cuadrantes__nombre")?.textContent.trim() || "";
      const trabajador = convertirEnIdentificador(nombreTrabajador);
      const tarjetas = [...fila.querySelectorAll(".tarjeta-asignacion")].map((tarjeta) => {
        const nombreUsuaria =
          tarjeta.querySelector(".tarjeta-asignacion__nombre")?.textContent.trim() || "";

        tarjeta.dataset.trabajador = trabajador;
        tarjeta.dataset.usuaria = convertirEnIdentificador(nombreUsuaria);
        return tarjeta;
      });

      return { fila, trabajador, nombreTrabajador, tarjetas };
    },
  );

  let textoBusqueda = "";

  const aplicarFiltros = () => {
    const esSemanaActual = selectorSemana?.value === "actual";
    const trabajadorSeleccionado = selectorTrabajador?.value || "todos";
    const usuariaSeleccionada = selectorUsuaria?.value || "todos";
    let asignacionesVisibles = 0;

    filas.forEach(({ fila, trabajador, nombreTrabajador, tarjetas }) => {
      const coincideTrabajador =
        trabajadorSeleccionado === "todos" || trabajadorSeleccionado === trabajador;
      let filaVisible = false;

      tarjetas.forEach((tarjeta) => {
        const coincideUsuaria =
          usuariaSeleccionada === "todos" || usuariaSeleccionada === tarjeta.dataset.usuaria;
        const coincideTexto =
          !textoBusqueda ||
          normalizarTexto(`${nombreTrabajador} ${tarjeta.textContent}`).includes(
            textoBusqueda,
          );
        const visible =
          esSemanaActual && coincideTrabajador && coincideUsuaria && coincideTexto;

        tarjeta.hidden = !visible;
        if (visible) {
          filaVisible = true;
          asignacionesVisibles += 1;
        }
      });

      fila.hidden = esSemanaActual
        ? !coincideTrabajador || !filaVisible
        : !coincideTrabajador;
    });

    if (mensaje) {
      mensaje.hidden = asignacionesVisibles !== 0;
      mensaje.textContent = esSemanaActual
        ? "No se han encontrado asignaciones con los filtros seleccionados."
        : "No hay datos simulados para esta semana.";
    }
  };

  [selectorSemana, selectorTrabajador, selectorUsuaria].forEach((selector) => {
    selector?.addEventListener("change", aplicarFiltros);
  });

  inicializarBuscadores((valor) => {
    textoBusqueda = normalizarTexto(valor);
    aplicarFiltros();
  });

  aplicarFiltros();
};
