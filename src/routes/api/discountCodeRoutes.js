import express from "express";
import {
  getAllDiscountCodes,
  createDiscountCode,
  getDiscountCodeById,
  updateDiscountCode,
  deleteDiscountCode,
} from "../../controllers/discountCodeController.js";
import validateDiscountCode from "../../middleware/discountCodeInputValidator.js";

const router = express.Router();

router.get("/discountcode", getAllDiscountCodes);
router.post("/discountcode", validateDiscountCode, createDiscountCode);
router.get("/discountcode/:id", getDiscountCodeById);
router.put("/discountcode/:id", validateDiscountCode, updateDiscountCode);
router.delete("/discountcode/:id", deleteDiscountCode);

export default router;
