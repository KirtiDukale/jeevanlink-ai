import { createContext, useContext, useState } from "react";

const EmergencyContext = createContext();

export const EmergencyProvider = ({ children }) => {

    const [requests, setRequests] = useState([]);
    const [selectedRequest, setSelectedRequest] = useState(null);

    // Create Emergency Request
    const createRequest = (request) => {
        setRequests((prev) => [...prev, request]);
    };

    // Update Request
    const updateRequest = (id, updatedData) => {
        setRequests((prev) =>
            prev.map((request) =>
                request.id === id
                    ? { ...request, ...updatedData }
                    : request
            )
        );
    };

    // Delete Request
    const deleteRequest = (id) => {
        setRequests((prev) =>
            prev.filter((request) => request.id !== id)
        );
    };

    // Assign Donor
    const assignDonor = (requestId, donor) => {
        setRequests((prev) =>
            prev.map((request) =>
                request.id === requestId
                    ? {
                          ...request,
                          assignedDonor: donor,
                          status: "Assigned"
                      }
                    : request
            )
        );
    };

    // Change Status
    const updateStatus = (requestId, status) => {
        setRequests((prev) =>
            prev.map((request) =>
                request.id === requestId
                    ? {
                          ...request,
                          status
                      }
                    : request
            )
        );
    };

    // Select Request
    const selectRequest = (request) => {
        setSelectedRequest(request);
    };

    // Clear Selected Request
    const clearSelectedRequest = () => {
        setSelectedRequest(null);
    };

    return (
        <EmergencyContext.Provider
            value={{
                requests,
                selectedRequest,
                createRequest,
                updateRequest,
                deleteRequest,
                assignDonor,
                updateStatus,
                selectRequest,
                clearSelectedRequest
            }}
        >
            {children}
        </EmergencyContext.Provider>
    );
};

export const useEmergency = () => useContext(EmergencyContext);