import {
    MIN_AGE,
    MAX_AGE,
    MIN_WEIGHT,
    BLOOD_GROUPS
} from "./constants";

// Name Validation
export const validateName = (name) => {

    if (!name.trim()) {
        return "Name is required";
    }

    if (name.trim().length < 3) {
        return "Name must be at least 3 characters";
    }

    return "";
};

// Email Validation
export const validateEmail = (email) => {

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
        return "Email is required";
    }

    if (!emailRegex.test(email)) {
        return "Invalid email address";
    }

    return "";
};

// Mobile Validation
export const validatePhone = (phone) => {

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phone.trim()) {
        return "Mobile number is required";
    }

    if (!phoneRegex.test(phone)) {
        return "Invalid mobile number";
    }

    return "";
};

// Password Validation
export const validatePassword = (password) => {

    if (!password) {
        return "Password is required";
    }

    if (password.length < 6) {
        return "Password must be at least 6 characters";
    }

    return "";
};

// Age Validation
export const validateAge = (age) => {

    if (!age) {
        return "Age is required";
    }

    if (age < MIN_AGE || age > MAX_AGE) {
        return `Age should be between ${MIN_AGE} and ${MAX_AGE}`;
    }

    return "";
};

// Weight Validation
export const validateWeight = (weight) => {

    if (!weight) {
        return "Weight is required";
    }

    if (weight < MIN_WEIGHT) {
        return `Minimum weight should be ${MIN_WEIGHT} kg`;
    }

    return "";
};

// Blood Group Validation
export const validateBloodGroup = (bloodGroup) => {

    if (!bloodGroup) {
        return "Blood group is required";
    }

    if (!BLOOD_GROUPS.includes(bloodGroup)) {
        return "Invalid blood group";
    }

    return "";
};

// Hospital Name Validation
export const validateHospitalName = (hospital) => {

    if (!hospital.trim()) {
        return "Hospital name is required";
    }

    return "";
};

// Emergency Units Validation
export const validateUnits = (units) => {

    if (!units) {
        return "Blood units required";
    }

    if (units <= 0) {
        return "Units must be greater than zero";
    }

    return "";
};

// Generic Form Validator
export const hasErrors = (errors) => {

    return Object.values(errors).some(
        (error) => error !== ""
    );

};