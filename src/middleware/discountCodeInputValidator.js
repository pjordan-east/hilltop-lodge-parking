import Joi from "joi";

const discountCodeScheme = Joi.object({
  code: Joi.string().max(50).required(),
  description: Joi.string().max(100).required(),
  discountType: Joi.string().valid("percentage", "fixed").required(),
  discountValue: Joi.number().precision(2).required(),
  validFrom: Joi.date().required(),
  validTo: Joi.date().required(),
  usageLimit: Joi.number().integer().required(),
  timesUsed: Joi.number().integer().required(),
  active: Joi.boolean().required(),
});

const validateDiscountCode = (req, res, next) => {
  const { error } = discountCodeScheme.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ status: 400, message: error.details[0].message });
  }
  next();
};

export default validateDiscountCode;
