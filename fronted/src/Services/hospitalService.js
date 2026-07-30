import api from "./api";

export const getHospitalDashboard = async () => {
  const response = await api.get("/hospital/dashboard");
  return response.data;
};

export const getHospitalProfile = async () => {
  const response = await api.get("/hospital/profile");
  return response.data;
};

export const updateHospitalProfile = async (data) => {
  const response = await api.put("/hospital/profile", data);
  return response.data;
};