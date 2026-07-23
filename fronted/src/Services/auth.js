import api from "./api";

export const donorLogin = (data) => {
  return api.post("/donor/login", data);
};

export const donorRegister = (data) => {
  return api.post("/donor/register", data);
};

export const hospitalLogin = (data) => {
  return api.post("/hospital/login", data);
};

export const hospitalRegister = (data) => {
  return api.post("/hospital/register", data);
};

export const adminLogin = (data) => {
  return api.post("/admin/login", data);
};