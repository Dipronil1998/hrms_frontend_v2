export const DesignationHeaders = [
       { key: "slNo", label: "SL No.", isShortable: true, isVisible: true },

       {
              key: "department",
              label: "Department",
              align: "left",
              isShortable: true,
              isVisible: true,
       },

       {
              key: "designationName",
              label: "Designation",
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

export const DesignationRows = [
       {
              slNo: 1,
              status: "Active",
              department: "IT",
              designation: "Frontend Developer",
       },
       {
              slNo: 2,
              status: "Active",
              department: "HR",
              designation: "Resources",
       },
       {
              slNo: 3,
              status: "Inactive",
              department: "Analytics",
              designation: "Business Analytics",
       },

       {
              slNo: 4,
              status: "Inactive",
              department: "Consulting",
              designation: "Legal",
       },

       {
              slNo: 4,
              status: "Active",
              department: "Accounting",
              designation: "PPF Accounting",
       },

];
