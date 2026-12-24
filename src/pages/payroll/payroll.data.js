/* eslint-disable no-unused-vars */
import { Avatar, Box, Flex, Typography } from "../../ppui";

export const headers = (currentPage, rowsPerPage) => [
  { 
    key: "salary_id", 
    label: "SL No.", 
    isShortable: true, 
    isVisible: true,
    getValue: (row, index) => currentPage * rowsPerPage + index + 1,
  },
  {
    key: "employee_name",
    label: "Employee Name",
    isClickable: true,
    isShortable: true,
    isVisible: true,
    isColumnSticky: "true",
    getValue: (rows,) => (
      <>
        <Flex alignItems="center" >
          <Avatar
            className={"avatarHover"}
            size="xs"
            color="secondary"
            initials={`${rows.employee_name.trim().substring(0, 1).toUpperCase()}`} 
            sx={{ marginInlineEnd: "0.625rem" }}
          />
          <Box >
            
            {rows.employee_name}
            <Typography
              color={"default"}
              colorVariant={"light"}
              variant={"body3"}
              mb={"0"}
            >
              #{rows.employee_code}
            </Typography>
          </Box>
        </Flex>
      </>
    ),
  },

  // { key: "salarytype", label: "Salary Type", align: "left", isShortable: true,  },+
  { key: "month_days", label: "Month Days", align: "left", isShortable: false,  isVisible: false, },
  { key: "payable_days", label: "Payable Days", align: "left", isShortable: true, isVisible: true,  },
  { key: "ncp_days", label: "NCP Days", align: "left", isShortable: false,isVisible: false,   },
  { key: "CTC_salary", label: "CTC", align: "right", isShortable: true,isVisible: true, },
  { key: "payable_basic_salary", label: "Basic Salary", align: "right", isShortable: true,isVisible: true,},
  { key: "allowance", label: "Allowance", align: "right", isShortable: false,isVisible: false, getValue: (row, index) =>{
    const totalAllowance = row.allowance.reduce((sum, allowance) => sum + allowance.allowance_value, 0);
    return totalAllowance.toFixed(2);
} },
  { key: "gross_salary", label: "Gross Salary", align: "right",isShortable: true,isVisible: true, },
  { key: "ot_amount", label: "OT Amount", align: "right",isShortable: false,isVisible: false, getValue: (row, index) => row?.ot_amount },
  { key: "bonus_amount", label: "Bonus", align: "right", isShortable: false,isVisible: "", getValue: (row, index) => row?.bonus_amount },
  { key: "incentive_amount", label: "Incentive", align: "right", isShortable: false, isVisible: "",getValue: (row, index) => row?.incentive_amount },
  { key: "gross_arrear", label: "Gross Arrear", align: "right", isShortable: false,isVisible: "", getValue: (row, index) => row?.gross_arrear },
  { key: "otherearning", label: "Other Earnings", align: "right", isShortable: false,isVisible:"",getValue: (row, index) => row?.any_other_amt  },
  { key: "totalearning", label: "Total Earnings", align: "right", isShortable: false, isVisible:false,getValue: (row, index) => Number(row?.gross_salary)+Number(row?.bonus_amount)+Number(row?.incentive_amount)+Number(row?.gross_arrear)+Number(row?.any_other_amt)},
  { key: "epf_amount", label: "EPF", align: "right", isShortable: false,isVisible:false, getValue: (row, index) => row?.epf_amount   },
  { key: "esi_amount", label: "ESI", align: "right", isShortable: false,isVisible:false,getValue: (row, index) => row?.esi_amount   },
  { key: "pTaxAmount", label: "P-TAX", align: "right", isShortable: false,isVisible:false,getValue: (row, index) => row?.pTaxAmount    },
  { key: "canteen", label: "Canteen", align: "right", isShortable: false,isVisible:"",getValue: (row, index) => row?.canteen    },
  { key: "tds", label: "TDS", align: "right", isShortable: false,isVisible:"",getValue: (row, index) => row?.tds    },
  { key: "advance_amount", label: "Advance Amount", align: "right", isShortable: false,isVisible:"",getValue: (row, index) => row?.advance_amount   },
  { key: "loan_advance", label: "Loan Emi", align: "right", isShortable: false,isVisible:"",getValue: (row, index) => row?.loan_advance   },
  { key: "epf_arrear", label: "EPF Arrear", align: "right", isShortable: false,isVisible:"",getValue: (row, index) => row?.epf_arrear   },
  { key: "esic_arrear", label: "ESI Arrear", align: "right", isShortable: false,isVisible:"",getValue: (row, index) => row?.esic_arrear   },
  { key: "any_other_deduction", label: "Other Deduction", align: "right", isShortable: false,isVisible:"",getValue: (row, index) => row?.any_other_deduction   },
  { key: "total_deduction", label: "Total Deduction", align: "right", isShortable: false,isVisible:false,getValue: (row, index) => 
    Math.round(
        Number(
            row?.total_deduction + 
            row?.canteen + 
            row?.advance_amount + 
            row?.epf_arrear + 
            row?.esic_arrear + 
            row?.any_other_deduction
        )
    ) },
  { key: "payable_salary", label: "Net Payable Salary", align: "right",   isShortable: true,isVisible:true,getValue: (row, index) => row?.payable_salary },
  { key: "remarks", label: "Remarks", align: "left", isShortable: false,isVisible:true,getValue: (row, index) => row?.remarks   },
];


