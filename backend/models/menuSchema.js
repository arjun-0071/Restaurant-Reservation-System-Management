import mongoose from "mongoose";

const menuSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Menu item title is required."],
      trim: true,
      minlength: [2, "Title must be at least 2 characters."],
      maxlength: [100, "Title cannot exceed 100 characters."],
    },
    description: {
      type: String,
      required: [true, "Menu item description is required."],
      trim: true,
      minlength: [10, "Description must be at least 10 characters."],
      maxlength: [500, "Description cannot exceed 500 characters."],
    },
    price: {
      type: Number,
      required: [true, "Menu item price is required."],
      min: [0, "Price cannot be negative."],
    },
    category: {
      type: String,
      required: [true, "Menu item category is required."],
      trim: true,
      lowercase: true,
    },
    imageUrl: {
      type: String,
      required: [true, "Menu item image URL is required."],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const MenuItem = mongoose.model("MenuItem", menuSchema);
