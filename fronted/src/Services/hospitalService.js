import api from "./api";

export const createEmergencyRequest = (data) => {
  return api.post("/hospital/request", data);
};

export const getEmergencyHistory = () => {
  return api.get("/hospital/history");
};

export const getAssignedDonors = () => {
  return api.get("/hospital/assigned");
};

export const completeDonation = (id) => {
  return api.put(`/hospital/complete/${id}`);
};