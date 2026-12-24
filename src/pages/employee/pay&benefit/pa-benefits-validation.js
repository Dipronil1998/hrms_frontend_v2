import Joi from "joi";

export const PAY_AND_BENEFITS_VALIDATION = Joi.object({
  salary_type: Joi.string()
    .valid("salary", "wages")
    .required()
    .label("Salary Type"),
  
  salary_known: Joi.string()
    .valid("basic_salary", "ctc_salary")
    .required()
    .label("Salary Known"),
  
  basic_percentage: Joi.number()
    .min(0)
    .max(100)
    .required()
    .label("Basic Percentage"),
  
  basic_salary: Joi.number()
    .positive()
    .precision(2)
    .required()
    .label("Basic Salary"),
  
  gross_salary: Joi.number()
    .positive()
    .precision(2)
    .required()
    .label("Gross Salary"),
  
  ctc_salary: Joi.number()
    .positive()
    .precision(2)
    .required()
    .label("CTC Salary"),
  
  payment_mode: Joi.string()
    .valid("account_transfer", "cheque", "cash")
    .required()
    .label("Payment Mode"),
  
  ot_rate: Joi.number()
    .positive()
    .precision(2)
    .max(100)
    .label("OT Rate"),
  
  labour_welfare_fund: Joi.string()
    .valid("Yes", "No")
    .required()
    .label("Labour Welfare Fund"),
  
  wages_type: Joi.string()
    .valid("days", "hours", "pieces")
    .required()
    .label("Wage Type"),
  
  wages_rate: Joi.number()
    .positive()
    .precision(2)
    .required()
    .label("Wage Rate"),
  
  wages_payment_mode: Joi.string()
    .valid("weekly", "fortnight_pay", "monthly")
    .required()
    .label("Payment Schedule"),
  
  wages_day: Joi.number()
    .integer()
    .min(1)
    .max(31)
    .required()
    .label("Wage Days"),
});
