import Joi from "joi";

const rateBandScheme = Joi.object({
  carParkId: Joi.number().integer().required(),
  carParkCode: Joi.string().max(20).required(),
  startDate: Joi.date().required(),
  endDate: Joi.date().required(),
  rateBand: Joi.string().max(3).required(),
});

const validateRateBand = (req, res, next) => {
  const { error } = rateBandScheme.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ status: 400, message: error.details[0].message });
  }
  next();
};

export default validateRateBand;
