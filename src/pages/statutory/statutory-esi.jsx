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
  Checkbox,
  Switchbox,
} from "../../ppui";
function StatutoryEsi() {
  return (
    <>
      <Flex justifyContent="space-between" mb={20}>
        <Box>
          <Typography variant="h5" mb={"0"}>
            {`Employee's State insurance`}
          </Typography>
          <Typography variant="body2" mb={"0"}>
            {`Deduction Circle: Monthly`}
          </Typography>
        </Box>
        <Switchbox label="Disable ESIC" color="Primary" size="lg" lableFirst />
      </Flex>

      <Row rowGap>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="ESI Code"
            placeholder="Type Here..."
            type="tel"
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            type="date"
            fullWidth
            label="Coverage Date"
            placeholder="Type Here..."
            valueSinc
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            type="text"
            fullWidth
            label="Employee Contribution"
            placeholder="Type Here..."
            value="0.75"
            prefix={"%"}
            disabled
            helperText="Contribution Rate Of Gross Pay"
            valueSinc
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            type="text"
            fullWidth
            label="Employer Contribution"
            placeholder="Type Here..."
            value="3.25"
            prefix={"%"}
            disabled
            helperText="Contribution Rate Of Gross Pay"
            valueSinc
          />
        </Col>
      </Row>

      <Divider gap={20} />

      <Typography variant="h5">ESI Address</Typography>
      <Row rowGap>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Under ESI Office"
            placeholder="Type Here..."
            type="text"
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Address"
            placeholder="Type Here..."
            type="text"
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="City"
            options={[
              { value: "Kolkata", label: "Kolkata" },
              { value: "Mumbai", label: "Mumbai" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="State"
            options={[
              { value: "westbengal", label: "Westbengal" },
              { value: "bihar", label: "Bihar" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Country"
            options={[
              { value: "india", label: "India" },
              { value: "usa", label: "Usa" },
            ]}
           placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="PIN code"
            placeholder="Type Here..."
            type="number"
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Location"
            placeholder="Type Here..."
            type="text"
          />
        </Col>
      </Row>

      <Divider gap={20} />

      <Flex alignItem="center" gap={10}>
        <Checkbox color="primary" />
        <Typography variant="h6" mb={"0"}>
          {`Including employer's contribution in the CTC`}
        </Typography>
      </Flex>

      <Gap height={100} />
      <Flex justifyContent="flex-end" gap={"10"}>
        <Button onClick={() => {}} variant="outlined">
        Cancel
        </Button>
        <Button color="primary" onClick={() => {}} variant="outlined">
          Save & Exit
        </Button>
        <Button color="primary" onClick={() => {}} variant="contained">
          Next
        </Button>
      </Flex>
    </>
  );
}

export default StatutoryEsi;
