import { createContext, useContext, useState } from "react";

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {

    const [admins, setAdmins] = useState([]);
    const [currentAdmin, setCurrentAdmin] = useState(null);

    // Add Admin
    const addAdmin = (admin) => {
        setAdmins((prev) => [...prev, admin]);
    };

    // Login Admin
    const loginAdmin = (admin) => {
        setCurrentAdmin(admin);
    };

    // Logout Admin
    const logoutAdmin = () => {
        setCurrentAdmin(null);
    };

    // Update Admin
    const updateAdmin = (id, updatedData) => {
        setAdmins((prev) =>
            prev.map((admin) =>
                admin.id === id
                    ? { ...admin, ...updatedData }
                    : admin
            )
        );
    };

    // Delete Admin
    const deleteAdmin = (id) => {
        setAdmins((prev) =>
            prev.filter((admin) => admin.id !== id)
        );
    };

    return (
        <AdminContext.Provider
            value={{
                admins,
                currentAdmin,
                addAdmin,
                loginAdmin,
                logoutAdmin,
                updateAdmin,
                deleteAdmin
            }}
        >
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => useContext(AdminContext);