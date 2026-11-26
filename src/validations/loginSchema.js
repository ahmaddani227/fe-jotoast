import Joi from "joi";

export const loginSchema = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.empty": "Email tidak boleh kosong",
      "string.email": "Format email tidak valid (contoh: nama@domain.com)",
      "any.required": "Email wajib diisi",
    }),
  password: Joi.string()
    .min(6)
    .required()
    .messages({
      "string.empty": "Kata sandi tidak boleh kosong",
      "string.min": "Kata sandi minimal {#limit} karakter",
      "any.required": "Kata sandi wajib diisi",
    }),
  rememberMe: Joi.boolean().optional(),
});
