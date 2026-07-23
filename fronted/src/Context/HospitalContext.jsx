import { createContext, useContext, useState } from "react";

const HospitalContext = createContext();

export const HospitalProvider = ({ children }) => {

    const [hospitals, setHospitals] = useState([]);
    const [selectedHospital, setSelectedHospital] = useState(null);

    // Add Hospital
    const addHospital = (hospital) => {
        setHospitals((prev) => [...prev, hospital]);
    };

    // Update Hospital
    const updateHospital = (id, updatedData) => {
        setHospitals((prev) =>
            prev.map((hospital) =>
                hospital.id === id
                    ? { ...hospital, ...updatedData }
                    : hospital
            )
        );
    };

    // Delete Hospital
    const deleteHospital = (id) => {
        setHospitals((prev) =>
            prev.filter((hospital) => hospital.id !== id)
        );
    };

    // Select Hospital
    const selectHospital = (hospital) => {
        setSelectedHospital(hospital);
    };

    // Clear Selected Hospital
    const clearSelectedHospital = () => {
        setSelectedHospital(null);
    };

    return (
        <HospitalContext.Provider
            value={{
                hospitals,
                selectedHospital,
                addHospital,
                updateHospital,
                deleteHospital,
                selectHospital,
                clearSelectedHospital
            }}
        >
            {children}
        </HospitalContext.Provider>
    );
};

export const useHospital = () => useContext(HospitalContext);