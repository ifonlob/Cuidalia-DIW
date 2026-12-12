export const inicializarAcceso = () => {
  const formulario = document.querySelector("#formulario-login");
  const campoUsuario = formulario?.querySelector('[name="usuario"]');
  const botonCredenciales = document.querySelector("[data-generar-credenciales]");
  const avisoCredenciales = document.querySelector("[data-aviso-credenciales]");
  let temporizadorAviso;

  if (!formulario || !campoUsuario) return;

  const comprobarUsuario = () => {
    const valor = campoUsuario.value.trim();
    const contieneArroba = valor.includes("@");
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

    campoUsuario.setCustomValidity(
      contieneArroba && !correoValido
        ? "Introduce un correo válido o tu nombre de usuario."
        : "",
    );
  };

  campoUsuario.addEventListener("input", comprobarUsuario);

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    comprobarUsuario();

    if (!formulario.reportValidity()) return;

    window.location.href = "./index.html";
  });

  botonCredenciales?.addEventListener("click", () => {
    if (!avisoCredenciales) return;

    clearTimeout(temporizadorAviso);
    avisoCredenciales.hidden = false;
    temporizadorAviso = setTimeout(() => {
      avisoCredenciales.hidden = true;
    }, 3000);
  });
};
