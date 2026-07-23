import {
    MIN_AGE,
    MAX_AGE,
    MIN_WEIGHT,
    DONATION_GAP
} from "./constants";

import { getDaysBetween } from "./dateFormatter";

// Age Eligibility
export const isAgeEligible = (age) => {

    return age >= MIN_AGE && age <= MAX_AGE;

};

// Weight Eligibility
export const isWeightEligible = (weight) => {

    return weight >= MIN_WEIGHT;

};

// Last Donation Check
export const isDonationGapCompleted = (lastDonationDate) => {

    if (!lastDonationDate) return true;

    const today = new Date().toISOString().split("T")[0];

    const days = getDaysBetween(lastDonationDate, today);

    return days >= DONATION_GAP;

};

// Disease Check
export const isDiseaseEligible = (hasDisease) => {

    return !hasDisease;

};

// Active Donor Check
export const isActiveDonor = (status) => {

    return status === "Active";

};

// Gender Check (Optional)
export const isGenderEligible = (gender) => {

    return ["Male", "Female", "Other"].includes(gender);

};

// Overall Eligibility
export const checkDonorEligibility = (donor) => {

    const reasons = [];

    if (!isAgeEligible(donor.age)) {

        reasons.push("Age is not eligible");

    }

    if (!isWeightEligible(donor.weight)) {

        reasons.push("Weight is below minimum");

    }

    if (!isDonationGapCompleted(donor.lastDonationDate)) {

        reasons.push("Donation gap not completed");

    }

    if (!isDiseaseEligible(donor.hasDisease)) {

        reasons.push("Medical condition not eligible");

    }

    if (!isActiveDonor(donor.status)) {

        reasons.push("Donor is inactive");

    }

    return {

        eligible: reasons.length === 0,

        reasons

    };

};

// Filter Eligible Donors
export const filterEligibleDonors = (donors) => {

    return donors.filter((donor) =>

        checkDonorEligibility(donor).eligible

    );

};