import express from "express";
import {
  createMenuItem,
  deleteMenuItem,
  getAllMenuItems,
  getMenuItemById,
  updateMenuItem,
} from "../controller/menu.js";
import { isAuthenticatedAdmin } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", getAllMenuItems);
router.get("/:id", getMenuItemById);
router.post("/", isAuthenticatedAdmin, createMenuItem);
router.put("/:id", isAuthenticatedAdmin, updateMenuItem);
router.delete("/:id", isAuthenticatedAdmin, deleteMenuItem);

export default router;
