import api from "./api";

/* ==========================================
   DONOR AUTH
========================================== */

export const donorRegister = async (data) => {
  const response = await api.post("/auth/donor/register", data);
  return response.data;
};

export const donorLogin = async (data) => {
  const response = await api.post("/auth/donor/login", data);

  if (response.data.access_token) {
    localStorage.setItem("token", response.data.access_token);
    localStorage.setItem("role", "donor");
  }

  return response.data;
};

/* ==========================================
   HOSPITAL AUTH
========================================== */

export const hospitalRegister = async (data) => {
  const response = await api.post("/auth/hospital/register", data);
  return response.data;
};

export const hospitalLogin = async (data) => {
  const response = await api.post("/auth/hospital/login", data);

  if (response.data.access_token) {
    localStorage.setItem("token", response.data.access_token);
    localStorage.setItem("role", "hospital");
  }

  return response.data;
};

/* ==========================================
   ADMIN AUTH
========================================== */

export const adminLogin = async (data) => {
  const response = await api.post("/auth/admin/login", data);

  if (response.data.access_token) {
    localStorage.setItem("token", response.data.access_token);
    localStorage.setItem("role", "admin");
  }

  return response.data;
};

/* ==========================================
   LOGOUT
========================================== */

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};