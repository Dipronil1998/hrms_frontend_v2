// PayslipPdf.js
import {
  Document,
  Page,
  Text,
  View,
} from "@react-pdf/renderer";
import React from "react";

import { getMonthInStringNotOneIndexBased } from "../../../utils/common";
import { logger } from "../../../utils/logger";
import ReportHeader from "../report-header";
import { fonts, reportStyles } from "../report-style";
fonts();
const EPFPdf = ({
  epfReportPDFData,
  epfReportSummary,
  organizationInfo
}) => {
  logger.log(epfReportPDFData, "epfReportPDFData1000")
  logger.log(epfReportSummary, "epfReportSummary")


  return (
    <>
      <Document>
        <Page size="A4" orientation="landscape" style={reportStyles.page}>
          <ReportHeader organizationInfo={organizationInfo} />
          <View style={reportStyles.pdfHeaderTableHeadingwrapper}>
            <View>
              <Text style={reportStyles.pdfHeaderTableHeading}>
                {/* EPF Report of February, 2024 (Form - B) */}
                {`EPF Report of ${getMonthInStringNotOneIndexBased(epfReportPDFData[0]?.month)} ${epfReportPDFData[0]?.year} (Form - B)`}
                {/* EPF Report (Form - B) */}
              </Text>
            </View>
            <View>
              <Text style={reportStyles.pdfHeaderTableHeading}>
                {/* Employee Code: TSPL021 */}
              </Text>
            </View>
          </View>

          <View style={reportStyles.pdfHeaderTable}>
            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Employee:</Text>
                <Text>{epfReportSummary?.total_employee}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Salaried Employee:</Text>
                <Text>{epfReportSummary?.total_salaried_employees}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Wages Employee:</Text>
                <Text>{epfReportSummary?.total_wages_employees}</Text>
              </View>
            </View>

            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total New Joniee:</Text>
                <Text>{epfReportSummary?.total_new_employees ? epfReportSummary?.total_new_employees : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Left In Service:</Text>
                <Text>{epfReportSummary?.total_left_employees ? epfReportSummary?.total_left_employees : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Employee On leave:</Text>
                <Text>{epfReportSummary?.total_on_leave_employee ? epfReportSummary?.total_on_leave_employee : '0'}</Text>
              </View>
            </View>

            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total EPF Member:</Text>
                <Text>{epfReportSummary?.total_epf_member ? epfReportSummary?.total_epf_member : '0'}</Text>
              </View>
              {/* <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Non-EPF Member:</Text>
                <Text>--</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total EPF Arear:</Text>
                <Text>--</Text>
              </View> */}
            </View>

            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Gross wages:</Text>
                <Text>{epfReportSummary?.total_gross_wages ? epfReportSummary?.total_gross_wages : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total EPF Cover Wages:</Text>
                <Text>{epfReportSummary?.total_epf_cover_gross_wages ? epfReportSummary?.total_epf_cover_gross_wages : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Non-EPF Cover Wages:</Text>
                <Text>{epfReportSummary?.total_epf_not_cover_gross_wages ? epfReportSummary?.total_epf_not_cover_gross_wages : '0'}</Text>
              </View>
            </View>

            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Employee Contribution:</Text>
                <Text>{epfReportSummary?.total_epf_contribution ? epfReportSummary?.total_epf_contribution : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Employeer Contribution (EPS):</Text>
                <Text>{epfReportSummary?.total_eps_employeer_contribution ? epfReportSummary?.total_eps_employeer_contribution : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Employeer Contribution (EPF):</Text>
                <Text>{epfReportSummary?.total_epf_employeer_contribution ? epfReportSummary?.total_epf_employeer_contribution : '0'}</Text>
              </View>
            </View>
          </View>

          <View style={reportStyles.ReportTable}>
            <View style={reportStyles.ReportTh}>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "3%", borderRight: "1px solid #000" },
                ]}
              >
                SL NO
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "10%", borderRight: "1px solid #000" },
                ]}
              >
                EMPLOYEE NAME
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "7%", borderRight: "1px solid #000" },
                ]}
              >
                AGE AS PER THIS MONTH
              </Text>

              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "8%", borderRight: "1px solid #000" },
                ]}
              >
                EMPLOYEE CODE
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "7%", borderRight: "1px solid #000" },
                ]}
              >
                EPF NO.
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "7%", borderRight: "1px solid #000" },
                ]}
              >
                UAN NO.
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "9%", borderRight: "1px solid #000" },
                ]}
              >
                AMOUNT DRAWN AS
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "5%", borderRight: "1px solid #000" },
                ]}
              >
                GROSS PAY
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "5%", borderRight: "1px solid #000" },
                ]}
              >
                EPF WAGES
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "5%", borderRight: "1px solid #000" },
                ]}
              >
                EPS WAGES
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "5%", borderRight: "1px solid #000" },
                ]}
              >
                EDLI WAGES
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "8%", borderRight: "1px solid #000" },
                ]}
              >
                EMPLOYEE CONTRIBUTION
              </Text>
              <View
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "9%", borderRight: "1px solid #000", padding: "0px" },
                ]}
              >
                <Text style={[{ borderBottom: "1px solid #000", paddingVertical: "2px" }]}>
                  EMPLOYEER CONTRIBUTION
                </Text>
                <View style={[reportStyles.ReportHeaderFlex]}>
                  <Text style={{ borderRight: "1px solid #000", width: "50%" }}>
                    EPS
                  </Text>
                  <Text style={{ width: "50%" }}>
                    EPF
                  </Text>
                </View>
              </View>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "5%", borderRight: "1px solid #000" },
                ]}
              >
                EPF AREAR
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "7%" },
                ]}
              >
                REMARKS
              </Text>
            </View>
            {epfReportPDFData?.map((item, index) => {
              const employerEPSPercentage = Number((item?.epf_wages * 8.33) / 100).toFixed(2);
              const employerEPSAmount = employerEPSPercentage <= 1250 ? employerEPSPercentage : 1250;
              const employerEPFAmount = Number(item?.ee_epf_amount - employerEPSAmount).toFixed(2)
              return (
                <>
                  <View style={reportStyles.ReportTd}>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "3%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{index + 1}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "10%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employee_name ? item?.employee_name : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "7%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employees?.age ? item?.employees?.age : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "8%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employee_code ? item?.employee_code : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "7%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employees?.epf_no ? item?.employees?.epf_no : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "7%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employees?.uan_no ? item?.employees?.uan_no : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "9%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.employees?.salary_type ? item?.employees?.salary_type : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "5%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.gross_salary ? item?.gross_salary : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "5%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.epf_wages ? item?.epf_wages : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "5%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.epf_wages ? item?.epf_wages : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "5%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.epf_wages ? item?.epf_wages : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "8%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.epf_amount ? item?.epf_amount : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "9%", borderRight: "1px solid #000", display: "flex", flexDirection: "row", padding: "0px" },
                      ]}
                    >
                      <View style={{ width: "50%", borderRight: "1px solid #000", padding: "2px" }}>
                        <Text>{employerEPSAmount}</Text>
                      </View>
                      <View style={{ width: "50%", padding: "2px" }}>
                        <Text>{employerEPFAmount}</Text>
                      </View>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "5%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{item?.epf_arrear ? item?.epf_arrear : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "7%" },
                      ]}
                    >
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
}
export default EPFPdf
