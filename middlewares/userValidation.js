const Joi = require("joi");

const signUpSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .pattern(/^[A-Za-z\s]+$/)
    .required(),
  username: Joi.string()
    .trim()
    .min(3)
    .max(20)
    .pattern(/^(?=.*[A-Za-z])[A-Za-z0-9_]{3,20}$/)
    .required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(6).max(30).required(),
  conPass: Joi.valid(Joi.ref("password")).messages({
    "any.only": "Password do not match",
  }),
});

exports.validateSignUpSchema = (req, res, next) => {
  const { error } = signUpSchema.validate(req.body);

  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  next();
};
