import api from "./api";

/* ===========================
   Dashboard
=========================== */

export const getDashboard = async () => {
  const response = await api.get("/admin/dashboard");
  return response.data;
};

/* ===========================
   Hospitals
=========================== */

export const getHospitals = async () => {
  const response = await api.get("/admin/hospitals");
  return response.data;
};

export const approveHospital = async (id) => {
  const response = await api.put(`/admin/approve/${id}`);
  return response.data;
};

export const rejectHospital = async (id) => {
  const response = await api.put(`/admin/reject/${id}`);
  return response.data;
};

/* ===========================
   Donors
=========================== */

export const getDonors = async () => {
  const response = await api.get("/admin/donors");
  return response.data;
};

/* ===========================
   Analytics
=========================== */

export const getAnalytics = async () => {
  const response = await api.get("/admin/analytics");
  return response.data;
};

/* ===========================
   Blood Statistics
=========================== */

export const getBloodStatistics = async () => {
  const response = await api.get("/admin/blood-statistics");
  return response.data;
};

/* ===========================
   Add Donor
=========================== */

export const addDonor = async (data) => {
  const response = await api.post("/admin/add-donor", data);
  return response.data;
};