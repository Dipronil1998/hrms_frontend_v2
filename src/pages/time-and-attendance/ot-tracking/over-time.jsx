import React from "react";
import {
  Divider,
  Box,
} from "../../../ppui";
const OverTimeDetails = () => {
  
  return (
    <>
      <Box Padding>
        {/* <Row alignItem="center">
          <Col sm={"auto"}>
            <Avatar
              size="md"
              initials={getInitials(useInfo?.employee_name)}
              color={"secondary"}
              // src={leaveInfo?.employee_image}
            />
          </Col>
          <Col>
            <HeaderBorder>
              <Typography variant="h6" mb={"0"} color="primary">
                {useInfo?.employee_name} (M)
              </Typography>
              <Typography variant="body2" mb={"0"}>
                #{useInfo?.employee_code}
              </Typography>
            </HeaderBorder>
          </Col>
          <Col>
            <HeaderBorder>
              <Typography
                variant="body2"
                mb={"0"}
                color="default"
                colorVariant="light"
              >
                Department
              </Typography>
              <Typography variant="body1" mb={"0"}>
                Manegment
              </Typography>
            </HeaderBorder>
          </Col>
          <Col>
            <HeaderBorder>
              <Typography
                variant="body2"
                mb={"0"}
                color="default"
                colorVariant="light"
              >
                Department
              </Typography>
              <Typography variant="body1" mb={"0"}>
                CEO
              </Typography>
            </HeaderBorder>
          </Col>
          <Col>
            <Typography
              variant="body2"
              mb={"0"}
              color="default"
              colorVariant="light"
            >
              Salary Type
            </Typography>
            <Typography variant="body1" mb={"0"}>
              {useInfo?.employees?.employee_benefits[0]?.salary_type ===
              "salary"
                ? "Salaried Employee"
                : "Wages Employee"}
            </Typography>
          </Col>
        </Row> */}
      </Box>
      <Divider gap={20} />

      
    </>
  );
};

export default OverTimeDetails;
