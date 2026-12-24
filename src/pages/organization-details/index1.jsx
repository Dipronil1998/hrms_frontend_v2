import React from "react";
import { Button, Col, Row, Typography } from "../../../ppui";
import {
  ContentBody,
  ContentWrapper,
  ContentForm,
  ContentHeading,
  ContentLayout,
  ContentMenu,
  PhotoUpload,
} from "../../style";
import { TbUserEdit } from "react-icons/tb";
import { FabButton } from "../../../ppui/fabButton";
import { MdOutlineDocumentScanner, MdOutlineEdit } from "react-icons/md";
import { Outlet, useNavigate } from "react-router-dom";
import { List, ListIcon, ListItem, ListText } from "../../../ppui/list";
import { RiProfileLine } from "react-icons/ri";
import { LuUserSquare2 } from "react-icons/lu";
import { HiOutlineOfficeBuilding } from "react-icons/hi";

const OrganisationDetails = () => {
  const menuItems = [
    {
      icon: <RiProfileLine />,
      primaryText: "Personal Information",
      path: "/organisationDetails/personalInformation",
    },
    {
      icon: <LuUserSquare2 />,
      primaryText: "Pay & Benefits",
      path: "/statutory/esi",
    },
    {
      icon: <HiOutlineOfficeBuilding />,
      primaryText: "Statutory & KYC",
      path: "/statutory/gratuity",
    },
    {
      icon: <MdOutlineDocumentScanner />,
      primaryText: "Family & Beneficiary",
      path: "/statutory/ptax",
    },
  ];
  const navigate = useNavigate();

  return (
    <>
      <ContentLayout>
        <ContentHeading>
          <Typography variant="h5" mb="0">
            Organization Details
          </Typography>

          <Button color="primary" onClick={() => {}} variant="outlined">
            Add New
          </Button>
        </ContentHeading>
        <ContentBody Padding>
          <Row alignItems={"center"}>
            <Col sm={11}>
              <Row>
                <Col sm={"auto"}>
                  <PhotoUpload>
                    <TbUserEdit />
                  </PhotoUpload>
                </Col>

                <Col sm={3}>
                  <Typography variant="h5" mb={10}>
                    Ranjan Kumar Saha
                  </Typography>
                  <Typography variant="body2">EMP524215423</Typography>
                </Col>
                <Col sm={3}>
                  <Typography variant="body1" mb={"0"}>
                    Contact Number
                  </Typography>
                  <Typography variant="body2" mb={"0"}>
                    +91 96523 45782
                  </Typography>
                </Col>

                <Col sm={"auto"}>
                  <Typography variant="body1" mb={"0"}>
                    Email ID
                  </Typography>
                  <Typography variant="body2" mb={"0"}>
                    pankaj_kumar@gmail.com
                  </Typography>
                </Col>
              </Row>
            </Col>

            <Col sm={1}>
              <FabButton
                color="primary"
                icon={<MdOutlineEdit />}
                onClick={() => {}}
                variant="filled"
              />
            </Col>
          </Row>
        </ContentBody>

        <ContentWrapper>
          <ContentMenu>
            <List
              size={"md"}
              color={"default"}
              activeColor={"success"}
              Colorvariant={"dark"}
              hover={"secondary"}
              gap={15}
            >
              {menuItems.map((item, index) => (
                <ListItem
                  key={index}
                  onClick={() => navigate(item.path)}
                  className={location.pathname === item.path ? "active" : ""}
                >
                  <ListIcon>{item.icon}</ListIcon>
                  <ListText primary={item.primaryText} />
                </ListItem>
              ))}
            </List>
          </ContentMenu>
          <ContentForm>
            <Outlet />
          </ContentForm>
        </ContentWrapper>
      </ContentLayout>
    </>
  );
};

export default OrganisationDetails;
