import { inicializarMenuInferior } from "./comun.js";
import { inicializarInicio } from "./inicio.js";
import { inicializarCuadrantes } from "./cuadrantes.js";
import { inicializarAsignacion } from "./asignar-turno.js";

inicializarMenuInferior();

if (document.querySelector(".encabezado-pagina__fecha time")) {
  inicializarInicio();
}

if (document.querySelector(".filtros-cuadrantes")) {
  inicializarCuadrantes();
}

if (document.querySelector(".tabla-trabajadores__boton")) {
  inicializarAsignacion();
}
