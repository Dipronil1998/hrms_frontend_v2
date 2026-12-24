// src/GlobalTable/GlobalTable.stories.js
import React from "react";
import GlobalTable from "../components/global-table";


// Sample data for the table
const headers = [
  { key: "name", label: "Name", isShortable: true, isClickable: true },
  { key: "employeeCode", label: "Employee Code", isShortable: true },
  { key: "status", label: "Status", isShortable: true },
  { key: "url", label: "Profile URL", isVisible: false }, // Example of a hidden column
];

const rows = [
  {
    id: 1,
    name: "Arjun Sharma",
    employeeCode: "EMP001",
    status: "Active",
    url: "/profile/1",
  },
  {
    id: 2,
    name: "Riya Gupta",
    employeeCode: "EMP002",
    status: "Inactive",
    url: "/profile/2",
  },
  {
    id: 3,
    name: "Sanjay Verma",
    employeeCode: "EMP003",
    status: "Pending",
    url: "/profile/3",
  },
  {
    id: 4,
    name: "Priya Singh",
    employeeCode: "EMP004",
    status: "Draft",
    url: "/profile/4",
  },
  {
    id: 5,
    name: "Rahul Mehta",
    employeeCode: "EMP005",
    status: "Active",
    url: "/profile/5",
  },
  {
    id: 6,
    name: "Anita Kumar",
    employeeCode: "EMP006",
    status: "Inactive",
    url: "/profile/6",
  },
  // Add more rows as needed for testing
];

export default {
  title: "GlobalTable",
  component: GlobalTable,
};

const Template = (args) => <GlobalTable {...args} />;

export const Default = Template.bind({});
Default.args = {
  headers,
  rows,
  ActiveSort: true,
  searchBox: true,
  columnManagement: true,
};
