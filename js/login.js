(() => {
  const inicializarAcceso = () => {
  const formulario = document.querySelector("#formulario-login");
  const campoUsuario = formulario?.querySelector('[name="usuario"]');
  const campoContrasena = formulario?.querySelector('[name="contrasena"]');
  const botonCredenciales = document.querySelector("[data-generar-credenciales]");
  const avisoCredenciales = document.querySelector("[data-aviso-credenciales]");
  let temporizadorAviso;

  if (!formulario || !campoUsuario) return;

  const comprobarUsuario = () => {
    const valor = campoUsuario.value.trim();
    const contieneArroba = valor.includes("@");
    const correoValido =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(valor);

    campoUsuario.setCustomValidity(
      !valor
        ? "Completa el correo o usuario."
        : contieneArroba && !correoValido
          ? "Introduce un correo válido o tu nombre de usuario."
          : "",
    );
  };

  const comprobarContrasena = () => {
    if (!campoContrasena) return;

    campoContrasena.setCustomValidity(
      campoContrasena.value.trim() ? "" : "Completa la contraseña.",
    );
  };

  campoUsuario.addEventListener("input", comprobarUsuario);
  campoUsuario.addEventListener("blur", comprobarUsuario);
  campoContrasena?.addEventListener("input", comprobarContrasena);
  campoContrasena?.addEventListener("blur", comprobarContrasena);

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    comprobarUsuario();
    comprobarContrasena();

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

  inicializarAcceso();
})();
