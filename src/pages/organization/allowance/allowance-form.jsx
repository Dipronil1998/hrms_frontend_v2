import React from "react";
import {
  Row,
  Col,
  InputField,
  SelectField,
  Checkbox,
  Dialog,
  Box,
  Switchbox,
} from "../../../ppui";
import { ALLOWANCE_INPUT_FIELDS } from "./allowance-constant";

const AllowanceForm = ({
  allowance = {},
  onSubmitHandler,
  getInputFieldProps = () => { },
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
        
          <>
          {
            !allowance?.is_default &&   <Box mr={"auto"}>
            {allowance?.customId ?
             <Switchbox
             {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.status.name)}
                label={`${allowance.status ? "Disable" : "Enable"} Allowance`} color="Primary"
              />
              : 
              <Checkbox
                onChange={(e) => setaddAnotherAllowance(e)}
                checked={addAnotherAllowance}
                size="sm"
                color="primary"
                label={`${allowance?.customId ? "Update" : "Add"} another allowance`}
              />
            }
            </Box>
          }
        
          </>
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
            disabled={allowance?.is_default}
          />
        </Col>

        <Col sm={12} md={6}>
          <InputField
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.allowanceValue.name)}
            label={
              allowance.allowanceType !== "fixed" ? "Percentage" : "Amount"
            }
            suffix={allowance.allowanceType == "fixed" ? "₹" : null}
            prefix={allowance.allowanceType !== "fixed" ? "%" : null}
            disabled={allowance?.is_default}
          />
        </Col>

        <Col sm={12} md={6}>
          <SelectField
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.noWorkNoPay.name)}
            disabled={allowance?.is_default}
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
