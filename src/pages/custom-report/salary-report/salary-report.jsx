import {
  Document,
  Page,
  Text,
  View,
} from "@react-pdf/renderer";
import React from "react";

import { formatIndianCurrency, getMonthInStringNotOneIndexBased } from "../../../utils/common";
import { logger } from "../../../utils/logger";
import { fonts, reportStyles } from "../report-style";
import ReportHeader1 from "../report-header1";
fonts();
function SalaryReportPdf({
  salaryReportPDFData,
  allowances,
  salaryReportSummary,
  organizationInfo
  // salaryReportPDFData
}) 
{
  logger.log(salaryReportPDFData, "999999")
  const hasNonZeroOTAmount = salaryReportPDFData.some(employee => employee.ot_amount !== 0);
  const hasNonZeroIncentive = salaryReportPDFData.some(employee => employee.incentive_amount !== 0);
  const hasNonZeroBonus = salaryReportPDFData.some(employee => employee.bonus_amount !== 0);
  const hasNonZeroOtherAmt = salaryReportPDFData.some(employee => employee.any_other_amt !== 0);
  const hasNonZeroAdvanceAmt = salaryReportPDFData.some(employee => employee?.advance_amount !== 0);
  const hasNonZeroCanteenAmt = salaryReportPDFData.some(employee => employee?.canteen !== 0);
  const hasNonZeroLoanAmt = salaryReportPDFData.some(employee => employee?.loan_advance !== 0);
  const hasNonZeroLabourLawAmt = salaryReportPDFData.some(employee => employee?.labour_welfare !== 0);

  return (
    <>
      <Document>
        <Page size="A4" orientation="landscape" style={reportStyles.page}>
          <ReportHeader1 organization_info= {organizationInfo}/>
          <Text style={reportStyles.pdfHeaderTableHeading}>
            Salary Report of {getMonthInStringNotOneIndexBased(salaryReportPDFData[0]?.month)} {salaryReportPDFData[0]?.year} (Form - B)
          </Text>
          <View style={reportStyles.pdfHeaderTable}>
              <View style={reportStyles.pdfHeaderBox}>
                <Text>Total Employee:</Text>
                <Text>{salaryReportSummary?.total_employee ? salaryReportSummary?.total_employee : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>Salaried Employee:</Text>
                <Text>{salaryReportSummary?.total_salaried_employees ? salaryReportSummary?.total_salaried_employees : '0'}</Text>©
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>Wages Employee:</Text>
                <Text>{salaryReportSummary?.total_wages_employees ? salaryReportSummary?.total_wages_employees : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>New Joining:</Text>
                <Text>{salaryReportSummary?.total_new_employees ? salaryReportSummary?.total_new_employees : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>Left In Service:</Text>
                <Text>{salaryReportSummary?.total_left_employees ? salaryReportSummary?.total_left_employees : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>Employee On Leave:</Text>
                <Text>{salaryReportSummary?.total_on_leave_employee ? salaryReportSummary?.total_on_leave_employee : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>EPF Member:</Text>
                <Text>{salaryReportSummary?.total_epf_member ? salaryReportSummary?.total_epf_member : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>ESI Member:</Text>
                <Text>{salaryReportSummary?.total_esi_member ? salaryReportSummary?.total_esi_member : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>Employee Under P-Tax :</Text>
                <Text>{salaryReportSummary?.total_ptax_under_employee ? salaryReportSummary?.total_ptax_under_employee : '0'}</Text>
              </View>


              <View style={reportStyles.pdfHeaderBox}>
                <Text>Total Gross Wages:</Text>
                <Text>₹{salaryReportSummary?.total_gross_wages ? salaryReportSummary?.total_gross_wages.toFixed(2) : '0'}</Text>
              </View>
              <View style={reportStyles.pdfHeaderBox}>
                <Text>ESI Covered Wages:</Text>
                <Text>₹{salaryReportSummary?.total_esi_covered_wages ? salaryReportSummary?.total_esi_covered_wages.toFixed(2) : '0'}</Text>
              </View>
              <View style={reportStyles.pdfHeaderBox}>
                <Text>ESI Not Covered Wages:</Text>
                <Text>₹{salaryReportSummary?.total_not_esi_covered_wages ? salaryReportSummary?.total_not_esi_covered_wages.toFixed(2) : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>EPF Cover  Wages:</Text>
                <Text>₹{salaryReportSummary?.total_epf_cover_gross_wages ? salaryReportSummary?.total_epf_cover_gross_wages.toFixed(2) : '0'}</Text>
              </View>
              <View style={reportStyles.pdfHeaderBox}>
                <Text>EPF Not Cover Wages:</Text>
                <Text>₹{salaryReportSummary?.total_epf_not_cover_gross_wages ? salaryReportSummary?.total_epf_not_cover_gross_wages.toFixed(2) : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>EPF Contribution:</Text>
                <Text>₹{salaryReportSummary?.total_epf_contribution ? salaryReportSummary?.total_epf_contribution.toFixed(2) : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>ESI Contribution:</Text>
                <Text>₹{salaryReportSummary?.total_esi_contribution ? salaryReportSummary?.total_esi_contribution.toFixed(2) : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>P-Tax Amount:</Text>
                <Text>₹{salaryReportSummary?.total_ptax_amount ? salaryReportSummary?.total_ptax_amount.toFixed(2) : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>Advance Amount:</Text>
                <Text>₹{salaryReportSummary?.total_advance_amount ? salaryReportSummary?.total_advance_amount.toFixed(2) : '0'}</Text>
              </View>

              <View style={reportStyles.pdfHeaderBox}>
                <Text>Net Pay:</Text>
                <Text>₹{salaryReportSummary?.total_net_amount_payable_after_deduction ? salaryReportSummary?.total_net_amount_payable_after_deduction.toFixed(2) : '0'}</Text>
              </View>
          </View>

          <View style={reportStyles.ReportTable}>
            <View style={reportStyles.ReportTh}>
              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "2%", borderRight: "1px solid #000" },
                ]}
              >
                SL NO
              </Text>
              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%",  borderRight: "1px solid #000" },
                ]}
              >
                E-CODE
              </Text>
              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "12%", borderRight: "1px solid #000" },
                ]}
              >
                NAME
              </Text>


              {/* <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "4%", textAlign:"center",  borderRight: "1px solid #000" },
                ]}
              >
                Employee Type
              </Text>

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "4%", textAlign:"center",  borderRight: "1px solid #000" },
                ]}
              >
                Salary Type
              </Text>

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%", textAlign:"center",  borderRight: "1px solid #000" },
                ]}
              >
                AMOUNT DRAWN AS
              </Text> */}

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "12%",textAlign:"center",   borderRight: "1px solid #000" },
                ]}
              >
                UAN
              </Text>

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "4%",textAlign:"center",   borderRight: "1px solid #000" },
                ]}
              >
                PRESENT DAYS
              </Text>

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "4%", textAlign:"center",  borderRight: "1px solid #000" },
                ]}
              >
                PAYABLE DAYS
              </Text>

              
                
                  <Text
                    style={[
                      reportStyles.ReportHeaderCell,
                      {  width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                    ]}
                  >
                    BASIC
                  </Text>
                  {allowances.map((item, index) => (
                    <>
                      <Text
                        style={[
                          reportStyles.ReportHeaderCell,
                          {  width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                        ]}
                        key={index}
                      >
                        {item.toUpperCase()}
                      </Text>
                    </>
                  ))}
                  {hasNonZeroOTAmount &&
                    <Text
                      style={[
                        reportStyles.ReportHeaderCell,
                        { width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      OT AMT
                    </Text>}
                  {hasNonZeroIncentive &&
                    <Text
                      style={[
                        reportStyles.ReportHeaderCell,
                        {  width: "5%",borderRight: "1px solid #000" },
                      ]}
                    >
                      INCENTIVES
                    </Text>}
                  {hasNonZeroBonus &&
                  <Text
                    style={[
                      reportStyles.ReportHeaderCell,
                      {  width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                    ]}ReportHeaderCell
                  >
                    BONUS
                  </Text>}
                  {hasNonZeroOtherAmt &&
                  <Text style={[reportStyles.ReportHeaderCell,{ width: "5%", textAlign:"right", borderRight: "1px solid #000" }]}>OTHER</Text>}

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%", textAlign:"right",   borderRight: "1px solid #000" },
                ]}
              >
                TOTAL EARING (A)
              </Text>

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%", textAlign:"right",  borderRight: "1px solid #000" },
                ]}
              >
                EE EPF
              </Text>
              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%", textAlign:"right",  borderRight: "1px solid #000" },
                ]}
              >
                EE ESI
              </Text>
              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%", textAlign:"right",  borderRight: "1px solid #000" },
                ]}
              >
                P-TAX
              </Text>
              {hasNonZeroAdvanceAmt &&
              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%", textAlign:"right",  borderRight: "1px solid #000" },
                ]}
              >
                ADV REPAYMENT
              </Text>}
              {hasNonZeroLoanAmt &&
              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  {  width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                ]}
              >
                LOAN RECOVERY AMT
              </Text>}
              {hasNonZeroCanteenAmt &&
              <Text style={[reportStyles.ReportHeaderCell, {  width: "5%", textAlign:"right", borderRight: "1px solid #000" }]}>
                CANTEEN
              </Text>}
              {hasNonZeroLabourLawAmt &&
              <Text style={[reportStyles.ReportHeaderCell,{ width: "5%", textAlign:"right", borderRight: "1px solid #000" }]}>
                LABOUR LAW
              </Text>}

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%", textAlign:"right",  borderRight: "1px solid #000" },
                ]}
              >
                TOTAL DEDUCT (B)
              </Text>

              <Text
                style={[
                  reportStyles.ReportHeaderCell,
                  { width: "5%", textAlign:"right",  borderRight: "1px solid #000" },
                ]}
              >
                NET PAY (A-B)
              </Text>
              <Text style={[reportStyles.ReportHeaderCell, { width: "4%" }]}>
                REMARKS
              </Text>
            </View>
            {salaryReportPDFData.map((item, index) => {
              const totalDeductionAmount = item?.total_deduction ?
                Math.round(
                  Number(item?.total_deduction) +
                  Number(item?.advance_amount) +
                  Number(item?.canteen) +
                  Number(item?.epf_arrear) +
                  Number(item?.any_other_deduction) +
                  Number(item?.tds)
                )
                : '--';
              const totalEarningAmount = (
                (Number(item?.gross_salary) +
                  Number(item?.bonus_amount) +
                  Number(item?.incentive_amount) +
                  Number(item?.gross_arrear) +
                  Number(item?.any_other_amt)).toFixed(2)
              )
              return (
                <>
                  <View style={reportStyles.ReportTd}>
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "2%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{index + 1}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "5%",  borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employee_code ? item?.employee_code : '--'}</Text>
                    </View>

                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "12%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employee_name ? item?.employee_name : '--'}</Text>
                    </View>

                    {/* <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "12%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employees?.department ? item?.employees?.department : '--'}</Text>
                    </View>

                    

                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "4%",textAlign:"center",  borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employees?.employment_type === "full_time" ? 'Parmanent' :
                        item?.employees?.employment_type === "probationary" ? 'Provision Period' :
                          item?.employees?.employment_type === "contractual" ? 'Contractual' :
                            item?.employees?.employment_type === "part_time" ? 'Part Time' : '--'}
                      </Text>
                    </View>

                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        {
                          maxWidth: "5%",
                          width: "5%",
                          textAlign:"center", 
                          borderRight: "1px solid #000",
                        },
                      ]}
                    >
                      <Text>{item?.employees?.salary_type ? item?.employees?.salary_type : '--'}</Text>
                    </View> */}

        

                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "12%", textAlign:"center", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employees?.uan_no ? item?.employees?.uan_no : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "4%",textAlign:"center", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.attendance?.present_days ? item?.attendance?.present_days : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "4%",textAlign:"center",  borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.payable_days ? item?.payable_days : '--'}</Text>
                    </View>

                   
                      <View
                        style={[
                          reportStyles.ReportTdCell,
                          { width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                        ]}
                      >
                        <Text>{item?.payable_basic_salary ? formatIndianCurrency(item?.payable_basic_salary) : '--'}</Text>
                      </View>
                      {allowances.map((allowanceName, index) => {
                        const allowanceData = item?.allowance.find(a => a.allowance_name === allowanceName);
                        return (
                          <View
                            key={index}
                            style={[
                              reportStyles.ReportTdCell,
                              { width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                            ]}
                          >
                            <Text>{allowanceData ? formatIndianCurrency(allowanceData.allowance_value) : '--'}</Text>
                          </View>
                        )
                      })}
                      {hasNonZeroOTAmount &&
                      <View
                        style={[
                          reportStyles.ReportTdCell,
                          { width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                        ]}
                      >
                        <Text>{item?.ot_amount ? formatIndianCurrency(item?.ot_amount) : '--'}</Text>
                      </View>}
                      {hasNonZeroIncentive &&
                      <View
                        style={[
                          reportStyles.ReportTdCell,
                          { width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                        ]}
                      >
                        <Text>{item?.incentive_amount ? formatIndianCurrency(item?.incentive_amount) : '--'}</Text>
                      </View>}
                      {hasNonZeroBonus &&
                      <View
                        style={[
                          reportStyles.ReportTdCell,
                          { width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                        ]}
                      >
                        <Text>{item?.bonus_amount ? formatIndianCurrency(item?.bonus_amount) : '--'}</Text>
                      </View>}
                      {hasNonZeroOtherAmt &&
                      <View
                        style={[
                          reportStyles.ReportTdCell,
                          { width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                        ]}
                      >
                        <Text>{item?.any_other_amt ? formatIndianCurrency(item?.any_other_amt) : '--'}</Text>
                      </View>}
                    

                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "5%",textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>
                        {formatIndianCurrency(totalEarningAmount)}
                      </Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        {width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >

                      <Text>{item?.epf_amount ? formatIndianCurrency(item?.epf_amount) : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        {width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.esi_amount ? formatIndianCurrency(item?.esi_amount) : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        {width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.pTaxAmount ? formatIndianCurrency(item?.pTaxAmount) : '--'}</Text>
                    </View>
                    {hasNonZeroAdvanceAmt &&
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        {width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.advance_amount ? formatIndianCurrency(item?.advance_amount) : '--'}</Text>
                    </View>}
                    {hasNonZeroLoanAmt &&
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        {width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.loan_advance ? formatIndianCurrency(item?.loan_advance) : '--'}</Text>
                    </View>}
                    {hasNonZeroCanteenAmt &&
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        {width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.canteen ? item?.canteen : '--'}</Text>
                    </View>}
                    {hasNonZeroLabourLawAmt &&
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        {width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.labour_welfare ? formatIndianCurrency(item?.labour_welfare) : '--'}</Text>
                    </View>}
                   
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "5%", textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>
                        {item?.total_deduction ? formatIndianCurrency(totalDeductionAmount) : '--'}
                      </Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportTdCell,
                        { width: "5%",textAlign:"right", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{formatIndianCurrency((Math.round(totalEarningAmount - totalDeductionAmount)))}</Text>
                    </View>
                    <View style={[reportStyles.ReportTdCell, { width: "4%" }]}>
                      <Text>{item?.remarks ? item?.remarks : '--'}</Text>
                    </View>
                  </View>
                </>
              )
            })}
          </View>
        </Page>
      </Document>
    </>
  )
};
export default SalaryReportPdf;
