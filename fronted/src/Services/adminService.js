import api from "./api";

export const getHospitals = () => {
  return api.get("/admin/hospitals");
};

export const verifyHospital = (id) => {
  return api.put(`/admin/verify/${id}`);
};

export const getDonors = () => {
  return api.get("/admin/donors");
};

export const getReports = () => {
  return api.get("/admin/reports");
};