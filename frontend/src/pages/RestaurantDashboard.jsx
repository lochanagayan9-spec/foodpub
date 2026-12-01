import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFoodPub } from "../context/FoodPubContext";
import {
  UtensilsIcon,
  PlusCircleIcon,
  ClockIcon,
  MapPinIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  TruckIcon,
  ShieldCheckIcon,
  XIcon,
  UserIcon,
  ArrowRightIcon,
  QrCodeIcon
} from "../components/Icons";

export default function RestaurantDashboard() {
  const {
    donations,
    currentUser,
    switchRole,
    addDonation,
    acceptRequest,
    declineRequest,
    confirmCollection,
    showNotification
  } = useFoodPub();

  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'available' | 'requested' | 'accepted' | 'collected'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDonationForReceipt, setSelectedDonationForReceipt] = useState(null);

  // Form State for listing new surplus food
  const [form, setForm] = useState({
    foodName: "",
    category: "Cooked Meals",
    quantity: "25",
    quantityUnit: "portions",
    weightKg: "15",
    description: "",
    prepTime: "Today, 14:00 (Lunch service)",
    safeDeadlineHours: "4",
    storageTemp: "Hot (>60°C)",
    pickupLocation: currentUser.address || "422 Elmwood Ave, Rear Delivery Bay #2",
    specialInstructions: "Ring bell marked 'Staff Kitchen'. Chef will hand over in catering tubs.",
    allergens: ["Nut-Free", "Halal"],
    dietary: ["Halal"]
  });

  // Filter listings relevant to restaurant (or all if reviewing prototype)
  const myDonations = donations; // showcase all or filter by currentUser.id if preferred
  const filteredDonations = myDonations.filter((item) => {
    if (activeTab === "all") return true;
    return item.status.toLowerCase() === activeTab.toLowerCase();
  });

  const availableCount = myDonations.filter((d) => d.status === "Available").length;
  const requestedCount = myDonations.filter((d) => d.status === "Requested").length;
  const acceptedCount = myDonations.filter((d) => d.status === "Accepted").length;
  const collectedCount = myDonations.filter((d) => d.status === "Collected").length;

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.foodName.trim()) {
      showNotification("Please provide a food item name", "error");
      return;
    }

    addDonation({
      ...form,
      safeDeadlineFormatted: `Today (In ~${form.safeDeadlineHours} hrs)`
    });

    setIsModalOpen(false);
    // Reset form
    setForm({
      foodName: "",
      category: "Cooked Meals",
      quantity: "20",
      quantityUnit: "portions",
      weightKg: "12",
      description: "",
      prepTime: "Today, just cooked",
      safeDeadlineHours: "4",
      storageTemp: "Hot (>60°C)",
      pickupLocation: currentUser.address || "422 Elmwood Ave, Kitchen Loading Bay",
      specialInstructions: "Bring insulated container",
      allergens: ["Nut-Free"],
      dietary: []
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Role Helper Banner if user is not in Restaurant mode */}
        {currentUser.role !== "restaurant" && (
          <div className="p-4 rounded-xl bg-amber-950/50 border border-amber-800/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-amber-300">
              <AlertTriangleIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>You are currently viewing as a <strong>{currentUser.role.toUpperCase()}</strong>. Switch to Restaurant mode to experience full donor controls.</span>
            </div>
            <button
              onClick={() => switchRole("restaurant")}
              className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              Switch to Restaurant Role (Chef Marco)
            </button>
          </div>
        )}

        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/80 flex items-center justify-center font-bold">
                <UtensilsIcon className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-white">
                  Restaurant Kitchen Dashboard
                </h1>
                <p className="text-xs text-slate-400">
                  Logged in as: <strong className="text-emerald-400">{currentUser.name}</strong> • Manager: {currentUser.managerName || "Executive Chef"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
            >
              <PlusCircleIcon className="w-5 h-5" />
              <span>List Surplus Food</span>
            </button>
          </div>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Available for NGOs</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <div className="text-2xl font-black text-white mt-2">{availableCount}</div>
            <p className="text-[11px] text-slate-500 mt-1">Ready for pickup matching</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 relative">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Pending NGO Requests</span>
              {requestedCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 animate-pulse">
                  Action Needed
                </span>
              )}
            </div>
            <div className="text-2xl font-black text-amber-400 mt-2">{requestedCount}</div>
            <p className="text-[11px] text-slate-500 mt-1">Awaiting kitchen approval</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Accepted / In Transit</span>
              <TruckIcon className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-black text-blue-400 mt-2">{acceptedCount}</div>
            <p className="text-[11px] text-slate-500 mt-1">Driver dispatched with PIN</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Completed Donations</span>
              <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400 mt-2">{collectedCount}</div>
            <p className="text-[11px] text-slate-500 mt-1">100% verified & delivered</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === "all" ? "bg-slate-800 text-white font-bold" : "text-slate-400 hover:text-white"
              }`}
            >
              All Listings ({myDonations.length})
            </button>
            <button
              onClick={() => setActiveTab("available")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === "available" ? "bg-emerald-950 text-emerald-400 font-bold border border-emerald-800/40" : "text-slate-400 hover:text-white"
              }`}
            >
              Available ({availableCount})
            </button>
            <button
              onClick={() => setActiveTab("requested")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === "requested" ? "bg-amber-950 text-amber-400 font-bold border border-amber-800/40" : "text-slate-400 hover:text-white"
              }`}
            >
              Requests ({requestedCount})
            </button>
            <button
              onClick={() => setActiveTab("accepted")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === "accepted" ? "bg-blue-950 text-blue-400 font-bold border border-blue-800/40" : "text-slate-400 hover:text-white"
              }`}
            >
              In Transit ({acceptedCount})
            </button>
            <button
              onClick={() => setActiveTab("collected")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === "collected" ? "bg-purple-950 text-purple-400 font-bold border border-purple-800/40" : "text-slate-400 hover:text-white"
              }`}
            >
              Collected ({collectedCount})
            </button>
          </div>

          <div className="text-xs text-slate-400">
            Showing <strong className="text-white">{filteredDonations.length}</strong> items
          </div>
        </div>

        {/* Listings Grid */}
        <div className="space-y-4">
          {filteredDonations.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-slate-900/40 border border-slate-800">
              <UtensilsIcon className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-white">No food donations in this status</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                List new surplus food from today’s lunch or banquet service to connect with registered food rescue charities.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg text-xs"
              >
                + List Surplus Food Now
              </button>
            </div>
          ) : (
            filteredDonations.map((item) => (
              <div
                key={item.id}
                className="p-5 sm:p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Left: Food Profile */}
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {item.id}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800/80 text-emerald-400 border border-slate-700">
                      {item.category}
                    </span>

                    {/* Status Badge */}
                    {item.status === "Available" && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Available for NGO claim
                      </span>
                    )}

                    {item.status === "Requested" && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-400 border border-amber-800 flex items-center gap-1.5 animate-pulse">
                        <AlertTriangleIcon className="w-3.5 h-3.5" />
                        Incoming Request Pending!
                      </span>
                    )}

                    {item.status === "Accepted" && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-950 text-blue-400 border border-blue-800 flex items-center gap-1.5">
                        <TruckIcon className="w-3.5 h-3.5" />
                        Accepted • In Transit
                      </span>
                    )}

                    {item.status === "Collected" && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-400 border border-purple-800 flex items-center gap-1.5">
                        <CheckCircleIcon className="w-3.5 h-3.5" />
                        Successfully Collected
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">{item.foodName}</h3>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">{item.description}</p>
                  </div>

                  {/* Metadata Chips */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="text-white font-bold bg-slate-800/90 px-2.5 py-1 rounded-md">
                      📦 {item.quantity} {item.quantityUnit} (~{item.weightKg} kg)
                    </span>
                    <span className="flex items-center gap-1 text-slate-300">
                      <ClockIcon className="w-3.5 h-3.5 text-slate-400" />
                      Prep: {item.prepTime}
                    </span>
                    <span className="flex items-center gap-1 text-amber-300 font-medium">
                      ⚠️ Safe Deadline: {item.safeDeadlineFormatted}
                    </span>
                    <span className="flex items-center gap-1 text-slate-300">
                      🌡️ {item.storageTemp}
                    </span>
                  </div>

                  <div className="text-xs text-slate-400 flex items-center gap-1.5">
                    <MapPinIcon className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>Pickup: {item.pickupLocation}</span>
                  </div>

                  {/* Incoming Request Details Box if Requested */}
                  {item.status === "Requested" && item.requestDetails && (
                    <div className="mt-3 p-4 rounded-xl bg-amber-950/30 border border-amber-800/50 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                          <UserIcon className="w-4 h-4 text-amber-400" />
                          Request from: {item.requestDetails.ngoName}
                        </span>
                        <span className="text-[11px] text-amber-400/80">Submitted {item.requestDetails.requestedAt}</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-300">
                        <div>Coordinator: <strong>{item.requestDetails.coordinatorName}</strong></div>
                        <div>Phone: <strong>{item.requestDetails.phone}</strong></div>
                        <div>ETA: <strong className="text-emerald-400">{item.requestDetails.eta}</strong></div>
                      </div>
                      <div className="text-xs text-slate-400">
                        Vehicle: {item.requestDetails.vehicle} • For: {item.requestDetails.targetBeneficiaries}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-3 pt-2">
                        <button
                          onClick={() => acceptRequest(item.id)}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-md shadow-emerald-950/40"
                        >
                          <CheckCircleIcon className="w-4 h-4" />
                          <span>Accept Request & Dispatch Handover PIN</span>
                        </button>
                        <button
                          onClick={() => declineRequest(item.id)}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs rounded-lg transition-colors"
                        >
                          Decline Request
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Accepted Box */}
                  {item.status === "Accepted" && (
                    <div className="mt-3 p-3.5 rounded-xl bg-blue-950/30 border border-blue-800/50 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold text-blue-300">
                          Pickup in progress by: <strong>{item.requestDetails?.ngoName}</strong>
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          Expected arrival: <span className="text-white font-medium">{item.requestDetails?.eta}</span>. Handover Security PIN below:
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="px-3 py-1.5 rounded-lg bg-blue-900/60 border border-blue-700 text-blue-200 text-xs font-mono font-bold tracking-wider">
                          PIN: {item.verificationPin}
                        </div>
                        <button
                          onClick={() => confirmCollection(item.id, item.verificationPin)}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors"
                        >
                          Confirm Handover Complete
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Actions / Links */}
                <div className="flex lg:flex-col items-center justify-end gap-2.5 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-800">
                  <Link
                    to="/tracking"
                    className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5"
                  >
                    <TruckIcon className="w-3.5 h-3.5 text-slate-400" />
                    <span>Live Tracking</span>
                  </Link>

                  {item.status === "Collected" && (
                    <button
                      onClick={() => setSelectedDonationForReceipt(item)}
                      className="px-3 py-2 rounded-lg bg-purple-950/80 hover:bg-purple-900 text-purple-300 border border-purple-800/60 text-xs font-medium transition-colors flex items-center gap-1.5"
                    >
                      <QrCodeIcon className="w-3.5 h-3.5" />
                      <span>Impact Receipt</span>
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal: List Surplus Food Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center font-bold">
                  🌱
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">List Surplus Edible Food</h2>
                  <p className="text-xs text-slate-400">Post surplus for immediate matching with verified local charities</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Food Item Name & Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Herb-Roasted Free Range Chicken & Jasmine Rice"
                  value={form.foodName}
                  onChange={(e) => setForm({ ...form, foodName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Category *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option>Cooked Meals</option>
                    <option>Bakery & Bread</option>
                    <option>Fresh Produce</option>
                    <option>Dairy & Refrigerated</option>
                    <option>Packaged Pantry Goods</option>
                    <option>Beverages</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Quantity & Unit *</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      required
                      min="1"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      className="w-20 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                    <select
                      value={form.quantityUnit}
                      onChange={(e) => setForm({ ...form, quantityUnit: e.target.value })}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="portions">portions</option>
                      <option value="kg">kg</option>
                      <option value="boxes">boxes</option>
                      <option value="trays">catering trays</option>
                      <option value="items">items</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Est. Weight (kg)</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 15"
                    value={form.weightKg}
                    onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Food Description, Ingredients & Packaging *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Describe ingredients, cooking method, how it's packaged (e.g. five 10-person foil pans)."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Preparation Time *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Today, 14:00"
                    value={form.prepTime}
                    onChange={(e) => setForm({ ...form, prepTime: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Safe Consumption Deadline *
                  </label>
                  <select
                    value={form.safeDeadlineHours}
                    onChange={(e) => setForm({ ...form, safeDeadlineHours: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="2">Within 2 hours (High Urgency)</option>
                    <option value="4">Within 4 hours (Standard Hot Food)</option>
                    <option value="8">Within 8 hours (Same Day Evening)</option>
                    <option value="24">Within 24 hours (Chilled / Bakery)</option>
                    <option value="48">Within 48 hours (Cold room storage)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Storage Temperature *
                  </label>
                  <select
                    value={form.storageTemp}
                    onChange={(e) => setForm({ ...form, storageTemp: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option>Hot (&gt;60°C)</option>
                    <option>Chilled (0-4°C)</option>
                    <option>Ambient Room Temp</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Exact Pickup Location & Loading Gate *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 422 Elmwood Ave, Rear Kitchen Gate 2"
                  value={form.pickupLocation}
                  onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Special Pickup Instructions for NGO Driver
                </label>
                <input
                  type="text"
                  placeholder="e.g. Call chef on arrival. Bring insulated thermal carriers."
                  value={form.specialInstructions}
                  onChange={(e) => setForm({ ...form, specialInstructions: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/20"
                >
                  Publish Listing & Alert Local NGOs
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Digital Impact Receipt */}
      {selectedDonationForReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-base">Digital Donation Certificate</h3>
              </div>
              <button
                onClick={() => setSelectedDonationForReceipt(null)}
                className="text-slate-400 hover:text-white"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>CERTIFICATE ID:</span>
                <span className="text-white font-bold">{selectedDonationForReceipt.id}-CERT</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>DONOR:</span>
                <span className="text-white">{selectedDonationForReceipt.restaurantName}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>RECIPIENT NGO:</span>
                <span className="text-teal-400">{selectedDonationForReceipt.requestDetails?.ngoName || "City Hope Food Rescue"}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>FOOD ITEM:</span>
                <span className="text-white">{selectedDonationForReceipt.foodName}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>QUANTITY:</span>
                <span className="text-white">{selectedDonationForReceipt.quantity} {selectedDonationForReceipt.quantityUnit}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>COLLECTION TIME:</span>
                <span className="text-white">{selectedDonationForReceipt.collectedAt || "Today, 10:15"}</span>
              </div>
              <div className="flex justify-between text-slate-400 border-t border-slate-800 pt-2 text-emerald-400 font-bold">
                <span>CARBON DIVERTED:</span>
                <span>~{Math.round((selectedDonationForReceipt.weightKg || 20) * 2.5)} kg CO2e</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 text-center">
              Verified under FoodPub HACCP Food Redistribution Safe Protocol & Good Samaritan Standards.
            </p>

            <button
              onClick={() => setSelectedDonationForReceipt(null)}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl"
            >
              Close Certificate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
