import React from "react";
import {
  Box,
  Chip,
  Col,
  Flex,
  Row,
  Typography,

} from "../../../../ppui";
import { AllowanceBox } from "../../../style";
import { TbAlertTriangle } from "react-icons/tb";

const AllowanceList = ({ isFetching, allowanceListResponse}) => {
  if (isFetching) {
    throw new Promise(() => { });
  }
  return (
    <Flex gap={20} direction={"column"}>
      
          <AllowanceBox>
            <Row alignItems="center">
              <Col>
                <Row alignItems="center" gap={{ md: 20, lg: 30, xxl: 60 }}>
                  <Col md={4} xl={3}>
                    <Box className="value">{it?.allowanceName} allowance</Box>
                    <Box className="value">
                      ade
                    </Box>
                  </Col>
                  <Col md={5} xl={3}>
                    <Box className="label">Included in </Box>
                    <Box className="value"> wages</Box>
                  </Col>
                  <Col>
                    <Box className="label"> Pay For</Box>
                    <Box className="value">s3s</Box>
                  </Col>
                  
                  
                  <Col>
                    <Box className="label"> Status</Box>
                    <Box className="value">d </Box>
                  </Col>
                </Row>
              </Col>
            </Row>
          </AllowanceBox>
       

    </Flex>
  )
}

export default AllowanceList