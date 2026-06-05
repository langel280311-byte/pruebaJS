import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { getReservationById } from "@/services/reservation.service";

export default async function editReservationView() {
  const user = getSession();

  // Extraer id de querystring
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  let reservation;
  try {
    reservation = await getReservationById(id);
  } catch (err) {
    reservation = null;
  }

  setTimeout(() => {
    const form = document.querySelector("#editReservationForm");
    form?.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = {
        workspace: form.workspace.value.trim(),
        date: form.date.value,
        startHour: form.startHour.value,
        endHour: form.endHour.value,
        reason: form.reason.value.trim(),
      };

      document.dispatchEvent(new CustomEvent("updateReservation", { detail: { id, data } }));
    });
  });

  if (!reservation) {
    return `\n    <div class="flex">\n      ${Sidebar()}\n      <main class="flex-1 p-6 bg-slate-100 min-h-screen">\n        <p class=\"text-red-500\">Reserva no encontrada.</p>\n      </main>\n    </div>`;
  }

  return `
    <div class="flex">

      ${Sidebar()}

      <main class="flex-1 p-6 bg-slate-100 min-h-screen">
        <h1 class="text-2xl font-bold mb-4">Editar Reserva</h1>

        <section class="bg-white p-6 rounded shadow">
          <form id="editReservationForm" class="grid gap-4">
            <div>
              <label class="block text-sm font-medium">Espacio</label>
              <input name="workspace" required class="w-full border rounded px-3 py-2" value="${reservation.workspace}" />
            </div>

            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block text-sm font-medium">Fecha</label>
                <input type="date" name="date" required class="w-full border rounded px-3 py-2" value="${reservation.date}" />
              </div>
              <div>
                <label class="block text-sm font-medium">Inicio</label>
                <input type="time" name="startHour" required class="w-full border rounded px-3 py-2" value="${reservation.startHour}" />
              </div>
              <div>
                <label class="block text-sm font-medium">Fin</label>
                <input type="time" name="endHour" required class="w-full border rounded px-3 py-2" value="${reservation.endHour}" />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium">Motivo</label>
              <textarea name="reason" rows="3" class="w-full border rounded px-3 py-2">${reservation.reason}</textarea>
            </div>

            <div class="flex gap-2">
              <button class="bg-blue-600 text-white px-4 py-2 rounded">Guardar</button>
              <a href="/home" data-link class="px-4 py-2 rounded border">Cancelar</a>
            </div>
          </form>
        </section>
      </main>
    </div>
  `;
}
