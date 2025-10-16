import mongoose from "mongoose";

// --- Sub-Schema for Pricing Tiers ---
const TierSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: String, required: true, trim: true }, // Storing as String (e.g., "AED 250")
    duration: { type: String, required: true, trim: true },
    features: [{ type: String, trim: true }],
    isFeatured: { type: Boolean, default: false },
  },
  { _id: false }
); // No dedicated ID needed for array elements

// --- Sub-Schema for Global Configuration ---
const ConfigSchema = new mongoose.Schema(
  {
    PRIMARY_TEAL: { type: String, required: true, default: "#006973" },
    ACCENT_GOLD: { type: String, required: true, default: "#D4AF37" },
    TEXT_DARK: { type: String, required: true, default: "#333333" },
    LIGHT_GREY: { type: String, required: true, default: "#E5E5E5" },
    CONTACT_PHONE: {
      type: String,
      required: true,
      default: "+971 56 110 7276",
    },
  },
  { _id: false }
);

// --- Main Pricing Schema (designed for a single document) ---
const PricingSchema = new mongoose.Schema(
  {
    // We use a fixed string identifier to ensure only one configuration document exists
    // and is easily targetable.
    identifier: {
      type: String,
      required: true,
      unique: true,
      default: "GLOBAL_PRICING_CONFIG",
    },

    Config: {
      type: ConfigSchema,
      required: true,
    },

    Tiers: {
      type: [TierSchema],
      required: true,
    },
  },
  { timestamps: true }
);

const Pricing = mongoose.model("Pricing", PricingSchema);

export default Pricing;
