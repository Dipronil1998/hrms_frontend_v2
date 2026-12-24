import Joi from "joi";
import { emailRegex } from "../../utils/common";

export const loginSchema = Joi.object({ 
    email: Joi.string()
    .pattern(emailRegex)
    .required()
    .messages({
      "string.pattern.base": "Invalid  email format",
      "string.base": "Email is required.",
      "string.required": "Email is required.",
      "string.invalid": "Email is required.",
      "string.empty": "Email is required.",
      "string.email": "Please provide a valid email address.",
    }),
  password: Joi.string()
    .min(8)
  
    .required()
    .messages({
      "string.empty": "Password name is required.",
      "any.invalid": "Password name is required.",
   

      "string.min": "Password name must be at least 3 characters.",
      "any.required": "Password name is required.",
      "string.base": "Password name is required.",

    }),
   

})