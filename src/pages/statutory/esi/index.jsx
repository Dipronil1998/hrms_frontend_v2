import React from "react";
import { TbPencil } from "react-icons/tb";
import { VscPercentage } from "react-icons/vsc";
import {
  Box,
  Button,
  Checkbox,
  Col,
  Dialog,
  Divider,
  FabButton,
  Flex,
  Gap,
  InputField,
  Row,
  SelectField,
  Switchbox,
  Typography,
} from "../../../ppui";
import { Snackbar } from "../../../ppui/snackbar";
import { getDateProperFormatForInputFn } from "../../../utils/common";
import useCommonfn from "../../../utils/useCommonfn";
import { OrganizationBx, OrganizationEmDetails } from "../../style";
import { ESI_INPUT_FIELDS } from "./esi-constant";
import useEsiService from "./use-esi-service";
function StatutoryEsi() {
  const { navigateToDashBoard } = useCommonfn();
  const {
    handleDisableAllESIFn,
    handleSubmitFn,
    esiInputs,
    getInputFieldProps = () => {},
    createUpdateLoading,
    stateList,
    snackbarVisible,
    snackbarMessage,
    closeSnackbar,
    snackColor,
    viewESIDetails,
    openStatutoryEPFModal,
    handleOpenStatutoryEPFModal,
    handleCloseStatutoryEPFModal,
    openEPFAddressModal,
    handleOpenEPFAddressModal,
    handleCloseEPFAddressModal,
    getStateName,
  } = useEsiService();

  return (
    <>
      {!viewESIDetails?.esi_code ? (
        <>
          <Flex justifyContent="space-between" mb={20}>
            <Box>
              <Typography variant="h5" mb={"0"}>
                {`Employee's State insurance`}
              </Typography>
              <Typography variant="body2" mb={"0"}>
                {`Deduction Circle: Monthly`}
              </Typography>
            </Box>

            <Switchbox
              label={`${esiInputs.isDisableEsi ? "Disable" : "Enable"} ESIC`}
              color="Primary"
              size="lg"
              lableFirst
              checked={esiInputs.isDisableEsi}
              onChange={handleDisableAllESIFn}
            />
          </Flex>

          <Row rowGap>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.esi_code.name)}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.coverage_date.name)}
                valueSinc
                onKeyDown={(e) => e.preventDefault()}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(
                  ESI_INPUT_FIELDS.employee_contribution.name
                )}
                valueSinc
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                {...getInputFieldProps(
                  ESI_INPUT_FIELDS.employer_contribution.name
                )}
                valueSinc
              />
            </Col>
          </Row>

          <Divider gap={20} />

          <Typography variant="h5">ESI Address</Typography>
          <Row rowGap>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.esi_office.name)}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.address.name)}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.city.name)}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.state.name)}
                options={stateList || []}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.country.name)}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.pincode.name)}
              />
            </Col>

            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                disabled={!esiInputs?.isDisableEsi}
                {...getInputFieldProps(ESI_INPUT_FIELDS.location.name)}
              />
            </Col>
          </Row>

          <Divider gap={20} />

           <Flex alignItem="center" gap={10}>

            <Checkbox    {...getInputFieldProps(ESI_INPUT_FIELDS.is_including_employee_ctc.name)} color="primary" />
            <Typography variant="h6" mb={"0"}>
              {`Including employer's contribution in the CTC`}
            </Typography>
          </Flex>

          <Gap height={100} />
          <Flex justifyContent="flex-end" gap={"10"}>
            <Button
              onClick={navigateToDashBoard}
              variant="outlined"
              disabled={!esiInputs.isDisableEsi}
            >
              Cancel
            </Button>

            <Button
              color="primary"
              loading={createUpdateLoading}
              onClick={handleSubmitFn}
              variant="contained"
              disabled={!esiInputs.isDisableEsi}
            >
              Save
            </Button>
          </Flex>
        </>
      ) : (
        <>
          <Flex justifyContent="space-between" gap={"10"}>
            <Typography variant="h5" mb={"0"}>
              {`Employee's`} State insurance Details
            </Typography>
            <FabButton
              size="sm"
              icon={<TbPencil />}
              onClick={handleOpenStatutoryEPFModal}
              variant="filled"
              shape="box"
            />
          </Flex>
          <Gap height={30} />

          <OrganizationEmDetails>
            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                ESI Code
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.esi_code || "N/A"}
              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Coverage Date
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {getDateProperFormatForInputFn(viewESIDetails?.coverage_date) ||
                  "N/A"}
              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Employee Contribution
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.employee_contribution || "N/A"}
              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Employer Contribution
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.employer_contribution || "N/A"}
              </Typography>
            </OrganizationBx>
            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
              {`Including employer's contribution in the CTC`}
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.is_including_employee_ctc ? "Yes" : "No"}
              </Typography>
            </OrganizationBx>
          </OrganizationEmDetails>
          <Divider gap={20} />

          <Flex justifyContent="space-between" gap={"10"}>
            <Typography variant="h5" mb={"0"}>
              ESI Address Details
            </Typography>
            <FabButton
              size="sm"
              icon={<TbPencil />}
              onClick={handleOpenEPFAddressModal}
              variant="filled"
              shape="box"
            />
          </Flex>
          <Gap height={30} />
          <OrganizationEmDetails>
            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                ESI Office
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.esi_office || "N/A"}
              </Typography>
            </OrganizationBx>
            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Address
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.address || "N/A"}
              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                City
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.city || "N/A"}
              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                State
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {getStateName(viewESIDetails?.state)}
              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Country
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.country === "1" ? "India" : "N/A" || "N/A"}
              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                PIN Code
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.pincode || "N/A"}
              </Typography>
            </OrganizationBx>

            <OrganizationBx>
              <Typography variant="body2" mb={"0"}>
                Location
              </Typography>
              <Typography variant="body1" mb={"0"} color="primary">
                {viewESIDetails?.location || "N/A"}
              </Typography>
            </OrganizationBx>
          </OrganizationEmDetails>
        </>
      )}
      {/* Statutory-EPF-Modal */}
      <Dialog
        title="Employee's State insurance Details"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        buttonName={"Update"}
        open={openStatutoryEPFModal}
        onClose={handleCloseStatutoryEPFModal}
        onSubmit={handleSubmitFn}
        separator
        footer={
          
          <Box mr={"auto"}>
            <Switchbox
            label={`${!esiInputs.isDisableEsi ? "Disable" : "Enable"} ESIC`}
            color="Primary"
            size="lg"
            lableFirst
            checked={!esiInputs.isDisableEsi}
            onChange={handleDisableAllESIFn}
          />
            
          </Box>
        }
      >
        <Row rowGap>
          <Col sm={6}>
            <InputField
              disabled={esiInputs?.isDisableEsi}
              {...getInputFieldProps(ESI_INPUT_FIELDS.esi_code.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              disabled={esiInputs?.isDisableEsi}
              {...getInputFieldProps(ESI_INPUT_FIELDS.coverage_date.name)}
              valueSinc
              onKeyDown={(e) => e.preventDefault()}
            />
          </Col>

          <Col sm={6}>
            <InputField
              disabled={!esiInputs?.isDisableEsi}
              {...getInputFieldProps(
                ESI_INPUT_FIELDS.employee_contribution.name
              )}
              valueSinc
              prefix={<VscPercentage />}
            />
          </Col>

          <Col sm={6}>
            <InputField
              disabled={!esiInputs?.isDisableEsi}
              {...getInputFieldProps(
                ESI_INPUT_FIELDS.employer_contribution.name
              )}
              valueSinc
              prefix={<VscPercentage />}
            />
          </Col>
          <Col sm={12}>
          <Checkbox
              label={"Including employer's contribution in the CTC"}
              {...getInputFieldProps(ESI_INPUT_FIELDS.is_including_employee_ctc.name)} color="primary"

            />
            </Col>
        </Row>
      </Dialog>
      {/* Statutory-EPF-Modal */}

      {/* Statutory-EPF-Address */}
      <Dialog
        title="ESI Address Details"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        buttonName={"Update"}
        open={openEPFAddressModal}
        onClose={handleCloseEPFAddressModal}
        onSubmit={handleSubmitFn}
        separator
        
      >
        <Row rowGap>
          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ESI_INPUT_FIELDS.esi_office.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ESI_INPUT_FIELDS.address.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField {...getInputFieldProps(ESI_INPUT_FIELDS.city.name)} />
          </Col>

          <Col sm={6}>
            <SelectField
              {...getInputFieldProps(ESI_INPUT_FIELDS.state.name)}
              options={stateList || []}
            />
          </Col>

          <Col sm={6}>
            <SelectField
              {...getInputFieldProps(ESI_INPUT_FIELDS.country.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ESI_INPUT_FIELDS.pincode.name)}
            />
          </Col>

          <Col sm={6}>
            <InputField
              {...getInputFieldProps(ESI_INPUT_FIELDS.location.name)}
            />
          </Col>
        </Row>
      </Dialog>
      {/* Statutory-EPF-Address */}

      <Snackbar
        message={snackbarMessage}
        color={snackColor}
        variant="contained"
        size="medium"
        position="top-right"
        onClose={closeSnackbar}
        onOpen={snackbarVisible}
        loading={false}
        duration={3000}
      />
    </>
  );
}

export default StatutoryEsi;
