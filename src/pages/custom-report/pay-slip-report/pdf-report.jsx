// PayslipPdf.js
import {
  Document,
  Page,
  Text,
  View,
} from "@react-pdf/renderer";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";

// import ReportHeader from "../report-header";
import { fonts, reportStyles } from "../report-style";
import { numberToWords } from "../../../helper/numberToWords";
import ReportHeader1 from "../report-header1";
// import { formatIndianCurrency } from "../../../utils/common";
fonts();

const PayslipPdf = ({ payslipReportData }) => {
  const [ipAddress, setIpAddress] = useState("");

  useEffect(() => {
    fetch("https://api64.ipify.org?format=json")
      .then(response => response.json())
      .then(data => setIpAddress(data.ip))
      .catch(error => console.error("Error fetching IP:", error));
  }, []);

  const totalEarnings =
    (parseFloat(payslipReportData?.payable_basic_salary) || 0) +
    (parseFloat(payslipReportData?.ot_amount) || 0) +
    (parseFloat(payslipReportData?.bonus_amount) || 0) +
    (parseFloat(payslipReportData?.incentive_amount) || 0) +
    (parseFloat(payslipReportData?.gross_arrear) || 0) +
    (parseFloat(payslipReportData?.any_other_amt) || 0) +
    (payslipReportData?.allowance?.reduce((sum, allowance) => sum + (parseFloat(allowance?.allowance_value) || 0), 0) || 0);

  const totalEarningsYTD =
    (parseFloat(payslipReportData?.payable_basic_salary_YTD) || 0) +
    (parseFloat(payslipReportData?.ot_amount_YTD) || 0) +
    (parseFloat(payslipReportData?.bonus_amount_YTD) || 0) +
    (parseFloat(payslipReportData?.incentive_amount_YTD) || 0) +
    (parseFloat(payslipReportData?.gross_arrear) || 0) +
    (parseFloat(payslipReportData?.any_other_amt_YTD) || 0) +
    (payslipReportData?.allowances_YTD?.reduce(
      (sum, allowance) => sum + (parseFloat(allowance?.allowance_value_YTD) || 0),
      0
    ) || 0);

  const totalDeductions =
    (parseFloat(payslipReportData?.epf_amount) || 0) +
    (parseFloat(payslipReportData?.esi_amount) || 0) +
    (parseFloat(payslipReportData?.pTaxAmount) || 0) +
    (parseFloat(payslipReportData?.canteen) || 0) +
    (parseFloat(payslipReportData?.tds) || 0) +
    (parseFloat(payslipReportData?.advance_amount) || 0) +
    (parseFloat(payslipReportData?.loan_advance) || 0) +
    (parseFloat(payslipReportData?.epf_arrear) || 0) +
    (parseFloat(payslipReportData?.esic_arrear) || 0) +
    (parseFloat(payslipReportData?.any_other_deduction) || 0);

  const netSalary = totalEarnings - totalDeductions;

  return (
    <Document>
      <Page size="A4" orientation="portrait" style={reportStyles.page}>
        <ReportHeader1 organization_info={payslipReportData?.organization_info} />
        <Text style={reportStyles.pdfHeaderTableHeading}>{payslipReportData?.employee_name ? payslipReportData?.employee_name : 'N/A'}</Text>
        <View style={reportStyles.pdfHeaderTable}>
          <View style={[reportStyles.pdfHeaderTableBx, reportStyles.RightBorder, reportStyles.PaddingRight]}>
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>Emp Code:</Text>
              <Text>{payslipReportData?.employee_code}</Text>
            </View>
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>Department:</Text>
              <Text>{payslipReportData?.employees?.department ? payslipReportData?.employees?.department : "--"}</Text>
            </View>
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>Designation:</Text>
              <Text>{payslipReportData?.employees?.designation ? payslipReportData?.employees?.designation : "--"}</Text>
            </View>
            {/* {payslipReportData?.} */}
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>DOJ:</Text>
              <Text>{payslipReportData?.employees?.join_date}</Text>
            </View>
          </View>
          <View style={[reportStyles.pdfHeaderTableBx, reportStyles.RightBorder, reportStyles.PaddingHorizontal]}>
            {payslipReportData?.employees?.document_type &&
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text style={reportStyles.TextBold}>Pan No:</Text>
                <Text>{payslipReportData?.employees?.document_number ? payslipReportData?.employees?.document_number : "--"}</Text>
              </View>}
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>UN No:</Text>
              <Text>{payslipReportData?.employees?.uan_no ? payslipReportData?.employees?.uan_no : "--"}</Text>
            </View>
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>ESI No:</Text>
              <Text>{payslipReportData?.employees?.esic_insurance_number ? payslipReportData?.employees?.esic_insurance_number : "--"}</Text>
            </View>
            {payslipReportData?.employees?.epf_id_ac_no &&
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text style={reportStyles.TextBold}>PF Code:</Text>
                <Text>{payslipReportData?.employees?.epf_id_ac_no}</Text>
              </View>
            }
          </View>
          <View style={[reportStyles.pdfHeaderTableBx, reportStyles.PaddingLeft]}>
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>Organization Branch:</Text>
              <Text>{payslipReportData?.employees?.branch_name}</Text>
            </View>
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>Bank Name:</Text>
              <Text>{payslipReportData?.employees?.bank_name ? payslipReportData?.employees?.bank_name : "--"}</Text>
            </View>
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>A/C N0:</Text>
              <Text>{payslipReportData?.employees?.account_number ? payslipReportData?.employees?.account_number : "--"}</Text>
            </View>
            <View style={reportStyles.HeaderTableBxWrap}>
              <Text style={reportStyles.TextBold}>IFSC Code:</Text>
              <Text>{payslipReportData?.employees?.ifsc_code ? payslipReportData?.employees?.ifsc_code : "--"}</Text>
            </View>
          </View>
        </View>

        <View style={reportStyles.pdfSummaryBox}>
          <View>
            <Text>Month Days</Text>
            <Text style={[reportStyles.TextBold, reportStyles.TextTwelve]}>{payslipReportData?.attendance_info?.month_days}</Text>
          </View>
          <View>
            <Text>Payable days</Text>
            <Text style={[reportStyles.TextBold, reportStyles.TextTwelve]}>{payslipReportData?.attendance_info?.payable_days}</Text>
          </View>
          <View>
            <Text>NCP days</Text>
            <Text style={[reportStyles.TextBold, reportStyles.TextTwelve]}>{payslipReportData?.attendance_info?.ncp_days ? payslipReportData?.attendance_info?.ncp_days : 0}</Text>
          </View>
          <View>
            <Text>Weekly off</Text>
            <Text style={[reportStyles.TextBold, reportStyles.TextTwelve]}>{payslipReportData?.attendance_info?.total_weekly_off}</Text>
          </View>
          <View>
            <Text>Holidays</Text>
            <Text style={[reportStyles.TextBold, reportStyles.TextTwelve]}>{payslipReportData?.attendance_info?.declared_holiday}</Text>
          </View>
          <View>
            <Text>Leave</Text>
            <Text style={[reportStyles.TextBold, reportStyles.TextTwelve]}>{payslipReportData?.attendance_info?.total_payable_leave}</Text>
          </View>
          {payslipReportData?.attendance_info?.ot_hours &&
            <View>
              <Text>OT Hour</Text>
              <Text style={[reportStyles.TextBold, reportStyles.TextTwelve]}>{payslipReportData?.attendance_info?.ot_hours}</Text>
            </View>}
        </View>
        <View style={reportStyles.pdfSalaryOverview}>
          <View style={reportStyles.pdfSalaryInfo}>
            <View style={reportStyles.pdfSalaryOverviewHeading}>
              <Text>Earning Part</Text>
              <View style={[reportStyles.pdfSalaryOverviewAmmount, { fontSize: "10px" }]}>
                <Text style={reportStyles.pdfSalaryOverviewValue}>Monthly</Text>
                <Text style={reportStyles.pdfSalaryOverviewValue}>YTD</Text>
              </View>
            </View>
            {payslipReportData?.payable_basic_salary &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Basic Salary</Text>
                <View style={reportStyles.pdfSalaryOverviewAmmount}>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{(payslipReportData?.payable_basic_salary ?? 0).toFixed(2)}</Text>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{(payslipReportData?.payable_basic_salary_YTD ?? 0).toFixed(2)}</Text>
                </View>
              </View>}

            {payslipReportData?.allowance?.length > 0 &&
              payslipReportData.allowance.map((allowance, index) => {
                // Find the corresponding YTD allowance value
                const ytdAllowance = payslipReportData?.allowances_YTD?.find(
                  (ytd) => ytd.allowance_name === allowance.allowance_name
                );

                return (
                  <View key={index} style={reportStyles.pdfSalaryOverviewDetails}>
                    <Text>{allowance?.allowance_name}</Text>
                    <View style={reportStyles.pdfSalaryOverviewAmmount}>
                      <Text style={reportStyles.pdfSalaryOverviewValue}>
                        ₹{(allowance?.allowance_value ?? 0).toFixed(2)}
                      </Text>
                      <Text style={reportStyles.pdfSalaryOverviewValue}>
                        ₹{(ytdAllowance?.allowance_value_YTD ?? 0).toFixed(2)}
                      </Text>
                    </View>
                  </View>
                );
              })
            }


            <View style={reportStyles.pdfSalaryOverviewDetails}>
              <Text>OT Amount</Text>
              <View style={reportStyles.pdfSalaryOverviewAmmount}>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.ot_amount}</Text>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.ot_amount_YTD}</Text>
              </View>
            </View>
            {payslipReportData?.bonus_amount &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Bonus</Text>
                <View style={reportStyles.pdfSalaryOverviewDetails}>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.bonus_amount}</Text>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.bonus_amount_YTD}</Text>
                </View>
              </View>}
            {payslipReportData?.incentive_amount &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Incentive</Text>
                <View style={reportStyles.pdfSalaryOverviewDetails}>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.incentive_amount}</Text>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.incentive_amount_YTD}</Text>
                </View>
              </View>}

            {payslipReportData?.any_other_amt &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Other Earnings</Text>
                <View style={reportStyles.pdfSalaryOverviewDetails}>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.any_other_amt}</Text>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.any_other_amt_YTD}</Text>
                </View>
              </View>}
            {payslipReportData?.gross_arrear &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Gross Arrear</Text>
                <Text>₹{payslipReportData?.gross_arrear}</Text>
              </View>}
            <View style={reportStyles.pdfSalaryOverviewFooter}>
              <Text>Total Earning </Text>
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{totalEarnings.toFixed(2)}</Text>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{totalEarningsYTD.toFixed(2)}</Text>
              </View>
            </View>
          </View>
          <View style={reportStyles.pdfSalaryInfo}>
            <View style={reportStyles.pdfSalaryOverviewHeading}>
              <Text>Deduction Part</Text>
              <View style={[reportStyles.pdfSalaryOverviewAmmount, { fontSize: "10px" }]}>
                <Text style={reportStyles.pdfSalaryOverviewValue}>Monthly</Text>
                <Text style={reportStyles.pdfSalaryOverviewValue}>YTD</Text>
              </View>
            </View>
            <View style={reportStyles.pdfSalaryOverviewDetails}>
              <Text>EPF Contribution</Text>
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{(payslipReportData?.epf_amount ?? 0).toFixed(2)}</Text>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{(payslipReportData?.epf_amount_YTD ?? 0).toFixed(2)}</Text>
              </View>
            </View>
            <View style={reportStyles.pdfSalaryOverviewDetails}>
              <Text>ESIC Contribution</Text>
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{(payslipReportData?.esi_amount ?? 0).toFixed(2)}</Text>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{(payslipReportData?.esi_amount_YTD ?? 0).toFixed(2)}</Text>
              </View>
            </View>
            <View style={reportStyles.pdfSalaryOverviewDetails}>
              <Text>P-Tax</Text>
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{(payslipReportData?.pTaxAmount ?? 0).toFixed(2)}</Text>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{(payslipReportData?.pTaxAmount_YTD ?? 0).toFixed(2)}</Text>
              </View>
            </View>
            {payslipReportData?.canteen &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Canteen</Text>
                <View style={reportStyles.pdfSalaryOverviewDetails}>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.canteen}</Text>
                  <Text style={reportStyles.pdfSalaryOverviewValue}>₹{payslipReportData?.canteen_YTD}</Text>
                </View>
              </View>}
            {payslipReportData?.tds &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>TDS</Text>

              </View>}
            {payslipReportData?.advance_amount &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Advance Amount</Text>
                <Text>₹{payslipReportData?.advance_amount}</Text>
              </View>}
            {payslipReportData?.loan_advance &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Loan EMI</Text>
                <Text>₹{payslipReportData?.loan_advance}</Text>
              </View>}
            {payslipReportData?.epf_arrear &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>EPF Arrear</Text>
                <Text>₹{payslipReportData?.epf_arrear}</Text>
              </View>}
            {payslipReportData?.esic_arrear &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>ESI Arrear</Text>
                <Text>₹{payslipReportData?.esic_arrear}</Text>
              </View>}
            {payslipReportData?.any_other_deduction &&
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text>Other Deduction</Text>
                <Text>₹{payslipReportData?.any_other_deduction}</Text>
              </View>}
            <View style={reportStyles.pdfSalaryOverviewFooter}>
              <Text>Total Deduction</Text>
              {/* <Text>₹ {parseFloat(payslipReportData?.total_deduction || 0).toFixed(2)}</Text> */}
              <View style={reportStyles.pdfSalaryOverviewDetails}>
                <Text style={reportStyles.pdfSalaryOverviewValue}>₹{totalDeductions.toFixed(2)}</Text>
                <Text style={reportStyles.pdfSalaryOverviewValue}></Text>
              </View>
            </View>
          </View>
        </View>
        <View style={reportStyles.pdfSalaryTotal}>
          <View>
            <Text style={[reportStyles.TextPrimary, reportStyles.TextBold]}>Net Payable Salary</Text>
            <Text style={[reportStyles.TextGrey, reportStyles.TextNine, { textTransform: "capitalize" }]}>In words: {numberToWords(Math.round(netSalary))}</Text>
          </View>
          <View style={{ textAlign: "right" }}>
            <Text style={[reportStyles.TextPrimary, reportStyles.TextBold, { textAlign: "right" }]}>₹ {netSalary.toFixed(2)}</Text>
            <Text style={[reportStyles.TextGrey, reportStyles.TextTen, reportStyles.TextBold]}>(Round off: ₹{(Math.round(netSalary))} )</Text>
          </View>
        </View>
        <Text style={[reportStyles.TextGrey, reportStyles.TextNine, { textTransform: "capitalize" }]}>Download Time & date: {dayjs().format("DD-MM-YYYY hh:mm A")} </Text>
        <Text style={[reportStyles.TextGrey, reportStyles.TextNine, { textTransform: "capitalize" }]}>IP address: {ipAddress || "..."} </Text>

      </Page>
    </Document>
  )
};

export default PayslipPdf;
