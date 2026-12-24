import React from "react";
import {
  Button,
  Col,
  Flex,
  Gap,
  InputField,
  Row,
  SelectField,
  Typography,
} from "../../ppui";

function OrganizationOwnership() {
  return (
    <>
      <Flex justifyContent="space-between" gap={"10"} mb={18}>
        <Typography variant="h5" mb={"0"}>
          Ownership Information
        </Typography>
        <Button onClick={() => {}} variant="outlined" size="sm">
          Add More
        </Button>
      </Flex>

      <Row rowGap>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField fullWidth label="Owner Name" placeholder="Type Here..." />
        </Col>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Phone"
            type="tel"
            placeholder="Type Here..."
          />
        </Col>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Email"
            type="email"
            placeholder="Type Here..."
          />
        </Col>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Designation"
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "NO" },
            ]}
            placeholder="Select Here..."
          />
        </Col>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField fullWidth label="Identity No" placeholder="Type Here..." />
        </Col>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField fullWidth label="Pan No" placeholder="Type Here..." />
        </Col>
      </Row>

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

export default OrganizationOwnership;
