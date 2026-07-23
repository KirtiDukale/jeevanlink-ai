import Sidebar from "../../Components/Sidebar/Sidebar";
import "./hospital.css";

function AssignedDonor() {

  const donors = [
    {
      id: "D001",
      name: "Rahul Sharma",
      bloodGroup: "A+",
      age: 25,
      phone: "9876543210",
      city: "Pune",
      status: "Accepted",
    },
    {
      id: "D002",
      name: "Priya Patil",
      bloodGroup: "O-",
      age: 28,
      phone: "9876501234",
      city: "Mumbai",
      status: "Pending",
    },
    {
      id: "D003",
      name: "Amit Kumar",
      bloodGroup: "B+",
      age: 30,
      phone: "9988776655",
      city: "Nagpur",
      status: "Completed",
    },
  ];

  return (
    <div className="dashboard-container">

      <Sidebar role="hospital" />

      <div className="dashboard-content">

        <h1>Assigned Donors</h1>

        <div className="donor-grid">

          {donors.map((donor) => (

            <div className="donor-card" key={donor.id}>

              <div className="donor-header">

                <h2>{donor.name}</h2>

                <span className={`status ${donor.status.toLowerCase()}`}>
                  {donor.status}
                </span>

              </div>

              <hr />

              <p><strong>Donor ID:</strong> {donor.id}</p>

              <p><strong>Blood Group:</strong> {donor.bloodGroup}</p>

              <p><strong>Age:</strong> {donor.age} Years</p>

              <p><strong>Phone:</strong> {donor.phone}</p>

              <p><strong>City:</strong> {donor.city}</p>

              <button className="contact-btn">
                Contact Donor
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default AssignedDonor;