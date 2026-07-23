// Capitalize first letter
export const capitalize = (text) => {
    if (!text) return "";

    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

// Format Full Name
export const formatName = (firstName, lastName) => {
    return `${capitalize(firstName)} ${capitalize(lastName)}`;
};

// Calculate Age
export const calculateAge = (dob) => {

    const birthDate = new Date(dob);

    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const month = today.getMonth() - birthDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
};

// Format Mobile Number
export const formatPhone = (phone) => {

    if (!phone) return "";

    return `+91 ${phone}`;
};

// Get Initials
export const getInitials = (name) => {

    if (!name) return "";

    return name
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase();

};

// Truncate Long Text
export const truncateText = (text, length = 30) => {

    if (!text) return "";

    return text.length > length
        ? text.substring(0, length) + "..."
        : text;

};

// Random Badge Color
export const randomColor = () => {

    const colors = [
        "#2196F3",
        "#4CAF50",
        "#FF9800",
        "#9C27B0",
        "#F44336",
        "#009688",
        "#3F51B5"
    ];

    return colors[Math.floor(Math.random() * colors.length)];

};

// Check Empty Object
export const isEmpty = (obj) => {

    return Object.keys(obj).length === 0;

};

// Convert String to Title Case
export const titleCase = (text) => {

    if (!text) return "";

    return text
        .toLowerCase()
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ");

};

// Generate Greeting
export const greeting = () => {

    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning";

    if (hour < 17) return "Good Afternoon";

    return "Good Evening";
};