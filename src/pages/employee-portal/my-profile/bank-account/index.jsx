import React from "react";
import { FabButton, Flex, Gap, Typography } from "../../../../ppui";
import { TbCopy, } from "react-icons/tb";
import { OrganizationBx, OrganizationEmDetails } from "../../../style";

const BankAccount = () => {
  return (
    <>
      <Flex justifyContent="space-between" gap={"10"}>
        <Typography variant="h5" mb={"0"}>
          Bank Account
        </Typography>
        <FabButton
          size="sm"
          icon={< TbCopy />}
          //    onClick={{}}
          variant="filled"
          shape="box"
        />
      </Flex>
      <Gap height={30} />
      <OrganizationEmDetails>
        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Bank Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Yes Bank
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Branch Name
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            Salt lake sec-v
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            Account Number
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            435667845362
          </Typography>
        </OrganizationBx>

        <OrganizationBx>
          <Typography variant="body2" mb={"0"}>
            IFSC code
          </Typography>
          <Typography variant="body1" mb={"0"} color="primary">
            SBIN0009890
          </Typography>
        </OrganizationBx>
      </OrganizationEmDetails>
    </>
  );
};

export default BankAccount;
