import {
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

import fontBold from "../../../src/assets/font/Inter_28pt-Bold.ttf";
import fontMedium from "../../../src/assets/font/Inter_28pt-Medium.ttf";
import fontRegular from "../../../src/assets/font/Inter_28pt-Regular.ttf";
export const fonts = () => {
  Font.register({
    family: "Inter",
    fonts: [
      { src: fontBold, fontWeight: 800 },
      { src: fontMedium, fontWeight: 700 },
      { src: fontRegular, fontWeight: 400 },
    ],
  });
};

export const reportStyles = StyleSheet.create({
  page: {
    padding: 10,
    flexDirection: "column",
    backgroundColor: "#fff",
    fontSize: "12px",
    fontFamily: "Inter",
    fontWeight: "600",
  },
  Text: {
    wordWrap: "breakWord",
    whiteSpace: "normal",
    textWrap: "auto",
    wordBreak: "break-word",
    flexWrap: "wrap",
  },
  pdfHeader: {
    display: "flex",
    flexDirection: "row",
  },
  PdfLogo: {
    width: "20%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "10px",
    border: "1px solid #000",
    borderRadius: "5px",
  },

  Logo: {
    height: "60px",
    width: "60px",
  },

  HeaderDescription: {
    backgroundColor: "#ebebeb",
    padding: "16px",
    width: "80%",
    marginLeft: "15px",
    borderRadius: "5px",
  },
  HeaderHeading: {
    textTransform: "capitalize",
    fontSize: "14px",
    paddingBottom: "10px",
    borderBottom: "1px solid #000",
    marginBottom: "8px",
    fontWeight: "700",
  },
  HeaderLocation: {
    fontSize: "10px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexDirection: "row",
  },
  pdfHeaderTable: {
    padding: "5px",
    display: "flex",
    flexWrap:"wrap",
    flexDirection: "row",
    marginTop: "10px",
    borderBottom: "1px solid #bcbcbc", 
    paddingBottom: "10px",
    borderTop: "1px solid #bcbcbc", 
    paddingTop: "10px",
  },
  pdfHeaderBox: {
    display: "flex",
    flexDirection: "row",
    gap: "5px",
    fontSize: "8px",
    width:"25%",
    padding: "2px 5px",
  },

  pdfHeaderTableBx: {
    flex:1,
    flexBasis:0,
    flexGrow:1,
    fontSize: "8px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",

  },
  HeaderTableBxWrap: {
    display: "flex",
    flexDirection: "row",
    gap: "5px",
    
  },
  RightBorder: {
    borderRight: "1px solid #000",
  },
  PaddingRight: {
    paddingRight: "10px",
  },
  PaddingLeft: {
    paddingLeft: "10px",
  },
  PaddingHorizontal: {
    paddingHorizontal: "10px",
  },
  TextBold:{
  fontWeight: "800",
  },
  TextTwelve:{
    fontSize: "12px",
  },
  TextNine:{
    fontSize: "9px",
  },
  TextTen:{
    fontSize: "10px",
  },
  TextPrimary:{
    color: "#0A1D56", 
  },
  TextGrey:{
    color: "#7d7d7d", 
  },
  pdfHeaderTableHeadingwrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  pdfHeaderTableHeading: {
    paddingTop: "10px",
    fontSize: "14px",
    fontWeight: "700",
  },
  pdfHeaderSubHeading: {
    paddingBottom: "5px",
    fontSize: "11px",
    fontWeight: "600",
  },
  ReportTh: {
    marginTop: "20px",
    borderTop: "1px solid #000",
    borderBottom: "1px solid #000",
    borderLeft: "1px solid #000",
    borderRight: "1px solid #000",
    display: "flex",
    flexDirection: "row",
  },
  ReportTd: {
    borderBottom: "1px solid #000",
    borderLeft: "1px solid #000",
    borderRight: "1px solid #000",
    display: "flex",
    flexDirection: "row",
  },
  ReportHeaderCell: {
    fontSize: "6px",
    padding: "2px",
    textAlign: "center",
    fontWeight: "700",
  },
  ReportDetailsCell: {
    fontSize: "8px",
    padding: "2px",
    textAlign: "center",
    fontWeight: "700",
  },
  ReportRowSpan: {
    fontSize: "5px",
    textAlign: "center",
    fontWeight: "700",
  },
  ReportTdCell: {
    fontSize: "5px",
    padding: "2px",
  },
  ReportHeaderFlex: {
    display: "flex",
    flexDirection: "row",
    minHeight: "23px",
  },
  ReportEarningColsSpan: {
    padding: "2px",
    width: "12.5%",
    height: "100%",
  },
  ReportDeductionColsSpan: {
    padding: "2px",
    width: "16.6666666%",
  },
  pdfSummaryBox:{
    backgroundColor: "#eaefff",
    fontSize: "10px",
    padding: "10px",
    borderRadius: "8px",
    marginVertical: "15px",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: "10px",
  },

  pdfSalaryOverview:{
    borderTop: "1px solid #bcbcbc",
    borderBottom: "1px solid #bcbcbc",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  pdfSalaryInfo:{
    width: "48%",
  },
  pdfSalaryOverviewHeading:{
    borderBottom: "1px solid #bcbcbc",
    fontSize: "12px",
    color: "#0A1D56",
    paddingVertical: "10px",
    marginBottom: "10px",
    fontWeight:"800",
    paddingHorizontal: "5px",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  pdfSalaryOverviewFooter:{
    borderTop: "1px solid #bcbcbc",
    fontSize: "10px",
    color: "#0A1D56",
    paddingVertical: "10px",
    paddingHorizontal: "5px",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: "10px",
    fontWeight:"800",
  },
  pdfSalaryOverviewDetails:{
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: "10px",
    paddingVertical: "4px",
    paddingHorizontal: "5px",
  },
  pdfSalaryOverviewAmmount:{
    display: "flex",
    flexDirection: "row",
  },
  pdfSalaryOverviewValue:{
    display: "flex",
    flexDirection: "row",
    alignItems:'center',
    justifyContent:"flex-end",
    width:"60px",
    textAlign:"right",
  },

  pdfSalaryTotal:{
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: "15px",
    borderBottom: "1px solid #bcbcbc",
    paddingHorizontal: "5px",
  },
});