import { Schema, model } from "mongoose";

const contactSchema = new Schema({
  phone: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  centerName: { type: String, required: true },
  country: { type: String, required: true },
});

const slideSchema = new Schema({
  _id: { type: Number, required: true },
  bgImage: { type: String, required: true },
  link: { type: String, required: true },
  content: { type: String, required: true },
  subcontent: { type: String, required: true },
});

const methodStepSchema = new Schema({
  step: { type: String, required: true },
  detail: { type: String, required: true },
  purpose: { type: String, required: true },
  isCaution: { type: Boolean, default: false },
});

const methodSectionSchema = new Schema({
  title: { type: String, required: true },
  steps: [methodStepSchema],
});

const specialistSectionSchema = new Schema({
  title: { type: String, required: true },
  subTitle: { type: String, required: true },
  subHeadline: { type: String, required: true },
  points: [{ type: String }],
});

const hijamaInfoSectionSchema = new Schema({
  subHeading: { type: String, required: true },
  heading: { type: String, required: true },
  quote: { type: String, required: true },
  body: { type: String, required: true },
  benefits: [{ type: String }],
  ctaText: { type: String, required: true },
  ctaLink: { type: String, required: true },
  imageSrc: { type: String, required: true },
  imageAlt: { type: String, required: true },
});

// Main Schema for the Home Page Data
const homePageSchema = new Schema(
  {
    // Static ID to ensure only one document exists in the collection
    // This is a common pattern for "Settings" or "Singleton" models
    singletonId: {
      type: String,
      default: "homepage-content",
      unique: true,
      select: false,
    },

    // 1. Contact Information
    Contact: {
      type: contactSchema,
      required: true,
    },

    // 2. Carousel Slides
    Slides: {
      type: [slideSchema],
      required: true,
    },

    // 3. Hijama Info Section
    HijamaInfoSection: {
      type: hijamaInfoSectionSchema,
      required: true,
    },

    // 4. Method Steps Section
    Method: {
      type: methodSectionSchema,
      required: true,
    },

    // 5. Specialist Section
    Specialist: {
      type: specialistSectionSchema,
      required: true,
    },

    // Note: Colors/Styles are usually kept on the frontend or a separate config model,
    // but you could store them here if desired.
  },
  {
    timestamps: true,
  }
);

const HomePage = model("HomePage", homePageSchema);

export default HomePage;
