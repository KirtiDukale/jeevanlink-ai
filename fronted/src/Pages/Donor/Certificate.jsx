import React, { useEffect, useState } from "react";
import { getCertificates } from "../../services/donorService";
import "./Donor.css";

const Certificate = () => {

  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {

    try {

      const data = await getCertificates();

      setCertificates(Array.isArray(data) ? data : []);

    } catch (error) {

      console.error(error);

      // Alert काढला आहे

      setCertificates([]);

    } finally {

      setLoading(false);

    }

  };

  const downloadCertificate = (pdfPath) => {

    if (!pdfPath) {

      console.log("Certificate PDF not available");

      return;

    }

    window.open(
      `http://127.0.0.1:8000/${pdfPath}`,
      "_blank"
    );

  };

  const printCertificate = () => {
    window.print();
  };

  if (loading) {

    return (

      <div className="certificate-container">

        <h2 style={{ textAlign: "center" }}>
          Loading...
        </h2>

      </div>

    );

  }

  return (

    <div className="certificate-container">

      <div className="certificate-card">

        <h1>Blood Donation Certificates</h1>

        {certificates.length === 0 ? (

          <p>No Certificates Available</p>

        ) : (

          certificates.map((certificate) => (

            <div
              key={certificate.id}
              className="certificate-details"
              style={{ marginBottom: "30px" }}
            >

              <div>

                <strong>Certificate ID</strong>

                <p>{certificate.certificate_id}</p>

              </div>

              <div>

                <strong>Created At</strong>

                <p>
                  {certificate.created_at
                    ? new Date(
                        certificate.created_at
                      ).toLocaleDateString()
                    : "-"}
                </p>

              </div>

              <div>

                <strong>PDF Path</strong>

                <p>{certificate.pdf_path || "-"}</p>

              </div>

              <div className="certificate-buttons">

                <button
                  onClick={() =>
                    downloadCertificate(certificate.pdf_path)
                  }
                >
                  Download
                </button>

                <button
                  onClick={printCertificate}
                >
                  Print
                </button>

              </div>

              <hr />

            </div>

          ))

        )}

      </div>

    </div>

  );

};

export default Certificate;