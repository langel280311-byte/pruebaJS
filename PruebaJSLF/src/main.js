import "@/style.css";
import { router, navigateTo } from "@/router/router";
import { attachCreateHandler, attachUpdateHandler } from "@/controllers/home.controller";

// BUG CORREGIDO: el evento DOMContentLoaded no se dispara cuando Vite
// inyecta el script como módulo ES en un documento ya parseado (en HMR /
// recargas rápidas). Se agrega un check del readyState para cubrir ambos
// casos y asegurar que #app siempre exista antes de llamar al router.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", router);
} else {
  router();
}

// Adjuntar handlers globales que manejarán crear/actualizar reservas desde
// las vistas nuevas (se hacen después de inicializar el router para que
// window.__createHandler exista y las vistas puedan emitir eventos).
attachCreateHandler();
attachUpdateHandler();

// Interceptar clicks en enlaces SPA que usan data-link
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-link]");
  if (!a) return;
  e.preventDefault();
  const href = a.getAttribute("href");
  if (href) navigateTo(href);
});
