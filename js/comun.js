export const normalizarTexto = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export const inicializarBuscadores = (alEscribir) => {
  const campos = [...document.querySelectorAll(".buscador__campo")];

  campos.forEach((campo) => {
    campo.closest("form")?.addEventListener("submit", (evento) => {
      evento.preventDefault();
    });

    campo.addEventListener("input", () => {
      campos.forEach((otroCampo) => {
        if (otroCampo !== campo) {
          otroCampo.value = campo.value;
        }
      });
      alEscribir(campo.value);
    });
  });
};

export const inicializarMenuInferior = () => {
  document.querySelectorAll("details.resumen__mas").forEach((menu) => {
    const resumen = menu.querySelector("summary");

    menu.addEventListener("keydown", (evento) => {
      if (evento.key !== "Escape" || !menu.open) return;

      menu.open = false;
      resumen?.focus();
    });
  });
};
