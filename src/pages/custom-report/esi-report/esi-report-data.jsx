/* eslint-disable no-unused-vars */
import { Avatar, Box, Flex, Typography } from "../../../ppui";
export const SalaryHeaders =(currentPage, rowsPerPage)=> [
  {
    key: "salary_id",
    label: "SL No.",
    isShortable: true,
    isVisible: true,
    // getValue: (row, index) => (index + 1)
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
    align: "left",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.employees?.age? row?.employees?.age : "--",
  },
  {
    key: "employee_code",
    label: "Employee Code",
    align: "left",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.employees?.employee_code? row?.employees?.employee_code : "--",
  },
  {
    key: "esi_insurance_no",
    label: "ESIC Insurance Number",
    isShortable: false,
    isVisible: true,
    // isColumnSticky: "true",
    getValue: (row, index) => row?.employees?.esi_insurance_no? row?.employees?.esi_insurance_no : "--",
  },
  {
    key: "uan_no",
    label: "UAN No.",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.employees?.uan_no ? row?.employees?.uan_no : "--",
  },
  // {
  //   key: "eeContribution",
  //   label: "Amount Drawn As.",
  //   align: "right",
  //   isShortable: false,
  //   isVisible: true,
  // },
  

  {
    key: "gross_salary",
    label: "Gross Pay",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.gross_salary ? row?.gross_salary : "--",
  },
  {
    key: "esi_wages",
    label: "ESI Wages",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.esi_wages ? row?.esi_wages : "--",
  },

  // {
  //   key: "remarks",
  //   label: "EDLI Wages",
  //   align: "right",
  //   isShortable: false,
  //   isVisible: true,
  // },
  {
    key: "esi_amount",
    label: "Employee Contribution",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.esi_amount ? row?.esi_amount : "--",
  },
  {
    key: "ee_esi_amount",
    label: "Employeer Contribution",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.ee_esi_amount ? row?.ee_esi_amount : "--",
  },

  {
    key: "esic_arrear",
    label: "ESI Arear",
    align: "right",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.esic_arrear ? row?.esic_arrear : "--",
  },
  {
    key: "remarks",
    label: "Remarks",
    align: "left",
    isShortable: false,
    isVisible: true,
    getValue: (row, index) => row?.remarks ? row?.remarks : "--",
  },
];

// export const SalaryRows = [
//   {
//     slNo: 1,
//     employeeName: "Barun Sharma",
//     uan: "1234567890",
//     epfWages: "1500",
//     eeContribution: "2000",
//     remarks: "N/A",
//     age: "26",
//   },


// ];

