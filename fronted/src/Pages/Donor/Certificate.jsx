import React from "react";
import "./Donor.css";

const Certificate = () => {

  const certificate = {
    certificateId: "JL-2026-0001",
    donorName: "Shravani Kumbhar",
    hospital: "Ruby Hall Clinic",
    bloodGroup: "O+",
    donationDate: "15 July 2026",
  };

  const downloadCertificate = () => {
    alert("Certificate download will be available after backend integration.");
  };

  const printCertificate = () => {
    window.print();
  };

  return (
    <div className="certificate-container">

      <div className="certificate-card">

        <h1>Blood Donation Certificate</h1>

        <p>
          This certificate is proudly awarded to
        </p>

        <h2>{certificate.donorName}</h2>

        <p>
          for successfully donating blood and helping save lives.
        </p>

        <div className="certificate-details">

          <div>
            <strong>Certificate ID</strong>
            <p>{certificate.certificateId}</p>
          </div>

          <div>
            <strong>Hospital</strong>
            <p>{certificate.hospital}</p>
          </div>

          <div>
            <strong>Blood Group</strong>
            <p>{certificate.bloodGroup}</p>
          </div>

          <div>
            <strong>Donation Date</strong>
            <p>{certificate.donationDate}</p>
          </div>

        </div>

        <div className="certificate-buttons">

          <button onClick={downloadCertificate}>
            Download
          </button>

          <button onClick={printCertificate}>
            Print
          </button>

        </div>

      </div>

    </div>
  );
};

export default Certificate;