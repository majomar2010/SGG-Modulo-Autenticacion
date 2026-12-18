document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registroForm");
  const nombreInput = document.getElementById("regNombre");
  const apellidoInput = document.getElementById("regApellido");
  const fechaInput = document.getElementById("regFecha");
  const emailInput = document.getElementById("regEmail");
  const passInput = document.getElementById("regPassword");
  const passConfirmInput = document.getElementById("regPasswordConfirm");
  const btnSubmit = document.getElementById("btnRegistro");
  const messageBox = document.getElementById("registroMessage");

  let claveSegura = false;

  passInput.addEventListener("input", () => {
    claveSegura = evaluarRequisitosClave(passInput.value);
    btnSubmit.disabled = !claveSegura;
  });

  function calcularEdad(fechaNacStr) {
    const hoy = new Date();
    const nac = new Date(fechaNacStr + "T00:00:00");
    let edad = hoy.getFullYear() - nac.getFullYear();
    const mes = hoy.getMonth() - nac.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nac.getDate())) {
      edad--;
    }
    return edad;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nombreInput.value.trim();
    const apellido = apellidoInput.value.trim();
    const fechaNac = fechaInput.value;
    const email = emailInput.value.trim().toLowerCase();
    const password = passInput.value;
    const passwordConfirm = passConfirmInput.value;

    if (!nombre || !soloLetras(nombre)) {
      return mostrarMensaje(
        messageBox,
        "El nombre es obligatorio y solo debe contener letras.",
        "error"
      );
    }

    if (!apellido || !soloLetras(apellido)) {
      return mostrarMensaje(
        messageBox,
        "El apellido es obligatorio y solo debe contener letras.",
        "error"
      );
    }

    if (!fechaNac || calcularEdad(fechaNac) < 14) {
      return mostrarMensaje(
        messageBox,
        "Debés tener al menos 14 años para registrarte.",
        "error"
      );
    }

    if (!validarEmailEstricto(email)) {
      return mostrarMensaje(
        messageBox,
        "Ingresá un correo electrónico con formato válido (ej: usuario@dominio.com).",
        "error"
      );
    }

    if (!claveSegura) {
      return mostrarMensaje(
        messageBox,
        "La contraseña no cumple con los 5 requisitos de seguridad.",
        "error"
      );
    }

    if (password !== passwordConfirm) {
      return mostrarMensaje(
        messageBox,
        "Las contraseñas no coinciden.",
        "error"
      );
    }

    const usuarios = getUsuarios();
    if (usuarios.some((u) => u.email === email)) {
      return mostrarMensaje(
        messageBox,
        "Este correo electrónico ya se encuentra registrado.",
        "error"
      );
    }

    usuarios.push({ nombre, apellido, fechaNac, email, password });
    saveUsuarios(usuarios);

    mostrarMensaje(
      messageBox,
      "¡Registro exitoso! Ya podés volver al Login para iniciar sesión.",
      "success"
    );
    form.reset();
    claveSegura = evaluarRequisitosClave("");
    btnSubmit.disabled = true;
  });
});
