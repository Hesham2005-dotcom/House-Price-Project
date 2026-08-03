import locationsData from "./locations.json";

// Mirrors backend/app/schemas/prediction.py — PredictionRequest.
export const LOCATIONS = locationsData;

export const FURNISHING_OPTIONS = ["Furnished", "Semi-Furnished", "Unfurnished"];

export const TRANSACTION_OPTIONS = ["New Property", "Resale"];

export const OWNERSHIP_OPTIONS = [
  "Freehold",
  "Leasehold",
  "Co-operative Society",
  "Power Of Attorney",
];

export const FACING_OPTIONS = [
  "East",
  "North",
  "North - East",
  "North - West",
  "South",
  "South - East",
  "South - West",
  "West",
];

export function validate(form) {
  const errors = {};

  if (!form.location) {
    errors.location = "Select the property's location.";
  }

  const area = Number(form.carpet_area_sqft);
  if (form.carpet_area_sqft === "") {
    errors.carpet_area_sqft = "Enter the carpet area.";
  } else if (Number.isNaN(area)) {
    errors.carpet_area_sqft = "Carpet area must be a number.";
  } else if (area < 100) {
    errors.carpet_area_sqft = "Carpet area seems too small — minimum 100 sqft.";
  } else if (area > 20000) {
    errors.carpet_area_sqft = "Carpet area seems too large — maximum 20,000 sqft.";
  }

  const floorNum = Number(form.floor_num);
  if (form.floor_num === "") {
    errors.floor_num = "Enter the floor number.";
  } else if (!Number.isInteger(floorNum)) {
    errors.floor_num = "Floor number must be a whole number.";
  } else if (floorNum < 0 || floorNum > 150) {
    errors.floor_num = "Floor number must be between 0 and 150.";
  }

  const bathroom = Number(form.bathroom);
  if (form.bathroom === "") {
    errors.bathroom = "Enter the number of bathrooms.";
  } else if (!Number.isInteger(bathroom) || bathroom < 0 || bathroom > 10) {
    errors.bathroom = "Bathrooms must be a whole number from 0 to 10.";
  }

  const balcony = Number(form.balcony);
  if (form.balcony === "") {
    errors.balcony = "Enter the number of balconies.";
  } else if (!Number.isInteger(balcony) || balcony < 0 || balcony > 10) {
    errors.balcony = "Balconies must be a whole number from 0 to 10.";
  }

  if (!form.furnishing) {
    errors.furnishing = "Select the furnishing status.";
  }

  if (!form.transaction) {
    errors.transaction = "Select the transaction type.";
  }

  if (!form.ownership) {
    errors.ownership = "Select the ownership type.";
  }

  if (!form.facing) {
    errors.facing = "Select which direction the property faces.";
  }

  return errors;
}

export const initialForm = {
  location: "",
  carpet_area_sqft: "",
  floor_num: "",
  bathroom: "",
  balcony: "",
  furnishing: "",
  transaction: "",
  ownership: "",
  facing: "",
};
