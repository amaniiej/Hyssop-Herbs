import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Home                  = lazy(() => import("./pages/Home"));
const Shop                  = lazy(() => import("./pages/Shop"));
const ProductPage           = lazy(() => import("./pages/ProductPage"));
const AboutPage             = lazy(() => import("./pages/AboutPage"));
const ContactPage           = lazy(() => import("./pages/ContactPage"));
const ConsultationConfirmed = lazy(() => import("./pages/ConsultationConfirmed"));
const ThankYou              = lazy(() => import("./pages/ThankYou"));

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/"                       element={<Home />} />
        <Route path="/shop"                   element={<Shop />} />
        <Route path="/product/:slug"          element={<ProductPage />} />
        <Route path="/about"                  element={<AboutPage />} />
        <Route path="/contact"                element={<ContactPage />} />
        <Route path="/consultation-confirmed" element={<ConsultationConfirmed />} />
        <Route path="/thank-you"              element={<ThankYou />} />
      </Routes>
    </Suspense>
  );
}
