import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Plus,
  Minus,
  X,
  MapPin,
  Clock,
  MessageCircle,
  Search,
  Calendar,
  Flame,
  Utensils,
  Bike,
  ShoppingCart,
  Star,
  Tag,
  Phone,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  ChefHat,
  Timer,
  Heart,
  SlidersHorizontal,
  History,
  RotateCcw,
  CreditCard,
  Banknote,
  Smartphone,
  Leaf,
  ShieldCheck,
  Sprout,
  Compass,
  Users,
} from "lucide-react";
import { CAFE_INFO, CATEGORIES, MENU_ITEMS, SOURCING_INFO } from "./data/menu";

const STORAGE_KEYS = {
  CART: "brew_bite_cart_v1",
  FAVORITES: "brew_bite_favorites_v1",
  ORDERS: "brew_bite_orders_v1",
};

const SIZE_OPTIONS = [
  { id: "regular", label: "Regular", priceDelta: 0 },
  { id: "large", label: "Large", priceDelta: 150 },
  { id: "combo", label: "Meal Combo", priceDelta: 350 },
];

const ADDON_OPTIONS = [
  { id: "shot", label: "Extra Espresso Shot", price: 180 },
  { id: "cheese", label: "Extra Cheese Slice", price: 140 },
  { id: "dip", label: "Garlic Herb Dip", price: 120 },
];

const PILLAR_ICONS = [Sprout, Flame, ShieldCheck, Leaf];

const DELIVERY_FEE = 180;
const FREE_DELIVERY_THRESHOLD = 2500;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function parsePrepMinutes(prepTime = "") {
  const match = String(prepTime).match(/\d+/);
  return match ? Number(match[0]) : 15;
}

function formatIsoDate(daysAhead = 0) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split("T")[0];
}

