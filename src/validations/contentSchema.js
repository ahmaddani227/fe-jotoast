import Joi from "joi";

export const contentSchema = Joi.object({
  productName: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.empty": "Nama produk/menu wajib diisi",
      "string.min": "Nama produk minimal 3 karakter",
      "string.max": "Nama produk maksimal 100 karakter",
      "any.required": "Nama produk/menu wajib diisi",
    }),
  description: Joi.string()
    .trim()
    .min(10)
    .required()
    .messages({
      "string.empty": "Deskripsi produk wajib diisi",
      "string.min": "Deskripsi produk minimal 10 karakter untuk panduan AI yang baik",
      "any.required": "Deskripsi produk wajib diisi",
    }),
  promotionGoal: Joi.string()
    .trim()
    .min(5)
    .required()
    .messages({
      "string.empty": "Tujuan promosi wajib diisi",
      "string.min": "Tujuan promosi minimal 5 karakter",
      "any.required": "Tujuan promosi wajib diisi",
    }),
  contentType: Joi.string()
    .required()
    .messages({
      "string.empty": "Silakan pilih jenis konten",
      "any.required": "Silakan pilih jenis konten",
    }),
  platform: Joi.string()
    .required()
    .messages({
      "string.empty": "Silakan pilih platform target",
      "any.required": "Silakan pilih platform target",
    }),
  videoStyle: Joi.string()
    .required()
    .messages({
      "string.empty": "Silakan pilih gaya video",
      "any.required": "Silakan pilih gaya video",
    }),
});
