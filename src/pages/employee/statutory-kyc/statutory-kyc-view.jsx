import React from "react";
import {
  Typography,
  Flex,
  Gap,
  FabButton,
  Divider,
  Row,
  Col,
  Box,
  Avatar,
  Button
} from "../../../ppui";
import { TbCirclePlus, TbPencil } from "react-icons/tb";
import { OrganizationBx, OrganizationEmDetails } from "../../style";

import { formatToDDMMYYYY } from "../../../utils/common";
import EsciUpdateModal from "./modals/esci-update-modal";
import EpfupdateModal from "./modals/epf-update-modal";
import BankUpdateModal from "./modals/bank-update-modal";
import { BsFileEarmarkPdfFill } from "react-icons/bs";
import KycUpdateModal from "./modals/kyc-update-modal";


const StatutoryKycView = ({
  orginfo,
  orginfoESCI,
  fileInputRef,
  EmployeeESCI,
  onChnageESCI,
  OnBlureESCI,
  ToggleEsci,
  errorsESCI,
  EmployeeEPF,
  onChanageEPF,
  OnBlureEPF,
  ToggleEPF,
  errorsEPF,
  bankdetails,
  onChangeBank,
  // OnBlureBank,
  errorBank,
  handleButtonClick,
  handleFileChange,
  docs,
  alldocs,
  checkDocName,
  DeleteSpecificFile,
  onChangeKYCdoc,
  openFileInNewTab,
  UpdateStatutory,
  employeeInfo,
  escimodal, TogggleEsciMOdal, epfmodal,
  TogggleEpfMOdal,
  bankmodal,
  ToggleBank,
  kycModal,
  ToggleKycModal,
  updateLoder
}) => {

  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Employee Under ESCI Scheme
        </Typography>
        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={TogggleEsciMOdal}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />

      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Insurence No
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.esic_insurance_number ? employeeInfo?.esic_insurance_number :"N/A"}
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Registration Date
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {
              employeeInfo?.esic_registration_date ? formatToDDMMYYYY(new Date(employeeInfo?.esic_registration_date)) : "N/A"
            }

          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Attachment
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.esic_card_attachment ? <><span onClick={() => window.open(employeeInfo?.esic_card_attachment, "_blank")}>File</span></> : <>N/A</>}
          </Typography>
        </OrganizationBx>

      </OrganizationEmDetails>

      <Divider gap={20} />
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Employee Under EPF Scheme
        </Typography>
        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={TogggleEpfMOdal}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />

      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Member Payroll
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {
              employeeInfo?.member_payroll ? "Yes" : "No"
            }
          </Typography>
        </OrganizationBx>
        {employeeInfo?.member_payroll &&
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            EPF Id Account Number
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.epf_id_ac_no?employeeInfo?.epf_id_ac_no:"N/A"}
          </Typography>
        </OrganizationBx>
      }
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            UAN
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.uan_no?employeeInfo?.uan_no:"N/A"}
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Employee Contribution
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {
              employeeInfo?.employee_contribution===null ?<>N/A</>:<> {employeeInfo?.employee_contribution==="restrict_contribution"?"Restrict Contribution to ₹1500 of PF Wages":"Unrestricted Contribution (Based on Actual Wages)"}</> 
            }
           
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Retired Govt. Employee
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.retired_govt_employee ? "Yes" : "No"}
          </Typography>
        </OrganizationBx>
        {employeeInfo?.retired_govt_employee && 
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            PPO. No
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.ppo_no?employeeInfo?.ppo_no:"N/A"}
          </Typography>
        </OrganizationBx>
        }
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Registration Date
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {
              employeeInfo?.epf_registration_date===null?
                "N/A":<> {formatToDDMMYYYY(new Date(employeeInfo?.epf_registration_date))}</>
            }
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Attachment
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.epf_uan_attachment ? <><span onClick={() => window.open(employeeInfo?.epf_uan_attachment, "_blank")}>File</span></> : <>N/A</>}
          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>
      <Divider gap={20} />
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Bank Details
        </Typography>
        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={ToggleBank}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />

      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Bank Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary" textCase="uppercase">
            {employeeInfo?.bank_name||"N/A"}
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Branch Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.branch_name||"N/A"}
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Account Number
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            {employeeInfo?.account_number||"N/A"}
          </Typography>
        </OrganizationBx>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            IFSC Code
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary" textCase="uppercase">
            {employeeInfo?.ifsc_code||"N/A"}
          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>

      <Divider gap={20} />
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5">KYC Document</Typography>
        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={ToggleKycModal}
          variant="filled"
          shape="box"
        />
      </Flex>
      {employeeInfo?.kyc_additional_info.length === 0 && (
        <Button
          color="primary"
          icon={<TbCirclePlus />}
          onClick={ToggleKycModal}
          variant="filled"
        >
          Add KYC Details
        </Button>
      )}
      <Flex direction="column" gap={30}>
        {employeeInfo?.kyc_additional_info?.map((item, index) => (
          <Row rowGap key={index}>
            <Col sm={12} md={4} lg={8}>
              <Flex gap={20}>
                <Box>
                  <Avatar shape="square" icon={<BsFileEarmarkPdfFill />} />
                </Box>
                <Box>
                  <Typography variant="body2" mb={"0"} color={"dark"}>
                    {item?.document_type}
                  </Typography>
                  <Typography variant="h5" mb={"0"}>
                    {item?.document_number}
                  </Typography>
                </Box>
              </Flex>
            </Col>

            <Col sm={12} md={4} lg={4} xl={3} xxl={2}>
              <Flex gap={10}>


                <Button
                  onClick={() => window?.open(item?.attachment, "_blank")}
                  variant="filled"
                  size="sm"
                  color="primary"
                >
                  View
                </Button>
              </Flex>
            </Col>
          </Row>
        ))
        }


      </Flex>
      <Gap height={100} />
      <EsciUpdateModal
        EmployeeESCI={EmployeeESCI}
        escimodal={escimodal}
        TogggleEsciMOdal={TogggleEsciMOdal}
        orginfoESCI={orginfoESCI}
        onChnageESCI={onChnageESCI}
        OnBlureESCI={OnBlureESCI}
        ToggleEsci={ToggleEsci}
        errorsESCI={errorsESCI}
        UpdateStatutory={UpdateStatutory}
        updateLoder={updateLoder}
      />
      <EpfupdateModal
        EmployeeEPF={EmployeeEPF}
        epfmodal={epfmodal}
        onChanageEPF={onChanageEPF}
        OnBlureEPF={OnBlureEPF}
        ToggleEPF={ToggleEPF}
        errorsEPF={errorsEPF}
        orginfo={orginfo}
        TogggleEpfMOdal={TogggleEpfMOdal}
        UpdateStatutory={UpdateStatutory}
        updateLoder={updateLoder}
      />
      <BankUpdateModal
        bankmodal={bankmodal}
        ToggleBank={ToggleBank}
        UpdateStatutory={UpdateStatutory}
        bankdetails={bankdetails}
        onChangeBank={onChangeBank}
        // OnBlureBank={OnBlureBank}
        errorBank={errorBank}
        updateLoder={updateLoder}
      />
      <KycUpdateModal
        kycModal={kycModal}
        ToggleKycModal={ToggleKycModal}
        UpdateStatutory={UpdateStatutory}
        alldocs={alldocs}
        onChangeKYCdoc={onChangeKYCdoc}
        checkDocName={checkDocName}
        DeleteSpecificFile={DeleteSpecificFile}
        docs={docs}
        handleButtonClick={handleButtonClick}
        handleFileChange={handleFileChange}
        openFileInNewTab={openFileInNewTab}
        fileInputRef={fileInputRef}
        updateLoder={updateLoder}
      />
    </>
  )
}

export default StatutoryKycView