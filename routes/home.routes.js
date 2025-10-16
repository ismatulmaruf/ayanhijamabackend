import { Router } from "express";
import {
  getHomePageData,
  updateHomePageData,
} from "../controllers/homePage.controller.js";
import { authorisedRoles, isLoggedIn } from "../middleware/auth.middleware.js"; // Assume these are available

const router = Router();

// GET Route (Public Access)
router.get("/", getHomePageData);

// NEW PUT Route (Admin Access)
router.put("/", isLoggedIn, authorisedRoles("ADMIN"), updateHomePageData);

export default router;
