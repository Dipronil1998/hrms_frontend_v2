import React from "react";
import {
  Row,
  Col,
  InputField,
  SelectField,
  Checkbox,
  Dialog,
} from "../../../ppui";
import { ALLOWANCE_INPUT_FIELDS } from "../../organization/allowance/allowance-constant";




const AllowanceForm = ({
  allowance = {},
  getInputFieldProps = () => {},
  setsetAllowancedialogOpen,
  allowancedialogOpen,onSubmitAllowanceHandler,empStatutory
  
}) => {




  const isAdjustAllowance=allowance?.customId==="adjustAllowanceId";
  return (
    <Dialog
      open={allowancedialogOpen}
      fullWidth
      maxWidth="xs"
      separator
      onClose={() => setsetAllowancedialogOpen(false)}
      title={"Update Allowance"}
      onSubmit={onSubmitAllowanceHandler}
      buttonName={"Update"}

    >
      <Row rowGap={20}>
        <Col sm={12} md={6}>
          <InputField
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.allowanceName.name)}
            disabled={!isAdjustAllowance}
          />
        </Col>

        <Col sm={12} md={6}>
          <SelectField
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.allowanceType.name)}
            disabled={isAdjustAllowance}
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
            disabled={isAdjustAllowance}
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
            disabled={!empStatutory?.employeeStatutoryData?.esi_availability}
          />
        </Col>

        <Col sm={"auto"}>
          <Checkbox
            {...getInputFieldProps(ALLOWANCE_INPUT_FIELDS.isEpfWages.name)}
            disabled={!empStatutory?.employeeStatutoryData?.epf_availability
            }
          />
        </Col>
      </Row>
    </Dialog>
  );
};

export default AllowanceForm;
