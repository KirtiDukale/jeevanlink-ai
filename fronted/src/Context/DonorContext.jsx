import { createContext, useContext, useState } from "react";

const DonorContext = createContext();

export const DonorProvider = ({ children }) => {

    const [donors, setDonors] = useState([]);

    const [selectedDonor, setSelectedDonor] = useState(null);

    // Add new donor
    const addDonor = (donor) => {
        setDonors((prev) => [...prev, donor]);
    };

    // Update donor
    const updateDonor = (id, updatedData) => {
        setDonors((prev) =>
            prev.map((donor) =>
                donor.id === id
                    ? { ...donor, ...updatedData }
                    : donor
            )
        );
    };

    // Delete donor
    const deleteDonor = (id) => {
        setDonors((prev) =>
            prev.filter((donor) => donor.id !== id)
        );
    };

    // Select donor
    const selectDonor = (donor) => {
        setSelectedDonor(donor);
    };

    // Clear selected donor
    const clearSelectedDonor = () => {
        setSelectedDonor(null);
    };

    return (

        <DonorContext.Provider
            value={{
                donors,
                selectedDonor,
                addDonor,
                updateDonor,
                deleteDonor,
                selectDonor,
                clearSelectedDonor
            }}
        >
            {children}
        </DonorContext.Provider>

    );

};

export const useDonor = () => useContext(DonorContext);