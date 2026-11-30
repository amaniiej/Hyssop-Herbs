import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Lazy load every page — each becomes its own JS chunk
// Home loads immediately, all others only load when navigated to
const Home                 = lazy(() => import("./pages/Home"));
const Shop                 = lazy(() => import("./pages/Shop"));
const AboutPage            = lazy(() => import("./pages/AboutPage"));
const ContactPage          = lazy(() => import("./pages/ContactPage"));
const AdminPage            = lazy(() => import("./pages/AdminPage"));
const ConsultationConfirmed = lazy(() => import("./pages/ConsultationConfirmed"));

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/"                       element={<Home />} />
        <Route path="/shop"                   element={<Shop />} />
        <Route path="/about"                  element={<AboutPage />} />
        <Route path="/contact"               element={<ContactPage />} />
        <Route path="/admin"                  element={<AdminPage />} />
        <Route path="/consultation-confirmed" element={<ConsultationConfirmed />} />
      </Routes>
    </Suspense>
  );
}
