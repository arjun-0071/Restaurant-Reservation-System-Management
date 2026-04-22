import ErrorHandler from "../middlewares/error.js";
import { MenuItem } from "../models/menuSchema.js";

export const createMenuItem = async (req, res, next) => {
  const { title, description, price, category, imageUrl } = req.body;

  if (!title || !description || !category || !imageUrl || price === undefined) {
    return next(new ErrorHandler("Please provide all menu item fields.", 400));
  }

  try {
    const menuItem = await MenuItem.create({
      title,
      description,
      price,
      category,
      imageUrl,
    });

    return res.status(201).json({
      success: true,
      message: "Menu item created successfully.",
      menuItem,
    });
  } catch (error) {
    return next(error);
  }
};

export const getAllMenuItems = async (req, res, next) => {
  try {
    const menuItems = await MenuItem.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: menuItems.length,
      menuItems,
    });
  } catch (error) {
    return next(error);
  }
};

export const getMenuItemById = async (req, res, next) => {
  const { id } = req.params;

  try {
    const menuItem = await MenuItem.findById(id);
    if (!menuItem) {
      return next(new ErrorHandler("Menu item not found.", 404));
    }

    return res.status(200).json({
      success: true,
      menuItem,
    });
  } catch (error) {
    return next(error);
  }
};

export const updateMenuItem = async (req, res, next) => {
  const { id } = req.params;

  try {
    const existingItem = await MenuItem.findById(id);
    if (!existingItem) {
      return next(new ErrorHandler("Menu item not found.", 404));
    }

    const updatedItem = await MenuItem.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "Menu item updated successfully.",
      menuItem: updatedItem,
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteMenuItem = async (req, res, next) => {
  const { id } = req.params;

  try {
    const deletedItem = await MenuItem.findByIdAndDelete(id);
    if (!deletedItem) {
      return next(new ErrorHandler("Menu item not found.", 404));
    }

    return res.status(200).json({
      success: true,
      message: "Menu item deleted successfully.",
    });
  } catch (error) {
    return next(error);
  }
};
