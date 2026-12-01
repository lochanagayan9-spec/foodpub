import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useFoodPub } from "../context/FoodPubContext";
import {
  LeafIcon,
  UtensilsIcon,
  HeartHandshakeIcon,
  TruckIcon,
  ClockIcon,
  CheckCircleIcon,
  TrendingUpIcon,
  ShieldCheckIcon,
  MapPinIcon,
  ArrowRightIcon,
  AwardIcon,
  DropletIcon,
  SparklesIcon
} from "../components/Icons";

export default function LandingPage() {
  const { setAuthModalState, metrics } = useFoodPub();
  const [calculatorMeals, setCalculatorMeals] = useState(60); // daily covers / meals wasted estimated

  const handleOpenAuth = (role, isRegister = false) => {
    setAuthModalState({
      isOpen: true,
      defaultTab: role,
      isRegister
    });
  };

  // Calculator logic
  const monthlyRescuedKg = Math.round(calculatorMeals * 0.45 * 30);
  const monthlyMealsProvided = calculatorMeals * 30;
  const monthlyCo2AvoidedKg = Math.round(monthlyRescuedKg * 2.5);
  const monthlyWaterSavedLiters = monthlyRescuedKg * 800;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-800/80">
        {/* Glow backdrop gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[250px] bg-teal-500/10 blur-[110px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-700/50 text-emerald-300 text-xs font-semibold mb-6 shadow-lg shadow-emerald-950/60 animate-fade-in">
              <SparklesIcon className="w-4 h-4 text-emerald-400" />
              <span>Digital Redistribution Platform for Zero Food Waste</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Turn Surplus Restaurant Food into <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-green-400 bg-clip-text text-transparent">Community Sustenance</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              FoodPub is an intelligent digital bridge connecting commercial kitchens and restaurants with verified NGOs and food banks. We redistribute safe, edible surplus food in real time—slashing landfill waste and feeding communities.
            </p>

            {/* Call to Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/restaurant"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-base shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
              >
                <UtensilsIcon className="w-5 h-5" />
                <span>List Surplus Food (Restaurants)</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>

              <Link
                to="/ngo"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-base transition-all flex items-center justify-center gap-2"
              >
                <HeartHandshakeIcon className="w-5 h-5 text-teal-400" />
                <span>Claim Food Listings (NGOs)</span>
              </Link>
            </div>

            {/* Quick Auth Portal Shortcuts */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
              <span>Quick Login / Register:</span>
              <button
                onClick={() => handleOpenAuth("restaurant", false)}
                className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
              >
                Restaurant Sign In
              </button>
              <span>•</span>
              <button
                onClick={() => handleOpenAuth("ngo", false)}
                className="text-teal-400 hover:text-teal-300 underline underline-offset-4"
              >
                NGO Sign In
              </button>
              <span>•</span>
              <button
                onClick={() => handleOpenAuth("restaurant", true)}
                className="text-slate-300 hover:text-white"
              >
                Register Organization
              </button>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md text-center">
              <div className="text-3xl font-extrabold text-white mb-1">
                {metrics.totalFoodRedistributedKg.toLocaleString()} <span className="text-emerald-400 text-lg">kg</span>
              </div>
              <p className="text-xs font-medium text-slate-400">Surplus Food Rescued</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md text-center">
              <div className="text-3xl font-extrabold text-white mb-1">
                {metrics.totalMealsRescued.toLocaleString()}
              </div>
              <p className="text-xs font-medium text-slate-400">Wholesome Meals Served</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md text-center">
              <div className="text-3xl font-extrabold text-white mb-1">
                {metrics.totalWastePreventedTonnes} <span className="text-teal-400 text-lg">tonnes</span>
              </div>
              <p className="text-xs font-medium text-slate-400">Food Waste Diverted</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md text-center">
              <div className="text-3xl font-extrabold text-white mb-1">
                {metrics.totalCo2PreventedTonnes} <span className="text-green-400 text-lg">tCO2e</span>
              </div>
              <p className="text-xs font-medium text-slate-400">GHG Emissions Prevented</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How FoodPub Connects Restaurants & NGOs (Interactive Workflow) */}
      <section className="py-20 bg-slate-950 relative border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Seamless Digital Redistribution
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              How FoodPub Connects the Supply & Rescue Chain
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base">
              A rapid 4-stage digital workflow built for food safety compliance, time-temperature sensitivity, and zero-hassle pickup coordination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="relative p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between hover:border-emerald-500/50 transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/60 flex items-center justify-center font-bold text-lg mb-4 group-hover:scale-110 transition-transform">
                  1
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Listing & Safety Tagging</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Kitchen staff log surplus meals in under 60 seconds with food category, quantity, cooking timestamp, safe consumption deadline, and pickup gate details.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2 text-xs text-emerald-400 font-medium">
                <ClockIcon className="w-4 h-4" />
                <span>Automated countdown timer</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between hover:border-teal-500/50 transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-950 text-teal-400 border border-teal-800/60 flex items-center justify-center font-bold text-lg mb-4 group-hover:scale-110 transition-transform">
                  2
                </div>
                <h3 className="text-lg font-bold text-white mb-2">NGO Instant Matching</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Local shelters and food rescue NGOs browse listings filtered by urgency, radius, portion volume, and cold-chain capacity to reserve needed food.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2 text-xs text-teal-400 font-medium">
                <MapPinIcon className="w-4 h-4" />
                <span>Real-time proximity alerts</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between hover:border-blue-500/50 transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-950 text-blue-400 border border-blue-800/60 flex items-center justify-center font-bold text-lg mb-4 group-hover:scale-110 transition-transform">
                  3
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Secure Verification PIN</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Restaurant approves the request. A 4-digit tamper-proof security PIN is generated for the volunteer or refrigerated transport driver upon arrival.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2 text-xs text-blue-400 font-medium">
                <ShieldCheckIcon className="w-4 h-4" />
                <span>Strict food safety chain</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between hover:border-purple-500/50 transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-950 text-purple-400 border border-purple-800/60 flex items-center justify-center font-bold text-lg mb-4 group-hover:scale-110 transition-transform">
                  4
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Distribution & Impact</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Food is served at community dining halls. Digital certificates are logged, updating the restaurant's ESG metrics and landfill diversion credits.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2 text-xs text-purple-400 font-medium">
                <TrendingUpIcon className="w-4 h-4" />
                <span>Auditable impact receipts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Dual Portals: Dedicated Solutions for Restaurants vs NGOs */}
      <section className="py-20 bg-slate-900/40 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Tailored Dual Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Empowering Both Sides of the Table
            </h2>
            <p className="mt-3 text-slate-400 text-sm">
              Whether you run a fine-dining kitchen, hotel banquet, or a grassroots hunger relief charity, FoodPub is tailored for your operational reality.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Restaurant Portal Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-emerald-900/40 relative overflow-hidden flex flex-col justify-between shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/60 text-emerald-400 text-xs font-bold mb-4">
                  <UtensilsIcon className="w-4 h-4" />
                  <span>FOR RESTAURANTS & COMMERCIAL KITCHENS</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">Stop Throwing Away Profits & Fresh Food</h3>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                  Hospitality and food service businesses face unpredictability daily. FoodPub transforms surplus prep, banquet overage, and expiring stock into measurable community goodwill.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Tax Deduction Receipts:</strong> Automated donation receipts for corporate tax write-offs and charitable credits.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Good Samaritan Legal Shield:</strong> Built-in food donation liability protection guidance and safe handling timestamps.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Real-time Pickup Handoff:</strong> Verified NGO drivers with PIN codes handle collection right at your service entrance.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Green Kitchen ESG Badges:</strong> Display certified FoodPub Zero-Waste partner badges on your door & digital menus.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-4">
                <Link
                  to="/restaurant"
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-950/60 transition-all flex items-center gap-2"
                >
                  <span>Open Restaurant Dashboard</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => handleOpenAuth("restaurant", true)}
                  className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold transition-all"
                >
                  Register Your Kitchen
                </button>
              </div>
            </div>

            {/* NGO Portal Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-teal-900/40 relative overflow-hidden flex flex-col justify-between shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-950 border border-teal-800/60 text-teal-400 text-xs font-bold mb-4">
                  <HeartHandshakeIcon className="w-4 h-4" />
                  <span>FOR NGOS, FOOD BANKS & SHELTERS</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">Consistent, Nutritious Food for Those in Need</h3>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                  Food banks struggle with erratic donation cycles. FoodPub provides high-protein, chef-prepared meals and fresh produce delivered on strict, predictable schedules.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>Urgent Surplus Feed:</strong> Live radar showing expiring chef meals within your van radius with instant reservation.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>Nutrient & Allergen Transparency:</strong> Full ingredient declarations, temperature storage tags, and dietary labels.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>Capacity Matching:</strong> Request exact portion counts matching your dining room capacity to prevent secondary waste.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>Logistics Coordination:</strong> Direct contact with kitchen managers, driver ETA updates, and digital proof of receipt.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-4">
                <Link
                  to="/ngo"
                  className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-lg shadow-teal-950/60 transition-all flex items-center gap-2"
                >
                  <span>Open NGO Rescue Dashboard</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => handleOpenAuth("ngo", true)}
                  className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold transition-all"
                >
                  Register Food Rescue Org
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Environmental Impact Calculator */}
      <section className="py-20 bg-slate-950 border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Interactive Estimator</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Calculate Your Kitchen’s Potential Impact
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Drag the slider to see how many meals, carbon credits, and water your business can rescue each month through FoodPub.
              </p>
            </div>

            {/* Slider */}
            <div className="max-w-lg mx-auto mb-10">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-medium text-slate-300">
                  Estimated daily surplus meals / covers:
                </label>
                <span className="px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-400 font-extrabold text-lg">
                  {calculatorMeals} meals / day
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="250"
                step="5"
                value={calculatorMeals}
                onChange={(e) => setCalculatorMeals(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>Small Cafe (10)</span>
                <span>Bistro (60)</span>
                <span>Hotel Banquet (250)</span>
              </div>
            </div>

            {/* Output Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="text-2xl font-black text-white">{monthlyMealsProvided.toLocaleString()}</div>
                <div className="text-[11px] text-slate-400 mt-1">Meals Provided / Month</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="text-2xl font-black text-emerald-400">{monthlyRescuedKg.toLocaleString()} kg</div>
                <div className="text-[11px] text-slate-400 mt-1">Food Waste Diverted</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="text-2xl font-black text-teal-400">{monthlyCo2AvoidedKg.toLocaleString()} kg</div>
                <div className="text-[11px] text-slate-400 mt-1">CO2 Emissions Prevented</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="text-2xl font-black text-blue-400">{(monthlyWaterSavedLiters / 1000).toFixed(0)}k L</div>
                <div className="text-[11px] text-slate-400 mt-1">Water Footprint Saved</div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link
                to="/impact"
                className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
              >
                <span>View Full Platform Environmental Impact & Analytics</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Food Safety, Legal Compliance & SDG Commitment */}
      <section className="py-20 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center mb-4">
                <ShieldCheckIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">Food Safety & HACCP Protocol</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                All food listings mandate preparation timestamps, maximum 4-hour hot-holding windows, and cold-chain compliance before being handed over to certified food handlers.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-teal-950 text-teal-400 flex items-center justify-center mb-4">
                <AwardIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">UN Sustainable Goals Aligned</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Directly advancing SDG 2 (Zero Hunger), SDG 12 (Responsible Consumption & Production), and SDG 13 (Climate Action through methane reduction at municipal dumps).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-blue-950 text-blue-400 flex items-center justify-center mb-4">
                <TruckIcon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">Verified Transit Logistics</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Partnered NGOs utilize insulated transport, temperature-calibrated cooling totes, and live ETA tracking for safe and predictable meal delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800 bg-slate-950 py-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-xl">🌱</span>
            <div>
              <span className="text-sm font-bold text-white">FoodPub</span>
              <p className="text-slate-500">Eliminating restaurant food waste through digital redistribution.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-slate-400">
            <Link to="/" className="hover:text-emerald-400">Home</Link>
            <Link to="/restaurant" className="hover:text-emerald-400">Restaurant Portal</Link>
            <Link to="/ngo" className="hover:text-emerald-400">NGO Portal</Link>
            <Link to="/tracking" className="hover:text-emerald-400">Donation Tracking</Link>
            <Link to="/impact" className="hover:text-emerald-400">Impact Metrics</Link>
          </div>

          <p className="text-slate-600">
            © 2026 FoodPub Global Initiative. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
