import Joi from "joi";

const contactSchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Please enter your name",
  }),
  email: Joi.string().email().required().messages({
    "string.empty": "Please enter your email",
    "string.email": "Please enter a valid email address",
  }),
  subject: Joi.string().required().messages({
    "string.empty": "Please enter a subject",
  }),
  message: Joi.string().min(10).required().messages({
    "string.empty": "Please enter a message",
    "string.min": "Your message must be at least 10 characters long",
  }),
});

const validateContactUsForm = (req, res, next) => {
  const { error } = contactSchema.validate(req.body, {
    abortEarly: false,
    presence: "required",
  });

  if (error) {
    req.validationErrors = error.details.reduce((acc, err) => {
      acc[err.path[0]] = err.message;
      return acc;
    }, {});
  }

  next();
};

export default validateContactUsForm;
