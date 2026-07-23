import { BrowserRouter, Routes, Route } from "react-router-dom";

// Common Pages
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";

// Donor Pages
import DonorRegister from "../Pages/Donor/Register";
import DonorLogin from "../Pages/Donor/Login";
import DonorDashboard from "../Pages/Donor/Dashboard";
import Profile from "../Pages/Donor/Profile";
import DonationHistory from "../Pages/Donor/DonationHistory";
import LifeCredits from "../Pages/Donor/LifeCredits";
import Certificate from "../Pages/Donor/Certificate";

// Hospital Pages
import HospitalRegister from "../Pages/Hospital/Register";
import HospitalLogin from "../Pages/Hospital/Login";
import HospitalDashboard from "../Pages/Hospital/Dashboard";
import CreateRequest from "../Pages/Hospital/CreateRequest";
import RequestHistory from "../Pages/Hospital/RequestHistory";
import AssignedDonor from "../Pages/Hospital/AssignedDonor";

// Admin Pages
import AdminLogin from "../Pages/Admin/Login";
import AdminDashboard from "../Pages/Admin/Dashboard";
import VerifyHospitals from "../Pages/Admin/VerifyHospitals";
import DonorList from "../Pages/Admin/DonorList";
import HospitalList from "../Pages/Admin/HospitalList";
import Reports from "../Pages/Admin/Reports";

// Protected Route
import ProtectedRoute from "../Components/ProtectedRoute/ProtectedRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Common */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Donor */}
        <Route path="/donor/register" element={<DonorRegister />} />
        <Route path="/donor/login" element={<DonorLogin />} />

        <Route
          path="/donor/dashboard"
          element={
            <ProtectedRoute>
              <DonorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donor/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donor/history"
          element={
            <ProtectedRoute>
              <DonationHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donor/lifecredits"
          element={
            <ProtectedRoute>
              <LifeCredits />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donor/certificate"
          element={
            <ProtectedRoute>
              <Certificate />
            </ProtectedRoute>
          }
        />

        {/* Hospital */}
        <Route path="/hospital/register" element={<HospitalRegister />} />
        <Route path="/hospital/login" element={<HospitalLogin />} />

        <Route
          path="/hospital/dashboard"
          element={
            <ProtectedRoute>
              <HospitalDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hospital/request"
          element={
            <ProtectedRoute>
              <CreateRequest />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hospital/history"
          element={
            <ProtectedRoute>
              <RequestHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hospital/assigned"
          element={
            <ProtectedRoute>
              <AssignedDonor />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/verify"
          element={
            <ProtectedRoute>
              <VerifyHospitals />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/donors"
          element={
            <ProtectedRoute>
              <DonorList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/hospitals"
          element={
            <ProtectedRoute>
              <HospitalList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}