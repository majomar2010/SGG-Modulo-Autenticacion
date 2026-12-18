document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("recuperarForm");
  const emailInput = document.getElementById("recEmail");
  const passInput = document.getElementById("recPassword");
  const passConfirmInput = document.getElementById("recPasswordConfirm");
  const btnSubmit = document.getElementById("btnRecuperar");
  const messageBox = document.getElementById("recuperarMessage");

  let claveSegura = false;

  passInput.addEventListener("input", () => {
    claveSegura = evaluarRequisitosClave(passInput.value);
    btnSubmit.disabled = !claveSegura;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const nuevaClave = passInput.value;
    const confirmarClave = passConfirmInput.value;

    const usuarios = getUsuarios();
    const indice = usuarios.findIndex((u) => u.email === email);

    if (indice === -1) {
      return mostrarMensaje(
        messageBox,
        "No existe ninguna cuenta registrada con ese correo.",
        "error"
      );
    }

    if (!claveSegura) {
      return mostrarMensaje(
        messageBox,
        "La nueva contraseña debe cumplir los 5 requisitos de seguridad.",
        "error"
      );
    }

    if (nuevaClave !== confirmarClave) {
      return mostrarMensaje(
        messageBox,
        "Las contraseñas no coinciden.",
        "error"
      );
    }

    if (usuarios[indice].password === nuevaClave) {
      return mostrarMensaje(
        messageBox,
        "La nueva contraseña no puede ser igual a la actual.",
        "error"
      );
    }

    usuarios[indice].password = nuevaClave;
    saveUsuarios(usuarios);

    mostrarMensaje(
      messageBox,
      "Contraseña actualizada con éxito. Ya podés iniciar sesión.",
      "success"
    );
    form.reset();
    claveSegura = evaluarRequisitosClave("");
    btnSubmit.disabled = true;
  });
});
