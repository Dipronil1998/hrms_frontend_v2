import React from "react";
import { Flex, Gap, Typography } from "../../../../ppui";
import { OrganizationBx, OrganizationEmDetails } from "../../../style";

const JobDescription = () => {
  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Job Description
        </Typography>
        {/* <FabButton
          size="sm"
          icon={<TbCopy />}
          // onClick={AboutMeModalOpen}
          variant="filled"
          shape="box"
        /> */}
      </Flex>
      <Gap height={30} />
      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Joining Date
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            14-12-2024
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Employment Type
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Fulltime
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Employment Status
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Permanent
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Provision Period Days
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            48
          </Typography>
        </OrganizationBx>


        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Contract Duration
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            15-11-2024
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Branch Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            New York
          </Typography>
        </OrganizationBx>


        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Department
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            IT
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Designation
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Software Engineer
          </Typography>
        </OrganizationBx>


        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Date of Exit
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            10-05-2028
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Assigned Shift
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Day
          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>
    </>
  );
};

export default JobDescription;
