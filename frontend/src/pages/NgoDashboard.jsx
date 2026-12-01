import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFoodPub } from "../context/FoodPubContext";
import {
  HeartHandshakeIcon,
  SearchIcon,
  FilterIcon,
  MapPinIcon,
  ClockIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  TruckIcon,
  UtensilsIcon,
  ShieldCheckIcon,
  XIcon,
  EyeIcon,
  ArrowRightIcon,
  BuildingIcon
} from "../components/Icons";

export default function NgoDashboard() {
  const {
    donations,
    currentUser,
    switchRole,
    requestDonation,
    showNotification
  } = useFoodPub();

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedQuantity, setSelectedQuantity] = useState("all"); // 'all' | 'small' | 'medium' | 'bulk'
  const [selectedDistance, setSelectedDistance] = useState("all"); // 'all' | '2km' | '5km'
  const [selectedDietary, setSelectedDietary] = useState("all");
  const [availabilityTab, setAvailabilityTab] = useState("available"); // 'available' | 'all' | 'my_requests'

  // Modal states
  const [inspectItem, setInspectItem] = useState(null);
  const [requestModalItem, setRequestModalItem] = useState(null);

  // Request form state
  const [requestForm, setRequestForm] = useState({
    requestedPortions: "",
    vehicle: currentUser.vehicle || "Insulated Refrigerated Van",
    coordinatorName: currentUser.coordinatorName || "Sarah Jenkins",
    phone: currentUser.phone || "+1 (555) 782-9910",
    eta: "Within 45 minutes",
    targetBeneficiaries: "Local Community Shelter & Family Pantry"
  });

  // Filter listings
  const filteredDonations = donations.filter((item) => {
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.foodName.toLowerCase().includes(q);
      const matchRest = item.restaurantName.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      if (!matchName && !matchRest && !matchCat) return false;
    }

    // Availability tab
    if (availabilityTab === "available" && item.status !== "Available") return false;
    if (availabilityTab === "my_requests") {
      if (item.status !== "Requested" && item.status !== "Accepted") return false;
    }

    // Category
    if (selectedCategory !== "All" && item.category !== selectedCategory) return false;

    // Quantity
    if (selectedQuantity === "small" && item.quantity >= 25) return false;
    if (selectedQuantity === "medium" && (item.quantity < 25 || item.quantity > 50)) return false;
    if (selectedQuantity === "bulk" && item.quantity <= 50) return false;

    // Distance
    if (selectedDistance === "2km" && parseFloat(item.distance) > 2.0) return false;
    if (selectedDistance === "5km" && parseFloat(item.distance) > 5.0) return false;

    // Dietary
    if (selectedDietary !== "all") {
      const hasDiet = item.dietary?.includes(selectedDietary) || item.allergens?.includes(selectedDietary);
      if (!hasDiet) return false;
    }

    return true;
  });

  const availableCount = donations.filter((d) => d.status === "Available").length;
  const urgentCount = donations.filter((d) => d.status === "Available" && d.safeDeadlineHours <= 3.5).length;
  const myRequestsCount = donations.filter((d) => d.status === "Requested" || d.status === "Accepted").length;

  const handleOpenRequest = (item) => {
    setRequestModalItem(item);
    setRequestForm({
      requestedPortions: item.quantity.toString(),
      vehicle: currentUser.vehicle || "Insulated Refrigerated Van",
      coordinatorName: currentUser.coordinatorName || "Sarah Jenkins",
      phone: currentUser.phone || "+1 (555) 782-9910",
      eta: "Within 45 minutes",
      targetBeneficiaries: "Community Evening Soup Kitchen & Shelter"
    });
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!requestModalItem) return;

    requestDonation(requestModalItem.id, requestForm);
    setRequestModalItem(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Role Helper Banner */}
        {currentUser.role !== "ngo" && (
          <div className="p-4 rounded-xl bg-teal-950/50 border border-teal-800/60 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-teal-300">
              <ShieldCheckIcon className="w-4 h-4 text-teal-400 shrink-0" />
              <span>You are viewing as a <strong>{currentUser.role.toUpperCase()}</strong>. Switch to NGO mode to claim food donations and dispatch drivers.</span>
            </div>
            <button
              onClick={() => switchRole("ngo")}
              className="text-xs bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-3 py-1.5 rounded-lg transition-colors"
            >
              Switch to NGO Role (Sarah Jenkins)
            </button>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-950 text-teal-400 border border-teal-800/80 flex items-center justify-center font-bold">
                <HeartHandshakeIcon className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-white">NGO Food Rescue Dashboard</h1>
                <p className="text-xs text-slate-400">
                  Rescue Org: <strong className="text-teal-400">{currentUser.name}</strong> • Coordinator: {currentUser.coordinatorName || "Sarah Jenkins"} • Capacity: {currentUser.capacity || "250 meals/day"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/tracking"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-semibold text-xs transition-colors flex items-center gap-2"
            >
              <TruckIcon className="w-4 h-4 text-teal-400" />
              <span>Active Collections ({myRequestsCount})</span>
            </Link>
          </div>
        </div>

        {/* Quick KPI Stat Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="text-xs text-slate-400 font-medium">Surplus Available Now</div>
            <div className="text-2xl font-black text-emerald-400 mt-2">{availableCount}</div>
            <p className="text-[11px] text-slate-500 mt-1">Ready for immediate pickup</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">High Urgency Expiring</span>
              {urgentCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-950 text-rose-400 border border-rose-800 animate-pulse">
                  Urgent!
                </span>
              )}
            </div>
            <div className="text-2xl font-black text-rose-400 mt-2">{urgentCount}</div>
            <p className="text-[11px] text-slate-500 mt-1">Safe deadline &lt; 3.5 hours</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="text-xs text-slate-400 font-medium">My Active Pickups</div>
            <div className="text-2xl font-black text-teal-400 mt-2">{myRequestsCount}</div>
            <p className="text-[11px] text-slate-500 mt-1">Requested or in-transit</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="text-xs text-slate-400 font-medium">Meals Delivered This Month</div>
            <div className="text-2xl font-black text-white mt-2">3,840</div>
            <p className="text-[11px] text-slate-500 mt-1">Beneficiaries supported</p>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search food name, restaurant (e.g. Trattoria, Sourdough, Chicken)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
              />
            </div>

            {/* Quick Status Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-xl text-xs shrink-0">
              <button
                onClick={() => setAvailabilityTab("available")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  availabilityTab === "available" ? "bg-emerald-950 text-emerald-400 font-bold border border-emerald-800/40" : "text-slate-400 hover:text-white"
                }`}
              >
                Available to Claim ({availableCount})
              </button>
              <button
                onClick={() => setAvailabilityTab("my_requests")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  availabilityTab === "my_requests" ? "bg-teal-950 text-teal-400 font-bold border border-teal-800/40" : "text-slate-400 hover:text-white"
                }`}
              >
                Active Pickups ({myRequestsCount})
              </button>
              <button
                onClick={() => setAvailabilityTab("all")}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  availabilityTab === "all" ? "bg-slate-800 text-white font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                All Listings ({donations.length})
              </button>
            </div>
          </div>

          {/* Secondary Filters */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80 text-xs">
            {/* Category Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-medium">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-200 focus:outline-none focus:border-teal-500"
              >
                <option value="All">All Categories</option>
                <option value="Cooked Meals">Cooked Meals</option>
                <option value="Bakery & Bread">Bakery & Bread</option>
                <option value="Fresh Produce">Fresh Produce</option>
                <option value="Dairy & Refrigerated">Dairy & Refrigerated</option>
              </select>
            </div>

            {/* Quantity Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-medium">Quantity:</span>
              <select
                value={selectedQuantity}
                onChange={(e) => setSelectedQuantity(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-200 focus:outline-none focus:border-teal-500"
              >
                <option value="all">Any Quantity</option>
                <option value="small">Small (&lt; 25 portions)</option>
                <option value="medium">Medium (25 - 50 portions)</option>
                <option value="bulk">Bulk (50+ portions)</option>
              </select>
            </div>

            {/* Distance Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-medium">Max Distance:</span>
              <select
                value={selectedDistance}
                onChange={(e) => setSelectedDistance(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-200 focus:outline-none focus:border-teal-500"
              >
                <option value="all">All Distances</option>
                <option value="2km">&lt; 2.0 km radius</option>
                <option value="5km">&lt; 5.0 km radius</option>
              </select>
            </div>

            {/* Dietary Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-medium">Dietary:</span>
              <select
                value={selectedDietary}
                onChange={(e) => setSelectedDietary(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-200 focus:outline-none focus:border-teal-500"
              >
                <option value="all">Any Dietary</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Halal">Halal</option>
                <option value="Gluten-Free">Gluten-Free</option>
              </select>
            </div>

            {/* Reset Filters button */}
            {(selectedCategory !== "All" || selectedQuantity !== "all" || selectedDistance !== "all" || selectedDietary !== "all" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedQuantity("all");
                  setSelectedDistance("all");
                  setSelectedDietary("all");
                  setSearchQuery("");
                }}
                className="text-teal-400 hover:text-teal-300 font-medium underline ml-auto"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>

        {/* Food Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDonations.length === 0 ? (
            <div className="col-span-full p-12 text-center rounded-2xl bg-slate-900/40 border border-slate-800">
              <UtensilsIcon className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-white">No food donations match your criteria</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                Try loosening your distance, category, or dietary filters to view more restaurant surplus listings.
              </p>
            </div>
          ) : (
            filteredDonations.map((item) => {
              const isUrgent = item.status === "Available" && item.safeDeadlineHours <= 3.5;
              const isAvailable = item.status === "Available";

              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-2xl bg-slate-900/80 border transition-all flex flex-col justify-between group hover:shadow-xl ${
                    isUrgent
                      ? "border-rose-800/70 shadow-rose-950/20"
                      : "border-slate-800 hover:border-teal-700/60"
                  }`}
                >
                  <div className="space-y-3">
                    {/* Header: Urgency and Category */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-teal-300 border border-slate-700">
                        {item.category}
                      </span>

                      {isUrgent ? (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-950 text-rose-300 border border-rose-800 flex items-center gap-1 animate-pulse">
                          <AlertTriangleIcon className="w-3 h-3 text-rose-400" />
                          Safe: &lt; {item.safeDeadlineHours}h remaining
                        </span>
                      ) : isAvailable ? (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                          {item.safeDeadlineFormatted}
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                          Status: {item.status}
                        </span>
                      )}
                    </div>

                    {/* Food Name & Details */}
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                        {item.foodName}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{item.description}</p>
                    </div>

                    {/* Restaurant Info */}
                    <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="font-semibold text-white flex items-center gap-1.5">
                          <BuildingIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span>{item.restaurantName}</span>
                        </div>
                        <span className="text-amber-400 font-bold">★ {item.restaurantRating}</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="flex items-center gap-1">
                          <MapPinIcon className="w-3 h-3 text-slate-500" />
                          {item.distance}
                        </span>
                        <span className="text-slate-300">🌡️ {item.storageTemp}</span>
                      </div>
                    </div>

                    {/* Quantity & Prep specs */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-center">
                        <span className="text-slate-400 text-[10px] block">Surplus Available</span>
                        <strong className="text-white text-sm">
                          {item.quantity} {item.quantityUnit}
                        </strong>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-center">
                        <span className="text-slate-400 text-[10px] block">Safe Until</span>
                        <strong className="text-amber-300 text-xs">
                          {item.safeDeadlineHours > 0 ? `~${item.safeDeadlineHours} hrs left` : "Ready"}
                        </strong>
                      </div>
                    </div>

                    {/* Dietary Badges */}
                    <div className="flex flex-wrap gap-1">
                      {item.dietary?.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/40">
                          {tag}
                        </span>
                      ))}
                      {item.allergens?.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-slate-800/80 text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 pt-4 border-t border-slate-800 flex items-center gap-2">
                    <button
                      onClick={() => setInspectItem(item)}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <EyeIcon className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </button>

                    {isAvailable ? (
                      <button
                        onClick={() => handleOpenRequest(item)}
                        className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-teal-950/50 transition-all flex items-center justify-center gap-1.5"
                      >
                        <HeartHandshakeIcon className="w-3.5 h-3.5" />
                        <span>Request Food Collection</span>
                      </button>
                    ) : item.status === "Requested" ? (
                      <div className="flex-1 py-2 px-3 rounded-xl bg-amber-950/60 border border-amber-800/60 text-amber-300 text-xs font-semibold text-center">
                        Awaiting Kitchen Approval
                      </div>
                    ) : item.status === "Accepted" ? (
                      <Link
                        to="/tracking"
                        className="flex-1 py-2 px-3 rounded-xl bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-semibold text-center hover:bg-blue-800 transition-colors"
                      >
                        In Transit • View PIN
                      </Link>
                    ) : (
                      <div className="flex-1 py-2 px-3 rounded-xl bg-slate-800/60 text-slate-400 text-xs text-center font-medium">
                        Completed
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Modal: Request Food Collection */}
      {requestModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <HeartHandshakeIcon className="w-5 h-5 text-teal-400" />
                <h3 className="font-bold text-white text-base">Request Food Collection</h3>
              </div>
              <button
                onClick={() => setRequestModalItem(null)}
                className="text-slate-400 hover:text-white"
              >
                <XIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs">
              <div className="text-slate-400">Target Food Item:</div>
              <div className="font-bold text-white text-sm">{requestModalItem.foodName}</div>
              <div className="text-teal-400 font-medium">
                Donor: {requestModalItem.restaurantName} • {requestModalItem.distance}
              </div>
              <div className="text-slate-400">
                Safe collection deadline: <strong className="text-amber-300">{requestModalItem.safeDeadlineFormatted}</strong>
              </div>
            </div>

            <form onSubmit={handleRequestSubmit} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Portions Needed *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    max={requestModalItem.quantity}
                    value={requestForm.requestedPortions}
                    onChange={(e) => setRequestForm({ ...requestForm, requestedPortions: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                  />
                  <span className="text-[10px] text-slate-500">Max: {requestModalItem.quantity} {requestModalItem.quantityUnit}</span>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Estimated Arrival ETA *
                  </label>
                  <select
                    value={requestForm.eta}
                    onChange={(e) => setRequestForm({ ...requestForm, eta: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                  >
                    <option>Within 30 minutes</option>
                    <option>Within 45 minutes</option>
                    <option>Within 60 minutes</option>
                    <option>Within 90 minutes</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Pickup Vehicle & Transport Mode *
                </label>
                <select
                  value={requestForm.vehicle}
                  onChange={(e) => setRequestForm({ ...requestForm, vehicle: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                >
                  <option>Insulated Refrigerated Van</option>
                  <option>Cargo Van (Shelved)</option>
                  <option>Volunteer Private Car with Thermal Bags</option>
                  <option>Electric Cargo Bike</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Target Beneficiary Program / Shelter *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hope Harbor Soup Kitchen (50 individuals)"
                  value={requestForm.targetBeneficiaries}
                  onChange={(e) => setRequestForm({ ...requestForm, targetBeneficiaries: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Pickup Driver / Volunteer Name
                  </label>
                  <input
                    type="text"
                    required
                    value={requestForm.coordinatorName}
                    onChange={(e) => setRequestForm({ ...requestForm, coordinatorName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Contact Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={requestForm.phone}
                    onChange={(e) => setRequestForm({ ...requestForm, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setRequestModalItem(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-teal-500/20"
                >
                  Confirm & Send Collection Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Detailed Food Profile Inspection */}
      {inspectItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">🍲</span>
                <div>
                  <h3 className="font-bold text-white text-lg">{inspectItem.foodName}</h3>
                  <p className="text-xs text-slate-400">ID: {inspectItem.id} • Category: {inspectItem.category}</p>
                </div>
              </div>
              <button
                onClick={() => setInspectItem(null)}
                className="text-slate-400 hover:text-white"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <h4 className="font-semibold text-slate-300 mb-1">Description & Ingredients</h4>
                <p className="text-slate-400 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {inspectItem.description}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">QUANTITY</span>
                  <span className="font-bold text-white text-sm">{inspectItem.quantity} {inspectItem.quantityUnit}</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">EST. WEIGHT</span>
                  <span className="font-bold text-white text-sm">~{inspectItem.weightKg} kg</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">PREPARED</span>
                  <span className="font-bold text-slate-300">{inspectItem.prepTime}</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">DEADLINE</span>
                  <span className="font-bold text-amber-300">{inspectItem.safeDeadlineFormatted}</span>
                </div>
              </div>

              {/* Location & Instructions */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="font-semibold text-white flex items-center gap-1.5">
                  <MapPinIcon className="w-4 h-4 text-teal-400" />
                  <span>Pickup Location Details</span>
                </div>
                <p className="text-slate-300">{inspectItem.pickupLocation}</p>
                <div className="text-slate-400 pt-1 border-t border-slate-800">
                  <strong>Special Instructions:</strong> {inspectItem.specialInstructions}
                </div>
                <div className="text-slate-400">
                  <strong>Restaurant Contact:</strong> {inspectItem.restaurantPhone} (Ask for {inspectItem.restaurantName} kitchen manager)
                </div>
              </div>

              {/* Food Safety & Allergen declarations */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="font-semibold text-white flex items-center gap-1.5">
                  <ShieldCheckIcon className="w-4 h-4 text-emerald-400" />
                  <span>Food Safety & Allergen Compliance</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {inspectItem.allergens?.map((a) => (
                    <span key={a} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {a}
                    </span>
                  ))}
                  {inspectItem.dietary?.map((d) => (
                    <span key={d} className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/40">
                      {d}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500">
                  Verified safe under FoodPub HACCP Guidelines. Must be transported in temperature-calibrated insulated containers.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
              <button
                onClick={() => setInspectItem(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Close
              </button>
              {inspectItem.status === "Available" && (
                <button
                  onClick={() => {
                    const item = inspectItem;
                    setInspectItem(null);
                    handleOpenRequest(item);
                  }}
                  className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl"
                >
                  Proceed to Request Collection
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
