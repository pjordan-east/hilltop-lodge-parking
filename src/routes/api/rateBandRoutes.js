import express from "express";
import {
  getRateBandsByCarParkCode,
  getRateBandById,
  createRateBandByCarParkCode,
  updateRateBand,
  deleteRateBand,
} from "../../controllers/rateBandController.js";
import validateRateBand from "../../middleware/rateBandInputValidator.js";

const router = express.Router();

router.get("/rateband/carParkCode/:carParkCode", getRateBandsByCarParkCode);
router.get("/rateband/:id", getRateBandById);
router.post("/rateband", validateRateBand, createRateBandByCarParkCode);
router.put("/rateband/:id", validateRateBand, updateRateBand);
router.delete("/rateband/:id", deleteRateBand);

export default router;
