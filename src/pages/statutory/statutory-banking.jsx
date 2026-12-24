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
  Switchbox,
} from "../../ppui";

const StatutoryBanking = () => {
  return (
    <>
      <Flex justifyContent="space-between" gap={"10"} mb={18}>
        <Typography variant="h5" mb={"0"}>
          Bank Details{" "}
        </Typography>
        <Button onClick={() => {}} variant="outlined" size="sm">
          Add More
        </Button>
      </Flex>

      <Row rowGap alignItems="center">
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Branch Name"
            placeholder="Type Here..."
            type="text"
          />
        </Col>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Branch Contact"
            placeholder="Type Here..."
            type="tel"
          />
        </Col>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Account No"
            placeholder="Type Here..."
            type="tel"
          />
        </Col>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="IFSC No"
            placeholder="Type Here..."
            type="tel"
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Account Type"
            options={[
              { id: "current", name: "Current" },
              { id: "saving", name: "Saving" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <Switchbox
            label="Primary Account"
            color="Primary"
            size="lg"
            lableFirst
          />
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

export default StatutoryBanking;
