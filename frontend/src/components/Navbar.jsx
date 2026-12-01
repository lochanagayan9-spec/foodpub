import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useFoodPub } from "../context/FoodPubContext";
import {
  LeafIcon,
  UtensilsIcon,
  HeartHandshakeIcon,
  TruckIcon,
  TrendingUpIcon,
  UserIcon,
  RefreshCwIcon,
  ChevronDownIcon,
  ShieldCheckIcon
} from "./Icons";

export default function Navbar() {
  const location = useLocation();
  const {
    currentUser,
    switchRole,
    setAuthModalState,
    resetDemoData,
    metrics
  } = useFoodPub();

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home", icon: LeafIcon },
    { to: "/restaurant", label: "Restaurant Dashboard", icon: UtensilsIcon },
    { to: "/ngo", label: "NGO Dashboard", icon: HeartHandshakeIcon },
    {
      to: "/tracking",
      label: "Donation Tracking",
      icon: TruckIcon,
      badge: metrics.pendingRequestsCount + metrics.inTransitCount
    },
    { to: "/impact", label: "Impact & Analytics", icon: TrendingUpIcon }
  ];

  const handleOpenAuth = (role, isRegister = false) => {
    setAuthModalState({
      isOpen: true,
      defaultTab: role,
      isRegister
    });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/85 backdrop-blur-md">
      {/* Top Banner: Quick Role Switcher & Live Stats for evaluation */}
      <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 py-1.5 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Live Network Active
            </span>
            <span className="text-slate-500 hidden sm:inline">•</span>
            <span className="text-slate-300 hidden md:inline">
              🌱 <span className="font-semibold text-white">{metrics.totalFoodRedistributedKg.toLocaleString()} kg</span> rescued
            </span>
            <span className="text-slate-500 hidden md:inline">•</span>
            <span className="text-slate-300 hidden md:inline">
              🍲 <span className="font-semibold text-white">{metrics.totalMealsRescued.toLocaleString()}</span> wholesome meals served
            </span>
          </div>

          {/* Prototype Role Switcher Quick Pill */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-[11px] hidden lg:inline">Simulator Role:</span>
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md text-xs font-medium border border-slate-700 transition-colors"
                title="Switch acting perspective between Restaurant and NGO"
              >
                <span className={`w-2 h-2 rounded-full ${
                  currentUser.role === "restaurant" ? "bg-emerald-400" :
                  currentUser.role === "ngo" ? "bg-teal-400" : "bg-blue-400"
                }`} />
                <span className="truncate max-w-[140px] sm:max-w-none">
                  {currentUser.role === "restaurant" ? "👨‍🍳 Restaurant: " + currentUser.name.split(" ")[0] :
                   currentUser.role === "ngo" ? "🤝 NGO: " + currentUser.name.split(" ")[0] :
                   "🌐 Public Viewer"}
                </span>
                <ChevronDownIcon className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {roleDropdownOpen && (
                <div
                  className="absolute right-0 mt-1.5 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-fade-in"
                  onMouseLeave={() => setRoleDropdownOpen(false)}
                >
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 px-2 py-1">
                    Select Interactive Persona
                  </div>
                  <button
                    onClick={() => { switchRole("restaurant"); setRoleDropdownOpen(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      currentUser.role === "restaurant" ? "bg-emerald-950/60 text-emerald-300 font-semibold border border-emerald-800/40" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <div>
                      <div className="font-semibold flex items-center gap-1.5">
                        <UtensilsIcon className="w-3.5 h-3.5 text-emerald-400" />
                        Trattoria Bella Vista
                      </div>
                      <div className="text-[11px] text-slate-400">Restaurant / Food Donor</div>
                    </div>
                    {currentUser.role === "restaurant" && <ShieldCheckIcon className="w-4 h-4 text-emerald-400" />}
                  </button>

                  <button
                    onClick={() => { switchRole("ngo"); setRoleDropdownOpen(false); }}
                    className={`w-full text-left px-3 py-2 mt-1 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      currentUser.role === "ngo" ? "bg-teal-950/60 text-teal-300 font-semibold border border-teal-800/40" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <div>
                      <div className="font-semibold flex items-center gap-1.5">
                        <HeartHandshakeIcon className="w-3.5 h-3.5 text-teal-400" />
                        City Hope Food Rescue
                      </div>
                      <div className="text-[11px] text-slate-400">NGO / Food Rescue Charity</div>
                    </div>
                    {currentUser.role === "ngo" && <ShieldCheckIcon className="w-4 h-4 text-teal-400" />}
                  </button>

                  <button
                    onClick={() => { switchRole("guest"); setRoleDropdownOpen(false); }}
                    className={`w-full text-left px-3 py-2 mt-1 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      currentUser.role === "guest" ? "bg-blue-950/60 text-blue-300 font-semibold border border-blue-800/40" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <div>
                      <div className="font-semibold flex items-center gap-1.5">
                        <UserIcon className="w-3.5 h-3.5 text-blue-400" />
                        Public Visitor
                      </div>
                      <div className="text-[11px] text-slate-400">Read-Only / Explore</div>
                    </div>
                    {currentUser.role === "guest" && <ShieldCheckIcon className="w-4 h-4 text-blue-400" />}
                  </button>

                  <div className="border-t border-slate-800 mt-2 pt-2">
                    <button
                      onClick={() => { resetDemoData(); setRoleDropdownOpen(false); }}
                      className="w-full text-left px-3 py-1.5 rounded-lg text-[11px] text-slate-400 hover:text-white hover:bg-slate-800 flex items-center gap-1.5 transition-colors"
                    >
                      <RefreshCwIcon className="w-3 h-3 text-slate-400" />
                      Reset Demo Data to Initial State
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 text-xl font-extrabold shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              🌱
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                  Food<span className="text-emerald-400">Pub</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800/60 rounded">
                  ECO-TECH
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Digital Food Redistribution</p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "text-emerald-400 bg-slate-900 border border-slate-800"
                      : "text-slate-300 hover:text-white hover:bg-slate-900/60"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-slate-400"}`} />
                  <span>{link.label}</span>
                  {link.badge > 0 && (
                    <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500 text-slate-950 animate-pulse">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={() => handleOpenAuth("restaurant")}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg text-slate-200 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <UtensilsIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>Restaurant Portal</span>
            </button>
            <button
              onClick={() => handleOpenAuth("ngo")}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-1.5"
            >
              <HeartHandshakeIcon className="w-3.5 h-3.5" />
              <span>NGO Portal</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <span className="sr-only">Open menu</span>
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-current transform transition-all ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`h-0.5 w-full bg-current transition-all ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-full bg-current transform transition-all ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 pt-2 pb-6 space-y-3">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive ? "text-emerald-400 bg-slate-900" : "text-slate-300 hover:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-emerald-400" />
                    <span>{link.label}</span>
                  </div>
                  {link.badge > 0 && (
                    <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-emerald-500 text-slate-950">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2">
            <button
              onClick={() => handleOpenAuth("restaurant")}
              className="py-2.5 px-3 text-xs font-semibold rounded-lg text-center bg-slate-900 border border-slate-800 text-slate-200"
            >
              Restaurant Portal
            </button>
            <button
              onClick={() => handleOpenAuth("ngo")}
              className="py-2.5 px-3 text-xs font-semibold rounded-lg text-center bg-emerald-500 text-slate-950 font-bold"
            >
              NGO Portal
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
