import Joi from "joi";

const priceScheme = Joi.object({
  carParkId: Joi.number().integer().required(),
  carParkCode: Joi.string().max(20).required(),
  rateBand: Joi.string().max(3).required(),
  duration: Joi.number().integer().required(),
  amount: Joi.number().precision(2).required(),
  active: Joi.boolean().required(),
});

const validatePrice = (req, res, next) => {
  const { error } = priceScheme.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ status: 400, message: error.details[0].message });
  }
  next();
};

export default validatePrice;
