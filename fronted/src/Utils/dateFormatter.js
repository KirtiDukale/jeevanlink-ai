import { DONATION_GAP } from "./constants";

// Format Date (DD/MM/YYYY)
export const formatDate = (date) => {

    if (!date) return "";

    return new Date(date).toLocaleDateString("en-GB");

};

// Format Date & Time
export const formatDateTime = (date) => {

    if (!date) return "";

    return new Date(date).toLocaleString("en-GB");

};

// Current Date
export const getCurrentDate = () => {

    return new Date().toISOString().split("T")[0];

};

// Days Between Two Dates
export const getDaysBetween = (startDate, endDate) => {

    const start = new Date(startDate);

    const end = new Date(endDate);

    const difference = end - start;

    return Math.floor(difference / (1000 * 60 * 60 * 24));

};

// Next Eligible Donation Date
export const getNextDonationDate = (lastDonationDate) => {

    if (!lastDonationDate) return "";

    const nextDate = new Date(lastDonationDate);

    nextDate.setDate(nextDate.getDate() + DONATION_GAP);

    return nextDate.toISOString().split("T")[0];

};

// Check Eligible Today
export const isEligibleToday = (lastDonationDate) => {

    if (!lastDonationDate) return true;

    const today = new Date();

    const eligibleDate = new Date(getNextDonationDate(lastDonationDate));

    return today >= eligibleDate;

};

// Time Ago
export const timeAgo = (date) => {

    const now = new Date();

    const past = new Date(date);

    const seconds = Math.floor((now - past) / 1000);

    const minutes = Math.floor(seconds / 60);

    const hours = Math.floor(minutes / 60);

    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day(s) ago`;

    if (hours > 0) return `${hours} hour(s) ago`;

    if (minutes > 0) return `${minutes} minute(s) ago`;

    return "Just now";

};

// Today's Timestamp
export const currentTimestamp = () => {

    return Date.now();

};