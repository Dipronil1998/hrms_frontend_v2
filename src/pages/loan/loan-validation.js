import Joi from "joi"
export const LoanSchema=Joi.object({
    loan_amount:Joi.number().required().message({
        "any.required": "Loan Amount is required.",
        "number.empty": "Repeat is required.",
    }),
    gross_salary:Joi.number().required().message({
        "any.required": "Loan Amount is required.",
        "number.empty": "Repeat is required.",
    }),
    deduction_type:Joi.string().required().messages({
        "any.required": "Deduction Type is required.",
        "string.empty": "Deduction Type is required.",
    }),
    monthly_deduction:Joi.number().required().message({
        "any.required": "Monthly Deduction is required.",
        "number.empty": "Monthly Deduction is required.",
    }),
    loan_issue_date:Joi.date().required.messages({
        "date.base": "Loan Issue Date is required.",
        "any.required": "Loan Issue Date is required.",
    })
})