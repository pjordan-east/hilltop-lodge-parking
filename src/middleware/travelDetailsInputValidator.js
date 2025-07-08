import Joi from "joi";

const travelDetailsScheme = Joi.object({
  vRegistration: Joi.string().min(1).max(20).required().messages({
    "string.empty": "Please enter your vehicle registration",
    "any.required": "Please enter your vehicle registration",
  }),
  vManufacturer: Joi.string().min(1).max(50).required().messages({
    "string.empty": "Please enter your vehicle manufacturer",
    "any.required": "Please enter your vehicle manufacturer",
  }),
  vModel: Joi.string().min(1).max(50).required().messages({
    "string.empty": "Please enter your vehicle model",
    "any.required": "Please enter your vehicle model",
  }),
  vColor: Joi.string().min(1).max(20).required().messages({
    "string.empty": "Please enter your vehicle colour",
    "any.required": "Please enter your vehicle colour",
  }),
  obTerminal: Joi.string().allow("").max(20).optional(),
  obFlightNo: Joi.string().allow("").max(20).optional(),
  obFlightNoUnknown: Joi.string().valid("on").optional(),
  ibTerminal: Joi.string().allow("").max(50).optional(),
  ibFlightNo: Joi.string().allow("").max(20).optional(),
  ibFlightNoUnknown: Joi.string().valid("on").optional(),
});

const validateTravelDetails = (req, res, next) => {
  const { error } = travelDetailsScheme.validate(req.body, {
    abortEarly: false,
  });

  if (error) {
    req.validationErrors = error.details.reduce((acc, err) => {
      acc[err.path[0]] = err.message;
      return acc;
    }, {});
    return next();
  }

  next();
};

export default validateTravelDetails;
