// PayslipPdf.js
import React from "react";
import {
  Document,
  Page,
  Text,
  View,
} from "@react-pdf/renderer";

import { reportStyles, fonts } from "../report-style";
import ReportHeader1 from "../report-header1";
fonts();
const AttendancePdf = ({ organizationInfo, attendenceSummary, attendenceReportPDFData, attendenceReportInputs }) => (
  <Document>
    <Page size="A4" orientation="landscape" style={reportStyles.page}>
      <ReportHeader1 organization_info={organizationInfo} />
      <View style={reportStyles.pdfHeaderTableHeadingwrapper}>
        <View>
          <Text style={reportStyles.pdfHeaderTableHeading}>
            Attendance Report of {new Date(attendenceReportInputs.report_month).toLocaleString('en-US', { month: 'long', year: 'numeric' })} (Form - B)
          </Text>
        </View>
      </View>

      <View style={reportStyles.pdfHeaderTable}>
        <View style={reportStyles.pdfHeaderTableBx}>
          <View style={reportStyles.HeaderTableBxWrap}>
            <Text>Total Employee:</Text>
            <Text>{attendenceSummary?.total_employee}</Text>
          </View>
          <View style={reportStyles.HeaderTableBxWrap}>
            <Text>Total Salaried Employee:</Text>
            <Text>{attendenceSummary?.total_salaried_employees}</Text>
          </View>
        </View>

        <View style={reportStyles.pdfHeaderTableBx}>
          <View style={reportStyles.HeaderTableBxWrap}>
            <Text>Total Wages Employee:</Text>
            <Text>{attendenceSummary?.total_wages_employees}</Text>
          </View>
          <View style={reportStyles.HeaderTableBxWrap}>
            <Text>Total New Joinee:</Text>
            <Text>{attendenceSummary?.total_new_employees}</Text>
          </View>
        </View>

        <View style={reportStyles.pdfHeaderTableBx}>
          <View style={reportStyles.HeaderTableBxWrap}>
            <Text>Total Left In Service:</Text>
            <Text>{attendenceSummary?.total_left_employees}</Text>
          </View>
          <View style={reportStyles.HeaderTableBxWrap}>
            <Text>Total Employee On leave:</Text>
            <Text>{attendenceSummary?.total_on_leave_employee}</Text>
          </View>
        </View>

        <View style={reportStyles.pdfHeaderTableBx}>
          <View style={reportStyles.HeaderTableBxWrap}>
            <Text>Total EPF Member:</Text>
            <Text>{attendenceSummary?.total_epf_member}</Text>
          </View>
        </View>
      </View>
      <View style={reportStyles.ReportTable}>
        {/* Table Header */}
        <View style={reportStyles.ReportTh}>
          <Text style={[reportStyles.ReportDetailsCell, { width: "3%", borderRight: "1px solid #000" }]}>
            SL NO
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "8%", borderRight: "1px solid #000" }]}>
            EMPLOYEE CODE
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "12%", borderRight: "1px solid #000" }]}>
            EMPLOYEE NAME
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "7%", borderRight: "1px solid #000" }]}>
            MONTH DAYS
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "8%", borderRight: "1px solid #000" }]}>
            DECLARED HOLIDAY
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "7%", borderRight: "1px solid #000" }]}>
            WEEKLY OFF
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "7%", borderRight: "1px solid #000" }]}>
            SCOPE OF WORK DAYS
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "7%", borderRight: "1px solid #000" }]}>
            PRESENT DAYS
          </Text>

          <View style={[reportStyles.ReportDetailsCell, { width: "20%", borderRight: "1px solid #000", padding: "0px" }]}>
            <Text style={[{ borderBottom: "1px solid #000", paddingVertical: "2px" }]}>
              LEAVE
            </Text>
            <View style={[reportStyles.ReportHeaderFlex]}>
              <Text style={{ borderRight: "1px solid #000", width: "15%" }}>CL</Text>
              <Text style={{ borderRight: "1px solid #000", width: "15%" }}>PL</Text>
              <Text style={{ borderRight: "1px solid #000", width: "15%" }}>SL</Text>
              <Text style={{ width: "55%" }}>SANCTION LEAVE</Text>
            </View>
          </View>

          <Text style={[reportStyles.ReportDetailsCell, { width: "10%", borderRight: "1px solid #000" }]}>
            PAYABLE DAYS
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "10%", borderRight: "1px solid #000" }]}>
            NCP DAYS
          </Text>
          <Text style={[reportStyles.ReportDetailsCell, { width: "9%" }]}>
            REMARKS
          </Text>
        </View>

        {/* Table Body (Dynamic Rows) */}
        {attendenceReportPDFData.map((item, index) => (
          <View key={item.monthly_attendance_id} style={reportStyles.ReportTd}>
            <View style={[reportStyles.ReportDetailsCell, { width: "3%", borderRight: "1px solid #000" }]}>
              <Text>{index + 1}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "8%", borderRight: "1px solid #000" }]}>
              <Text>{item?.employees?.employee_code}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "12%", borderRight: "1px solid #000" }]}>
              <Text>{`${item?.employees?.first_name ?? ""} ${item?.employees?.last_name ?? ""}`.trim() || "N/A"}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "7%", borderRight: "1px solid #000" }]}>
              <Text>{item.month_days}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "8%", borderRight: "1px solid #000" }]}>
              <Text>{item.declared_holiday}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "7%", borderRight: "1px solid #000" }]}>
              <Text>{item.total_weekly_off}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "7%", borderRight: "1px solid #000" }]}>
              <Text>{item.scopeOfWorkDays}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "7%", borderRight: "1px solid #000" }]}>
              <Text>{item.present_days}</Text>
            </View>

            <View style={[reportStyles.ReportDetailsCell, { width: "20%", borderRight: "1px solid #000", display: "flex", flexDirection: "row", padding: "0px" }]}>
              <View style={{ width: "15%", borderRight: "1px solid #000", padding: "2px" }}>
                <Text>{item.total_cl}</Text>
              </View>
              <View style={{ width: "15%", borderRight: "1px solid #000", padding: "2px" }}>
                <Text>{item.total_pl}</Text>
              </View>
              <View style={{ width: "15%", borderRight: "1px solid #000", padding: "2px" }}>
                <Text>{item.total_sl}</Text>
              </View>
              <View style={{ width: "55%", padding: "2px" }}>
                <Text>{item.total_sanction_leave}</Text>
              </View>
            </View>

            <View style={[reportStyles.ReportDetailsCell, { width: "10%", borderRight: "1px solid #000" }]}>
              <Text>{item.payable_days}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "10%", borderRight: "1px solid #000" }]}>
              <Text>{item.ncp_days}</Text>
            </View>
            <View style={[reportStyles.ReportDetailsCell, { width: "9%" }]}>
              <Text> - </Text>
            </View>
          </View>
        ))}
      </View>

    </Page>
  </Document>
);

export default AttendancePdf;
