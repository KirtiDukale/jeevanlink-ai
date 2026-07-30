import api from "./api";

/* ================================
   Donor Profile
================================ */

export const getDonorProfile = async () => {
  try {
    const response = await api.get("/donor/profile");
    return response.data;
  } catch (error) {
    console.error("Profile Error:", error);

    return {
      name: "Donor",
      blood_group: "-",
      email: "",
      mobile: "",
      city: "",
    };
  }
};

/* ================================
   Update Donor Profile
================================ */

export const updateDonorProfile = async (data) => {
  try {
    const response = await api.put("/donor/profile", data);
    return response.data;
  } catch (error) {
    console.error("Update Error:", error);

    return {
      success: false,
    };
  }
};

/* ================================
   Donation History
================================ */

export const getDonationHistory = async () => {
  try {
    const response = await api.get("/donor/history");
    return response.data;
  } catch (error) {
    console.error("History Error:", error);

    return [];
  }
};

/* ================================
   Life Credits
================================ */

export const getLifeCredits = async () => {
  try {
    const response = await api.get("/donor/life-credits");
    return response.data;
  } catch (error) {
    console.error("Life Credits Error:", error);

    return {
      credits: 0,
      badge: "Bronze",
    };
  }
};

/* ================================
   Certificates
================================ */

export const getCertificates = async () => {
  try {
    const response = await api.get("/donor/certificates");
    return response.data;
  } catch (error) {
    console.error("Certificate Error:", error);

    return [];
  }
};