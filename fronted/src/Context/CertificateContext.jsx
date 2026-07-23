import { createContext, useContext, useState } from "react";

const CertificateContext = createContext();

export const CertificateProvider = ({ children }) => {

    const [certificates, setCertificates] = useState([]);

    const [selectedCertificate, setSelectedCertificate] = useState(null);

    // Add Certificate
    const addCertificate = (certificate) => {

        const newCertificate = {

            id: Date.now(),

            donorId: certificate.donorId,

            donorName: certificate.donorName,

            bloodGroup: certificate.bloodGroup,

            hospital: certificate.hospital,

            donationDate: certificate.donationDate,

            certificateNumber: certificate.certificateNumber,

            downloadUrl: certificate.downloadUrl || ""

        };

        setCertificates((prev) => [...prev, newCertificate]);

    };

    // Update Certificate
    const updateCertificate = (id, updatedData) => {

        setCertificates((prev) =>
            prev.map((certificate) =>
                certificate.id === id
                    ? { ...certificate, ...updatedData }
                    : certificate
            )
        );

    };

    // Delete Certificate
    const deleteCertificate = (id) => {

        setCertificates((prev) =>
            prev.filter((certificate) => certificate.id !== id)
        );

    };

    // Select Certificate
    const selectCertificate = (certificate) => {

        setSelectedCertificate(certificate);

    };

    // Clear Selected Certificate
    const clearSelectedCertificate = () => {

        setSelectedCertificate(null);

    };

    return (

        <CertificateContext.Provider
            value={{
                certificates,
                selectedCertificate,
                addCertificate,
                updateCertificate,
                deleteCertificate,
                selectCertificate,
                clearSelectedCertificate
            }}
        >

            {children}

        </CertificateContext.Provider>

    );

};

export const useCertificate = () => useContext(CertificateContext);