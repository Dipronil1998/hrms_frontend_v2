import React from "react";
import {
  Flex,
  Typography,
  Row,
  Col,
  SelectField,
  InputField,
  Divider,
  Button,
  Gap,
  Box,
  Switchbox,
} from "../../ppui";
import {
  CustomTableBody,
  CustomTableHeader,
  CustomTable,
  Td,
  Th,
  Tr,
} from "../style";

const StatutoryPtax = () => {
  return (
    <>
      <Flex justifyContent="space-between" mb={20}>
        <Box>
          <Typography variant="h5" mb={"0"}>
            P-Tax Status
          </Typography>
        </Box>
        <Switchbox
          label="Disable P-Tax Status"
          color="Primary"
          size="lg"
          lableFirst
        />
      </Flex>

      <Row rowGap>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="P-TAX(EC) Code"
            placeholder="Type Here..."
            type="text"
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="P-TAX(RC) Code"
            placeholder="Type Here..."
            type="text"
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Financial Years"
            options={[
              { id: "2024", name: "2024" },
              { id: "2025", name: "2025" },
              { id: "2026", name: "2026" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="State"
            options={[
              { id: "westbengal", name: "West Bengal" },
              { id: "odisa", name: "Odisa" },
            ]}
            placeholder="Select Here..."
          />
        </Col>
      </Row>

      <Divider gap={20} />

      <Typography variant="h5">Professional Tax Slab</Typography>

      <Row>
        <Col sm={12} md={10}>
          <CustomTable>
            <CustomTableHeader>
              <Tr>
                <Th>
                  <Typography variant="body1" mb={"0"}>
                    MONTHLY GROSS SALARY (₹)
                  </Typography>
                </Th>

                <Th>
                  <Typography variant="body1" mb={"0"}>
                    MONTHLY TAX AMOUNT (₹)
                  </Typography>
                </Th>
              </Tr>
            </CustomTableHeader>

            <CustomTableBody>
              <Tr>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                    1-10000
                  </Typography>
                </Td>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                    0
                  </Typography>
                </Td>
              </Tr>

              <Tr>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                    10001-15000
                  </Typography>
                </Td>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                    10001-15000
                  </Typography>
                </Td>
              </Tr>

              <Tr>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                    10444-15564
                  </Typography>
                </Td>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                    10886-152256
                  </Typography>
                </Td>
              </Tr>

              <Tr>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                    1054423-1559076
                  </Typography>
                </Td>
                <Td>
                  <Typography variant="body1" mb={"0"}>
                    108432-152266
                  </Typography>
                </Td>
              </Tr>
            </CustomTableBody>
          </CustomTable>
        </Col>
      </Row>

      <Gap height={50} />
      <Flex justifyContent="flex-end" gap={"10"}>
        <Button onClick={() => {}} variant="outlined">
        Cancel
        </Button>

        <Button color="primary" onClick={() => {}} variant="contained">
          Save
        </Button>
      </Flex>
    </>
  );
};

export default StatutoryPtax;
