import React from "react";
import {
  Row,
  Col,
  InputField,
  SelectField,
  Checkbox,
  Dialog,
  Box,
} from "../../../ppui";
import { FiInfo } from "react-icons/fi";
import { ALLOWANCE_INPUT_FIELDS } from "./allowance-constant";

const AllowanceForm = ({
  allowance = {},
  onSubmitHandler,
  getInputFieldProps = () => {},
  setAllowancedialogOpen,
  allowancedialogOpen,
  addAnotherAllowance,
  setaddAnotherAllowance,
}) => {
  return (
    <Dialog
      open={allowancedialogOpen}
      fullWidth
      maxWidth="sm"
      separator
      onClose={() => setAllowancedialogOpen(false)}
      title={`${!allowance?.customId ? "Create" : "Update"} Allowance`}
      onSubmit={onSubmitHandler}
      buttonName={!allowance?.customId ? "Save" : "Update"}
      footer={
        allowance && (

          <>
          
       {  !allowance?.customId && <Box mr={"auto"}>
            <Checkbox
              onChange={(e) => setaddAnotherAllowance(e)}
              checked={addAnotherAllowance}
              size="sm"
              color="primary"
              label={`${allowance?.customId ? "Update" : "Add"} another allowance`}
              />
          </Box>}
              </>
        )
      }
    >
      <Row rowGap={20}>
        <Col sm={12} md={6}>
          <InputField
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.allowanceName.name)}
          />
        </Col>

        <Col sm={12} md={6}>
          <SelectField
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.allowanceType.name)}
          />
        </Col>

        <Col sm={12} md={6}>
          <InputField
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.allowanceValue.name)}
            label={
              allowance.allowanceType !== "fixed" ? "Percentage" : "Amount"
            }
            prefix={allowance.allowanceType !== "fixed" ? <FiInfo /> : null}
          />
        </Col>

        <Col sm={12} md={6}>
          <SelectField
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.noWorkNoPay.name)}
          />
        </Col>

        <Col sm={"auto"}>
          <Checkbox
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.isEsiWages.name)}
          />
        </Col>

        <Col sm={"auto"}>
          <Checkbox
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.isEpfWages.name)}
          />
        </Col>
      </Row>
    </Dialog>
  );
};

export default AllowanceForm;
