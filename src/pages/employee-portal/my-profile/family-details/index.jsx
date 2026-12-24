import React from "react";
import { OrganizationBx, OrganizationEmDetails } from "../../../style";
import {
  Col,
  Dialog,
  Divider,
  FabButton,
  Flex,
  Gap,
  InputField,
  Row,
  SelectField,
  Typography,
} from "../../../../ppui";
import { TbPlus } from "react-icons/tb";

const FamilyDetails = () => {
  const [NomineeEdit, setNominee] = React.useState(false);
  const NomineeModalOpen = () => setNominee(true);
  const NomineeModalClose = () => setNominee(false);

  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Family Details
        </Typography>
        <FabButton
          size="sm"
          icon={<TbPlus />}
          onClick={NomineeModalOpen}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />
      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Chandra Sekhar Dey
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Relationship
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Brother
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Department Status
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Yes
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Date of Birth
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            08/01/1998
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Contact Number
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            1234567890
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Address
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            1234 Elm Street, Apt 5B. Salt Lake, Kolkata.
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            ID Proof Attachment
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Chandra-aadhar.pdf
          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>

      <Divider gap={20} />

      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Chandra Sekhar Dey
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Relationship
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Brother
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Department Status
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Yes
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Date of Birth
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            08/01/1998
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Contact Number
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            1234567890
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Address
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            1234 Elm Street, Apt 5B. Salt Lake, Kolkata.
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            ID Proof Attachment
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Chandra-aadhar.pdf
          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>

      <Dialog
        title="Nominee"
        closeButton={true}
        fullWidth
        maxWidth="sm"
        open={NomineeEdit}
        onClose={NomineeModalClose}
        separator
      >
        <Row rowGap={20}>
          <Col sm={12} md={6}>
            <InputField
              fullWidth
              label="Name"
              type="text"
              placeholder="Type Here"
            />
          </Col>

          <Col sm={12} md={6}>
            <SelectField
              fullWidth
              label="Relationship"
              options={[
                { id: "option1", name: "Brother" },
                { id: "option2", name: "Spouse" },
                { id: "option3", name: "Child" },
                { id: "option4", name: "Parent" },
              ]}
              defaultValue="fixed"
              placeholder="Select Here..."
            />
          </Col>

          <Col sm={12} md={6}>
            <SelectField
              fullWidth
              label="Department Status"
              options={[
                { id: "option1", name: "Yes" },
                { id: "option2", name: "No" },
              ]}
              defaultValue="fixed"
              placeholder="Select Here..."
            />
          </Col>

          <Col sm={12} md={6}>
            <InputField
              fullWidth
              label="Date of Birth"
              type="date"
              placeholder="Select Here"
              valueSinc={true}
            />
          </Col>

          <Col sm={12} md={6}>
            <InputField
              fullWidth
              label="Contact Number"
              type="number"
              placeholder="Type Here"
            />
          </Col>

          <Col sm={12} md={6}>
            <InputField
              fullWidth
              label="Address"
              type="text"
              placeholder="Type Here"
            />
          </Col>

          <Col sm={12} md={6}>
            <InputField
              fullWidth
              label="ID Proof Attachment"
              type="file"
              placeholder="Select Here"
              valueSinc={true}
            />
          </Col>
        </Row>
      </Dialog>
    </>
  );
};

export default FamilyDetails;
