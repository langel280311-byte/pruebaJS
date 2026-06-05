import { loginController } from "@/controllers/login.controller";

export default function loginView() {
  setTimeout(() => {
    loginController();
  });

  return `
    <div class="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-800 to-slate-900">

      <div class="bg-white p-8 rounded-2xl shadow-xl w-96">

        <div class="text-center mb-6">
          <h1 class="text-3xl font-bold text-slate-800">SpaceBook</h1>
          <p class="text-slate-500 text-sm mt-1">Sistema de reservas de espacios</p>
        </div>

        <!-- BUG CORREGIDO: no existía ningún elemento para mostrar errores
             de autenticación; el controller original usaba alert() lo cual
             es mala práctica UX. Se agrega un div #loginError oculto. -->
        <div
          id="loginError"
          class="hidden bg-red-50 border border-red-300 text-red-700 text-sm px-4 py-2 rounded mb-4"
        ></div>

        <form id="loginForm" class="flex flex-col gap-4">

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              name="email"
              placeholder="correo@ejemplo.com"
              class="border border-slate-300 w-full p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              class="border border-slate-300 w-full p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
          </div>

          <button
            type="submit"
            class="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-lg font-semibold transition"
          >
            Ingresar
          </button>

        </form>

        <div class="mt-6 text-xs text-slate-400 text-center space-y-1">
          <p><span class="font-semibold">Admin:</span> admin@test.com / Admin123*</p>
          <p><span class="font-semibold">User:</span> user@test.com / User123*</p>
        </div>

      </div>

    </div>
  `;
}
