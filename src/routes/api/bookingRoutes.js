import express from "express";
import { getQuote } from "../../controllers/getQuoteController.js";
/*
import chooseProduct from "../../controllers/chooseroductController.js";
import addDetails from "../../controllers/addDetailsController.js";
import confirmPayment from "../../controllers/confirmPaymentController.js";
import confirmBooking from "../../controllers/confirmBookingController.js";
*/
import validateGetQuote from "../../middleware/getQuoteInputValidator.js";
/*
import validateChooseProduct from "../../middleware/chooseProductInputValidator.js";
import validateAddDetails from "../../middleware/addDetailsInputValidator.js";
import validateConfirmPayment from "../../middleware/confirmPaymentInputValidator.js";
import validateConfirmBooking from "../../middleware/confirmBookingInputValidator.js";
*/

const router = express.Router();

router.post("/quote", validateGetQuote, getQuote);
/*
router.get("/product", validateChooseProduct, chooseProduct);
router.get("/details", validateAddDetails, addDetails);
router.get("/payment", validateConfirmPayment, confirmPayment);
router.put("/confirmation", validateConfirmBooking, confirmBooking);
*/

export default router;
