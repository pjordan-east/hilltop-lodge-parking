import express from "express";
import {
  getAllCarParks,
  createCarPark,
  getCarParkById,
  getCarParkByCarParkCode,
  updateCarPark,
  deleteCarPark,
} from "../../controllers/carParkController.js";
import validateCarPark from "../../middleware/carParkInputValidator.js";

const router = express.Router();

router.post("/carpark", validateCarPark, createCarPark);
router.get("/carpark", getAllCarParks);
router.get("/carpark/:id", getCarParkById);
router.get("/carpark/carParkCode/:carParkCode", getCarParkByCarParkCode);
router.put("/carpark/:id", validateCarPark, updateCarPark);
router.delete("/carpark/:id", deleteCarPark);

export default router;
