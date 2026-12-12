(() => {
  const inicializarAcceso = () => {
  const formulario = document.querySelector("#formulario-login");
  const campoUsuario = formulario?.querySelector('[name="usuario"]');
  const campoContrasena = formulario?.querySelector('[name="contrasena"]');
  const errorUsuario = document.querySelector("[data-error-usuario]");
  const errorContrasena = document.querySelector("[data-error-contrasena]");
  const botonCredenciales = document.querySelector("[data-generar-credenciales]");
  const avisoCredenciales = document.querySelector("[data-aviso-credenciales]");
  let temporizadorAviso;

  if (!formulario || !campoUsuario) return;

  const mostrarError = (elemento, mensaje) => {
    if (!elemento) return;

    elemento.textContent = mensaje;
    elemento.hidden = !mensaje;
  };

  const comprobarUsuario = () => {
    const valor = campoUsuario.value.trim();
    const contieneArroba = valor.includes("@");
    const correoValido =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(valor);
    const mensaje = !valor
      ? "Completa el correo o usuario."
      : contieneArroba && !correoValido
        ? "Introduce un correo válido o tu nombre de usuario."
        : "";

    campoUsuario.setCustomValidity(mensaje);
    mostrarError(errorUsuario, mensaje);
    return !mensaje;
  };

  const comprobarContrasena = () => {
    if (!campoContrasena) return true;

    const mensaje = campoContrasena.value.trim() ? "" : "Completa la contraseña.";

    campoContrasena.setCustomValidity(mensaje);
    mostrarError(errorContrasena, mensaje);
    return !mensaje;
  };

  campoUsuario.addEventListener("input", comprobarUsuario);
  campoUsuario.addEventListener("blur", comprobarUsuario);
  campoContrasena?.addEventListener("input", comprobarContrasena);
  campoContrasena?.addEventListener("blur", comprobarContrasena);

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const usuarioValido = comprobarUsuario();
    const contrasenaValida = comprobarContrasena();

    if (!usuarioValido) {
      campoUsuario.focus();
      return;
    }
    if (!contrasenaValida) {
      campoContrasena?.focus();
      return;
    }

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

  inicializarAcceso();
})();
