import ReservationCard from "@/components/ReservationCard";
import {
  getReservations,
  patchReservation,
  deleteReservation,
  createReservation,
  updateReservation,
  getReservationById,
} from "@/services/reservation.service";
import { getSession } from "@/utils";
import { navigateTo } from "@/router/router";

export const homeController = async () => {
  const container = document.querySelector("#reservationsContainer");
  const user = getSession();

  try {
    const reservations = await getReservations();

    // BUG CORREGIDO: el filtrado usaba user.id === reservation.userId pero
    // los ids en db.json son number y getSession() los guardaba como number,
    // así que la comparación estricta funcionaba — se mantiene pero se
    // documenta. El admin ve todo; el user solo ve las suyas.
    const filtered =
      user.role === "admin"
        ? reservations
        : reservations.filter((r) => r.userId === user.id);

    container.innerHTML = filtered.length
      ? filtered.map((r) => ReservationCard(r)).join("")
      : `<div class="w-full text-center py-8 col-span-2">
           <p class="text-slate-400">No hay reservas disponibles</p>
         </div>`;

    // Delegar eventos sobre las tarjetas.
    // Usamos "onclick" en lugar de addEventListener para evitar añadir
    // múltiples listeners cuando homeController se vuelve a ejecutar.
    container.onclick = async (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;

      const id = Number(btn.dataset.id);

      // --- Aprobar ---
      if (btn.classList.contains("btn-approve")) {
        await patchReservation(id, { status: "approved" });
        homeController();
      }

      // --- Rechazar ---
      if (btn.classList.contains("btn-reject")) {
        await patchReservation(id, { status: "rejected" });
        homeController();
      }

      // --- Cancelar (usuario) ---
      if (btn.classList.contains("btn-cancel")) {
        await patchReservation(id, { status: "cancelled" });
        homeController();
      }

      // --- Eliminar (solo admin) ---
      if (btn.classList.contains("btn-delete")) {
        if (confirm("¿Eliminar esta reserva?")) {
          await deleteReservation(id);
          homeController();
        }
      }

      // --- Editar ---
      if (btn.classList.contains("btn-edit")) {
        navigateTo(`/edit-reservation?id=${id}`);
      }
    };

  } catch (error) {
    console.error("Error cargando reservas:", error);
    container.innerHTML = `
      <div class="w-full text-center py-8 col-span-2">
        <p class="text-red-400">Error al cargar las reservas. ¿Está corriendo json-server?</p>
      </div>`;
  }
};

// Handler para creación desde la vista newReservationView
export const attachCreateHandler = () => {
  // asignar un handler que llame al servicio y navegue
  window.__createHandler = async (e) => {
    try {
      const data = e.detail;
      await createReservation(data);
      navigateTo("/home");
      // recargar lista
      homeController();
    } catch (err) {
      console.error("Error creando reserva:", err);
      alert("Error creando la reserva. Revisa la consola.");
    }
  };
};

// Handler para actualización desde editReservationView
export const attachUpdateHandler = () => {
  window.__updateHandler = async (e) => {
    try {
      const { id, data } = e.detail;
      await updateReservation(id, data);
      navigateTo("/home");
      homeController();
    } catch (err) {
      console.error("Error actualizando reserva:", err);
      alert("Error actualizando la reserva. Revisa la consola.");
    }
  };
};
