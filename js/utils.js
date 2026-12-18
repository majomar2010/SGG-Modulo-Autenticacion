const STORAGE_KEY = "usuarios_sgg";

function getUsuarios() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsuarios(usuarios) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(usuarios));
}

function mostrarMensaje(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = `message ${tipo}`;
}

function activarBotonesVerClave() {
  const botones = document.querySelectorAll(".toggle-password");
  botones.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");
      const input = document.getElementById(targetId);
      if (!input) return;

      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      btn.textContent = isPassword ? "Ocultar" : "Mostrar";
      btn.setAttribute(
        "aria-label",
        isPassword ? "Ocultar contraseña" : "Mostrar contraseña"
      );
    });
  });
}

function validarEmailEstricto(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}

function soloLetras(texto) {
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
  return regex.test(texto);
}

function evaluarRequisitosClave(clave) {
  const reglas = {
    len: clave.length >= 8,
    upper: /[A-Z]/.test(clave),
    lower: /[a-z]/.test(clave),
    num: /[0-9]/.test(clave),
    sym: /[^A-Za-z0-9]/.test(clave),
  };

  actualizarItemRegla("req-len", reglas.len, "Mínimo 8 caracteres");
  actualizarItemRegla("req-upper", reglas.upper, "Al menos 1 letra mayúscula");
  actualizarItemRegla("req-lower", reglas.lower, "Al menos 1 letra minúscula");
  actualizarItemRegla("req-num", reglas.num, "Al menos 1 número");
  actualizarItemRegla("req-sym", reglas.sym, "Al menos 1 carácter especial (!@#$%...)");

  return Object.values(reglas).every(Boolean);
}

function actualizarItemRegla(id, cumple, texto) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = cumple ? "valid" : "invalid";
  el.textContent = `${cumple ? "✔" : "✖"} ${texto}`;
}

document.addEventListener("DOMContentLoaded", activarBotonesVerClave);

