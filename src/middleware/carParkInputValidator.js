import Joi from "joi";

const carParkScheme = Joi.object({
  carParkCode: Joi.string().max(20).required(),
  supplierId: Joi.number().integer().required(),
  supplierCode: Joi.string().max(20).required(),
  name: Joi.string().max(50).required(),
  image: Joi.string().max(250).required(),
  feature1: Joi.string().max(150).required(),
  feature2: Joi.string().max(150).required(),
  feature3: Joi.string().max(150).required(),
  feature4: Joi.string().max(150).allow(null),
  feature5: Joi.string().max(150).allow(null),
  feature6: Joi.string().max(150).allow(null),
  feature7: Joi.string().max(150).allow(null),
  feature8: Joi.string().max(150).allow(null),
});

const validateCarPark = (req, res, next) => {
  const { error } = carParkScheme.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ status: 400, message: error.details[0].message });
  }
  next();
};

export default validateCarPark;
