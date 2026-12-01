import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFoodPub } from "../context/FoodPubContext";
import {
  TrendingUpIcon,
  LeafIcon,
  DropletIcon,
  UtensilsIcon,
  HeartHandshakeIcon,
  AwardIcon,
  DownloadIcon,
  Share2Icon,
  CheckCircleIcon,
  BuildingIcon,
  ShieldCheckIcon,
  ArrowRightIcon
} from "../components/Icons";

export default function ImpactDashboard() {
  const { metrics, donations, showNotification } = useFoodPub();
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(10); // November

  // Monthly historical trend data (Jan to Nov 2026)
  const monthlyData = [
    { month: "Jan", kg: 210, meals: 460 },
    { month: "Feb", kg: 280, meals: 620 },
    { month: "Mar", kg: 340, meals: 755 },
    { month: "Apr", kg: 390, meals: 865 },
    { month: "May", kg: 450, meals: 1000 },
    { month: "Jun", kg: 510, meals: 1130 },
    { month: "Jul", kg: 580, meals: 1290 },
    { month: "Aug", kg: 640, meals: 1420 },
    { month: "Sep", kg: 710, meals: 1580 },
    { month: "Oct", kg: 790, meals: 1755 },
    { month: "Nov", kg: 890, meals: 1980 },
  ];

  // Category redistribution breakdown
  const categoryBreakdown = [
    { name: "Cooked Meals", percent: 42, color: "#10b981", kg: Math.round(metrics.totalFoodRedistributedKg * 0.42) },
    { name: "Bakery & Bread", percent: 28, color: "#14b8a6", kg: Math.round(metrics.totalFoodRedistributedKg * 0.28) },
    { name: "Fresh Produce", percent: 18, color: "#3b82f6", kg: Math.round(metrics.totalFoodRedistributedKg * 0.18) },
    { name: "Dairy & Refrigerated", percent: 12, color: "#8b5cf6", kg: Math.round(metrics.totalFoodRedistributedKg * 0.12) },
  ];

  // Equivalencies calculated from standard environmental life cycle models
  const totalKg = metrics.totalFoodRedistributedKg;
  const carMilesAvoided = Math.round(totalKg * 4.2);
  const treesPlantedEquiv = Math.round(totalKg / 14);
  const showerMinutesSaved = Math.round((totalKg * 800) / 10);

  const handleExportReport = () => {
    window.print();
    showNotification("Impact report prepared for export!");
  };

  const maxMonthlyKg = Math.max(...monthlyData.map(d => d.kg));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/80 flex items-center justify-center font-bold">
                <TrendingUpIcon className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-white">Environmental Impact & Sustainability Analytics</h1>
                <p className="text-xs text-slate-400">
                  Measuring food waste prevention, community nutrition, and carbon emission reductions in real time
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportReport}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center gap-2 shadow-sm"
            >
              <DownloadIcon className="w-4 h-4 text-emerald-400" />
              <span>Export ESG Impact Summary</span>
            </button>
          </div>
        </div>

        {/* Core KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Total Food Weight */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-900/40 relative overflow-hidden">
            <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
              <span>Total Food Redistributed</span>
              <LeafIcon className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-white mt-3">
              {metrics.totalFoodRedistributedKg.toLocaleString()} <span className="text-emerald-400 text-lg">kg</span>
            </div>
            <div className="text-[11px] text-emerald-400/90 mt-2 flex items-center gap-1 font-semibold">
              <span>↑ 24% increase from last month</span>
            </div>
          </div>

          {/* Card 2: Meals Rescued */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-teal-900/40 relative overflow-hidden">
            <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
              <span>Wholesome Meals Created</span>
              <UtensilsIcon className="w-4 h-4 text-teal-400" />
            </div>
            <div className="text-3xl font-black text-white mt-3">
              {metrics.totalMealsRescued.toLocaleString()}
            </div>
            <div className="text-[11px] text-teal-400/90 mt-2 font-semibold">
              Serving ~42 shelter & pantry programs
            </div>
          </div>

          {/* Card 3: Landfill Diverted */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-green-900/40 relative overflow-hidden">
            <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
              <span>Landfill Waste Diverted</span>
              <CheckCircleIcon className="w-4 h-4 text-green-400" />
            </div>
            <div className="text-3xl font-black text-white mt-3">
              {metrics.totalWastePreventedTonnes} <span className="text-green-400 text-lg">tonnes</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-2">
              Prevents toxic landfill methane decay
            </div>
          </div>

          {/* Card 4: GHG Emissions Avoided */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-blue-900/40 relative overflow-hidden">
            <div className="text-xs text-slate-400 font-medium flex items-center justify-between">
              <span>CO2e Emissions Prevented</span>
              <ShieldCheckIcon className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-3xl font-black text-white mt-3">
              {metrics.totalCo2PreventedTonnes} <span className="text-blue-400 text-lg">tCO2e</span>
            </div>
            <div className="text-[11px] text-blue-400/90 mt-2 font-semibold">
              ~2.5 kg CO2e saved per kg food diverted
            </div>
          </div>
        </div>

        {/* Visual Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart 1: Monthly Growth Trend (Interactive SVG Bar Chart) */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <TrendingUpIcon className="w-4 h-4 text-emerald-400" />
                  <span>Monthly Food Waste Redistribution Growth</span>
                </h3>
                <p className="text-xs text-slate-400">Kilograms of edible food diverted from landfills across 2026</p>
              </div>

              {/* Selected point inspector */}
              <div className="text-right">
                <span className="text-[11px] text-slate-400 block">{monthlyData[selectedMonthIndex].month} 2026 Total:</span>
                <span className="text-sm font-extrabold text-emerald-400">
                  {monthlyData[selectedMonthIndex].kg} kg ({monthlyData[selectedMonthIndex].meals} meals)
                </span>
              </div>
            </div>

            {/* SVG Visual Chart */}
            <div className="pt-4">
              <div className="h-56 w-full flex items-end gap-2 sm:gap-4 px-2 pb-6 border-b border-slate-800 relative">
                {/* Background Grid Lines */}
                <div className="absolute inset-x-0 top-0 border-b border-slate-800/40 text-[9px] text-slate-600 pl-1">
                  1,000 kg
                </div>
                <div className="absolute inset-x-0 top-1/2 border-b border-slate-800/40 text-[9px] text-slate-600 pl-1">
                  500 kg
                </div>

                {monthlyData.map((d, i) => {
                  const barHeightPercent = Math.round((d.kg / maxMonthlyKg) * 85);
                  const isSelected = i === selectedMonthIndex;

                  return (
                    <div
                      key={d.month}
                      onClick={() => setSelectedMonthIndex(i)}
                      className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group relative z-10"
                    >
                      {/* Tooltip on Hover */}
                      <div className={`absolute -top-10 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${isSelected ? 'opacity-100' : ''}`}>
                        {d.kg} kg • {d.meals} meals
                      </div>

                      {/* Bar Pillar */}
                      <div
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          isSelected
                            ? "bg-gradient-to-t from-emerald-600 to-teal-400 shadow-lg shadow-emerald-500/30"
                            : "bg-slate-800 group-hover:bg-slate-700"
                        }`}
                        style={{ height: `${barHeightPercent}%` }}
                      />

                      {/* Month Label */}
                      <span className={`text-[10px] font-semibold mt-2 ${isSelected ? "text-emerald-400 font-bold" : "text-slate-500"}`}>
                        {d.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <span>Cumulative Rescued: <strong>{monthlyData.reduce((acc, c) => acc + c.kg, 0).toLocaleString()} kg</strong></span>
              <span className="text-emerald-400 font-medium">100% verified non-landfill redistribution</span>
            </div>
          </div>

          {/* Chart 2: Category Redistribution Breakdown (Donut Visualization) */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Food Category Breakdown</h3>
              <p className="text-xs text-slate-400">Distribution proportion by dietary and food class</p>

              {/* Visual Ring / Progress Display */}
              <div className="py-6 flex justify-center">
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="#1e293b" strokeWidth="12" fill="none" />
                    {/* Segment 1: Cooked meals 42% */}
                    <circle
                      cx="50" cy="50" r="40"
                      stroke="#10b981" strokeWidth="12" fill="none"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 * (1 - 0.42)}
                      strokeLinecap="round"
                    />
                    {/* Segment 2: Bakery 28% */}
                    <circle
                      cx="50" cy="50" r="40"
                      stroke="#14b8a6" strokeWidth="12" fill="none"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 * (1 - 0.28)}
                      strokeLinecap="round"
                      className="opacity-70"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-black text-white">{categoryBreakdown[0].percent}%</span>
                    <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-wider">Cooked Meals</span>
                  </div>
                </div>
              </div>

              {/* Legend with Kilograms */}
              <div className="space-y-2.5">
                {categoryBreakdown.map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-slate-300">{cat.name}</span>
                    </div>
                    <div className="text-right">
                      <strong className="text-white">{cat.percent}%</strong>
                      <span className="text-slate-500 text-[11px] ml-1.5">({cat.kg.toLocaleString()} kg)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400">
              💡 Prepared meals are prioritized for immediate same-day consumption at senior centers & emergency shelters.
            </div>
          </div>
        </div>

        {/* Environmental Equivalents Showcase */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div>
            <h3 className="text-base font-bold text-white">Tangible Environmental & Community Equivalents</h3>
            <p className="text-xs text-slate-400">Real-world climate benefits driven by avoiding organic decomposition in waste sites</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 flex items-center justify-center shrink-0">
                <DropletIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-bold text-white">{metrics.totalWaterSavedLiters.toLocaleString()} L</div>
                <div className="text-[11px] text-slate-400">Virtual Water Preserved</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center shrink-0">
                <LeafIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-bold text-white">{treesPlantedEquiv.toLocaleString()} seedlings</div>
                <div className="text-[11px] text-slate-400">Tree Carbon Offset Equiv.</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-950 text-teal-400 flex items-center justify-center shrink-0">
                <AwardIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-bold text-white">{carMilesAvoided.toLocaleString()} km</div>
                <div className="text-[11px] text-slate-400">Gasoline Car Travel Avoided</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-purple-950 text-purple-400 flex items-center justify-center shrink-0">
                <HeartHandshakeIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-bold text-white">$42,800+</div>
                <div className="text-[11px] text-slate-400">Charity Food Budget Saved</div>
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboards: Top Donor Kitchens & Recipient NGO Networks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Contributing Restaurants */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Top Contributing Restaurant Donors</h3>
                <p className="text-xs text-slate-400">Leading the zero-food-waste culinary movement</p>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/60 font-semibold">
                Leaderboard
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-[11px]">
                    1
                  </span>
                  <div>
                    <strong className="text-white block">Trattoria Bella Vista</strong>
                    <span className="text-slate-400 text-[11px]">Italian & Mediterranean • 48 donations</span>
                  </div>
                </div>
                <div className="text-right">
                  <strong className="text-emerald-400 text-sm">2,150 meals</strong>
                  <span className="text-slate-500 block text-[10px]">Platinum Eco Partner</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-300 text-slate-950 font-black flex items-center justify-center text-[11px]">
                    2
                  </span>
                  <div>
                    <strong className="text-white block">Golden Crust Artisan Bakery</strong>
                    <span className="text-slate-400 text-[11px]">Bakery & Confectionery • 36 donations</span>
                  </div>
                </div>
                <div className="text-right">
                  <strong className="text-teal-400 text-sm">1,420 meals</strong>
                  <span className="text-slate-500 block text-[10px]">Gold Eco Partner</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-700 text-white font-black flex items-center justify-center text-[11px]">
                    3
                  </span>
                  <div>
                    <strong className="text-white block">Spice Symphony Bistro</strong>
                    <span className="text-slate-400 text-[11px]">South Asian Cuisine • 22 donations</span>
                  </div>
                </div>
                <div className="text-right">
                  <strong className="text-teal-400 text-sm">980 meals</strong>
                  <span className="text-slate-500 block text-[10px]">Silver Eco Partner</span>
                </div>
              </div>
            </div>
          </div>

          {/* Top Recipient NGOs */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">NGO Distribution Network</h3>
                <p className="text-xs text-slate-400">Charitable partners feeding local shelters & soup kitchens</p>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-teal-950 text-teal-400 border border-teal-800/60 font-semibold">
                Verified
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-950 text-teal-400 flex items-center justify-center font-bold">
                    🤝
                  </div>
                  <div>
                    <strong className="text-white block">City Hope Food Rescue</strong>
                    <span className="text-slate-400 text-[11px]">Downtown & Eastside Hub • Refrig. Fleet</span>
                  </div>
                </div>
                <div className="text-right">
                  <strong className="text-teal-400 text-sm">3,840 meals</strong>
                  <span className="text-slate-500 block text-[10px]">62 pickups completed</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-950 text-teal-400 flex items-center justify-center font-bold">
                    🤝
                  </div>
                  <div>
                    <strong className="text-white block">Nourish Table Network</strong>
                    <span className="text-slate-400 text-[11px]">Emergency Shelters & Senior Daycare</span>
                  </div>
                </div>
                <div className="text-right">
                  <strong className="text-teal-400 text-sm">2,910 meals</strong>
                  <span className="text-slate-500 block text-[10px]">45 pickups completed</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-950 text-teal-400 flex items-center justify-center font-bold">
                    🤝
                  </div>
                  <div>
                    <strong className="text-white block">Community Table Outreach</strong>
                    <span className="text-slate-400 text-[11px]">Family Food Pantries & Youth Centers</span>
                  </div>
                </div>
                <div className="text-right">
                  <strong className="text-teal-400 text-sm">2,120 meals</strong>
                  <span className="text-slate-500 block text-[10px]">34 pickups completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
