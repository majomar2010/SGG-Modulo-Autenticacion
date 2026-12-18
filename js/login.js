document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const btnSubmit = document.getElementById("btnLogin");
  const messageBox = document.getElementById("loginMessage");

  let intentosFallidos = 0;
  let bloqueado = false;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (bloqueado) return;

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    const usuarios = getUsuarios();
    const usuario = usuarios.find((u) => u.email === email);

    if (usuario && usuario.password === password) {
      intentosFallidos = 0;
      localStorage.setItem("sesion_activa_sgg", JSON.stringify(usuario));
      mostrarMensaje(
        messageBox,
        `¡Bienvenido/a, ${usuario.nombre}! Redirigiendo...`,
        "success"
      );
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 800);
    } else {
      intentosFallidos++;
      if (intentosFallidos >= 3) {
        bloqueado = true;
        btnSubmit.disabled = true;
        mostrarMensaje(
          messageBox,
          "Demasiados intentos fallidos. Botón bloqueado por 30 segundos.",
          "error"
        );
        setTimeout(() => {
          bloqueado = false;
          intentosFallidos = 0;
          btnSubmit.disabled = false;
          mostrarMensaje(messageBox, "", "");
        }, 30000);
      } else {
        mostrarMensaje(
          messageBox,
          `Correo o contraseña incorrectos. Intento ${intentosFallidos} de 3.`,
          "error"
        );
      }
    }
  });
});
