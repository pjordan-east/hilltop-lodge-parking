import Joi from "joi";

const userScheme = Joi.object({
  firstName: Joi.string().max(50).required(),
  lastName: Joi.string().max(50).required(),
  email: Joi.string().email().max(150).required(),
  telephone: Joi.string().max(50).required(),
  addrLine1: Joi.string().max(150).required(),
  addrLine2: Joi.string().max(150).allow(null),
  addrLine3: Joi.string().max(150).allow(null),
  townCity: Joi.string().max(50).required(),
  region: Joi.string().max(50).required(),
  postcode: Joi.string().max(20).required(),
});

const validateUser = (req, res, next) => {
  const { error } = userScheme.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ status: 400, message: error.details[0].message });
  }
  next();
};

export default validateUser;
