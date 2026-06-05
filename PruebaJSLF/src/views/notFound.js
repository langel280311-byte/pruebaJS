// BUG CORREGIDO: el botón #goHome nunca tenía evento asignado porque
// NotFoundView() solo retornaba HTML pero nadie escuchaba el click.
// La lógica del evento se movió al router (quien renderiza esta vista)
// para seguir el mismo patrón que loginView/homeView usan con setTimeout.
// Aquí se deja el setTimeout como patrón consistente con el resto del proyecto.
import { navigateTo } from "@/router/router";
import { isAuthenticated } from "@/utils";

export default function NotFoundView() {
  setTimeout(() => {
    document.querySelector("#goHome")?.addEventListener("click", () => {
      navigateTo(isAuthenticated() ? "/home" : "/");
    });
  });

  return `
    <div class="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-4">

      <h1 class="text-8xl font-bold text-slate-300">404</h1>

      <h2 class="text-2xl font-semibold text-slate-700 mt-4">
        Página no encontrada
      </h2>

      <p class="text-slate-500 mt-2 text-center max-w-md">
        La ruta que intentas visitar no existe o fue movida.
      </p>

      <button
        id="goHome"
        class="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
      >
        Volver al inicio
      </button>

    </div>
  `;
}
