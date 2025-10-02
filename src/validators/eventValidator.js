import Joi from "joi";

export const createEventSchema = Joi.object({
  title: Joi.string().min(3).max(150).required(),
  description: Joi.string().min(5).required(),
  type: Joi.string().min(3).max(50).required(), // ✅ allow any string, no fixed list
  startDate: Joi.date().required(),
  endDate: Joi.date().min(Joi.ref("startDate")).optional(),
  location: Joi.string().allow("", null),
  // author is injected from auth middleware (server-side)
});

export const updateEventSchema = Joi.object({
  title: Joi.string().min(3).max(150),
  description: Joi.string().min(5),
  type: Joi.string().min(3).max(50), // ✅ allow any string
  startDate: Joi.date(),
  endDate: Joi.date().min(Joi.ref("startDate")),
  location: Joi.string().allow("", null),
}).min(1);