function BookTablePage({ onBack, onOpenAbout }) {
  const [booking, setBooking] = useState(() => ({
    name: "",
    phone: "",
    guests: 2,
    date: formatIsoDate(0),
    time: "19:30",
    zone: "Indoor Lounge",
    occasion: "",
  }));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const timeSlots = [
    "12:30",
    "14:00",
    "18:30",
    "19:30",
    "20:30",
    "21:30",
    "22:30",
  ];

  const zones = [
    {
      id: "Indoor Lounge",
      label: "Lounge",
      desc: "Climate-controlled main floor",
    },
    {
      id: "Window Booth",
      label: "Booth",
      desc: "Semi-private cushioned seating",
    },
    {
      id: "Patio / Garden",
      label: "Patio",
      desc: "Open-air evening atmosphere",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Assalam-o-Alaikum *${CAFE_INFO.name}*!`,
      `I would like to *reserve a table*:`,
      ``,
      `• *Guest:* ${booking.name}`,
      booking.phone.trim() ? `• *Phone:* ${booking.phone.trim()}` : null,
      `• *Party Size:* ${booking.guests} ${booking.guests === 1 ? "Guest" : "Guests"}`,
      `• *Seating:* ${booking.zone}`,
      `• *Date:* ${booking.date}`,
      `• *Time:* ${booking.time}`,
      booking.occasion.trim() ? `• *Notes:* ${booking.occasion.trim()}` : null,
      ``,
      `Please confirm availability.`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.open(
      `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(lines)}`,
      "_blank"
    );
  };

  return (
    <motion.main
      key="book-page"
      initial={{ opacity: 0, rotateY: -12, scale: 0.98 }}
      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
      exit={{ opacity: 0, rotateY: 12, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1400 }}
      className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 pb-24 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-stone-950 bg-white px-4 py-2 rounded-full border border-stone-200 shadow-xs transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </button>

        <button
          type="button"
          onClick={onOpenAbout}
          className="inline-flex items-center gap-1.5 text-sm font-semibold bg-white hover:bg-stone-100 text-stone-800 px-4 py-2 rounded-full border border-stone-200 transition cursor-pointer"
        >
          <Leaf className="w-4 h-4 text-amber-600" />
          About &amp; Sourcing
        </button>
      </div>

      {/* Page Header Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-stone-900 text-white shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80"
          alt="Dining room table reservation"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative p-7 md:p-10 max-w-2xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full">
            <Calendar className="w-3.5 h-3.5" /> Table Reservations
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Reserve Your Table at {CAFE_INFO.name}
          </h2>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed">
            Pick your party size, seating zone, date, and arrival window. Your
            request goes straight to our floor desk on WhatsApp for fast
            confirmation.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-stone-100 shadow-sm space-y-6"
        >
          {/* Guests */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-600 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-600" /> Party Size
              </label>
              <div className="flex gap-1.5">
                {[2, 4, 6, 8].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() =>
                      setBooking((prev) => ({ ...prev, guests: preset }))
                    }
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      booking.guests === preset
                        ? "bg-amber-100 text-amber-900"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                    }`}
                  >
                    {preset} Guests
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between bg-stone-50 border border-stone-200 rounded-2xl px-4 py-3">
              <button
                type="button"
                onClick={() =>
                  setBooking((prev) => ({
                    ...prev,
                    guests: Math.max(1, prev.guests - 1),
                  }))
                }
                className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center hover:bg-stone-100 transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <div className="text-center">
                <span className="text-2xl font-extrabold text-stone-900">
                  {booking.guests}
                </span>
                <span className="text-xs text-stone-500 ml-2">
                  {booking.guests === 1 ? "Guest" : "Guests"}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setBooking((prev) => ({
                    ...prev,
                    guests: Math.min(24, prev.guests + 1),
                  }))
                }
                className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center hover:bg-stone-100 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Seating Zone */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2.5">
              Seating Zone
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {zones.map((z) => {
                const active = booking.zone === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() =>
                      setBooking((prev) => ({ ...prev, zone: z.id }))
                    }
                    className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? "border-stone-900 bg-stone-900 text-white shadow-xs"
                        : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                    }`}
                  >
                    <div className="text-sm font-bold">{z.label}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        active ? "text-amber-300" : "text-stone-500"
                      }`}
                    >
                      {z.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-600">
                  Date
                </label>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setBooking((prev) => ({
                        ...prev,
                        date: formatIsoDate(0),
                      }))
                    }
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setBooking((prev) => ({
                        ...prev,
                        date: formatIsoDate(1),
                      }))
                    }
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                  >
                    Tomorrow
                  </button>
                </div>
              </div>
              <input
                required
                type="date"
                value={booking.date}
                onChange={(e) =>
                  setBooking((prev) => ({ ...prev, date: e.target.value }))
                }
                className="w-full border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-600">
                  Arrival Time
                </label>
                <input
                  required
                  type="time"
                  value={booking.time}
                  onChange={(e) =>
                    setBooking((prev) => ({ ...prev, time: e.target.value }))
                  }
                  className="border border-stone-200 rounded-lg px-2.5 py-0.5 text-xs font-semibold text-stone-700 outline-none focus:ring-2 focus:ring-amber-500/40"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() =>
                      setBooking((prev) => ({ ...prev, time: slot }))
                    }
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      booking.time === slot
                        ? "bg-amber-600 text-white border-amber-600"
                        : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Guest Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Full Name *
              </label>
              <input
                required
                type="text"
                placeholder="e.g., Ayesha Tariq"
                value={booking.name}
                onChange={(e) =>
                  setBooking((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="e.g., 0300 1234567"
                value={booking.phone}
                onChange={(e) =>
                  setBooking((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Occasion or Special Requests
            </label>
            <textarea
              rows={2}
              placeholder="Birthday dessert note, high chair, quiet corner, or power outlet..."
              value={booking.occasion}
              onChange={(e) =>
                setBooking((prev) => ({ ...prev, occasion: e.target.value }))
              }
              className="w-full border border-stone-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-500/40"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition shadow-md cursor-pointer text-sm"
          >
            <MessageCircle className="w-5 h-5" />
            Confirm Reservation via WhatsApp
          </button>
        </form>

        {/* Side Summary & Policies */}
        <aside className="bg-white rounded-3xl p-6 border border-stone-100 shadow-sm space-y-5 lg:sticky lg:top-24">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
              Reservation Summary
            </p>
            <h3 className="text-lg font-extrabold text-stone-900 mt-0.5">
              {booking.guests} {booking.guests === 1 ? "Guest" : "Guests"} •{" "}
              {booking.zone}
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              {booking.date || "Select date"} at {booking.time || "Select time"}
            </p>
          </div>

          <div className="border-t border-stone-100 pt-4 space-y-2.5 text-xs text-stone-600">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{CAFE_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{CAFE_INFO.hours}</span>
            </p>
          </div>

          <div className="border-t border-stone-100 pt-4 space-y-2 text-xs text-stone-600">
            <p className="font-bold text-stone-900">Guest Policies</p>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Tables are held for 15 minutes past reservation time.</span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Parties of 8+ may be split across adjacent booths.</span>
            </p>
          </div>
        </aside>
      </div>
    </motion.main>
  );
}

function AboutSourcingPage({ onBack, onOpenBooking }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const pillars = SOURCING_INFO?.pillars || [];

  return (
    <motion.main
      key="about-page"
      initial={{ opacity: 0, rotateY: -12, scale: 0.98 }}
      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
      exit={{ opacity: 0, rotateY: 12, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1400 }}
      className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 pb-24 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-stone-950 bg-white px-4 py-2 rounded-full border border-stone-200 shadow-xs transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </button>

        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex items-center gap-1.5 text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-full transition cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          Reserve a Table
        </button>
      </div>

      <section className="relative rounded-3xl overflow-hidden bg-stone-900 text-white shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80"
          alt="Coffee bar and ingredient sourcing"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative p-7 md:p-12 max-w-2xl space-y-3.5">
          <span className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full">
            <Leaf className="w-3.5 h-3.5" /> Craft, Origins &amp; Quality
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight tracking-tight">
            Where {CAFE_INFO.name} Sources Every Ingredient.
          </h2>
          <p className="text-stone-200 text-sm md:text-base leading-relaxed">
            {SOURCING_INFO?.story ||
              "We partner with local roasters, trusted farms, and daily suppliers so every cup and plate is consistent, traceable, and made fresh to order."}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2 text-xs text-stone-200">
            <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-full">
              100% Traceable Supply Chain
            </span>
            <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-full">
              Daily Chilled Deliveries
            </span>
            <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-full">
              Zero Pre-Frozen Patties
            </span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pillars.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * idx, duration: 0.35 }}
              className="bg-white rounded-3xl p-6 border border-stone-100 shadow-sm space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-extrabold text-lg text-stone-900 flex items-center gap-2">
                  <span className="w-9 h-9 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  {pillar.title}
                </h3>
              </div>
              <p className="text-xs font-semibold text-amber-800 bg-amber-50 inline-block px-2.5 py-1 rounded-lg">
                {pillar.origin}
              </p>
              <p className="text-sm text-stone-600 leading-relaxed">
                {pillar.detail}
              </p>
            </motion.div>
          );
        })}
      </section>

      <section className="bg-white rounded-3xl p-6 md:p-8 border border-stone-100 shadow-sm">
        <h3 className="font-extrabold text-xl text-stone-900 mb-4">
          Daily Kitchen Quality Standards
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/70">
            <p className="font-bold text-stone-900 mb-1">1. Morning Calibration</p>
            <p className="text-xs text-stone-600 leading-relaxed">
              Espresso grind size, extraction ratio, and milk steaming
              temperatures are dialed in before opening.
            </p>
          </div>
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/70">
            <p className="font-bold text-stone-900 mb-1">2. FIFO &amp; Cold Chain</p>
            <p className="text-xs text-stone-600 leading-relaxed">
              Strict first-in, first-out rotation and chilled storage logs keep
              dairy, meats, and greens peak-fresh.
            </p>
          </div>
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/70">
            <p className="font-bold text-stone-900 mb-1">3. Cooked to Order</p>
            <p className="text-xs text-stone-600 leading-relaxed">
              Sauces, sears, and pasta finishes are timed to pickup or rider
              arrival so flavors hold on delivery.
            </p>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

function ItemDetailPage({
  item,
  isFavorite,
  onToggleFavorite,
  onBack,
  onAddToOrder,
}) {
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState(SIZE_OPTIONS[0]);
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setNote("");
    setQty(1);
    setSelectedSize(SIZE_OPTIONS[0]);
    setSelectedAddonIds([]);
  }, [item.id]);

  const addonsTotal = useMemo(
    () =>
      ADDON_OPTIONS.filter((a) => selectedAddonIds.includes(a.id)).reduce(
        (sum, a) => sum + a.price,
        0
      ),
    [selectedAddonIds]
  );

  const unitPrice = item.price + selectedSize.priceDelta + addonsTotal;

  const toggleAddon = (id) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    const addonLabels = ADDON_OPTIONS.filter((a) =>
      selectedAddonIds.includes(a.id)
    ).map((a) => a.label);

    const variantKey = `${item.id}-${selectedSize.id}-${[...selectedAddonIds]
      .sort()
      .join(",")}`;

    onAddToOrder(
      {
        ...item,
        price: unitPrice,
        basePrice: item.price,
        sizeLabel: selectedSize.label,
        addons: addonLabels,
        variantKey,
      },
      note,
      qty
    );
  };

  return (
    <motion.main
      key={`detail-flip-${item.id}`}
      initial={{ opacity: 0, rotateY: 90, scale: 0.96 }}
      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
      exit={{ opacity: 0, rotateY: -90, scale: 0.96 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1600, transformStyle: "preserve-3d" }}
      className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 pb-28"
    >
      <div className="flex items-center justify-between gap-3 mb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-stone-950 bg-white px-4 py-2 rounded-full border border-stone-200 shadow-xs transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(item.id)}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full border transition cursor-pointer ${
            isFavorite
              ? "bg-rose-50 text-rose-600 border-rose-200"
              : "bg-white text-stone-700 border-stone-200 hover:bg-stone-100"
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-500" : ""}`} />
          {isFavorite ? "Saved" : "Save Item"}
        </button>
      </div>

      <section className="bg-white rounded-3xl overflow-hidden shadow-md border border-stone-100 grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-72 md:h-full min-h-[320px] bg-stone-200">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          {item.popular && (
            <span className="absolute top-4 left-4 bg-amber-500 text-stone-950 text-xs font-bold px-3 py-1 rounded-full shadow">
              Best Seller
            </span>
          )}
        </div>

        <div className="p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                  {item.category}
                </span>
                <span className="font-extrabold text-2xl text-stone-900">
                  PKR {unitPrice}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 mb-2">
                {item.name}
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                {item.description}
              </p>

              <div className="mt-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 p-3.5 flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-amber-950">Full Item Source</p>
                  <p className="text-amber-900/90 mt-0.5">
                    {item.sourceNote ||
                      "Sourced fresh daily from vetted suppliers."}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 text-xs text-stone-700">
              <span className="inline-flex items-center gap-1.5 bg-stone-100 px-3 py-1.5 rounded-xl font-medium">
                <Timer className="w-3.5 h-3.5 text-amber-600" />
                Prep: {item.prepTime || "10-15 mins"}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-stone-100 px-3 py-1.5 rounded-xl font-medium">
                <Flame className="w-3.5 h-3.5 text-amber-600" />
                {item.calories || "450 kcal"}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-stone-100 px-3 py-1.5 rounded-xl font-medium">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                4.9 / 5
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-2">
                Portion / Size
              </label>
              <div className="grid grid-cols-3 gap-2">
                {SIZE_OPTIONS.map((opt) => {
                  const active = selectedSize.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedSize(opt)}
                      className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                        active
                          ? "border-amber-600 bg-amber-50/70 text-stone-950"
                          : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[11px] text-stone-500">
                        {opt.priceDelta === 0
                          ? "Included"
                          : `+PKR ${opt.priceDelta}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-2">
                Add-On Extras
              </label>
              <div className="space-y-2">
                {ADDON_OPTIONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs transition cursor-pointer ${
                        checked
                          ? "border-stone-900 bg-stone-900 text-white"
                          : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      <span className="font-semibold">{addon.label}</span>
                      <span
                        className={
                          checked ? "text-amber-300 font-bold" : "text-stone-500"
                        }
                      >
                        +PKR {addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                Special Instructions (Optional)
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Less sugar, extra sauce, no ice"
                className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
            <div className="flex items-center gap-3 bg-stone-100 rounded-xl px-3 py-2.5">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-1 hover:bg-white rounded-lg transition cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-sm w-5 text-center">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="p-1 hover:bg-white rounded-lg transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 bg-stone-900 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-xl transition shadow-md cursor-pointer text-sm"
            >
              Add to Order - PKR {unitPrice * qty}
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-100 space-y-5">
          <div>
            <h3 className="font-extrabold text-lg text-stone-900 mb-3 flex items-center gap-2">
              <Utensils className="w-5 h-5 text-amber-600" />
              Ingredients
            </h3>
            {(item.ingredients || []).length > 0 ? (
              <ul className="space-y-2.5">
                {item.ingredients.map((ing, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-stone-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-stone-500">
                Prepared fresh to order using house ingredients.
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-stone-100">
            <h4 className="font-bold text-sm text-stone-900 mb-1.5 flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-600" />
              Origin &amp; Quality Note
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              {item.sourceNote ||
                "Batch-tracked ingredients with strict temperature control."}
            </p>
          </div>
        </div>

        <div className="md:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-stone-100">
          <h3 className="font-extrabold text-lg text-stone-900 mb-4 flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-amber-600" />
            How It&apos;s Made
          </h3>
          {(item.recipeSteps || []).length > 0 ? (
            <ol className="space-y-4">
              {item.recipeSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-stone-700 leading-relaxed pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-stone-500">
              Add recipeSteps to this item in src/data/menu.js to display the
              preparation guide.
            </p>
          )}
        </div>
      </section>
    </motion.main>
  );
}

export default function App() {
  const [viewMode, setViewMode] = useState("menu"); // menu | detail | about | book
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [quickFilter, setQuickFilter] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("");

  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [favorites, setFavorites] = useState(() =>
    readStorage(STORAGE_KEYS.FAVORITES, [])
  );
  const [orderHistory, setOrderHistory] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartTab, setCartTab] = useState("bag");
  const [selectedItemId, setSelectedItemId] = useState(null);

  const [orderType, setOrderType] = useState("Delivery");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [customerName, setCustomerName] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orderHistory));
  }, [orderHistory]);

  const activeItem = useMemo(
    () => MENU_ITEMS.find((item) => item.id === selectedItemId) || null,
    [selectedItemId]
  );

  const openItemDetail = (id) => {
    setSelectedItemId(id);
    setViewMode("detail");
  };

  const goToMenu = () => {
    setViewMode("menu");
    setSelectedItemId(null);
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      if (!matchesCategory || !matchesSearch) return false;
      if (quickFilter === "hot") return Boolean(item.popular);
      if (quickFilter === "budget") return item.price <= 700;
      if (quickFilter === "saved") return favorites.includes(item.id);
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "prep-asc") {
        return parsePrepMinutes(a.prepTime) - parsePrepMinutes(b.prepTime);
      }
      return Number(Boolean(b.popular)) - Number(Boolean(a.popular));
    });
  }, [selectedCategory, searchQuery, quickFilter, favorites, sortBy]);

  const addToCart = (item, note = "", qtyToAdd = 1) => {
    const cleanNote = note.trim();
    const key = item.variantKey || `${item.id}-regular-`;
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (i) =>
          (i.variantKey || `${i.id}-regular-`) === key &&
          (i.note || "") === cleanNote
      );
      if (existingIndex !== -1) {
        return prev.map((i, idx) =>
          idx === existingIndex ? { ...i, qty: i.qty + qtyToAdd } : i
        );
      }
      return [
        ...prev,
        {
          ...item,
          variantKey: key,
          sizeLabel: item.sizeLabel || "Regular",
          addons: item.addons || [],
          qty: qtyToAdd,
          note: cleanNote,
        },
      ];
    });
  };

  const updateQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((i, idx) => (idx === index ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const quickUpdateById = (id, delta) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === id);
      if (idx === -1) return prev;
      return prev
        .map((i, index) => (index === idx ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0);
    });
  };

  const getItemQty = (id) =>
    cart.filter((i) => i.id === id).reduce((sum, i) => sum + i.qty, 0);

  const upsellItems = useMemo(() => {
    const cartIds = new Set(cart.map((i) => i.id));
    return MENU_ITEMS.filter((i) => !cartIds.has(i.id) && i.price <= 750).slice(
      0,
      3
    );
  }, [cart]);

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = appliedPromo === "SAVE10" ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee =
    orderType === "Delivery" && subtotal > 0
      ? subtotal >= FREE_DELIVERY_THRESHOLD
        ? 0
        : DELIVERY_FEE
      : 0;
  const finalTotal = Math.max(0, subtotal - discount + deliveryFee);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === "SAVE10") {
      setAppliedPromo("SAVE10");
      setPromoError("");
    } else {
      setAppliedPromo(null);
      setPromoError("Invalid code. Try SAVE10 for 10% off!");
    }
  };

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;

    const orderLines = cart
      .map((item) => {
        const metaParts = [];
        if (item.sizeLabel && item.sizeLabel !== "Regular") {
          metaParts.push(item.sizeLabel);
        }
        if (item.addons && item.addons.length > 0) {
          metaParts.push(`+${item.addons.join(", ")}`);
        }
        const metaText = metaParts.length ? ` [${metaParts.join(" | ")}]` : "";
        const noteText = item.note ? ` _(${item.note})_` : "";
        return `• ${item.qty}x ${item.name}${metaText}${noteText} — PKR ${item.price * item.qty}`;
      })
      .join("\n");

    const noteLabel =
      orderType === "Dine-In"
        ? "Table No."
        : orderType === "Delivery"
        ? "Address / Notes"
        : "Pickup Time / Notes";

    const nameLine = customerName.trim()
      ? `\n*Customer:* ${customerName.trim()}`
      : "";
    const extraInfo = customerNote.trim()
      ? `\n*${noteLabel}:* ${customerNote.trim()}`
      : "";

    const breakdownLines = [
      `Subtotal: PKR ${subtotal}`,
      discount > 0 ? `Discount (SAVE10): -PKR ${discount}` : null,
      orderType === "Delivery"
        ? `Delivery: ${deliveryFee === 0 ? "FREE" : `PKR ${deliveryFee}`}`
        : null,
      `Payment: ${paymentMethod}`,
    ]
      .filter(Boolean)
      .join("\n");

    const record = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      orderType,
      paymentMethod,
      total: finalTotal,
      items: cart,
    };
    setOrderHistory((prev) => [record, ...prev.slice(0, 9)]);

    const message = `Assalam-o-Alaikum *${CAFE_INFO.name}*!\nI would like to place a *${orderType}* order (${record.id}):${nameLine}\n\n${orderLines}${extraInfo}\n\n${breakdownLines}\n\n*Total: PKR ${finalTotal}*\nPlease confirm my order.`;
    window.open(
      `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans flex flex-col">
      <div className="bg-amber-600 text-white text-center text-xs font-medium py-1.5 px-4 flex items-center justify-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5" />
        <span>
          Direct Order Special: Use code{" "}
          <strong className="bg-white/20 px-1.5 py-0.5 rounded">SAVE10</strong>{" "}
          for 10% OFF • Free delivery over PKR {FREE_DELIVERY_THRESHOLD}
        </span>
      </div>

      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center gap-2">
          <div className="cursor-pointer min-w-0" onClick={goToMenu}>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg tracking-tight text-stone-900 truncate">
                {CAFE_INFO.name}
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                OPEN
              </span>
            </div>
            <p className="text-xs text-stone-500 flex items-center gap-1 truncate">
              <Clock className="w-3 h-3 text-amber-600 shrink-0" />{" "}
              {CAFE_INFO.hours}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("about")}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                viewMode === "about"
                  ? "bg-stone-900 text-white border-stone-900"
                  : "border-stone-200 text-stone-700 hover:bg-stone-100"
              }`}
            >
              About &amp; Sourcing
            </button>

            <button
              type="button"
              onClick={() => setViewMode("book")}
              className={`hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                viewMode === "book"
                  ? "bg-stone-900 text-white border-stone-900"
                  : "border-stone-300 text-stone-700 hover:bg-stone-100"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Table
            </button>

            <button
              type="button"
              onClick={() => {
                setCartTab("bag");
                setIsCartOpen(true);
              }}
              className="relative bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold transition shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="bg-white text-amber-700 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {viewMode === "book" ? (
          <BookTablePage
            key="book"
            onBack={goToMenu}
            onOpenAbout={() => setViewMode("about")}
          />
        ) : viewMode === "about" ? (
          <AboutSourcingPage
            key="about"
            onBack={goToMenu}
            onOpenBooking={() => setViewMode("book")}
          />
        ) : viewMode === "detail" && activeItem ? (
          <ItemDetailPage
            key={`detail-${activeItem.id}`}
            item={activeItem}
            isFavorite={favorites.includes(activeItem.id)}
            onToggleFavorite={toggleFavorite}
            onBack={goToMenu}
            onAddToOrder={(item, note, qty) => {
              addToCart(item, note, qty);
              setCartTab("bag");
              setIsCartOpen(true);
            }}
          />
        ) : (
          <motion.div
            key="menu"
            initial={{ opacity: 0, rotateY: 12, scale: 0.99 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: -12, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1400 }}
            className="flex-1"
          >
            <section className="max-w-5xl mx-auto px-4 pt-6 pb-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl bg-stone-900 text-white">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80"
                  alt="Cafe ambiance"
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-900/85 to-transparent" />

                <div className="relative p-7 md:p-11 max-w-xl">
                  <span className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    <Flame className="w-3.5 h-3.5" /> Order Direct - No Commission
                  </span>
                  <h2 className="text-3xl md:text-5xl font-extrabold mb-3 leading-tight">
                    Freshly Brewed &amp; <br /> Made to Order.
                  </h2>
                  <p className="text-stone-300 text-sm md:text-base mb-5">
                    {CAFE_INFO.tagline}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-stone-200 mb-6">
                    <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <strong>4.9</strong> Rating
                    </span>
                    <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      15-20 min prep
                    </span>
                    <a
                      href={CAFE_INFO.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-amber-300 hover:underline"
                    >
                      <MapPin className="w-3.5 h-3.5" /> {CAFE_INFO.address}
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById("menu-section")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                      className="bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs md:text-sm font-bold px-5 py-2.5 rounded-full transition cursor-pointer shadow-md"
                    >
                      Explore Menu
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("about")}
                      className="bg-white/15 hover:bg-white/25 text-white text-xs md:text-sm font-semibold px-5 py-2.5 rounded-full transition flex items-center gap-1.5 cursor-pointer border border-white/20"
                    >
                      <Leaf className="w-4 h-4" /> Our Sourcing
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section
              id="menu-section"
              className="max-w-5xl mx-auto px-4 mb-6 space-y-3 pt-2"
            >
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search coffee, burgers, pasta, desserts..."
                    className="w-full bg-white border border-stone-200 rounded-2xl pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition shadow-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="relative flex items-center">
                  <SlidersHorizontal className="w-4 h-4 text-stone-500 absolute left-3.5 pointer-events-none" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-stone-200 rounded-2xl pl-9 pr-8 py-2.5 text-sm font-medium text-stone-700 outline-none focus:ring-2 focus:ring-amber-500/40 shadow-sm cursor-pointer"
                  >
                    <option value="popular">Sort: Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="prep-asc">Fastest Prep</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-stone-900 text-white shadow-sm"
                        : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Items" },
                  { id: "hot", label: "Hot Sellers" },
                  { id: "budget", label: "Under PKR 700" },
                  { id: "saved", label: `Saved (${favorites.length})` },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setQuickFilter(pill.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                      quickFilter === pill.id
                        ? "bg-amber-50 text-amber-800 border-amber-300"
                        : "bg-white text-stone-500 border-stone-200 hover:text-stone-800"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </section>

            <main className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4 pb-16">
              {filteredItems.length === 0 ? (
                <div className="col-span-full text-center py-12 text-stone-400 text-sm">
                  No items match your current filter.
                </div>
              ) : (
                filteredItems.map((item) => {
                  const qty = getItemQty(item.id);
                  const isFav = favorites.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => openItemDetail(item.id)}
                      className="bg-white rounded-2xl p-3 flex gap-4 shadow-sm border border-stone-100 hover:shadow-md hover:border-amber-200 transition cursor-pointer group"
                    >
                      <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden rounded-xl bg-stone-200">
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <div className="flex flex-col justify-between flex-1 min-w-0">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="font-bold text-stone-900 text-sm md:text-base leading-snug">
                              {item.name}
                            </h3>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {item.popular && (
                                <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                                  HOT
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavorite(item.id);
                                }}
                                aria-label="Save favorite"
                                className="p-1 rounded-full hover:bg-stone-100 transition cursor-pointer"
                              >
                                <Heart
                                  className={`w-4 h-4 ${
                                    isFav
                                      ? "text-rose-500 fill-rose-500"
                                      : "text-stone-400"
                                  }`}
                                />
                              </button>
                            </div>
                          </div>
                          <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                            {item.description}
                          </p>
                          <p className="text-[11px] font-semibold text-amber-700 mt-1.5">
                            Flip for recipe &amp; source →
                          </p>
                        </div>

                        <div
                          className="flex justify-between items-center mt-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="font-extrabold text-amber-700 text-sm">
                            PKR {item.price}
                          </span>

                          {qty > 0 ? (
                            <div className="flex items-center gap-2 bg-stone-100 rounded-full px-2 py-1">
                              <button
                                type="button"
                                onClick={() => quickUpdateById(item.id, -1)}
                                className="p-1 hover:bg-white rounded-full transition cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold w-4 text-center">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => addToCart(item)}
                                className="p-1 hover:bg-white rounded-full transition cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(item)}
                              className="bg-stone-900 hover:bg-amber-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full transition cursor-pointer"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 mt-auto pb-24 sm:pb-10">
        <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
          <div>
            <h3 className="text-white font-extrabold text-lg mb-2">
              {CAFE_INFO.name}
            </h3>
            <p className="text-stone-400 text-xs leading-relaxed mb-3">
              {CAFE_INFO.tagline}. Order directly through our website for faster
              service and zero app markups.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setViewMode("about")}
                className="text-xs font-semibold text-amber-400 hover:underline cursor-pointer"
              >
                About &amp; sourcing →
              </button>
              <button
                type="button"
                onClick={() => setViewMode("book")}
                className="text-xs font-semibold text-amber-400 hover:underline cursor-pointer"
              >
                Reserve a table →
              </button>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <h4 className="text-white font-bold text-sm mb-2">Visit Us</h4>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" /> {CAFE_INFO.address}
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" /> {CAFE_INFO.hours}
            </p>
          </div>
          <div className="space-y-3 text-xs">
            <h4 className="text-white font-bold text-sm mb-2">Contact</h4>
            <a
              href={`https://wa.me/${CAFE_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-xl transition"
            >
              <Phone className="w-3.5 h-3.5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="text-center text-[11px] text-stone-500 border-t border-stone-800 pt-4">
          © {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved.
        </div>
      </footer>

      <AnimatePresence>
        {totalItems > 0 && !isCartOpen && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-4 inset-x-4 max-w-md mx-auto z-40"
          >
            <button
              type="button"
              onClick={() => {
                setCartTab("bag");
                setIsCartOpen(true);
              }}
              className="w-full bg-stone-900 hover:bg-stone-800 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center justify-between cursor-pointer transition border border-stone-700"
            >
              <div className="flex items-center gap-2.5">
                <span className="bg-amber-500 text-stone-950 text-xs font-extrabold w-6 h-6 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
                <span className="text-sm font-semibold">View Order</span>
              </div>
              <span className="text-sm font-bold text-amber-400">
                PKR {finalTotal}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl"
            >
              <div className="p-4 border-b border-stone-200 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCartTab("bag")}
                    className={`text-sm font-bold px-3 py-1 rounded-lg cursor-pointer ${
                      cartTab === "bag"
                        ? "bg-stone-900 text-white"
                        : "text-stone-500 hover:bg-stone-100"
                    }`}
                  >
                    Order ({totalItems})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCartTab("history")}
                    className={`text-sm font-bold px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer ${
                      cartTab === "history"
                        ? "bg-stone-900 text-white"
                        : "text-stone-500 hover:bg-stone-100"
                    }`}
                  >
                    <History className="w-3.5 h-3.5" />
                    Recent ({orderHistory.length})
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-stone-100 rounded-full cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cartTab === "history" ? (
                  orderHistory.length === 0 ? (
                    <p className="text-center text-stone-400 mt-12 text-sm">
                      No recent WhatsApp orders yet.
                    </p>
                  ) : (
                    orderHistory.map((ord) => (
                      <div
                        key={ord.id}
                        className="border border-stone-200 rounded-2xl p-3.5 space-y-2 bg-stone-50/70"
                      >
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-extrabold text-stone-900">
                            {ord.id} • {ord.orderType}
                          </span>
                          <span className="text-stone-500">{ord.createdAt}</span>
                        </div>
                        <p className="text-xs text-stone-600">
                          {ord.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}
                        </p>
                        <div className="flex justify-between items-center pt-1">
                          <span className="text-xs font-bold text-amber-700">
                            PKR {ord.total}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setCart(ord.items);
                              setOrderType(ord.orderType);
                              setCartTab("bag");
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold bg-stone-900 text-white px-3 py-1.5 rounded-lg cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" /> Repeat Order
                          </button>
                        </div>
                      </div>
                    ))
                  )
                ) : cart.length === 0 ? (
                  <p className="text-center text-stone-400 mt-12 text-sm">
                    Your cart is empty. Add something tasty!
                  </p>
                ) : (
                  <>
                    <div className="grid grid-cols-3 gap-1.5 bg-stone-100 p-1 rounded-xl">
                      {[
                        { label: "Delivery", icon: Bike },
                        { label: "Takeaway", icon: ShoppingCart },
                        { label: "Dine-In", icon: Utensils },
                      ].map(({ label, icon: Icon }) => (
                        <button
                          type="button"
                          key={label}
                          onClick={() => setOrderType(label)}
                          className={`flex items-center justify-center gap-1 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                            orderType === label
                              ? "bg-white text-stone-900 shadow-sm"
                              : "text-stone-500 hover:text-stone-800"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3">
                      {cart.map((item, idx) => (
                        <div
                          key={`${item.variantKey || item.id}-${idx}`}
                          className="flex justify-between items-center border-b border-stone-100 pb-3"
                        >
                          <div className="pr-2">
                            <h4 className="font-semibold text-sm">{item.name}</h4>
                            {(item.sizeLabel !== "Regular" ||
                              (item.addons && item.addons.length > 0)) && (
                              <p className="text-[11px] text-stone-500">
                                {item.sizeLabel}
                                {item.addons?.length
                                  ? ` • +${item.addons.join(", ")}`
                                  : ""}
                              </p>
                            )}
                            {item.note && (
                              <p className="text-[11px] text-amber-700 italic">
                                Note: {item.note}
                              </p>
                            )}
                            <p className="text-xs text-stone-500">
                              PKR {item.price} x {item.qty}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => updateQty(idx, -1)}
                              className="w-7 h-7 bg-stone-100 rounded-full flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-bold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(idx, 1)}
                              className="w-7 h-7 bg-stone-100 rounded-full flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {upsellItems.length > 0 && (
                      <div className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800 mb-2">
                          Pairs Well With
                        </p>
                        <div className="space-y-2">
                          {upsellItems.map((up) => (
                            <div
                              key={up.id}
                              className="flex items-center justify-between text-xs"
                            >
                              <span className="font-medium text-stone-800 truncate pr-2">
                                {up.name} (PKR {up.price})
                              </span>
                              <button
                                type="button"
                                onClick={() => addToCart(up)}
                                className="bg-white border border-amber-300 text-amber-900 font-semibold px-2.5 py-1 rounded-lg shrink-0 cursor-pointer"
                              >
                                + Add
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                        Payment Method
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { id: "Cash", icon: Banknote },
                          { id: "JazzCash", icon: Smartphone },
                          { id: "Card", icon: CreditCard },
                        ].map(({ id, icon: Icon }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPaymentMethod(id)}
                            className={`flex items-center justify-center gap-1 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                              paymentMethod === id
                                ? "border-stone-900 bg-stone-900 text-white"
                                : "border-stone-200 bg-white text-stone-600"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            {id}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1 flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5 text-amber-600" /> Promo Code
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Try SAVE10"
                          className="flex-1 border border-stone-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-amber-500/40 uppercase"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="bg-stone-900 hover:bg-stone-700 text-white text-xs font-semibold px-4 rounded-xl cursor-pointer transition"
                        >
                          Apply
                        </button>
                      </div>
                      {appliedPromo && (
                        <p className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" /> 10% discount
                          applied!
                        </p>
                      )}
                      {promoError && (
                        <p className="text-[11px] text-red-500 mt-1">
                          {promoError}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your Name (optional)"
                        className="w-full border border-stone-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-amber-500/40"
                      />
                      <textarea
                        rows={2}
                        value={customerNote}
                        onChange={(e) => setCustomerNote(e.target.value)}
                        placeholder={
                          orderType === "Dine-In"
                            ? "Table number (e.g., Table 4)"
                            : orderType === "Delivery"
                            ? "Delivery address & landmark"
                            : "Pickup time (e.g., in 20 mins)"
                        }
                        className="w-full border border-stone-200 rounded-xl p-2.5 text-xs outline-none focus:ring-2 focus:ring-amber-500/40"
                      />
                    </div>
                  </>
                )}
              </div>

              {cartTab === "bag" && cart.length > 0 && (
                <div className="p-4 border-t border-stone-200 bg-stone-50 space-y-2">
                  <div className="text-xs text-stone-600 space-y-1">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>PKR {subtotal}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-emerald-600 font-semibold">
                        <span>Discount (SAVE10)</span>
                        <span>-PKR {discount}</span>
                      </div>
                    )}
                    {orderType === "Delivery" && (
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span>
                          {deliveryFee === 0 ? "FREE" : `PKR ${deliveryFee}`}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between font-extrabold text-base pb-2">
                    <span>Total</span>
                    <span>PKR {finalTotal}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleWhatsAppOrder}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-md cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order via WhatsApp
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}