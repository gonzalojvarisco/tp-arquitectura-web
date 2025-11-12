import Joi from "joi";

export const classSchema = Joi.object({
  name: Joi.string().trim().min(1).required(),
  shift: Joi.string().valid("morning", "afternoon", "evening").required(),
  day: Joi.string()
    .valid("Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday")
    .required(),
  time: Joi.string() // formato "HH:MM - HH:MM"
    .pattern(/^\d{2}:\d{2}\s*-\s*\d{2}:\d{2}$/)
    .required(),
  capacity: Joi.number().integer().min(0).required(),
  idSpace: Joi.string().trim().max(10).required(),
  availableSpots: Joi.number().integer().min(0).required()
}).custom((value, helpers) => {
  if (value.availableSpots > value.capacity) {
    return helpers.message('"availableSpots" cannot exceed "capacity"');
  }
  return value;
});

// Para updates parciales (PATCH/PUT)
export const classUpdateSchema = classSchema.fork(
  ["name","shift","day","time","capacity","idSpace","availableSpots"],
  s => s.optional()
).min(1);