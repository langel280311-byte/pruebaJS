// utils.js — funciones auxiliares de sesión y autorización

export const saveSession = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

export const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    // Si el valor almacenado es inválido, limpiar y retornar null
    localStorage.removeItem("user");
    return null;
  }
};

export const removeSession = () => {
  localStorage.removeItem("user");
};

export const isAuthenticated = () => {
  return !!getSession();
};

export const isAdmin = () => {
  return getSession()?.role === "admin";
};
