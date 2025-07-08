import Joi from "joi";
const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/;

const bookingDetailsScheme = Joi.object({
  title: Joi.string()
    .valid("Mr", "Mrs", "Ms", "Miss", "Non-Binary")
    .required()
    .messages({
      "any.only": "Please select a valid title",
      "string.empty": "Please select your title",
      "any.required": "Please select your title",
    }),
  firstName: Joi.string().min(1).max(50).required().messages({
    "string.empty": "Please enter your first name",
    "any.required": "Please enter your first name",
  }),
  lastName: Joi.string().min(1).max(50).required().messages({
    "string.empty": "Please enter your last name",
    "any.required": "Please enter your last name",
  }),
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .max(150)
    .min(1)
    .required()
    .messages({
      "string.empty": "Please enter your email address",
      "string.email": "Please enter a valid email address",
      "any.required": "Please enter your email address",
    }),
  telephone: Joi.string().min(6).max(50).required().messages({
    "string.empty": "Please enter your telephone number",
    "string.min": "Telephone number must be at least 6 characters",
    "string.max": "Telephone number must be no more than 50 characters",
    "any.required": "Please enter your telephone number",
  }),
  addrLine1: Joi.string().min(1).max(150).required().messages({
    "string.empty": "Please enter the first line of your address.",
    "any.required": "Please enter the first line of your address.",
  }),
  addrLine2: Joi.string().allow("").max(150).optional(),
  addrLine3: Joi.string().allow("").max(150).optional(),
  townCity: Joi.string().min(1).max(50).required().messages({
    "string.empty": "Please enter your town / city.",
    "any.required": "Please enter your town / city.",
  }),
  region: Joi.string().min(1).max(50).required().messages({
    "string.empty": "Please enter your county.",
    "any.required": "Please enter your county.",
  }),
  postcode: Joi.string().min(3).max(10).required().messages({
    "string.empty": "Please enter your postcode.",
    "any.required": "Please enter your postcode.",
  }),
  obTerminal: Joi.string().allow("").max(20).optional(),
  obFlightNo: Joi.string().allow("").max(20).optional(),
  ibTerminal: Joi.string().allow("").max(50).optional(),
  ibFlightNo: Joi.string().allow("").max(20).optional(),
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
});

const validateBookingDetails = (req, res, next) => {
  const { error } = bookingDetailsScheme.validate(req.body, {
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

export default validateBookingDetails;
