import HomePage from "../models/homePage.model.js";
import AppError from "../utils/error.utils.js";

/**
 * Controller to fetch all home page content (Public access).
 */
const getHomePageData = async (req, res, next) => {
  try {
    // Find the single document for the homepage content
    const homePageData = await HomePage.findOne({
      singletonId: "homepage-content",
    });

    if (!homePageData) {
      return next(
        new AppError(
          "Home page content not found. Please seed the database.",
          404
        )
      );
    }

    res.status(200).json({
      success: true,
      message: "Home page data fetched successfully",
      data: homePageData,
    });
  } catch (e) {
    return next(new AppError(e.message, 500));
  }
};

/**
 * Controller to update all home page content (Admin access only).
 */
const updateHomePageData = async (req, res, next) => {
  try {
    const updateData = req.body;

    // Find the single document and update it.
    // { new: true } returns the updated document.
    // { runValidators: true } ensures the update adheres to the schema.
    const updatedData = await HomePage.findOneAndUpdate(
      { singletonId: "homepage-content" },
      updateData,
      {
        new: true,
        runValidators: true,
        upsert: true, // Creates the document if it doesn't exist (good for seeding/initial setup)
      }
    );

    if (!updatedData) {
      // This case should be rare with `upsert: true`, but kept for safety.
      return next(new AppError("Home page content update failed.", 400));
    }

    res.status(200).json({
      success: true,
      message: "Home page data updated successfully",
      data: updatedData,
    });
  } catch (e) {
    // MongoDB validation errors (e.g., missing required fields) will be caught here
    return next(
      new AppError(`Failed to update home page data: ${e.message}`, 400)
    );
  }
};

export {
  getHomePageData,
  updateHomePageData, // Export the new function
};
