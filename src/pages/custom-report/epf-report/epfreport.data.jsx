import { Avatar, Box, Flex, Typography } from "../../../ppui";

export const SalaryHeaders =(currentPage, rowsPerPage)=>[
  { 
    key: "slNo",
    label: "SL No.",
    isShortable: true,
    isVisible: true,
    getValue: (row, index) => currentPage * rowsPerPage + index + 1,
   },
  {
    key: "employee_name",
    label: "Employee Name",
    align: "left",
    isClickable: true,
    isShortable: false,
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
    key: "age",
    label: "Age As Per This Month",
    align: "center",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.employees?.age ? row?.employees?.age : '--',
  },
  {
    key: "epf_no",
    label: "EPF No.",
    align: "left",
    isShortable: false,
    isVisible: true,
    // isColumnSticky: "true",
    getValue: (row) => row?.employees?.epf_no ? row?.employees?.epf_no : '--',
  },
  {
    key: "uan_no",
    label: "UAN No.",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.employees?.uan_no ? row?.employees?.uan_no : '--',
  },
  // {
  //   key: "salary_type",
  //   label: "Amount Drawn As.",
  //   align: "center",
  //   isShortable: false,
  //   isVisible: true,
  //   getValue: (row) => row?.employees?.salary_type,
  // },
  {
    key: "gross_salary",
    label: "Gross Pay",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.gross_salary ? row?.gross_salary : '--',
  },
  {
    key: "epf_wages",
    label: "EPF Wages",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.epf_wages? row?.epf_wages : '--',
  },
  {
    key: "epf_wages",
    label: "EPS Wages",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.epf_wages? row?.epf_wages : '--',
  },
  {
    key: "epf_wages",
    label: "EDLI Wages",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.epf_wages ? row?.epf_wages : '--',
  },
  {
    key: "remarks",
    label: "Employee Contribution",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.epf_amount? row?.epf_amount : '--',
  },
  {
    key: "remarks",
    label: "Employeer Contribution (EPS)",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => {
      const employerEPSPercentage = Number((row?.epf_wages * 8.33) / 100).toFixed(2);
      const employerEPSAmount = employerEPSPercentage <= 1250 ? employerEPSPercentage : 1250;
      return employerEPSAmount;
    },
  },
  {
    key: "remarks",
    label: "Employeer Contribution (EPF)",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => {
      const employerEPSPercentage = Number((row?.epf_wages * 8.33) / 100).toFixed(2);
      const employerEPSAmount = employerEPSPercentage <= 1250 ? employerEPSPercentage : 1250;
      const employerEPFAmount = Number(row?.ee_epf_amount - employerEPSAmount).toFixed(2)
      return employerEPFAmount;
    },
  },
  {
    key: "epf_arrear",
    label: "EPF Arear",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.epf_arrear? row?.epf_arrear : '--',
  },
  {
    key: "remarks",
    label: "Remarks",
    align: "left",
    isShortable: false,
    isVisible: true,
    getValue: (row) => row?.remarks? row?.remarks : '--',
  },
];

export const SalaryRows = [
  {
    slNo: 1,
    employeeName: "Barun Sharma",
    uan: "1234567890",
    epfWages: "1500",
    eeContribution: "2000",
    remarks: "-",
    age: "26",
  },
];

