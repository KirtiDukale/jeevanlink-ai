// Generate Random Number
const randomNumber = () => {
    return Math.floor(1000 + Math.random() * 9000);
};

// Donor ID
export const generateDonorId = () => {
    return `DON-${Date.now()}-${randomNumber()}`;
};

// Hospital ID
export const generateHospitalId = () => {
    return `HOS-${Date.now()}-${randomNumber()}`;
};

// Admin ID
export const generateAdminId = () => {
    return `ADM-${Date.now()}-${randomNumber()}`;
};

// Emergency Request ID
export const generateRequestId = () => {
    return `REQ-${Date.now()}-${randomNumber()}`;
};

// Certificate ID
export const generateCertificateId = () => {
    return `CERT-${Date.now()}-${randomNumber()}`;
};

// Notification ID
export const generateNotificationId = () => {
    return `NOT-${Date.now()}-${randomNumber()}`;
};

// Donation ID
export const generateDonationId = () => {
    return `DONATE-${Date.now()}-${randomNumber()}`;
};

// Transaction ID
export const generateTransactionId = () => {
    return `TXN-${Date.now()}-${randomNumber()}`;
};

// OTP Generator (6 Digits)
export const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000);
};

// Random Password Generator
export const generatePassword = (length = 8) => {

    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&";

    let password = "";

    for (let i = 0; i < length; i++) {

        password += chars.charAt(
            Math.floor(Math.random() * chars.length)
        );

    }

    return password;

};

// Reference Number
export const generateReferenceNumber = () => {

    return `REF-${Date.now()}`;

};