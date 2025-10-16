import Pricing from "../models/pricing.model.js";

// Define default data to be inserted if no configuration exists
const defaultPricingData = {
  Config: {
    PRIMARY_TEAL: "#006973",
    ACCENT_GOLD: "#D4AF37",
    TEXT_DARK: "#333333",
    LIGHT_GREY: "#E5E5E5",
    CONTACT_PHONE: "+971 56 110 7276",
  },
  Tiers: [
    {
      name: "Detox Hijama Session",
      price: "AED 250",
      duration: "45 min",
      features: [
        "Full Body Health Assessment",
        "Targeted Wet or Dry Cupping",
        "Toxin and Stagnant Blood Removal",
        "Post-treatment Aftercare Advice",
        "Recommended for general wellness",
      ],
      isFeatured: false,
    },
    {
      name: "Holistic Wellness Package",
      price: "AED 450",
      duration: "75 min",
      features: [
        "Initial Comprehensive Consultation",
        "Personalized Cupping Protocol (Wet/Dry)",
        "Integration of Unani/Herbal Advice",
        "Advanced Pain Point Targeting",
        "Priority booking and follow-up support",
      ],
      isFeatured: true,
    },
  ],
};

/**
 * @desc Get the single pricing configuration document.
 * If the document does not exist, it creates it with default data.
 * @route GET /api/v1/pricing
 */
export const getPricingData = async (req, res) => {
  try {
    const identifier = "GLOBAL_PRICING_CONFIG";

    // Find the document by its fixed identifier, or create it if it doesn't exist (upsert).
    const pricingData = await Pricing.findOneAndUpdate(
      { identifier: identifier },
      { $setOnInsert: defaultPricingData }, // Only applies when creating the document
      { new: true, upsert: true, runValidators: true }
    );

    // Remove the internal identifier and version key before sending
    const dataToSend = pricingData.toObject();
    delete dataToSend.identifier;
    delete dataToSend.__v;

    res.status(200).json({
      success: true,
      message: "Pricing configuration fetched successfully.",
      data: dataToSend,
    });
  } catch (error) {
    console.error("Error fetching pricing data:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch pricing configuration.",
      error: error.message,
    });
  }
};

/**
 * @desc Update the single pricing configuration document.
 * @route PUT /api/v1/pricing
 * @access Private (Admin only, assumed middleware applied to this route)
 */
export const updatePricingData = async (req, res) => {
  // Note: Assuming authentication/authorization middleware (e.g., isAdmin) runs before this.
  try {
    const identifier = "GLOBAL_PRICING_CONFIG";
    const updateData = req.body;

    // Find the configuration document and update it with the entire body
    const updatedPricing = await Pricing.findOneAndUpdate(
      { identifier: identifier },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedPricing) {
      return res.status(404).json({
        success: false,
        message: "Pricing configuration document not found.",
      });
    }

    // Prepare data for response
    const dataToSend = updatedPricing.toObject();
    delete dataToSend.identifier;
    delete dataToSend.__v;

    res.status(200).json({
      success: true,
      message: "Pricing configuration updated successfully.",
      data: dataToSend,
    });
  } catch (error) {
    console.error("Error updating pricing data:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update pricing configuration.",
      error: error.message,
    });
  }
};
