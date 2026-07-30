import api from "./api";

export const createEmergencyRequest = async (data) => {
  const response = await api.post("/emergency/create", data);
  return response.data;
};

export const getMyRequests = async () => {
  const response = await api.get("/emergency/my-requests");
  return response.data;
};

export const searchDonors = async (id) => {
  const response = await api.get(`/emergency/search/${id}`);
  return response.data;
};

export const sendRequest = async (id) => {
  const response = await api.post(`/emergency/send-request/${id}`);
  return response.data;
};