import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import NotFoundView from "@/views/notFound";
import newReservationView from "@/views/newReservationView";
import editReservationView from "@/views/editReservationView";
import { isAuthenticated } from "@/utils";

// Rutas privadas (requieren autenticación)
const privateRoutes = ["/home", "/reservations", "/my-reservations", "/new-reservation", "/edit-reservation"];

const routes = {
  "/": loginView,
  "/home": homeView,
  "/new-reservation": newReservationView,
  "/edit-reservation": editReservationView,
  // "/reservations" route uses homeView but admin sees all
  "/reservations": homeView,
  "/my-reservations": homeView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");

  const path = window.location.pathname;

  // Guard: redirigir a login si no está autenticado e intenta acceder a ruta privada
  if (privateRoutes.includes(path) && !isAuthenticated()) {
    history.replaceState({}, "", "/");
    app.innerHTML = loginView();
    return;
  }

  // Guard: redirigir a /home si ya está autenticado e intenta ir al login
  if (path === "/" && isAuthenticated()) {
    history.replaceState({}, "", "/home");
    app.innerHTML = homeView();
    return;
  }

  const view = routes[path];

  // Mostrar 404 si la ruta no existe
  if (!view) {
    app.innerHTML = NotFoundView();
    // Activar el botón "Volver al inicio" del 404
    document.querySelector("#goHome")?.addEventListener("click", () => {
      navigateTo(isAuthenticated() ? "/home" : "/");
    });
    return;
  }

  // Soporta vistas asincrónicas (editReservationView es async)
  const output = view();
  if (output instanceof Promise) {
    output.then((html) => (app.innerHTML = html));
  } else {
    app.innerHTML = output;
  }

  // Re-attach a global listener para creación/actualización de reservas
  // que emite los formularios en las vistas nuevas.
  // Esto separa la lógica de UI de la llamada al servicio.
  document.removeEventListener("createReservation", window.__createHandler);
  document.removeEventListener("updateReservation", window.__updateHandler);

  // Handlers por defecto que serán sobrescritos por controladores concretos
  window.__createHandler = (e) => {};
  window.__updateHandler = (e) => {};

  document.addEventListener("createReservation", (e) => window.__createHandler(e));
  document.addEventListener("updateReservation", (e) => window.__updateHandler(e));
};

window.addEventListener("popstate", router);
