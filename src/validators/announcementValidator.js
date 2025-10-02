import Joi from "joi";

export const createAnnouncementSchema = Joi.object({
  title: Joi.string().min(3).max(150).required(),
  message: Joi.string().min(5).required(),
  visibility: Joi.string().valid("public", "private").default("public"),
  expiresAt: Joi.date().optional(),
});

export const updateAnnouncementSchema = Joi.object({
  title: Joi.string().min(3).max(150),
  message: Joi.string().min(5),
  visibility: Joi.string().valid("public", "private"),
  expiresAt: Joi.date(),
}).min(1);


