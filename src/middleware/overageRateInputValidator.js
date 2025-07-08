import Joi from "joi";

const overageRateScheme = Joi.object({
  carParkCode: Joi.string().max(20).required(),
  rateBand: Joi.string().max(3).required(),
  dailyOverageRate: Joi.number().precision(2).required(),
  maxGranularDuration: Joi.number().integer().required(),
});

const validateOverageRate = (req, res, next) => {
  const { error } = overageRateScheme.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ status: 400, message: error.details[0].message });
  }
  next();
};

export default validateOverageRate;
