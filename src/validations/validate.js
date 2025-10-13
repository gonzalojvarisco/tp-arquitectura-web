export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
    convert: true
  });

  if (error) {
    return res.status(400).json({
      errors: error.details.map(d => ({
        path: Array.isArray(d.path) ? d.path.join(".") : d.path,
        message: d.message
      }))
    });
  }

  req.body = value;
  next();
};