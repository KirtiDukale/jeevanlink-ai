import api from "./api";

export const getDonorProfile = () => {
  return api.get("/donor/profile");
};

export const updateDonorProfile = (data) => {
  return api.put("/donor/profile", data);
};

export const getDonationHistory = () => {
  return api.get("/donor/history");
};

export const getLifeCredits = () => {
  return api.get("/donor/lifecredits");
};

export const getCertificate = () => {
  return api.get("/donor/certificate");
};