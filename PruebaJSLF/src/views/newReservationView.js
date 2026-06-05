import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";

export default function newReservationView() {
  const user = getSession();

  setTimeout(() => {
    const form = document.querySelector("#newReservationForm");
    const error = document.querySelector("#newResError");

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = {
        userId: user.id,
        workspace: form.workspace.value.trim(),
        date: form.date.value,
        startHour: form.startHour.value,
        endHour: form.endHour.value,
        reason: form.reason.value.trim(),
        status: "pending",
      };

      // Emitir un evento para que el controlador lo capture (se implementa en router/controller)
      document.dispatchEvent(new CustomEvent("createReservation", { detail: data }));
    });
  });

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 p-6 bg-slate-100 min-h-screen">
        <h1 class="text-2xl font-bold mb-4">Nueva Reserva</h1>

        <section class="bg-white p-6 rounded shadow">
          <form id="newReservationForm" class="grid gap-4">
            <div>
              <label class="block text-sm font-medium">Espacio</label>
              <input name="workspace" required class="w-full border rounded px-3 py-2" />
            </div>

            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block text-sm font-medium">Fecha</label>
                <input type="date" name="date" required class="w-full border rounded px-3 py-2" />
              </div>
              <div>
                <label class="block text-sm font-medium">Inicio</label>
                <input type="time" name="startHour" required class="w-full border rounded px-3 py-2" />
              </div>
              <div>
                <label class="block text-sm font-medium">Fin</label>
                <input type="time" name="endHour" required class="w-full border rounded px-3 py-2" />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium">Motivo</label>
              <textarea name="reason" rows="3" class="w-full border rounded px-3 py-2"></textarea>
            </div>

            <div class="flex gap-2">
              <button class="bg-blue-600 text-white px-4 py-2 rounded">Crear</button>
              <a href="/home" data-link class="px-4 py-2 rounded border">Cancelar</a>
            </div>

            <div id="newResError" class="text-red-500 text-sm hidden"></div>
          </form>
        </section>
      </main>
    </div>
  `;
}
