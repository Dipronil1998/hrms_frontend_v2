import React from "react";
import {
  Box,
  Button,
  Chip,
  Col,
  FabButton,
  Flex,
  Gap,
  Row,
  Typography,
} from "../../../ppui";
import { AllowanceBox } from "../../style";
import { TbPencil } from "react-icons/tb";

const OrgAllowanceInfo = () => {
  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Allowance Details
        </Typography>

        <Button color="primary" size="sm" variant="outlined">
          Add New
        </Button>
      </Flex>
      <Gap height={30} />

      <Flex gap={20} direction={"column"}>
        <AllowanceBox>
          <Row alignItems="center">
            <Col xs={12}>
              <Flex alignItems="center" gap={{ md: 20, lg: 40, xxl: 60 }}>
                <Box>
                  <Box className="label">Allowance</Box>
                  <Box className="value">Travaling</Box>
                </Box>

                <Box>
                  <Box className="label"> Type</Box>
                  <Box className="value">Fixed</Box>
                </Box>
                <Box>
                  <Box className="label"> Ammount</Box>
                  <Box className="value">200</Box>
                </Box>
                <Box>
                  <Box className="label"> No Work No Pay</Box>
                  <Box className="value">Yes</Box>
                </Box>
                <Box>
                  <Box className="label"> ESI Wages</Box>
                  <Box className="value">Yes</Box>
                </Box>
                <Box>
                  <Box className="label"> EPF Wages</Box>
                  <Box className="value">No</Box>
                </Box>
                <Box>
                  <Box className="label">Status</Box>
                  <Chip
                    color="success"
                    label="Active"
                    onClick={() => {}}
                    size="sm"
                  />
                </Box>

                <Box ml="auto">
                  <FabButton
                    icon={<TbPencil />}
                    onClick={() => {}}
                    variant="filled"
                    shape="box"
                  />
                </Box>
              </Flex>
            </Col>
          </Row>
        </AllowanceBox>

        <AllowanceBox>
          <Row alignItems="center">
            <Col xs={12}>
              <Flex alignItems="center" gap={{ md: 20, lg: 40, xxl: 60 }}>
                <Box>
                  <Box className="label">Allowance</Box>
                  <Box className="value">Medical</Box>
                </Box>

                <Box>
                  <Box className="label"> Type</Box>
                  <Box className="value">Fixed</Box>
                </Box>
                <Box>
                  <Box className="label"> Ammount</Box>
                  <Box className="value">200</Box>
                </Box>
                <Box>
                  <Box className="label"> No Work No Pay</Box>
                  <Box className="value">Yes</Box>
                </Box>
                <Box>
                  <Box className="label"> ESI Wages</Box>
                  <Box className="value">Yes</Box>
                </Box>
                <Box>
                  <Box className="label"> EPF Wages</Box>
                  <Box className="value">No</Box>
                </Box>
                <Box>
                  <Box className="label">Status</Box>
                  <Chip
                    color="danger"
                    label="Inactive"
                    onClick={() => {}}
                    size="sm"
                  />
                </Box>
                <Box ml="auto">
                  <FabButton
                    icon={<TbPencil />}
                    onClick={() => {}}
                    variant="filled"
                    shape="box"
                  />
                </Box>
              </Flex>
            </Col>
          </Row>
        </AllowanceBox>

        <AllowanceBox>
          <Row alignItems="center">
            <Col xs={12}>
              <Flex alignItems="center" gap={{ md: 20, lg: 40, xxl: 60 }}>
                <Box>
                  <Box className="label">Allowance</Box>
                  <Box className="value">Meal</Box>
                </Box>

                <Box>
                  <Box className="label"> Type</Box>
                  <Box className="value">Fixed</Box>
                </Box>
                <Box>
                  <Box className="label"> Ammount</Box>
                  <Box className="value">200</Box>
                </Box>
                <Box>
                  <Box className="label"> No Work No Pay</Box>
                  <Box className="value">Yes</Box>
                </Box>
                <Box>
                  <Box className="label"> ESI Wages</Box>
                  <Box className="value">Yes</Box>
                </Box>
                <Box>
                  <Box className="label"> EPF Wages</Box>
                  <Box className="value">No</Box>
                </Box>
                <Box>
                  <Box className="label">Status</Box>
                  <Chip
                    color="success"
                    label="Active"
                    onClick={() => {}}
                    size="sm"
                  />
                </Box>
                <Box ml="auto">
                  <FabButton
                    icon={<TbPencil />}
                    onClick={() => {}}
                    variant="filled"
                    shape="box"
                  />
                </Box>
              </Flex>
            </Col>
          </Row>
        </AllowanceBox>

        <AllowanceBox>
          <Row alignItems="center">
            <Col xs={12}>
              <Flex alignItems="center" gap={{ md: 20, lg: 40, xxl: 60 }}>
                <Box>
                  <Box className="label">Allowance</Box>
                  <Box className="value">Rent</Box>
                </Box>

                <Box>
                  <Box className="label"> Type</Box>
                  <Box className="value">Fixed</Box>
                </Box>
                <Box>
                  <Box className="label"> Ammount</Box>
                  <Box className="value">800</Box>
                </Box>
                <Box>
                  <Box className="label"> No Work No Pay</Box>
                  <Box className="value">Yes</Box>
                </Box>
                <Box>
                  <Box className="label"> ESI Wages</Box>
                  <Box className="value">Yes</Box>
                </Box>
                <Box>
                  <Box className="label"> EPF Wages</Box>
                  <Box className="value">No</Box>
                </Box>
                <Box>
                  <Box className="label">Status</Box>
                  <Chip
                    color="success"
                    label="Active"
                    onClick={() => {}}
                    size="sm"
                  />
                </Box>
                <Box ml="auto">
                  <FabButton
                    icon={<TbPencil />}
                    onClick={() => {}}
                    variant="filled"
                    shape="box"
                  />
                </Box>
              </Flex>
            </Col>
          </Row>
        </AllowanceBox>
      </Flex>

      <Gap height={50} />
    </>
  );
};

export default OrgAllowanceInfo;
