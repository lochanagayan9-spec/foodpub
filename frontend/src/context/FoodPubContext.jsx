import React, { createContext, useContext, useState, useEffect } from "react";

const INITIAL_DONATIONS = [
  {
    id: "DON-101",
    foodName: "Herb-Roasted Free Range Chicken & Jasmine Rice",
    category: "Cooked Meals",
    quantity: 35,
    quantityUnit: "portions",
    weightKg: 24,
    description: "Freshly prepared roast chicken with seasoned herb jus and steamed jasmine rice with sweet peas. Kept in hot-holding units.",
    prepTime: "Today, 13:30",
    safeDeadlineHours: 3.5, // hours from current time
    safeDeadlineFormatted: "Today, 19:30 (In ~3.5 hrs)",
    storageTemp: "Hot (>60°C)",
    pickupLocation: "422 Elmwood Ave, Downtown - Kitchen Rear Entrance",
    specialInstructions: "Ring bell marked 'Staff Kitchen'. Chef Marco or Sous Chef Dave will hand over. Bring insulated thermo-carriers.",
    allergens: ["Gluten-Free", "Nut-Free", "Halal"],
    dietary: ["Halal", "High-Protein"],
    restaurantId: "rest-1",
    restaurantName: "Trattoria Bella Vista",
    restaurantPhone: "+1 (555) 349-8821",
    restaurantRating: 4.9,
    distance: "1.2 km away",
    status: "Available",
    urgency: "High",
    statusHistory: [
      { stage: "Available", timestamp: "Today, 14:00", actor: "Chef Marco Rossi", note: "Surplus recorded from banquet lunch service" }
    ],
    requestDetails: null,
    verificationPin: "4819",
    collectedAt: null,
  },
  {
    id: "DON-102",
    foodName: "Artisanal Sourdough, Baguettes & Brioche Rolls",
    category: "Bakery & Bread",
    quantity: 45,
    quantityUnit: "items",
    weightKg: 18,
    description: "Daily baked rustic sourdough loaves, sesame batards, and French brioche buns. Oven-baked this morning, all wholesome and unsliced.",
    prepTime: "Today, 06:00",
    safeDeadlineHours: 14,
    safeDeadlineFormatted: "Tomorrow, 10:00 (In ~14 hrs)",
    storageTemp: "Ambient Room Temp",
    pickupLocation: "188 Market Street - Side Loading Dock",
    specialInstructions: "Clean paper bakery crates provided. Ask for Alex at the service counter.",
    allergens: ["Contains Gluten", "Dairy (Brioche only)", "Nut-Free"],
    dietary: ["Vegetarian"],
    restaurantId: "rest-2",
    restaurantName: "Golden Crust Artisan Bakery",
    restaurantPhone: "+1 (555) 912-3401",
    restaurantRating: 4.8,
    distance: "2.4 km away",
    status: "Requested",
    urgency: "Medium",
    statusHistory: [
      { stage: "Available", timestamp: "Today, 12:15", actor: "Alex Vance (Manager)", note: "Batch tagged for community distribution" },
      { stage: "Requested", timestamp: "Today, 14:45", actor: "City Hope Food Rescue", note: "Reserved for evening family shelter soup kitchen" }
    ],
    requestDetails: {
      ngoId: "ngo-1",
      ngoName: "City Hope Food Rescue",
      coordinatorName: "Sarah Jenkins",
      phone: "+1 (555) 782-9910",
      vehicle: "Cargo Van (Shelved)",
      requestedPortions: 45,
      eta: "Today, 17:30",
      targetBeneficiaries: "Community Center Evening Pantry (60 individuals)",
      requestedAt: "Today, 14:45"
    },
    verificationPin: "6124",
    collectedAt: null,
  },
  {
    id: "DON-103",
    foodName: "Creamy Vegetable Curry & Warm Basmati Pilaf",
    category: "Cooked Meals",
    quantity: 50,
    quantityUnit: "portions",
    weightKg: 32,
    description: "Rich coconut vegetable korma with cauliflower, carrots, potatoes, and paneer, served with fragrant cumin basmati rice.",
    prepTime: "Today, 12:00",
    safeDeadlineHours: 2,
    safeDeadlineFormatted: "Today, 18:00 (In ~2 hrs)",
    storageTemp: "Hot (>60°C)",
    pickupLocation: "75 King Street West, Food Court Service Lane B",
    specialInstructions: "Park in Bay 4. Call kitchen phone on arrival. Packed in five 10-portion food grade catering pans.",
    allergens: ["Vegetarian", "Contains Dairy", "Nut-Free"],
    dietary: ["Vegetarian", "Halal"],
    restaurantId: "rest-3",
    restaurantName: "Spice Symphony Bistro",
    restaurantPhone: "+1 (555) 438-7650",
    restaurantRating: 4.7,
    distance: "3.1 km away",
    status: "Accepted",
    urgency: "Critical",
    statusHistory: [
      { stage: "Available", timestamp: "Today, 12:45", actor: "Rajesh Kumar (Head Chef)", note: "Event surplus prepared in excess" },
      { stage: "Requested", timestamp: "Today, 13:20", actor: "Nourish Table Network", note: "Reserved for downtown emergency shelter" },
      { stage: "Accepted", timestamp: "Today, 13:35", actor: "Rajesh Kumar", note: "Approved. Driver dispatched with heated tote bags." }
    ],
    requestDetails: {
      ngoId: "ngo-2",
      ngoName: "Nourish Table Network",
      coordinatorName: "Marcus Vance",
      phone: "+1 (555) 321-9988",
      vehicle: "Temperature-Controlled Transit Van",
      requestedPortions: 50,
      eta: "Today, 16:15",
      targetBeneficiaries: "St. Jude Downtown Shelter (90 people)",
      requestedAt: "Today, 13:20"
    },
    verificationPin: "8390",
    collectedAt: null,
  },
  {
    id: "DON-104",
    foodName: "Organic Salad Greens, Heirloom Tomatoes & Cucumbers",
    category: "Fresh Produce",
    quantity: 28,
    quantityUnit: "kg",
    weightKg: 28,
    description: "Crated crisp butter lettuce, washed baby spinach, vine-ripe heirloom tomatoes, and English cucumbers. Stored in walk-in cold room.",
    prepTime: "Today, 10:00",
    safeDeadlineHours: 28,
    safeDeadlineFormatted: "Tomorrow, 18:00 (In ~28 hrs)",
    storageTemp: "Chilled (2-4°C)",
    pickupLocation: "310 Greenview Plaza, Rear Cold Storage Gate",
    specialInstructions: "Pallet jack available. Food is in 4 sturdy wooden crates.",
    allergens: ["100% Vegan", "Raw Produce", "Gluten-Free"],
    dietary: ["Vegan", "Raw", "Organic"],
    restaurantId: "rest-1",
    restaurantName: "Trattoria Bella Vista",
    restaurantPhone: "+1 (555) 349-8821",
    restaurantRating: 4.9,
    distance: "1.2 km away",
    status: "Available",
    urgency: "Low",
    statusHistory: [
      { stage: "Available", timestamp: "Today, 11:30", actor: "Chef Marco Rossi", note: "Excess farm delivery prior to weekend changeover" }
    ],
    requestDetails: null,
    verificationPin: "3159",
    collectedAt: null,
  },
  {
    id: "DON-105",
    foodName: "Greek Yogurt Cups, Artisanal Cheeses & Oat Milks",
    category: "Dairy & Refrigerated",
    quantity: 60,
    quantityUnit: "items",
    weightKg: 20,
    description: "Unopened single-serve Greek yogurts, vacuum-packed aged cheddar cuts, and barista-grade oat milk cartons.",
    prepTime: "Yesterday",
    safeDeadlineHours: 48,
    safeDeadlineFormatted: "In 2 days, 20:00",
    storageTemp: "Chilled (0-4°C)",
    pickupLocation: "512 Harbor Blvd, Suite 10",
    specialInstructions: "Refrigerated transit required. Handed over at front concierge.",
    allergens: ["Contains Dairy", "Oats"],
    dietary: ["Vegetarian"],
    restaurantId: "rest-4",
    restaurantName: "Blue Ocean Cafe & Eatery",
    restaurantPhone: "+1 (555) 674-2219",
    restaurantRating: 4.6,
    distance: "4.5 km away",
    status: "Collected",
    urgency: "Completed",
    statusHistory: [
      { stage: "Available", timestamp: "Yesterday, 16:00", actor: "Elena Rostova", note: "Retail refrigeration restock surplus" },
      { stage: "Requested", timestamp: "Yesterday, 17:15", actor: "City Hope Food Rescue", note: "Reserved for breakfast youth shelter program" },
      { stage: "Accepted", timestamp: "Yesterday, 17:30", actor: "Elena Rostova", note: "Collection confirmed for 10am" },
      { stage: "Collected", timestamp: "Today, 10:15", actor: "Sarah Jenkins (NGO)", note: "Handover completed with security PIN 2901" }
    ],
    requestDetails: {
      ngoId: "ngo-1",
      ngoName: "City Hope Food Rescue",
      coordinatorName: "Sarah Jenkins",
      phone: "+1 (555) 782-9910",
      vehicle: "Refrigerated Transit Van",
      requestedPortions: 60,
      eta: "Today, 10:00",
      targetBeneficiaries: "Eastside Youth Center (75 children)",
      requestedAt: "Yesterday, 17:15"
    },
    verificationPin: "2901",
    collectedAt: "Today, 10:15",
  },
  {
    id: "DON-106",
    foodName: "Penne Pasta with Sun-Dried Tomato Pesto & Mozzarella",
    category: "Cooked Meals",
    quantity: 40,
    quantityUnit: "portions",
    weightKg: 25,
    description: "Freshly prepared penne pasta tossed in house basil & sun-dried tomato pesto with melted fior di latte mozzarella.",
    prepTime: "Yesterday, 20:00",
    safeDeadlineHours: 0,
    safeDeadlineFormatted: "Completed Today, 11:30",
    storageTemp: "Chilled (0-4°C)",
    pickupLocation: "422 Elmwood Ave, Downtown",
    specialInstructions: "Handed over safely.",
    allergens: ["Contains Gluten", "Dairy", "Vegetarian"],
    dietary: ["Vegetarian"],
    restaurantId: "rest-1",
    restaurantName: "Trattoria Bella Vista",
    restaurantPhone: "+1 (555) 349-8821",
    restaurantRating: 4.9,
    distance: "1.2 km away",
    status: "Collected",
    urgency: "Completed",
    statusHistory: [
      { stage: "Available", timestamp: "Yesterday, 21:00", actor: "Chef Marco Rossi", note: "Dinner surplus" },
      { stage: "Requested", timestamp: "Yesterday, 21:40", actor: "Community Table NGO", note: "Requested for lunch distribution" },
      { stage: "Accepted", timestamp: "Yesterday, 22:00", actor: "Chef Marco Rossi", note: "Ready for morning pickup" },
      { stage: "Collected", timestamp: "Today, 11:30", actor: "Dan Miller (Volunteer)", note: "Successfully verified with PIN 9412" }
    ],
    requestDetails: {
      ngoId: "ngo-3",
      ngoName: "Community Table NGO",
      coordinatorName: "Dan Miller",
      phone: "+1 (555) 244-1188",
      vehicle: "Eco Delivery Van",
      requestedPortions: 40,
      eta: "Today, 11:30",
      targetBeneficiaries: "Downtown Senior Daycare",
      requestedAt: "Yesterday, 21:40"
    },
    verificationPin: "9412",
    collectedAt: "Today, 11:30",
  }
];

