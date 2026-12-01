import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { FoodPubProvider, useFoodPub } from "./context/FoodPubContext";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import LandingPage from "./pages/LandingPage";
import RestaurantDashboard from "./pages/RestaurantDashboard";
import NgoDashboard from "./pages/NgoDashboard";
import DonationTracking from "./pages/DonationTracking";
import ImpactDashboard from "./pages/ImpactDashboard";
import { CheckCircleIcon, AlertTriangleIcon } from "./components/Icons";

function NotificationToast() {
  const { notification } = useFoodPub();
  if (!notification) return null;

  const isError = notification.type === "error";

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-bounce">
      <div
        className={`px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border text-xs font-semibold backdrop-blur-md ${
          isError
            ? "bg-rose-950/90 text-rose-200 border-rose-800"
            : "bg-emerald-950/90 text-emerald-200 border-emerald-800"
        }`}
      >
        {isError ? (
          <AlertTriangleIcon className="w-4 h-4 text-rose-400 shrink-0" />
        ) : (
          <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
        )}
        <span>{notification.message}</span>
      </div>
    </div>
  );
}

function MainApp() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/restaurant" element={<RestaurantDashboard />} />
          <Route path="/ngo" element={<NgoDashboard />} />
          <Route path="/tracking" element={<DonationTracking />} />
          <Route path="/impact" element={<ImpactDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <AuthModal />
      <NotificationToast />
    </div>
  );
}

export default function App() {
  return (
    <FoodPubProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <MainApp />
      </BrowserRouter>
    </FoodPubProvider>
  );
}
