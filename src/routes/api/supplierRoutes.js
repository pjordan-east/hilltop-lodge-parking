import express from "express";
import {
  getAllSuppliers,
  createSupplier,
  getSupplierById,
  getSupplierByEmail,
  updateSupplier,
  deleteSupplier,
} from "../../controllers/supplierController.js";
import validateSupplier from "../../middleware/supplierInputValidator.js";

const router = express.Router();

router.post("/supplier", validateSupplier, createSupplier);
router.get("/supplier", getAllSuppliers);
router.get("/supplier/:id", getSupplierById);
router.get("/supplier/email/:email", getSupplierByEmail);
router.put("/supplier/:id", validateSupplier, updateSupplier);
router.delete("/supplier/:id", deleteSupplier);

export default router;
