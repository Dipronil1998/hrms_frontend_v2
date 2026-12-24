

export const DepartmentHeaders = [
       { key: "slNo", label: "SL No.", isShortable: true, isVisible: true },

       {
              key: "department",
              label: "Department",
              align: "left",
              isShortable: true,
              isVisible: true,
       },

       {
              key: "status",
              label: "Status",
              align: "left",
              isClickable: false,
              isShortable: true,
              isVisible: false,
       },
];

export const DepartmentRows = [
       {
              slNo: 1,
              status: "Active",
              department: "IT",
       },
       {
              slNo: 2,
              status: "Active",
              department: "HR",
       },
       {
              slNo: 3,
              status: "Inactive",
              department: "Analytics",
       },

       {
              slNo: 4,
              status: "Inactive",
              department: "Consulting",
       },

       {
              slNo: 4,
              status: "Active",
              department: "Accounting",
       },

];
