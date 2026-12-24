/* eslint-disable no-unused-vars */
import {
  PDFViewer,
} from "@react-pdf/renderer";
import React from "react";
import GlobalTable from "../../../components/global-table";
import { Box, Dialog, InputField, Typography } from "../../../ppui";
import { theme } from "../../../theme";
import { logger } from "../../../utils/logger";
import {
  ContentLayout,
  ContentTable,
} from "../../style";
import { SalaryHeaders } from "./payslipreport.data";
import PayslipPdf from "./pdf-report";
import usePayslipReportService from "./use-payslip-report-service";

function PayslipReport() {
  // const [openUploadImportModal, setOpenUploadImportModal] = useState(false);
  // const handleCloseUploadImportModal = () => setOpenUploadImportModal(false);
  // const handleOpenUploadImportModal = () => setOpenUploadImportModal(true);
  const { 
    payslipReportListData,
    allowances,
    payslipReportSummary,
    payslipReportInputs,
    handleChange,
    openUploadImportModal,
    handleCloseUploadImportModal,
    handleOpenUploadImportModal,
    handleClickEmpName,
    payslipReportData
  } = usePayslipReportService()
  logger.log(payslipReportData,"88888888")
  return (
    <>
      <ContentLayout>
        <ContentTable>
          <GlobalTable
            headers={SalaryHeaders}
            rows={payslipReportListData}
            ActiveSort={false}
            searchBox={true}
            columnManagement={false}
            avatar={true}
            stickyHeader="true"
            // FetchDataFromRow={(SalaryRows) => handleOpenUploadImportModal(SalaryRows.employee_id)}
            FetchDataFromRow={(SalaryRows) => handleClickEmpName(SalaryRows.employee_id)}
            actionLeft={
              <>
                <Typography variant="h5" mb="0">
                Pay Slip 
                </Typography>
                 
              </>
            }
            actionRight={
              <>
                <InputField
                  label="Report Month"
                  name="month"
                  type="month"
                  placeholder="Type Here..."
                  valueSinc
                  // value="2024-12"
                  value={payslipReportInputs?.report_month}
                  onChange={(e)=>handleChange(e.target.value,"report_month")}
                  onKeyDown={e => e.preventDefault()}

                />
              </>
            }
           
          />
        </ContentTable>
      </ContentLayout>
      {/* UploadImportModal */}
      <Dialog
        // title="Payslip of employee name (January, 2025)"
        title="Payslip"
        closeButton={true}
        action={false}
        fullWidth
        maxWidth="lg"
        bodyScroll={true}
        open={openUploadImportModal}
        onClose={handleCloseUploadImportModal}
        
      >
        <Box height="85vh" sx={{overflow:"hidden",borderRadius:theme.radius.list}}>
        <PDFViewer document={<PayslipPdf />} showToolbar={true} width="100%" height="100%" style={{border:"none"}}>
          <PayslipPdf payslipReportData={payslipReportData}/>
        </PDFViewer>
        </Box>
      </Dialog>
      {/* UploadImportModal */}
    </>
  );
};

export default PayslipReport;
