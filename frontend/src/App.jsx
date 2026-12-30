
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import VerificationCases from "./pages/VerificationCases";
import UploadDocuments from "./pages/UploadDocuments";
import AllDocuments from "./pages/AllDocuments";
import FraudAnalysis from "./pages/FraudAnalysis";
import ReviewQueue from "./pages/ReviewQueue";
import Analytics from "./pages/Analytics";
import Team from "./pages/Team";
import Register from "./pages/Register";
import OrganizationSettings from "./pages/OrganizationSettings";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC WEBSITE */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/contact" element={<Contact />} />

        {/* AUTHENTICATION */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ORGANIZATION WORKSPACE */}
        <Route path="/workspace" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="cases" element={<VerificationCases />} />
          <Route path="upload" element={<UploadDocuments />} />
          <Route path="documents" element={<AllDocuments />} />
          <Route path="fraud-analysis" element={<FraudAnalysis />} />
          <Route path="review-queue" element={<ReviewQueue />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="team" element={<Team />} />
          <Route path="settings" element={<OrganizationSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
