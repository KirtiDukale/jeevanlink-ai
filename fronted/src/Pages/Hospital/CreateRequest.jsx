import { useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import "./hospital.css";

function CreateRequest() {
  const [request, setRequest] = useState({
    patientName: "",
    bloodGroup: "",
    units: "",
    priority: "",
    requiredBefore: "",
    contactNumber: "",
    reason: "",
  });

  const handleChange = (e) => {
    setRequest({
      ...request,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !request.patientName ||
      !request.bloodGroup ||
      !request.units ||
      !request.priority ||
      !request.requiredBefore ||
      !request.contactNumber ||
      !request.reason
    ) {
      alert("Please fill all fields.");
      return;
    }

    console.log(request);

    alert("Emergency Request Created Successfully!");

    setRequest({
      patientName: "",
      bloodGroup: "",
      units: "",
      priority: "",
      requiredBefore: "",
      contactNumber: "",
      reason: "",
    });
  };

  return (
    <div className="dashboard-container">
      <Sidebar role="hospital" />

      <div className="dashboard-content">

        <div className="request-card">

          <h2>Create Emergency Blood Request</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="patientName"
              placeholder="Patient Name"
              value={request.patientName}
              onChange={handleChange}
            />

            <select
              name="bloodGroup"
              value={request.bloodGroup}
              onChange={handleChange}
            >
              <option value="">Select Blood Group</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>

            <input
              type="number"
              name="units"
              placeholder="Units Required"
              value={request.units}
              onChange={handleChange}
            />

            <select
              name="priority"
              value={request.priority}
              onChange={handleChange}
            >
              <option value="">Select Priority</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <input
              type="date"
              name="requiredBefore"
              value={request.requiredBefore}
              onChange={handleChange}
            />

            <input
              type="tel"
              name="contactNumber"
              placeholder="Hospital Contact Number"
              value={request.contactNumber}
              onChange={handleChange}
            />

            <textarea
              name="reason"
              placeholder="Reason for Blood Requirement"
              value={request.reason}
              onChange={handleChange}
            />

            <button type="submit">
              Submit Request
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}

export default CreateRequest;