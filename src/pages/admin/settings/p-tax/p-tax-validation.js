const Joi = require('joi');

export const schema = Joi.object({
    year: Joi.string()
        .pattern(/^\d{4}$/)
        .required()
        .messages({
            'string.pattern.base': 'Year must be a 4-digit number.',
        }),

    to_year: Joi.string()
        .pattern(/^\d{4}$/)
        .required()
        .messages({
            'string.pattern.base': 'To year must be a 4-digit number.',
        }),

    tax_cal: Joi.array()
        .items(
            Joi.object({
                salary: Joi.string()
                    .pattern(/^\d+-\d+$/)
                    .required()
                    .messages({
                        'string.pattern.base': 'Salary must be in the format "min-max" with numeric values.',
                    }),
                tax_amount: Joi.number()
                    .min(0)
                    .required()
                    .messages({
                        'number.min': 'Tax amount must be at least 0.',
                    }),
            })
        )
        .min(1)
        .required(),

    state_id: Joi.number()
        .integer()
        .positive()
        .required()
        .messages({
            'number.base': 'State ID must be a number.',
            'number.integer': 'State ID must be an integer.',
            'number.positive': 'State ID must be a positive number.',
        }),
});