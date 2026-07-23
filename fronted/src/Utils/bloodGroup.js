// Blood Group Compatibility

const bloodCompatibility = {

    "O-": ["O-"],

    "O+": ["O-", "O+"],

    "A-": ["O-", "A-"],

    "A+": ["O-", "O+", "A-", "A+"],

    "B-": ["O-", "B-"],

    "B+": ["O-", "O+", "B-", "B+"],

    "AB-": ["O-", "A-", "B-", "AB-"],

    "AB+": [
        "O-",
        "O+",
        "A-",
        "A+",
        "B-",
        "B+",
        "AB-",
        "AB+"
    ]

};

// Get Compatible Donors
export const getCompatibleDonors = (recipientBloodGroup) => {

    return bloodCompatibility[recipientBloodGroup] || [];

};

// Check Compatibility
export const isBloodCompatible = (
    donorBloodGroup,
    recipientBloodGroup
) => {

    const compatibleDonors =
        getCompatibleDonors(recipientBloodGroup);

    return compatibleDonors.includes(donorBloodGroup);

};

// Universal Donor
export const isUniversalDonor = (bloodGroup) => {

    return bloodGroup === "O-";

};

// Universal Recipient
export const isUniversalRecipient = (bloodGroup) => {

    return bloodGroup === "AB+";

};

// Same Blood Group
export const isSameBloodGroup = (
    donorBloodGroup,
    recipientBloodGroup
) => {

    return donorBloodGroup === recipientBloodGroup;

};

// Filter Eligible Donors
export const filterCompatibleDonors = (
    donors,
    recipientBloodGroup
) => {

    return donors.filter((donor) =>
        isBloodCompatible(
            donor.bloodGroup,
            recipientBloodGroup
        )
    );

};

// Blood Group Label
export const bloodGroupLabel = (bloodGroup) => {

    switch (bloodGroup) {

        case "O-":
            return "Universal Donor";

        case "AB+":
            return "Universal Recipient";

        default:
            return bloodGroup;

    }

};