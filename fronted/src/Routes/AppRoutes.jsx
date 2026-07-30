import { BrowserRouter, Routes, Route } from "react-router-dom";

// ================= COMMON =================

import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";

// ================= DONOR =================

import DonorRegister from "../Pages/Donor/Register";
import DonorDashboard from "../Pages/Donor/Dashboard";
import Profile from "../Pages/Donor/Profile";
import DonationHistory from "../Pages/Donor/DonationHistory";
import LifeCredits from "../Pages/Donor/LifeCredits";
import Certificate from "../Pages/Donor/Certificate";

// ================= HOSPITAL =================

import HospitalRegister from "../Pages/Hospital/Register";
import HospitalLogin from "../Pages/Hospital/Login";
import HospitalDashboard from "../Pages/Hospital/Dashboard";
import HospitalProfile from "../Pages/Hospital/Profile";
import CreateRequest from "../Pages/Hospital/CreateRequest";
import RequestHistory from "../Pages/Hospital/RequestHistory";
import AssignedDonor from "../Pages/Hospital/AssignedDonor";

// ================= ADMIN =================

import AdminLogin from "../Pages/Admin/Login";
import AdminDashboard from "../Pages/Admin/Dashboard";
import VerifyHospitals from "../Pages/Admin/VerifyHospitals";
import DonorList from "../Pages/Admin/DonorList";
import HospitalList from "../Pages/Admin/HospitalList";
import Reports from "../Pages/Admin/Reports";

// ================= PROTECTED ROUTE =================

import ProtectedRoute from "../Components/ProtectedRoute/ProtectedRoute";

function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        {/* ================= COMMON ================= */}

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* ================= DONOR ================= */}

        <Route path="/donor/register" element={<DonorRegister />} />

        {/* Direct Dashboard */}

        <Route
          path="/donor/dashboard"
          element={<DonorDashboard />}
        />

        <Route
          path="/donor/profile"
          element={<Profile />}
        />

        <Route
          path="/donor/history"
          element={<DonationHistory />}
        />

        <Route
          path="/donor/lifecredits"
          element={<LifeCredits />}
        />

        <Route
          path="/donor/certificate"
          element={<Certificate />}
        />

        {/* ================= HOSPITAL ================= */}

        <Route
          path="/hospital/register"
          element={<HospitalRegister />}
        />

        <Route
          path="/hospital/login"
          element={<HospitalLogin />}
        />

        <Route
          path="/hospital/dashboard"
          element={
            <ProtectedRoute>
              <HospitalDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hospital/profile"
          element={
            <ProtectedRoute>
              <HospitalProfile />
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

        {/* ================= ADMIN ================= */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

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

export default AppRoutes;