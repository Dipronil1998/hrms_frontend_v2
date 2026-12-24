import React from "react";
import {
  Flex,
  Typography,
  Row,
  Col,
  SelectField,
  Button,
  Gap,
} from "../../ppui";
function OrganizationBenefits() {
  return (
    <>
      <Typography variant="h5">Benefits Details</Typography>
      <Row rowGap>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Bonus Status"
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Ex Gratia"
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Incentive Application"
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="OT Application "
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Labour Welfare Fund "
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            placeholder="Select Here..."
          />
        </Col>
      </Row>

      <Gap height={100} />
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
}

export default OrganizationBenefits;
