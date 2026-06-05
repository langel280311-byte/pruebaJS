import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { homeController } from "@/controllers/home.controller";

export default function homeView() {
  const user = getSession();

  setTimeout(() => {
    homeController();
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <!-- BUG CORREGIDO: la clase original era "p bg-slate-100" — faltaba
           el tamaño del padding (p-6), lo que rompía el espaciado interno
           del contenido principal. -->
      <main class="flex-1 p-6 bg-slate-100 min-h-screen">

        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-800">
            Bienvenido, ${user?.name} 👋
          </h1>
          <p class="text-slate-500 text-sm mt-1">
            Rol:
            <span class="font-semibold ${user?.role === "admin" ? "text-purple-600" : "text-green-600"}">
              ${user?.role}
            </span>
          </p>
        </div>

        ${
          user?.role === "admin"
            ? `
              <section class="bg-purple-50 border border-purple-200 p-5 rounded-lg shadow-sm mb-6">
                <h2 class="font-bold text-xl text-purple-800 mb-2">
                  Panel Administrador
                </h2>
                <p class="text-purple-700 text-sm">
                  Tienes acceso completo a todas las reservas del sistema.
                </p>
              </section>
            `
            : `
              <section class="bg-green-50 border border-green-200 p-5 rounded-lg shadow-sm mb-6">
                <h2 class="font-bold text-xl text-green-800 mb-2">
                  Panel Usuario
                </h2>
                <p class="text-green-700 text-sm">
                  Puedes crear y gestionar únicamente tus propias reservas.
                </p>
              </section>
            `
        }

        <section class="bg-white p-5 rounded-lg shadow">

          <div class="flex justify-between items-center mb-4">
            <h2 class="font-bold text-xl text-slate-800">
              Reservas
            </h2>
            <span class="text-sm text-slate-500">
              ${
                user?.role === "admin"
                  ? "Mostrando todas las reservas"
                  : "Mostrando únicamente tus reservas"
              }
            </span>
          </div>

          <div
            id="reservationsContainer"
            class="grid gap-4 md:grid-cols-2"
          >
            <div class="w-full text-center py-8 col-span-2">
              <p class="text-slate-400">Cargando reservas...</p>
            </div>
          </div>

        </section>

      </main>

    </div>
  `;
}
