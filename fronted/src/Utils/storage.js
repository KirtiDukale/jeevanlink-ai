// Save to Local Storage
export const saveToStorage = (key, data) => {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(data)
        );

    } catch (error) {

        console.error("Storage Save Error:", error);

    }

};

// Get from Local Storage
export const getFromStorage = (key) => {

    try {

        const data = localStorage.getItem(key);

        return data ? JSON.parse(data) : null;

    } catch (error) {

        console.error("Storage Read Error:", error);

        return null;

    }

};

// Update Existing Data
export const updateStorage = (key, updatedData) => {

    try {

        saveToStorage(key, updatedData);

    } catch (error) {

        console.error("Storage Update Error:", error);

    }

};

// Remove One Item
export const removeFromStorage = (key) => {

    try {

        localStorage.removeItem(key);

    } catch (error) {

        console.error("Storage Remove Error:", error);

    }

};

// Clear Complete Local Storage
export const clearStorage = () => {

    try {

        localStorage.clear();

    } catch (error) {

        console.error("Storage Clear Error:", error);

    }

};

// Save Token
export const saveToken = (token) => {

    localStorage.setItem("token", token);

};

// Get Token
export const getToken = () => {

    return localStorage.getItem("token");

};

// Remove Token
export const removeToken = () => {

    localStorage.removeItem("token");

};

// Save User
export const saveUser = (user) => {

    saveToStorage("user", user);

};

// Get User
export const getUser = () => {

    return getFromStorage("user");

};

// Remove User
export const removeUser = () => {

    removeFromStorage("user");

};

// Session Storage Save
export const saveSession = (key, data) => {

    sessionStorage.setItem(
        key,
        JSON.stringify(data)
    );

};

// Session Storage Get
export const getSession = (key) => {

    const data = sessionStorage.getItem(key);

    return data ? JSON.parse(data) : null;

};

// Remove Session
export const removeSession = (key) => {

    sessionStorage.removeItem(key);

};

// Clear Session
export const clearSession = () => {

    sessionStorage.clear();

};
