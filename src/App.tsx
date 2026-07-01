import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import ConsultationConfirmed from "./pages/ConsultationConfirmed";
import LoginPage from "./pages/LoginPage";
import AcademyLandingPage from "./pages/AcademyLandingPage";
import CourseDashboard from "./pages/CourseDashboard";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/consultation-confirmed" element={<ConsultationConfirmed />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/academy" element={<AcademyLandingPage />} />
        <Route path="/academy-dashboard" element={<CourseDashboard />} />
      </Routes>
    </>
  );
}