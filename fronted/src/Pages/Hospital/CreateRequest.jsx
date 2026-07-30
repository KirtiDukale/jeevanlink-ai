import { useState } from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import { createEmergencyRequest } from "../../Services/emergencyService";
import "./hospital.css";

function CreateRequest() {

  const [request, setRequest] = useState({
    patientName: "",
    bloodGroup: "",
    units: "",
    hospitalAddress: "",
    city: "",
    area: "",
    priority: "",
  });

  const handleChange = (e) => {
    setRequest({
      ...request,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !request.patientName ||
      !request.bloodGroup ||
      !request.units ||
      !request.hospitalAddress ||
      !request.city ||
      !request.area ||
      !request.priority
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {

      const payload = {
        patient_name: request.patientName,
        blood_group: request.bloodGroup,
        units_required: Number(request.units),
        hospital_address: request.hospitalAddress,
        city: request.city,
        area: request.area,
        priority: request.priority,
      };

      const response = await createEmergencyRequest(payload);

      alert(response.message || "Emergency Request Created Successfully");

      setRequest({
        patientName: "",
        bloodGroup: "",
        units: "",
        hospitalAddress: "",
        city: "",
        area: "",
        priority: "",
      });

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.detail ||
        "Failed to Create Emergency Request"
      );

    }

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
              required
            />

            <select
              name="bloodGroup"
              value={request.bloodGroup}
              onChange={handleChange}
              required
            >
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>

            <input
              type="number"
              name="units"
              placeholder="Units Required"
              value={request.units}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="hospitalAddress"
              placeholder="Hospital Address"
              value={request.hospitalAddress}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              value={request.city}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="area"
              placeholder="Area"
              value={request.area}
              onChange={handleChange}
              required
            />

            <select
              name="priority"
              value={request.priority}
              onChange={handleChange}
              required
            >
              <option value="">Select Priority</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">LOW</option>
            </select>

            <button type="submit">
              Create Emergency Request
            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default CreateRequest;