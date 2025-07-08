import express from "express";
import {
  createOverageRate,
  getOverageRateById,
  getOverageRateByCarParkCode,
  updateOverageRate,
  deleteOverageRate,
} from "../../controllers/overageRateController.js";
import validateOverageRate from "../../middleware/overageRateInputValidator.js";

const router = express.Router();

router.post("/overagerate", validateOverageRate, createOverageRate);
router.get("/overagerate/:id", getOverageRateById);
router.get(
  "/overagerate/carParkCode/:carParkCode",
  getOverageRateByCarParkCode
);
router.put("/overagerate/:id", validateOverageRate, updateOverageRate);
router.delete("/overagerate/:id", deleteOverageRate);

export default router;
