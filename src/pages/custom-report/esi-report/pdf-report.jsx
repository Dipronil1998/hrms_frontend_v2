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
const ESIPdf = ({
  esiReportPDFData,
  esiReportSummary,
  organizationInfo
}) => {
  logger.log(esiReportPDFData, "esiReportPDFData")
  return (
    <>
      <Document>
        <Page size="A4" orientation="landscape" style={reportStyles.page}>
          <ReportHeader organizationInfo={organizationInfo} />
          <View style={reportStyles.pdfHeaderTableHeadingwrapper}>
            <View>
              <Text style={reportStyles.pdfHeaderTableHeading}>
                ESI Report of {getMonthInStringNotOneIndexBased(esiReportPDFData[0]?.month)} {esiReportPDFData[0]?.year} (Form - B)
              </Text>
            </View>
          </View>
          <View style={reportStyles.pdfHeaderTable}>
            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Employee:</Text>
                <Text>{esiReportSummary?.total_employee ? esiReportSummary?.total_employee : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Salaried Employee:</Text>
                <Text>{esiReportSummary?.total_salaried_employees ? esiReportSummary?.total_salaried_employees : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Wages Employee:</Text>
                <Text>{esiReportSummary?.total_wages_employees ? esiReportSummary?.total_wages_employees : '0'}</Text>
              </View>
            </View>

            <View style={reportStyles.pdfHeaderTableBx}>
              {/* <View style={reportStyles.HeaderTableBxWrap}>
           <Text>Total New In ESI:</Text>
           <Text>24</Text>
         </View> */}
              {/* <View style={reportStyles.HeaderTableBxWrap}>
           <Text>Total Exit From ESI:</Text>
           <Text>3</Text>
         </View> */}
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Employee On leave:</Text>
                <Text>{esiReportSummary?.total_on_leave_employee ? esiReportSummary?.total_on_leave_employee : '0'}</Text>
              </View>
            </View>

            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total ESI Member:</Text>
                <Text>{esiReportSummary?.total_esi_member ? esiReportSummary?.total_esi_member : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Non-ESI Member:</Text>
                <Text>{esiReportSummary?.total_non_esi_members ? esiReportSummary?.total_non_esi_members : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total ESI Arear:</Text>
                <Text>{esiReportSummary?.total_esic_arrear ? esiReportSummary?.total_esic_arrear : '0'}</Text>
              </View>
            </View>

            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Gross wages:</Text>
                <Text>{esiReportSummary?.total_gross_wages ? esiReportSummary?.total_gross_wages : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total ESI Cover Wages:</Text>
                <Text>{esiReportSummary?.total_esi_covered_wages ? esiReportSummary?.total_esi_covered_wages : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Total Non-ESI Cover Wages:</Text>
                <Text>{esiReportSummary?.total_not_esi_covered_wages ? esiReportSummary?.total_not_esi_covered_wages : '0'}</Text>
              </View>
            </View>

            <View style={reportStyles.pdfHeaderTableBx}>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Employee Contribution:</Text>
                <Text>{esiReportSummary?.total_esi_employees_contribution ? esiReportSummary?.total_esi_employees_contribution : '0'}</Text>
              </View>
              <View style={reportStyles.HeaderTableBxWrap}>
                <Text>Employeer Contribution:</Text>
                <Text>{esiReportSummary?.total_esi_employeer_contribution ? esiReportSummary?.total_esi_employeer_contribution : '0'}</Text>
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
                  { width: "8%", borderRight: "1px solid #000" },
                ]}
              >
                UAN NO.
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
                ESI WAGES
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "10%", borderRight: "1px solid #000" },
                ]}
              >
                EMPLOYEE CONTRIBUTION
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "10%", borderRight: "1px solid #000" },
                ]}
              >
                EMPLOYEER CONTRIBUTION
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "8%", borderRight: "1px solid #000" },
                ]}
              >
                ESI AREAR
              </Text>
              <Text
                style={[
                  reportStyles.ReportDetailsCell,
                  { width: "8%" },
                ]}
              >
                REMARKS
              </Text>
            </View>
            {
              esiReportPDFData?.length > 0 && esiReportPDFData?.map((data, index) => (
                <>
                  <View style={reportStyles.ReportTd} key={index}>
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
                      <Text> {data?.employee_name ? data?.employee_name : '--'} </Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "7%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{data?.employees?.age ? data?.employees?.age : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "8%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{data?.employee_code ? data?.employee_code : '--'}</Text>
                    </View>

                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "8%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{data?.employees?.uan_no ? data?.employees?.uan_no : '--'}</Text>
                    </View>

                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "5%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{data?.gross_salary ? data?.gross_salary : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "5%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{data?.esi_wages ? data?.esi_wages : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "10%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{data?.esi_amount ? data?.esi_amount : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "10%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{data?.ee_esi_amount ? data?.ee_esi_amount : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "8%", borderRight: "1px solid #000" },
                      ]}
                    >
                      <Text>{data?.esic_arrear ? data?.esic_arrear : '--'}</Text>
                    </View>
                    <View
                      style={[
                        reportStyles.ReportDetailsCell,
                        { width: "8%" },
                      ]}
                    >
                      <Text>{data?.remarks ? data?.remarks : '--'}</Text>
                    </View>
                  </View>
                </>
              ))
            }
          </View>
        </Page>
      </Document>
    </>
  )
}
export default ESIPdf;
