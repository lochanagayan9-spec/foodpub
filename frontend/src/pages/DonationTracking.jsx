import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFoodPub } from "../context/FoodPubContext";
import {
  TruckIcon,
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  ShieldCheckIcon,
  AlertTriangleIcon,
  QrCodeIcon,
  ArrowRightIcon,
  UtensilsIcon,
  HeartHandshakeIcon,
  UserIcon,
  RefreshCwIcon,
  BuildingIcon
} from "../components/Icons";

export default function DonationTracking() {
  const {
    donations,
    currentUser,
    acceptRequest,
    confirmCollection,
    declineRequest,
    showNotification
  } = useFoodPub();

  const [filterStage, setFilterStage] = useState("all"); // 'all' | 'in_progress' | 'collected'
  const [pinInputs, setPinInputs] = useState({});
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const STAGES = [
    { key: "Available", label: "1. Available", desc: "Listed by Kitchen" },
    { key: "Requested", label: "2. Requested", desc: "NGO Reserved" },
    { key: "Accepted", label: "3. Accepted", desc: "Driver Dispatched" },
    { key: "Collected", label: "4. Collected", desc: "Delivered & Verified" }
  ];

  const getStageIndex = (status) => {
    switch (status) {
      case "Available": return 0;
      case "Requested": return 1;
      case "Accepted": return 2;
      case "Collected": return 3;
      default: return 0;
    }
  };

  const filteredList = donations.filter((item) => {
    if (filterStage === "in_progress") {
      return item.status === "Requested" || item.status === "Accepted";
    }
    if (filterStage === "collected") {
      return item.status === "Collected";
    }
    return true;
  });

  const inProgressCount = donations.filter((d) => d.status === "Requested" || d.status === "Accepted").length;
  const collectedCount = donations.filter((d) => d.status === "Collected").length;

  const handlePinChange = (id, val) => {
    setPinInputs({ ...pinInputs, [id]: val });
  };

  const handleVerifyPin = (item) => {
    const input = pinInputs[item.id] || "";
    if (!input.trim()) {
      showNotification("Please enter the 4-digit security PIN provided by the donor", "error");
      return;
    }
    const ok = confirmCollection(item.id, input);
    if (ok) {
      setPinInputs({ ...pinInputs, [item.id]: "" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-950 text-blue-400 border border-blue-800/80 flex items-center justify-center font-bold">
                <TruckIcon className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-white">Live Donation Tracking & Verification</h1>
                <p className="text-xs text-slate-400">
                  Transparent 4-stage monitoring from commercial kitchen surplus listing to safe community delivery
                </p>
              </div>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs">
            <button
              onClick={() => setFilterStage("all")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filterStage === "all" ? "bg-slate-800 text-white font-bold" : "text-slate-400 hover:text-white"
              }`}
            >
              All Tracked ({donations.length})
            </button>
            <button
              onClick={() => setFilterStage("in_progress")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filterStage === "in_progress" ? "bg-blue-950 text-blue-400 font-bold border border-blue-800/40" : "text-slate-400 hover:text-white"
              }`}
            >
              Active Pipeline ({inProgressCount})
            </button>
            <button
              onClick={() => setFilterStage("collected")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filterStage === "collected" ? "bg-purple-950 text-purple-400 font-bold border border-purple-800/40" : "text-slate-400 hover:text-white"
              }`}
            >
              Delivered Archive ({collectedCount})
            </button>
          </div>
        </div>

        {/* Global Pipeline Legend */}
        <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hidden md:block">
          <div className="grid grid-cols-4 gap-4 text-center">
            {STAGES.map((s, idx) => (
              <div key={s.key} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-slate-800 text-slate-300 font-bold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white">{s.label.split(". ")[1]}</div>
                  <div className="text-[10px] text-slate-400">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Donation Cards Pipeline */}
        <div className="space-y-6">
          {filteredList.map((item) => {
            const currentStageIndex = getStageIndex(item.status);

            return (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-6 shadow-xl"
              >
                {/* Top Info Bar */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {item.id}
                      </span>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-800 text-teal-400">
                        {item.category}
                      </span>
                      <span className="text-xs text-slate-400">
                        📦 {item.quantity} {item.quantityUnit} (~{item.weightKg} kg)
                      </span>
                      <span className="text-xs text-amber-300 flex items-center gap-1">
                        <ClockIcon className="w-3 h-3 text-amber-400" />
                        Deadline: {item.safeDeadlineFormatted}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{item.foodName}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1 text-slate-300">
                        <BuildingIcon className="w-3.5 h-3.5 text-slate-400" />
                        Donor: <strong>{item.restaurantName}</strong> ({item.distance})
                      </span>
                      {item.requestDetails && (
                        <span className="flex items-center gap-1 text-teal-300">
                          <HeartHandshakeIcon className="w-3.5 h-3.5 text-teal-400" />
                          NGO: <strong>{item.requestDetails.ngoName}</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Status Tag on Right */}
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      item.status === "Available" ? "bg-emerald-950 text-emerald-400 border-emerald-800" :
                      item.status === "Requested" ? "bg-amber-950 text-amber-400 border-amber-800 animate-pulse" :
                      item.status === "Accepted" ? "bg-blue-950 text-blue-400 border-blue-800" :
                      "bg-purple-950 text-purple-400 border-purple-800"
                    }`}>
                      Current Stage: {item.status.toUpperCase()}
                    </div>

                    {item.status === "Collected" && (
                      <button
                        onClick={() => setSelectedReceipt(item)}
                        className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
                      >
                        <QrCodeIcon className="w-3.5 h-3.5 text-purple-400" />
                        <span>View Proof</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Visual Stage Progress Stepper */}
                <div className="relative pt-2 pb-2">
                  <div className="grid grid-cols-4 gap-2 relative z-10">
                    {STAGES.map((s, idx) => {
                      const isCompleted = idx < currentStageIndex;
                      const isCurrent = idx === currentStageIndex;
                      const isPending = idx > currentStageIndex;

                      return (
                        <div key={s.key} className="flex flex-col items-center text-center">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all mb-2 ${
                              isCompleted
                                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30"
                                : isCurrent
                                ? "bg-blue-500 text-white ring-4 ring-blue-500/20 shadow-lg shadow-blue-500/40"
                                : "bg-slate-800 text-slate-500 border border-slate-700"
                            }`}
                          >
                            {isCompleted ? <CheckCircleIcon className="w-5 h-5 text-slate-950" /> : idx + 1}
                          </div>
                          <span
                            className={`text-xs font-bold ${
                              isCurrent ? "text-blue-400" : isCompleted ? "text-emerald-400" : "text-slate-500"
                            }`}
                          >
                            {s.key}
                          </span>
                          <span className="text-[10px] text-slate-400 hidden sm:block mt-0.5">{s.desc}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Horizontal Connector Line behind icons */}
                  <div className="absolute top-[26px] left-[12%] right-[12%] h-1 bg-slate-800 -z-0">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-500"
                      style={{
                        width: `${(currentStageIndex / (STAGES.length - 1)) * 100}%`
                      }}
                    />
                  </div>
                </div>

                {/* Stage Interactive Controls & Simulator Actions */}
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left: Next Action Prompt */}
                  <div className="text-xs space-y-1">
                    {item.status === "Available" && (
                      <p className="text-slate-300">
                        Food is active on the network. Awaiting local NGO claim matching.
                      </p>
                    )}

                    {item.status === "Requested" && (
                      <div>
                        <p className="text-amber-300 font-semibold">
                          NGO <strong className="text-white">{item.requestDetails?.ngoName}</strong> requested this food ({item.requestDetails?.requestedPortions} portions).
                        </p>
                        <p className="text-slate-400 text-[11px]">
                          ETA: {item.requestDetails?.eta} • Vehicle: {item.requestDetails?.vehicle} • Contact: {item.requestDetails?.phone}
                        </p>
                      </div>
                    )}

                    {item.status === "Accepted" && (
                      <div>
                        <p className="text-blue-300 font-semibold">
                          Driver dispatched in {item.requestDetails?.vehicle}. ETA: {item.requestDetails?.eta}
                        </p>
                        <p className="text-slate-400 text-[11px]">
                          Pickup Gate: {item.pickupLocation}. Confirm collection using the 4-digit security PIN.
                        </p>
                      </div>
                    )}

                    {item.status === "Collected" && (
                      <p className="text-emerald-400 font-medium">
                        ✓ Food safely handed over & delivered on {item.collectedAt || "Today"}. Rescued {item.quantity} meals for community sustenance.
                      </p>
                    )}
                  </div>

                  {/* Right: Stage Control Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    {item.status === "Available" && (
                      <Link
                        to="/ngo"
                        className="px-3.5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
                      >
                        <HeartHandshakeIcon className="w-3.5 h-3.5" />
                        <span>Claim via NGO Dashboard</span>
                      </Link>
                    )}

                    {item.status === "Requested" && (
                      <>
                        <button
                          onClick={() => acceptRequest(item.id)}
                          className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5"
                        >
                          <CheckCircleIcon className="w-3.5 h-3.5" />
                          <span>Approve Request (Stage 3)</span>
                        </button>
                        <button
                          onClick={() => declineRequest(item.id)}
                          className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg"
                        >
                          Decline
                        </button>
                      </>
                    )}

                    {item.status === "Accepted" && (
                      <div className="flex items-center gap-2">
                        <div className="text-xs text-slate-400">
                          Security PIN: <span className="text-emerald-400 font-mono font-bold text-sm bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{item.verificationPin}</span>
                        </div>
                        <input
                          type="text"
                          maxLength={4}
                          placeholder="Enter PIN"
                          value={pinInputs[item.id] || ""}
                          onChange={(e) => handlePinChange(item.id, e.target.value)}
                          className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono text-center focus:outline-none focus:border-blue-500"
                        />
                        <button
                          onClick={() => handleVerifyPin(item)}
                          className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition-colors"
                        >
                          Verify & Complete (Stage 4)
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Audit Trail / History Accordion */}
                <div className="border-t border-slate-800/80 pt-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Transparent Coordination & History Log
                  </div>
                  <div className="space-y-1.5">
                    {item.statusHistory.map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-400">
                        <span className="font-mono text-[11px] text-slate-500 shrink-0 w-24">
                          {h.timestamp}
                        </span>
                        <span className="font-bold text-slate-300">[{h.stage}]</span>
                        <span className="text-slate-300">{h.actor}:</span>
                        <span className="text-slate-400">{h.note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Proof Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-base">Verified Collection Handover</h3>
              </div>
              <button onClick={() => setSelectedReceipt(null)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>STAGE REACHED:</span>
                <span className="text-emerald-400 font-bold">4/4 COLLECTED</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>DONOR RESTAURANT:</span>
                <span className="text-white">{selectedReceipt.restaurantName}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>RESCUE ORGANIZATION:</span>
                <span className="text-teal-400">{selectedReceipt.requestDetails?.ngoName || "City Hope Food Rescue"}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>MEALS RESCUED:</span>
                <span className="text-white font-bold">{selectedReceipt.quantity} {selectedReceipt.quantityUnit}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>ESTIMATED WEIGHT:</span>
                <span className="text-white">~{selectedReceipt.weightKg} kg</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>HANDOVER PIN:</span>
                <span className="text-white font-bold">{selectedReceipt.verificationPin} (VERIFIED)</span>
              </div>
              <div className="flex justify-between text-slate-400 border-t border-slate-800 pt-2 text-emerald-400 font-bold">
                <span>STATUS:</span>
                <span>Distributed to Community Shelters</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedReceipt(null)}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
