/* eslint-disable no-constant-condition */

import {
  Row,
  Col,
  SelectField,
  InputField,
  Typography,
  Divider,
  Flex,
  Button,
  Gap,
  Checkbox,
  Switchbox,
  Tooltip,
} from "../../../ppui";
import { MdCurrencyRupee } from "react-icons/md";
import {
  HOLIDAY_LIST,
  PAY_AND_BENEFITS_CONST,
  SALARY_KNOWN_BASIC,
  SALARY_KNOWN_CTC,
  SALARY_TYPE_SALARY,
} from "./pay-benefit-const";
import { EmployeePayandBenefits } from "./use-pay-benefits-service";
import AllowanceList from "./allowance-list";
import SalaryDetailsView from "./salary-details-view";
import { useToast } from "../../../context/toast-context";


const PayAndBenefitsEmployee = () => {
  const serviceProps = EmployeePayandBenefits();
  const { showToastMessage } = useToast();
  const {
    getInputFieldPropsFn,
    employeePayBenefits,
    handleChangeFunction,
    SalaryBreakdownOpen,
  } = serviceProps;

  return (
    <>
      <Typography variant="h5">Salary Structure</Typography>

      {employeePayBenefits?.salary_type === SALARY_TYPE_SALARY ? (
        <Row rowGap>
          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(PAY_AND_BENEFITS_CONST.salary_type.name)}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(
                PAY_AND_BENEFITS_CONST.salary_known.name
              )}
            />
          </Col>

          {employeePayBenefits?.salary_known === SALARY_KNOWN_CTC && (
            <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
              <InputField
                {...getInputFieldPropsFn(
                  PAY_AND_BENEFITS_CONST.basic_percentage.name
                )}
                valueSinc
              />
            </Col>
          )}

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <Tooltip
              title={
                employeePayBenefits?.basic_salary &&
                employeePayBenefits?.basic_salary
              }
              position="top"
              size="md"
              color={"primary"}
            >
              <InputField
                {...getInputFieldPropsFn(
                  PAY_AND_BENEFITS_CONST.basic_salary.name
                )}
                disabled={
                  employeePayBenefits?.salary_known === SALARY_KNOWN_CTC
                }
                suffix={<MdCurrencyRupee />}
                value={employeePayBenefits?.basic_salary}
              />
            </Tooltip>
          </Col>
          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <Tooltip
              title={employeePayBenefits?.ctc_salary}
              position="top"
              size="md"
              color={"primary"}
            >
              <InputField
                {...getInputFieldPropsFn(
                  PAY_AND_BENEFITS_CONST.ctc_salary.name
                )}
                disabled={
                  employeePayBenefits?.salary_known === SALARY_KNOWN_BASIC
                }
                suffix={<MdCurrencyRupee />}
                {...(employeePayBenefits?.ctc_salary && {
                  value: Math.round(employeePayBenefits?.ctc_salary),
                })}
              />
            </Tooltip>
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(
                PAY_AND_BENEFITS_CONST.payment_mode.name
              )}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <InputField
              {...getInputFieldPropsFn(PAY_AND_BENEFITS_CONST.ot_rate.name)}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(
                PAY_AND_BENEFITS_CONST.labour_welfare_fund.name
              )}
            />
          </Col>
        </Row>
      ) : (
        <Row rowGap>
          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(PAY_AND_BENEFITS_CONST.salary_type.name)}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(PAY_AND_BENEFITS_CONST.wages_type.name)}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <InputField
              {...getInputFieldPropsFn(PAY_AND_BENEFITS_CONST.wages_rate.name)}
            />
          </Col>
          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(
                PAY_AND_BENEFITS_CONST.wages_payment_mode.name
              )}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <InputField
              {...getInputFieldPropsFn(PAY_AND_BENEFITS_CONST.wages_day.name)}
              suffix={<MdCurrencyRupee />}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <InputField
              {...getInputFieldPropsFn(
                PAY_AND_BENEFITS_CONST.gross_salary.name
              )}
            suffix={<MdCurrencyRupee />}
            />
          </Col>
          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(
                PAY_AND_BENEFITS_CONST.payment_mode.name
              )}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <InputField
              {...getInputFieldPropsFn(PAY_AND_BENEFITS_CONST.ot_rate.name)}
            />
          </Col>

          <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
            <SelectField
              {...getInputFieldPropsFn(
                PAY_AND_BENEFITS_CONST.labour_welfare_fund.name
              )}
            />
          </Col>
        </Row>
      )}

      <Divider gap={20} />
      <AllowanceList serviceProps={serviceProps} />

      <SalaryDetailsView serviceProps={serviceProps} />

      <Gap height={20} />
      <Button onClick={SalaryBreakdownOpen} color="primary" variant="outlined">
        View Salary Breakdown
      </Button>
      <Divider gap={20} />
      <Flex justifyContent="space-between" mb={18} gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Weekly Holiday
        </Typography>
        <Switchbox
          onChange={() =>
            handleChangeFunction(
              !employeePayBenefits.employee_weekly_holiday.is_payable,
              "employee_weekly_holiday",
              "is_payable"
            )
          }
          checked={employeePayBenefits.employee_weekly_holiday.is_payable}
          label="Payable Days"
          color="Primary"
          size="lg"
          lableFirst
        />
      </Flex>

      <Row rowGap mb={20}>
        {HOLIDAY_LIST.map((holiday) => (
          <Col xs={"auto"} key={holiday.id}>
            <Checkbox
              onChange={(e) =>
                handleChangeFunction(e, "employee_weekly_holiday", holiday.id)
              }
              checked={employeePayBenefits.employee_weekly_holiday[holiday.id]}
              color="primary"
              label={holiday.label}
            />
          </Col>
        ))}
      </Row>
      <Gap height={100} />
      <Flex justifyContent="flex-end" gap={"10"}>
        <Button onClick={() => {}} variant="outlined">
          Cancel
        </Button>
        <Button
          color="primary"
          onClick={() => {
            if (
              serviceProps?.performanceAmount &&
              serviceProps?.performanceAmount < 0
            ) {
              showToastMessage({
                message: `Allowance limit exceeds.`,
                color: "danger",
              });
            } else {
              SalaryBreakdownOpen();
           }
          }
        }
          variant="outlined"
        >
          Save & Exit
        </Button>
        <Button
          color="primary"
          onClick={() => {
            if (
              serviceProps?.performanceAmount &&
              serviceProps?.performanceAmount < 0
            ) {
              showToastMessage({
                message: `Allowance limit exceeds.`,
                color: "danger",
              });
            } else {
              SalaryBreakdownOpen();
            }
          }}
          variant="contained"
        >
          Next
        </Button>
      </Flex>
    </>
  );
};

export default PayAndBenefitsEmployee;
