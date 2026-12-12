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
      const celdas = [...fila.querySelectorAll(":scope > td")].map((celda) => {
        const tarjeta = celda.querySelector(".tarjeta-asignacion");
        let vacio = celda.querySelector(".tabla-cuadrantes__vacio");

        if (!vacio) {
          vacio = document.createElement("p");
          vacio.className = "tabla-cuadrantes__vacio";
          vacio.textContent = "Sin datos";
          celda.append(vacio);
        }

        if (tarjeta) {
          const nombreUsuaria =
            tarjeta.querySelector(".tarjeta-asignacion__nombre")?.textContent.trim() || "";

          tarjeta.dataset.trabajador = trabajador;
          tarjeta.dataset.usuaria = convertirEnIdentificador(nombreUsuaria);
        }

        return { tarjeta, vacio };
      });

      return { fila, trabajador, nombreTrabajador, celdas };
    },
  );

  let textoBusqueda = "";

  const actualizarAlturasOriginales = () => {
    filas.forEach(({ fila, celdas }) => {
      fila.hidden = false;
      fila.style.height = "";

      celdas.forEach(({ tarjeta, vacio }) => {
        if (tarjeta) tarjeta.hidden = false;
        vacio.hidden = Boolean(tarjeta);
      });
    });

    filas.forEach(({ fila }) => {
      fila.style.height = `${fila.getBoundingClientRect().height}px`;
    });
  };

  const aplicarFiltros = () => {
    const esSemanaActual = selectorSemana?.value === "actual";
    const trabajadorSeleccionado = selectorTrabajador?.value || "todos";
    const usuariaSeleccionada = selectorUsuaria?.value || "todos";
    let asignacionesVisibles = 0;

    filas.forEach(({ fila, trabajador, nombreTrabajador, celdas }) => {
      const coincideTrabajador =
        trabajadorSeleccionado === "todos" || trabajadorSeleccionado === trabajador;

      celdas.forEach(({ tarjeta, vacio }) => {
        if (!tarjeta) {
          vacio.hidden = false;
          return;
        }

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
        vacio.hidden = visible;
        if (visible) asignacionesVisibles += 1;
      });

      fila.hidden = trabajadorSeleccionado !== "todos" && !coincideTrabajador;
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

  let temporizadorRedimensionado;
  window.addEventListener("resize", () => {
    clearTimeout(temporizadorRedimensionado);
    temporizadorRedimensionado = setTimeout(() => {
      actualizarAlturasOriginales();
      aplicarFiltros();
    }, 150);
  });

  actualizarAlturasOriginales();
  aplicarFiltros();
};
