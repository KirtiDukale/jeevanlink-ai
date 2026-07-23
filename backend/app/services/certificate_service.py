import os
import uuid
from datetime import date

import qrcode

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader

from sqlalchemy.orm import Session

from app.models.certificate import Certificate
from app.models.donor import Donor
from app.models.hospital import Hospital


CERTIFICATE_FOLDER = "app/certificates"
QR_FOLDER = "app/certificates/qr"


def generate_certificate(
    donor_id: int,
    hospital_id: int,
    db: Session
):

    # -----------------------------
    # Get Donor
    # -----------------------------
    donor = db.query(Donor).filter(
        Donor.id == donor_id
    ).first()

    # -----------------------------
    # Get Hospital
    # -----------------------------
    hospital = db.query(Hospital).filter(
        Hospital.id == hospital_id
    ).first()

    if donor is None or hospital is None:
        return None

    # -----------------------------
    # Generate Certificate ID
    # -----------------------------
    certificate_code = "JLA-" + str(uuid.uuid4())[:8]

    # -----------------------------
    # Create Folders
    # -----------------------------
    os.makedirs(CERTIFICATE_FOLDER, exist_ok=True)
    os.makedirs(QR_FOLDER, exist_ok=True)

    # -----------------------------
    # File Paths
    # -----------------------------
    pdf_file = f"{certificate_code}.pdf"
    pdf_path = os.path.join(
        CERTIFICATE_FOLDER,
        pdf_file
    )

    qr_file = f"{certificate_code}.png"
    qr_path = os.path.join(
        QR_FOLDER,
        qr_file
    )

    # -----------------------------
    # Generate QR Code
    # -----------------------------
    verify_url = (
        f"http://127.0.0.1:8000/certificate/verify/{certificate_code}"
    )

    qr = qrcode.QRCode(
        version=1,
        box_size=8,
        border=2
    )

    qr.add_data(verify_url)
    qr.make(fit=True)

    img = qr.make_image(
        fill_color="black",
        back_color="white"
    )

    img.save(qr_path)

    # -----------------------------
    # Generate PDF
    # -----------------------------
    pdf = canvas.Canvas(
        pdf_path,
        pagesize=A4
    )

    # Header
    pdf.setFont(
        "Helvetica-Bold",
        26
    )

    pdf.drawCentredString(
        300,
        800,
        "JeevanLink AI"
    )

    pdf.setFont(
        "Helvetica-Bold",
        22
    )

    pdf.drawCentredString(
        300,
        765,
        "Blood Donation Certificate"
    )

    pdf.line(
        70,
        750,
        520,
        750
    )

    # Certificate Details
    pdf.setFont(
        "Helvetica",
        14
    )

    pdf.drawString(
        70,
        700,
        f"Certificate ID : {certificate_code}"
    )

    pdf.drawString(
        70,
        665,
        f"Donor Name : {donor.name}"
    )

    pdf.drawString(
        70,
        630,
        f"Blood Group : {donor.blood_group}"
    )

    pdf.drawString(
        70,
        595,
        f"Hospital : {hospital.hospital_name}"
    )

    pdf.drawString(
        70,
        560,
        f"Donation Date : {date.today()}"
    )

    # Appreciation
    pdf.setFont(
        "Helvetica-Bold",
        18
    )

    pdf.drawString(
        70,
        500,
        "Certificate of Appreciation"
    )

    pdf.setFont(
        "Helvetica",
        13
    )

    pdf.drawString(
        70,
        465,
        f"This certificate is proudly presented to {donor.name}"
    )

    pdf.drawString(
        70,
        440,
        "for voluntarily donating blood and helping save lives."
    )

    pdf.drawString(
        70,
        415,
        "Your kindness and generosity are truly appreciated."
    )

    pdf.drawString(
        70,
        390,
        "Thank you for being a real-life hero."
    )

    # -----------------------------
    # QR Code
    # -----------------------------
    qr_image = ImageReader(qr_path)

    pdf.drawImage(
        qr_image,
        390,
        250,
        width=120,
        height=120
    )

    pdf.setFont(
        "Helvetica",
        10
    )

    pdf.drawCentredString(
        450,
        235,
        "Scan to Verify"
    )

    # Footer
    pdf.line(
        70,
        170,
        520,
        170
    )

    pdf.setFont(
        "Helvetica-Bold",
        12
    )

    pdf.drawString(
        70,
        145,
        "JeevanLink AI Team"
    )

    pdf.drawRightString(
        520,
        145,
        hospital.hospital_name
    )

    pdf.save()

    # -----------------------------
    # Save Certificate
    # -----------------------------
    certificate = Certificate(
        donor_id=donor_id,
        hospital_id=hospital_id,
        certificate_id=certificate_code,
        pdf_path=pdf_path
    )

    db.add(certificate)
    db.commit()
    db.refresh(certificate)

    return certificate