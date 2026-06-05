import { http } from "@/api/http";

// BUG CORREGIDO: estaba nombrada "getReservation" (singular) pero el
// homeController la importaba como "getReservations" (plural), causando
// un error "getReservations is not a function" en tiempo de ejecución.
export const getReservations = () =>
  http.get("/reservations");

export const getReservationById = (id) =>
  http.get(`/reservations/${id}`);

export const createReservation = (data) =>
  http.post("/reservations", data);

export const updateReservation = (id, data) =>
  http.put(`/reservations/${id}`, data);

export const patchReservation = (id, data) =>
  http.patch(`/reservations/${id}`, data);

export const deleteReservation = (id) =>
  http.delete(`/reservations/${id}`);
