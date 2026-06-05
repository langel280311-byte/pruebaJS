import { saveSession } from "@/utils";
import { navigateTo } from "@/router/router";
import { http } from "@/api/http";

export const loginController = () => {
  const form = document.querySelector("#loginForm");
  const errorMsg = document.querySelector("#loginError");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email    = form.email.value.trim();
    const password = form.password.value.trim();

    if (!email || !password) {
      errorMsg.textContent = "Por favor completa todos los campos.";
      errorMsg.classList.remove("hidden");
      return;
    }

    try {
      // Busca el usuario por email; luego valida password en cliente
      // (json-server no soporta autenticación real)
      const users = await http.get(`/users?email=${email}`);

      const matched = users.find((u) => u.password === password);

      if (!matched) {
        errorMsg.textContent = "Credenciales incorrectas.";
        errorMsg.classList.remove("hidden");
        return;
      }

      // Guardar en localStorage solo los datos necesarios (sin password)
      saveSession({
        id:   matched.id,
        name: matched.name,
        role: matched.role,
      });

      navigateTo("/home");

    } catch (error) {
      console.error(error);
      errorMsg.textContent = "Error conectando con la API. ¿Está corriendo json-server?";
      errorMsg.classList.remove("hidden");
    }
  });
};