const DEFAULT_USERS = {
  restaurant: {
    role: "restaurant",
    id: "rest-1",
    name: "Trattoria Bella Vista",
    managerName: "Chef Marco Rossi",
    email: "marco@trattoriabellavista.com",
    phone: "+1 (555) 349-8821",
    address: "422 Elmwood Ave, Downtown",
    licenseNumber: "FSSAI-NYC-889421",
    cuisine: "Italian & Mediterranean",
    verified: true,
    totalDonations: 48,
    mealsRescued: 2150
  },
  ngo: {
    role: "ngo",
    id: "ngo-1",
    name: "City Hope Food Rescue",
    coordinatorName: "Sarah Jenkins",
    email: "s.jenkins@cityhopefood.org",
    phone: "+1 (555) 782-9910",
    address: "804 Central Parkway, Community Center #3",
    regNumber: "501(c)(3) TAX-4982103",
    capacity: "250 meals/day",
    vehicle: "Insulated Refrigerated Van",
    verified: true,
    totalReceived: 62,
    mealsDistributed: 3840
  },
  guest: {
    role: "guest",
    id: "guest-0",
    name: "Public Visitor",
    email: "visitor@foodpub.org",
    verified: false
  }
};

const FoodPubContext = createContext(null);

export function FoodPubProvider({ children }) {
  const [donations, setDonations] = useState(() => {
    const saved = localStorage.getItem("foodpub_donations_v1");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse local donations", e);
      }
    }
    return INITIAL_DONATIONS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("foodpub_current_user_v1");
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_USERS.restaurant; // Default to restaurant for interactive demo
  });

  const [authModalState, setAuthModalState] = useState({
    isOpen: false,
    defaultTab: "restaurant", // 'restaurant' | 'ngo'
    isRegister: false
  });

  const [notification, setNotification] = useState(null);

  // Sync donations to localStorage
  useEffect(() => {
    localStorage.setItem("foodpub_donations_v1", JSON.stringify(donations));
  }, [donations]);

  // Sync currentUser to localStorage
  useEffect(() => {
    localStorage.setItem("foodpub_current_user_v1", JSON.stringify(currentUser));
  }, [currentUser]);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type, id: Date.now() });
    setTimeout(() => {
      setNotification((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  };

  // Add new food listing from restaurant
  const addDonation = (formData) => {
    const newId = `DON-${Math.floor(100 + Math.random() * 900)}`;
    const randomPin = Math.floor(1000 + Math.random() * 9000).toString();
    const quantityNum = Number(formData.quantity) || 10;
    const estWeight = formData.weightKg ? Number(formData.weightKg) : Math.round(quantityNum * 0.6);

    const newDonation = {
      id: newId,
      foodName: formData.foodName,
      category: formData.category || "Cooked Meals",
      quantity: quantityNum,
      quantityUnit: formData.quantityUnit || "portions",
      weightKg: estWeight,
      description: formData.description,
      prepTime: formData.prepTime || "Today, just prepared",
      safeDeadlineHours: Number(formData.safeDeadlineHours) || 4,
      safeDeadlineFormatted: formData.safeDeadlineFormatted || `Today (In ~${formData.safeDeadlineHours || 4} hrs)`,
      storageTemp: formData.storageTemp || "Hot (>60°C)",
      pickupLocation: formData.pickupLocation || currentUser.address || "Main Kitchen Loading Bay",
      specialInstructions: formData.specialInstructions || "Call on arrival",
      allergens: formData.allergens || ["Standard Prep"],
      dietary: formData.dietary || [],
      restaurantId: currentUser.id || "rest-1",
      restaurantName: currentUser.name || "Trattoria Bella Vista",
      restaurantPhone: currentUser.phone || "+1 (555) 349-8821",
      restaurantRating: 4.9,
      distance: "1.0 km away",
      status: "Available",
      urgency: Number(formData.safeDeadlineHours) <= 3 ? "High" : "Medium",
      statusHistory: [
        {
          stage: "Available",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          actor: currentUser.managerName || currentUser.name || "Kitchen Staff",
          note: "Food listed and verified edible under food safety guidelines."
        }
      ],
      requestDetails: null,
      verificationPin: randomPin,
      collectedAt: null,
    };

    setDonations((prev) => [newDonation, ...prev]);
    showNotification(`"${newDonation.foodName}" successfully listed for donation!`);
    return newDonation;
  };

  // NGO requests a collection
  const requestDonation = (donationId, requestData) => {
    setDonations((prev) =>
      prev.map((item) => {
        if (item.id === donationId) {
          const req = {
            ngoId: currentUser.id || "ngo-1",
            ngoName: currentUser.name || "City Hope Food Rescue",
            coordinatorName: currentUser.coordinatorName || "Sarah Jenkins",
            phone: currentUser.phone || "+1 (555) 782-9910",
            vehicle: requestData.vehicle || "Refrigerated Van",
            requestedPortions: Number(requestData.requestedPortions) || item.quantity,
            eta: requestData.eta || "Within 60 minutes",
            targetBeneficiaries: requestData.targetBeneficiaries || "Local Community Meal Distribution",
            requestedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          };

          return {
            ...item,
            status: "Requested",
            requestDetails: req,
            statusHistory: [
              ...item.statusHistory,
              {
                stage: "Requested",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                actor: req.ngoName,
                note: `Collection request submitted for ${req.requestedPortions} ${item.quantityUnit}. ETA: ${req.eta}`
              }
            ]
          };
        }
        return item;
      })
    );
    showNotification(`Collection request sent for donation ${donationId}!`);
  };

  // Restaurant accepts NGO request
  const acceptRequest = (donationId) => {
    setDonations((prev) =>
      prev.map((item) => {
        if (item.id === donationId) {
          return {
            ...item,
            status: "Accepted",
            statusHistory: [
              ...item.statusHistory,
              {
                stage: "Accepted",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                actor: currentUser.managerName || currentUser.name || "Restaurant Manager",
                note: `Request accepted. Pickup PIN ${item.verificationPin} confirmed. Ready at loading bay.`
              }
            ]
          };
        }
        return item;
      })
    );
    showNotification(`Request for donation ${donationId} accepted! NGO driver notified.`);
  };

  // Decline or cancel a request
  const declineRequest = (donationId, reason = "Capacity limit reached") => {
    setDonations((prev) =>
      prev.map((item) => {
        if (item.id === donationId) {
          return {
            ...item,
            status: "Available",
            requestDetails: null,
            statusHistory: [
              ...item.statusHistory,
              {
                stage: "Available",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                actor: currentUser.name || "Restaurant",
                note: `Previous request declined: ${reason}. Listing restored to available.`
              }
            ]
          };
        }
        return item;
      })
    );
    showNotification(`Request declined. Food item is available again.`);
  };

  // Confirm Collection (handover complete)
  const confirmCollection = (donationId, enteredPin) => {
    let success = false;
    setDonations((prev) =>
      prev.map((item) => {
        if (item.id === donationId) {
          if (enteredPin && item.verificationPin && enteredPin.trim() !== item.verificationPin.trim()) {
            showNotification(`Invalid Security PIN. The correct PIN is ${item.verificationPin}`, "error");
            return item;
          }
          success = true;
          return {
            ...item,
            status: "Collected",
            collectedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            statusHistory: [
              ...item.statusHistory,
              {
                stage: "Collected",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                actor: currentUser.name || "System Verification",
                note: `Collection confirmed via 4-digit security PIN. Food transferred to refrigerated transit.`
              }
            ]
          };
        }
        return item;
      })
    );

    if (success) {
      showNotification(`Food collection verified & completed! Impact metrics updated.`, "success");
    }
    return success;
  };

  // Reset to initial demo data
  const resetDemoData = () => {
    setDonations(INITIAL_DONATIONS);
    localStorage.removeItem("foodpub_donations_v1");
    showNotification("Demo data reset to default showcase state.");
  };

  // Switch role seamlessly
  const switchRole = (roleKey) => {
    if (DEFAULT_USERS[roleKey]) {
      setCurrentUser(DEFAULT_USERS[roleKey]);
      showNotification(`Switched role to: ${DEFAULT_USERS[roleKey].name} (${roleKey.toUpperCase()})`);
    }
  };

  // Calculated Platform Metrics for the Impact Dashboard
  const collectedDonations = donations.filter((d) => d.status === "Collected");
  const baseRedistributedKg = 4820;
  const baseMealsRescued = 10710;
  const baseCo2SavedTonnes = 12.05;
  const baseWaterSavedMlnLiters = 3.85;

  const currentDynamicKg = collectedDonations.reduce((acc, curr) => acc + (curr.weightKg || 25), 0);
  const currentDynamicMeals = collectedDonations.reduce((acc, curr) => acc + (curr.quantity || 40), 0);

  const totalFoodRedistributedKg = baseRedistributedKg + currentDynamicKg;
  const totalMealsRescued = baseMealsRescued + currentDynamicMeals;
  const totalWastePreventedTonnes = (totalFoodRedistributedKg / 1000).toFixed(2);
  const totalCo2PreventedTonnes = (totalFoodRedistributedKg * 0.0025).toFixed(2);
  const totalWaterSavedLiters = Math.round(totalFoodRedistributedKg * 800);

  return (
    <FoodPubContext.Provider
      value={{
        donations,
        currentUser,
        setCurrentUser,
        switchRole,
        defaultUsers: DEFAULT_USERS,
        addDonation,
        requestDonation,
        acceptRequest,
        declineRequest,
        confirmCollection,
        resetDemoData,
        authModalState,
        setAuthModalState,
        notification,
        showNotification,
        metrics: {
          totalFoodRedistributedKg,
          totalMealsRescued,
          totalWastePreventedTonnes,
          totalCo2PreventedTonnes,
          totalWaterSavedLiters,
          activeDonationsCount: donations.filter((d) => d.status === "Available").length,
          pendingRequestsCount: donations.filter((d) => d.status === "Requested").length,
          inTransitCount: donations.filter((d) => d.status === "Accepted").length,
          completedCount: collectedDonations.length + 640 // total historical
        }
      }}
    >
      {children}
    </FoodPubContext.Provider>
  );
}

export function useFoodPub() {
  const context = useContext(FoodPubContext);
  if (!context) {
    throw new Error("useFoodPub must be used within a FoodPubProvider");
  }
  return context;
}
