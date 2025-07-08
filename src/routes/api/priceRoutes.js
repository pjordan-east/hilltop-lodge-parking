import express from "express";
import {
  getPricesByCarParkCode,
  getPricesByCarParkCodeAndRateBand,
  getPriceById,
  createPriceByCarParkCode,
  updatePrice,
  deletePrice,
} from "../../controllers/priceController.js";
import validateRateBand from "../../middleware/priceInputValidator.js";

const router = express.Router();

router.get("/price/carParkCode/:carParkCode", getPricesByCarParkCode);
router.get(
  "/price/carParkCode/:carParkCode/:rateBand",
  getPricesByCarParkCodeAndRateBand
);
router.get("/price/:id", getPriceById);
router.post("/price", validateRateBand, createPriceByCarParkCode);
router.put("/price/:id", validateRateBand, updatePrice);
router.delete("/price/:id", deletePrice);

export default router;
