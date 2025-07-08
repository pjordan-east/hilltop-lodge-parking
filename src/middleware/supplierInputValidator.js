import Joi from "joi";

const supplierScheme = Joi.object({
  supplierCode: Joi.string().max(20).required(),
  name: Joi.string().max(150).required(),
  contactName: Joi.string().max(50).required(),
  email: Joi.string().email().max(150).required(),
  telephone: Joi.string().max(50).allow(null),
  addrLine1: Joi.string().max(150).required(),
  addrLine2: Joi.string().max(150).allow(null),
  townCity: Joi.string().max(50).required(),
  region: Joi.string().max(50).required(),
  postcode: Joi.string().max(20).required(),
});

const validateSupplier = (req, res, next) => {
  const { error } = supplierScheme.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ status: 400, message: error.details[0].message });
  }
  next();
};

export default validateSupplier;
