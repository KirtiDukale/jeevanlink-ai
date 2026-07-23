import Sidebar from "../../Components/Sidebar/Sidebar";
import "./hospital.css";

function Dashboard() {
  return (
    <div className="dashboard-container">

      <Sidebar role="hospital" />

      <div className="dashboard-content">

        <h1>🏥 Hospital Dashboard</h1>

        <h3>Welcome, City Hospital 👋</h3>

        <div className="dashboard-cards">

          <div className="card">
            <h2>12</h2>
            <p>Emergency Requests</p>
          </div>

          <div className="card">
            <h2>4</h2>
            <p>Pending Requests</p>
          </div>

          <div className="card">
            <h2>25</h2>
            <p>Completed Donations</p>
          </div>

          <div className="card">
            <h2>120</h2>
            <p>Total Blood Units</p>
          </div>

        </div>

        <div className="recent-activity">

          <h2>Recent Activities</h2>

          <table>

            <thead>

              <tr>
                <th>Request ID</th>
                <th>Blood Group</th>
                <th>Status</th>
                <th>Date</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>REQ001</td>
                <td>A+</td>
                <td>Pending</td>
                <td>15 July 2026</td>
              </tr>

              <tr>
                <td>REQ002</td>
                <td>O-</td>
                <td>Accepted</td>
                <td>14 July 2026</td>
              </tr>

              <tr>
                <td>REQ003</td>
                <td>B+</td>
                <td>Completed</td>
                <td>13 July 2026</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;