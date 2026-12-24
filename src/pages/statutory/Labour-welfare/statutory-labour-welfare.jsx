import React from "react";
import {
  Box,
  Col,
  Row,
  Switchbox,
  Typography
} from "../../../ppui";
import {
  LabourWelfareBody,
  LabourWelfareHeader,
  LabourWelfareTable,
  LabourWelfareTd,
  LabourWelfareTh,
  LabourWelfareTr,
} from "../../style";
import LabourWelfare from "./labour-welfare";


const StatutoryLabourwelfare = () => {
  const {show,ToggleFunction}=LabourWelfare()
  return (
    <>
      <Row alignItems="center" mb="20">
        <Col sm={8}>
          <Box>
            <Typography variant="h5" mb={"2"}>
              Labour Welfare Information
            </Typography>
            <Typography>
              Labour Welfare Fund act ensures social security and improves
              working conditions for employees
            </Typography>
          </Box>
        </Col>

        <Col sm={4} style={{ textAlign: "right" }}>
          <Switchbox color="Primary" size="lg" checked={show}  onChange={ToggleFunction} lableFirst label={`${show?"Disable":"Enable"} Labour Welfare`}/>
        </Col>
      </Row>
      <Row>
        <Col sm={12} md={10}>
          <LabourWelfareTable>
            <LabourWelfareHeader>
              <LabourWelfareTr>
                <LabourWelfareTh>
                  <Typography variant="h5" mb={"0"}>
                    West Bengal
                  </Typography>
                </LabourWelfareTh>
              </LabourWelfareTr>
            </LabourWelfareHeader>

            <LabourWelfareBody>
              <LabourWelfareTr>
                <LabourWelfareTd>
                  <Typography variant="body1" mb={"0"}>
                    {`Employee's`} Contribution
                  </Typography>
                </LabourWelfareTd>
                <LabourWelfareTd>
                  <Typography variant="body1" mb={"0"}>
                    ₹ 3.00
                  </Typography>
                </LabourWelfareTd>
              </LabourWelfareTr>

              <LabourWelfareTr>
                <LabourWelfareTd>
                  <Typography variant="body1" mb={"0"}>
                    {`Employer's`} Contribution
                  </Typography>
                </LabourWelfareTd>
                <LabourWelfareTd>
                  <Typography variant="body1" mb={"0"}>
                    ₹ 30.00
                  </Typography>
                </LabourWelfareTd>
              </LabourWelfareTr>

              <LabourWelfareTr>
                <LabourWelfareTd>
                  <Typography variant="body1" mb={"0"}>
                    Deduction Cycle
                  </Typography>
                </LabourWelfareTd>
                <LabourWelfareTd>
                  <Typography variant="body1" mb={"0"}>
                    Half Yearly
                  </Typography>
                </LabourWelfareTd>
              </LabourWelfareTr>
            </LabourWelfareBody>
          </LabourWelfareTable>
        </Col>
      </Row>
    </>
  );
};

export default StatutoryLabourwelfare;
