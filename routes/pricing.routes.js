import express from "express";
import {
  getPricingData,
  updatePricingData,
} from "../controllers/pricing.controller.js";
import { authorisedRoles, isLoggedIn } from "../middleware/auth.middleware.js"; // Assume these are available

const router = express.Router();

// Route to get the pricing data (public access)
router
  .route("/")
  .get(getPricingData)
  // Route to update the pricing data (requires admin access, assumed middleware)
  .put(isLoggedIn, authorisedRoles("ADMIN"), updatePricingData);

export default router;
