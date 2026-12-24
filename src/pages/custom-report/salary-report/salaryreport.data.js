import { Avatar, Box, Flex, Typography } from "../../../ppui";

export const SalaryHeaders = (currentPage, rowsPerPage) => [
  {
    key: "salary_id",
    label: "SL No.",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => currentPage * rowsPerPage + index + 1,
  },
  {
    key: "employee_name",
    label: "Employee Name",
    align: "left",
    isShortable: true,
    isVisible: true,
    isColumnSticky: "true",
    getValue: (rows) => (
      <>
        <Flex alignItems="center">
          <Avatar
            className={"avatarHover"}
            size="sm"
            color="secondary"
            initials={`${rows.employee_name.trim().substring(0, 1).toUpperCase()}`} // Join the initials with a dot
            sx={{ marginInlineEnd: "0.625rem" }}
          />
          <Box>
            {rows.employee_name}
            <Typography
              color={"default"}
              colorVariant={"light"}
              variant={"body2"}
              mb={"0"}
            >
              #{rows.employee_code}
            </Typography>
          </Box>
        </Flex>
      </>
    ),
  },
  {
    key: "month_days",
    label: "Month Days",
    align: "left",
    isShortable: false,
    isVisible: true,
  },
  {
    key: "present_days",
    label: "Present Days",
    align: "left",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.attendance?.present_days
  },
  
  {
    key: "payable_days",
    label: "Payable Days",
    align: "left",
    isShortable: false,
    isVisible: true,
  },


  {
    key: "ncp_days",
    label: "NCP Days",
    align: "left",
    isShortable: false,
    isVisible: true,
  },

  {
    key: "CTC_salary",
    label: "CTC",
    align: "right",
    isShortable: false,
    isVisible: true,
  },

  {
    key: "basic_salary",
    label: "Basic Salary",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.payable_basic_salary
  },
  {
    key: "allowance",
    label: "Allowance",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => {
      const totalAllowance = row.allowance.reduce(
        (sum, allowance) => sum + allowance.allowance_value,
        0
      );
      return totalAllowance.toFixed(2);
    },
  },
  {
    key: "gross_salary",
    label: "Gross Salary",
    align: "right",
    isShortable: false,
    isVisible: true,
  },

  {
    key: "ot_amount",
    label: "OT Amount",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.ot_amount,
  },
  {
    key: "bonus_amount",
    label: "Bonus",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.bonus_amount,
  },
  {
    key: "incentive_amount",
    label: "Incentive",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.incentive_amount,
  },
  {
    key: "gross_arrear",
    label: "Gross Arrear",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.gross_arrear,
  },
  {
    key: "otherearning",
    label: "Other Earnings",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.any_other_amt,
  },
  {
    key: "totalearning",
    label: "Total Earnings",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) =>
      Number(row?.gross_salary) +
      Number(row?.bonus_amount) +
      Number(row?.incentive_amount) +
      Number(row?.gross_arrear) +
      Number(row?.any_other_amt),
  },
  {
    key: "epf_amount",
    label: "EPF",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.epf_amount,
  },
  {
    key: "esi_amount",
    label: "ESI",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.esi_amount,
  },
  {
    key: "pTaxAmount",
    label: "P-TAX",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.pTaxAmount,
  },
  {
    key: "canteen",
    label: "Canteen",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.canteen,
  },
  {
    key: "tds",
    label: "TDS",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.tds,
  },
  {
    key: "advance_amount",
    label: "Advance Amount",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.advance_amount,
  },
  {
    key: "loan_advance",
    label: "Loan Emi",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.loan_advance,
  },
  {
    key: "epf_arrear",
    label: "EPF Arrear",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.epf_arrear,
  },
  {
    key: "esic_arrear",
    label: "ESI Arrear",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.esic_arrear,
  },
  {
    key: "any_other_deduction",
    label: "Other Deduction",
    align: "right",
    isShortable: false,
    isVisible: "",
    getValue: (row) => row?.any_other_deduction,
  },
  {
    key: "labour_welfare",
    label: "Labour Welfare",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.labour_welfare,
  },
  {
    key: "total_deduction",
    label: "Total Deduction",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) =>
      Math.round(
        Number(
            row?.total_deduction + 
            row?.canteen + 
            row?.advance_amount + 
            row?.epf_arrear + 
            row?.esic_arrear + 
            row?.any_other_deduction
        )
      ),
  },
  {
    key: "payable_salary",
    label: "Net Payable Salary",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.payable_salary,
  },
  {
    key: "remarks",
    label: "Remarks",
    align: "left",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.remarks,
  },
];

export const SalaryRows = [
  {
    slNo: 1,
    name: "Arjun Sharma",
    employeecode: "EMP009",
    uan: "123456789012",
    esino: "987654321",
    TotalPayable: "25",
    epfwages: "₹50,000",
    esicwages: "₹45,000",
    otamount: "₹2,000",
    ptaxamount: "₹1,500",
    totaldeduction: "₹3,500",
    netpayable: "₹76,500",
    remarks: "On Time",
  },

  {
    slNo: 2,
    name: "Jane Smith",
    employeecode: "EMP005",
    uan: "123456789012",
    esino: "987654321",
    TotalPayable: "25",
    epfwages: "₹50,000",
    esicwages: "₹45,000",
    otamount: "₹2,000",
    ptaxamount: "₹1,500",
    totaldeduction: "₹3,500",
    netpayable: "₹76,500",
    remarks: "Late 1 Day",
  },

  {
    slNo: 3,
    name: "Arjun Sharma",
    employeecode: "EMP003",
    uan: "123456789012",
    esino: "987654321",
    TotalPayable: "25",
    epfwages: "₹50,000",
    esicwages: "₹45,000",
    otamount: "₹2,000",
    ptaxamount: "₹1,500",
    totaldeduction: "₹3,500",
    netpayable: "₹76,500",
    remarks: "On Time",
  },

  {
    slNo: 4,
    name: "Jane Smith",
    employeecode: "EMP004",
    uan: "123456789012",
    esino: "987654321",
    TotalPayable: "25",
    epfwages: "₹50,000",
    esicwages: "₹45,000",
    otamount: "₹2,000",
    ptaxamount: "₹1,500",
    totaldeduction: "₹3,500",
    netpayable: "₹76,500",
    remarks: "Late 1 Day",
  },

  {
    slNo: 5,
    name: "Arjun Sharma",
    employeecode: "EMP005",
    uan: "123456789012",
    esino: "987654321",
    TotalPayable: "25",
    epfwages: "₹50,000",
    esicwages: "₹45,000",
    otamount: "₹2,000",
    ptaxamount: "₹1,500",
    totaldeduction: "₹3,500",
    netpayable: "₹76,500",
    remarks: "On Time",
  },

  {
    slNo: 6,
    name: "Jane Smith",
    employeecode: "EMP006",
    uan: "123456789012",
    esino: "987654321",
    TotalPayable: "25",
    epfwages: "₹50,000",
    esicwages: "₹45,000",
    otamount: "₹2,000",
    ptaxamount: "₹1,500",
    totaldeduction: "₹3,500",
    netpayable: "₹76,500",
    remarks: "Late 1 Day",
  },
];
