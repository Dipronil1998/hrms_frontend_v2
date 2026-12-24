import React, { useEffect, useState } from "react";
import { TbCalendarTime, TbCash, TbDeviceDesktopAnalytics, TbMessage2Dollar, TbReportAnalytics, TbUserCog, TbUsersGroup } from "react-icons/tb";
import Logo from "../../assets/svgs/logo";
import { useAuthContext } from "../../context/authContext";
import { useOrganizationContext } from "../../context/organization-context";
import { MENU_ORAGNIZATION_LIST } from "./constant";
import NavItem from "./nav-item";
import {
  Brand, BrandWrapper, NavPart, NavStyle, NavWrapper,
} from "./style";


function Menu({ isNavActive }) {
  const { orgDetails, organizationProfileLoading } = useAuthContext();
  const [sidebarList, setSidebarList] = useState([]);
  const [expandedItem, setExpandedItem] = useState(null); // Store the currently expanded item
  const { orgConfigationDetails } = useOrganizationContext()
  useEffect(() => {
    setSidebarList(MENU_ORAGNIZATION_LIST);
  }, [orgDetails?.org_name]);

  useEffect(() => {
    setSidebarList(MENU_ORAGNIZATION_LIST);
  }, [orgConfigationDetails]);


  if (organizationProfileLoading) {
    return <p>Loading.......... </p>;
  }

  return (
    <NavWrapper className={isNavActive ? "navCollapse" : ""}>
      <BrandWrapper>
        <Brand to={"/"}>
          <Logo />
        </Brand>
      </BrandWrapper>
      <NavPart className={isNavActive ? "navCollapse" : ""}>
        <NavStyle>
          {/* Dashboard */}
          <NavItem
            icon={<TbDeviceDesktopAnalytics />}
            title="Dashboard"
            to="/dashboard"
            isNavActive={isNavActive}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          />

          {/* Organization */}
          <NavItem
            icon={<TbUsersGroup />}
            title="Organization"
            links={sidebarList}
            isNavActive={isNavActive}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          />

          {/* Employee */}
          <NavItem
            icon={<TbUserCog />}
            title="Employee"
            links={[
              // { to: "/employee", label: "Create Employee" },
              { to: "/employee-list", label: "Employee List" },
              { to: "/employee-onboarding", label: "Onboarding Employee" },
              // { to: "/employee-permanent", label: "Permanent Employee" },
              // { to: "/employee-probation", label: "Probation Period"},
              // { to: "/employee-exit", label: "Exit Employee"},
              { to: "/employee-inactive", label: "Inactive Employee"},
            ]}
            isNavActive={isNavActive}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          />

          {/* Leave & Attendance */}
          <NavItem
            icon={<TbCalendarTime />}
            title="Leave & Attendance"
            links={[
              { to: "/attendance", label: "Attendance" },
              { to: "/time-tracking", label: "Time Tracking",class:"disable" },
              { to: "/leave-manage", label: "Employee Leave Manage" },
              // ...(orgConfigationDetails?.ot_application
              //   ? [{ to: "/overtime", label: "Overtime Tracking" }] 
              //   : []), 
              { to: "/overtime", label: "Overtime Tracking" }
            ]}
            isNavActive={isNavActive}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          />

          {/* Payroll */}
          <NavItem
            icon={<TbCash />}
            title="Payroll"
            to="/payroll"
            isNavActive={isNavActive}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          />

          {/* Loan */}
          <NavItem
            icon={<TbMessage2Dollar />}
            title="Loan"
            to="/loan-list"
            isNavActive={isNavActive}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          />

          {/* Custom Report */}
          <NavItem
            icon={<TbReportAnalytics />}
            title="Custom Report"
            links={[
              { to: "/attendance-report", label: "Attendance Report"},
              { to: "/salary-wages-report", label: "Salary / Wages Report" },
              { to: "/salary-report", label: "Salary Report" },
              { to: "/wages-report", label: "Wages Report" },
              { to: "/epf-report", label: "EPF Report" },
              { to: "/esi-report", label: "ESI Report"},
              { to: "/pay-slip-report", label: "Pay Slip Report" },
              // { to: "/loan-report", label: "Loan Report" ,class:"disable"},
              // { to: "/p-tax-report", label: "P-Tax Report" ,class:"disable"},
              // { to: "/pay-acquiescence-report", label: "Pay Acquiescence Report" ,class:"disable"},
            ]}
            isNavActive={isNavActive}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          />
           {/* <NavItem
            icon={<TbDeviceDesktopAnalytics />}
            title="Elements"
            to="/elements"
            isNavActive={isNavActive}
            expandedItem={expandedItem}
            setExpandedItem={setExpandedItem}
          /> */}
        </NavStyle>
      </NavPart>
    </NavWrapper>
  );
}

export default Menu;
