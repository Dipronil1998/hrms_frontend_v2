/* eslint-disable no-unused-vars */
import React from "react";
import { TbCurrencyRupee } from "react-icons/tb";
import GlobalTable from "../../components/global-table";
import { Button, Col, Dialog, InputField, Row, SelectField, Typography } from "../../ppui";
import { logger } from "../../utils/logger";
import { ContentHeading, ContentLayout, ContentTable } from "../style";
import { headers, rows } from "./loan.data";
import useLoanService from "./use-loan-service";

function Index() {

  const {
    fetchAllEmpData,
    empList,
    loanInputs,
    handleChange,
    loanModal,
    handleClickloanModalOpen,
    handleClickloanModalClose,
    handleCLickAddLoan,
    handleSubmit,
    loanListData,
    fetchLoanList
  } = useLoanService()
  logger.log("loanListData", loanListData)
  return (
    <>
      <ContentLayout>
        <ContentHeading>
          <Typography variant="h5" mb="0">
            Loan Management
          </Typography>

          <Button color="primary" variant="contained" onClick={handleCLickAddLoan}>
            Apply Loan
          </Button>
        </ContentHeading>

        <ContentTable>
          <GlobalTable
            headers={headers}
            rows={loanListData}
            ActiveSort={true}
            searchBox={true}
            columnManagement={true}
            avatar={true}
            stickyHeader="true"
          />
        </ContentTable>
      </ContentLayout>
      {/* Apply Loan Edit Modal */}
      <Dialog
        title="Apply Loan"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        open={loanModal}
        onClose={handleClickloanModalClose}
        onSubmit={() => handleSubmit()}
      >
        <Row rowGap mb={20}>
          <Col sm={12} md={6}>
            <SelectField
              fullWidth
              label="Employee Name"
              // options={[
              //   { id: "arenbrown", name: "Aren Brown" },
              //   { id: "johnsmith", name: "John Smith" },
              //   { id: "emilyjohnson", name: "Emily Johnson" },
              //   { id: "michaelwhite", name: "Michael White" },
              //   { id: "sarawilliams", name: "Sara Williams" },
              //   { id: "davidlee", name: "David Lee" },
              //   { id: "lauraclark", name: "Laura Clark" },
              //   { id: "peterhall", name: "Peter Hall" },
              //   { id: "natalieking", name: "Natalie King" },
              // ]}
              options={empList}
              placeholder="Select Here..."
              required
              defaultValue={loanInputs?.employee_id}
              valueSinc={!!loanInputs?.employee_id}
              onChange={(val) => handleChange(val, 'employee_id')}
            />
          </Col>
          <Col sm={12} md={6}>
            <InputField
              fullWidth
              label="Gross Salary"
              placeholder="Gross Salary"
              type="number"
              suffix={<TbCurrencyRupee />}
              required
              value={loanInputs?.gross_salary}
              valueSinc={!!loanInputs?.employee_id}
              onChange={(e) => handleChange(e, 'gross_salary')}
              disabled

            />
          </Col>
          <Col sm={12} md={6}>
            <InputField
              fullWidth
              label="Loan Amount"
              placeholder="Loan Amount"
              type="text"
              suffix={<TbCurrencyRupee />}
              required
              value={loanInputs?.loan_amount}
              valueSinc={!!loanInputs.loan_amount}
              onChange={(e) => handleChange(e.target.value, 'loan_amount')}
            />
          </Col>
          <Col sm={12} md={6}>
            <SelectField
              fullWidth
              label="Deduction Type"
              options={[
                { id: "fixed", name: "Fixed" },
                { id: "flexible", name: "Flexible" },
              ]}
              placeholder="Select Here..."
              required
              defaultValue={loanInputs?.deduction_type}
              valueSinc={!!loanInputs?.deduction_type}
              onChange={(val) => handleChange(val, 'deduction_type')}
            />

          </Col>
          <Col sm={12} md={6}>
            {loanInputs?.deduction_type === "fixed" &&
              <SelectField
                fullWidth
                label="Tenure In Months"
                options={[
                  { id: "3", name: "3 Months" },
                  { id: "6", name: "6 Months" },
                  { id: "9", name: "9 Months" },
                  { id: "12", name: "12 Months" },
                  { id: "18", name: "18 Months" },
                  { id: "24", name: "24 Months" },
                  { id: "36", name: "36 Months" },
                  { id: "48", name: "48 Months" },
                  { id: "60", name: "60 Months" },
                ]}
                placeholder="Select Here..."
                required
                defaultValue={loanInputs?.tenure}
                valueSinc={!!loanInputs?.tenure}
                onChange={(val) => handleChange(val, 'tenure')}
                disabled={loanInputs?.deduction_type === "flexible" ? true : false}
              />
            }
            {loanInputs?.deduction_type === "flexible" &&
              <InputField
                fullWidth
                label="Tenure In Months"
                placeholder="Tenure In Months"
                type="text"
                suffix={<TbCurrencyRupee />}
                required
                value={loanInputs?.tenure}
                valueSinc={!!loanInputs.tenure}
                onChange={(e) => handleChange(e.target.value, 'tenure')}
              />
            }
          </Col>
          <Col sm={12} md={6}>
            <InputField
              fullWidth
              label="Monthly Deduction"
              placeholder="Monthly Deduction"
              type="number"
              suffix={<TbCurrencyRupee />}
              required
              value={loanInputs?.monthly_deduction}
              valueSinc={!!loanInputs?.monthly_deduction}
              onChange={(e) => handleChange(e.target.value, 'monthly_deduction')}
              disabled={loanInputs?.deduction_type === "fixed" ? true : false}
            />
          </Col>
          <Col sm={12} md={6}>
            <InputField
              type="date"
              fullWidth
              placeholder="Type here..."
              label="Loan Issue Date"
              required
              valueSinc
              value={loanInputs?.loan_issue_date}
              onChange={(e) => handleChange(e.target.value, 'loan_issue_date')}
            />
          </Col>
          <Col sm={12} md={6}>
            <InputField
              type="date"
              fullWidth
              placeholder="Type here..."
              label="Loan Deduction Date"
              required
              valueSinc
              value={loanInputs?.loan_deduction_date}
              onChange={(e) => handleChange(e.target.value, 'loan_deduction_date')}
            />
          </Col>

        </Row>
      </Dialog>
    </>
  );
}

export default Index;
