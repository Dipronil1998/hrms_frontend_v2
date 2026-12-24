import React from "react";
import { TbPencil } from "react-icons/tb";
import {
  Col,
  Dialog,
  FabButton,
  Flex,
  Gap,
  InputField,
  Row,
  Typography,
} from "../../../ppui";
import { OrganizationBx, OrganizationEmDetails } from "../../style";
const StatutoryComplianceView = ({handleChange,
  complianceData,
  complianceViewData,
  handleOpenStatutoryComplianceModal,
  handleCloseStatutoryComplianceModal,
  setOpenComplianceModal,
  handleSubmit,
  loading,}) => {

  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography mb={"0"} variant="h5">
          Compliance Information
        </Typography>

        <FabButton
          size="sm"
          icon={<TbPencil />}
          onClick={handleOpenStatutoryComplianceModal}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />

      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            NIC Code
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
         {complianceViewData?.nic_code || 'N/A'}
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            NIC Code
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
          {complianceViewData?.lic_code || 'N/A'}

          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>

      {/*Modal */}
      <Dialog
        title="Compliance Information"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        buttonName={"Update"}
        open={setOpenComplianceModal}
        onClose={handleCloseStatutoryComplianceModal}
        onSubmit={handleSubmit}
        separator
        buttonLoading={loading}
      >
        <Row rowGap>
         

                 <Col sm={6}>

                    <InputField
                        fullWidth
                        name="nic_code"
                        label="NIC Code"
                        placeholder="Type Here..."
                        type="tel"
                        value={complianceData?.nic_code}
                        valueSinc={!!complianceData?.nic_code}
                        onChange={(e)=>handleChange(e.target.value,"nic_code")}
                    />
                </Col>

                       <Col sm={6}>

                    <InputField
                        fullWidth
                        name="lic_code"
                        label="NIC Code "
                        placeholder="Type Here..."
                        type="tel"
                        value={complianceData?.lic_code}
                        valueSinc={!!complianceData?.lic_code}
                        onChange={(e)=>handleChange(e.target.value,"lic_code")}
                    />
                </Col>
        </Row>
      </Dialog>
      {/*Modal */}
    </>
  );
};

export default StatutoryComplianceView;
