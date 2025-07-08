import Joi from "joi";

const getQuoteScheme = Joi.object({
  arrDate: Joi.string().isoDate().required().messages({
    "string.empty": "Please enter your arrival date",
    "string.isoDate": "Please enter a valid arrival date",
    "any.required": "Please enter your arrival date",
  }),
  arrHour: Joi.string()
    .pattern(/^([01]\d|2[0-3])$/)
    .required()
    .messages({
      "any.required": "Please select an arrival hour",
      "string.pattern.base": "Arrival hour must be between 00 and 23",
    }),
  arrMinute: Joi.string()
    .pattern(/^([0-5]\d)$/)
    .required()
    .messages({
      "any.required": "Please select an arrival minute",
      "string.pattern.base": "Arrival minutes must be between 00 and 55",
    }),
  retDate: Joi.string().isoDate().required().messages({
    "string.empty": "Please enter your return date",
    "string.isoDate": "Please enter a valid return date",
    "any.required": "Please enter your return date",
  }),
  retHour: Joi.string()
    .pattern(/^([01]\d|2[0-3])$/)
    .required()
    .messages({
      "any.required": "Please select a return hour",
      "string.pattern.base": "Return hour must be between 00 and 23",
    }),
  retMinute: Joi.string()
    .pattern(/^([0-5]\d)$/)
    .required()
    .messages({
      "any.required": "Please select a return minute",
      "string.pattern.base": "Return minutes must be between 00 and 55",
    }),
  discountCode: Joi.string().allow("").optional(),
});

const validateGetQuote = (req, res, next) => {
  const { error } = getQuoteScheme.validate(req.body, {
    abortEarly: false,
    presence: "required",
  });

  if (req.path.startsWith("/api/")) {
    if (error) {
      return res.status(400).json({
        status: 400,
        errors: error.details.map((err) => ({
          field: err.path[0],
          message: err.message,
        })),
      });
    }
    return next();
  }

  if (error) {
    req.validationErrors = error.details.reduce((acc, err) => {
      acc[err.path[0]] = err.message;
      return acc;
    }, {});
    return next();
  }

  next();
};

export default validateGetQuote;
