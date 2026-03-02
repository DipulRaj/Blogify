const Joi = require("joi");

const createBlogSchema = Joi.object({
  title: Joi.string().trim().min(10).required(),
  content: Joi.string().trim().min(50).required(),
  category: Joi.string().trim().required(),

  image: Joi.object({
    url: Joi.string().required(),
    filename: Joi.string().required(),
  }).optional(),
});

exports.validateCreateBlog = (req, res, next) => {

  if (req.file) {
    req.body.image = {
      url: req.file.path,
      filename: req.file.filename
    };
  }

  const { error } = createBlogSchema.validate(req.body);

  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  next();
};