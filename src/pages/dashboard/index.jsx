import React from "react";
import styled from "styled-components";
// import {  ContentLayout, Empbx, EmpRound, HeaderBorder, ProgressBar, ProgressBarContainer,AddpreferenceList, Addpreference } from "../style";
import { Typography } from "../../ppui";
import { ContentHeading, ContentLayout, ContentWrapper } from "../style";
import undercons from "../../assets/maintenance.jpg";
// import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
// import {  TbDatabaseDollar,  TbReceiptDollar, TbReportMedical, TbUserDollar } from "react-icons/tb";
// import GlobalTable from "../../components/global-table";
// import { headers, data } from "./dashboard-data";
// import BarChart from "../../ppui/barchart";
// import DoughnutChart from "../../ppui/doughnutchart";
// import { CgMenuGridO } from "react-icons/cg";
// import { theme } from "../../theme";
// const ScreenLayout = styled.section({
//   position: "relative",
//   height: "100%",
//   width: "100%",
//   overflow: "hidden",
//   display: "flex",
//   flexDirection: "column",
//   gap: "1.25rem",
// });
const ScreenLayout = styled.section({
  position: "relative",
  height: "100%",
  width: "100%",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});
const DshboardPart = styled("div")(() => ({
  height: "50rem",
  maxWidth: "50rem",
  overflow: "auto",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& img": { width: "auto", maxWidth: "100%" },
}));

function Dashboard() {
  return (
    <>
    <ContentLayout>
      <ContentHeading>
        <Typography variant="h5" mb="0">
           Dashboard Coming Soon...
        </Typography>
      </ContentHeading>
      <ContentWrapper>
        <ScreenLayout>
          <DshboardPart>
            <img src={undercons} alt="" />
          </DshboardPart>
        </ScreenLayout>
      </ContentWrapper>
    </ContentLayout>
      {/* <ContentLayout>
        <ScreenLayout>
          <Empbx>
            <Row alignItem="center">
              <Col sm={"auto"}>
                <Avatar
                  size="md"
                  initials={'ps'}
                />
              </Col>
              <Col>
                <HeaderBorder>
                  <Typography variant="h5" strong color="primary" mb={"0"}>
                    Ranjan Kumar Saha
                  </Typography>
                  <Typography variant="body2" mb="0">
                    EMP524215423
                  </Typography>
                </HeaderBorder>
              </Col>
              <Col sm={"auto"}>
                
                <Typography align="right" variant="h3" strong color="primary" mb={"0"}>
                  10.00 AM
                </Typography>
                <Typography align="right" variant="body2" mb={"0"}>
                  Mon, 9th Dec, 2025
                </Typography>
            
              </Col>
            </Row>
          </Empbx>

          <Row rowGap>
            <Col xl={4} xxl={3} md={6} sm={12} xs={12}>
              <Empbx>
                <Typography variant="body1" strong color="primary" mb={10}>
                  Total Employee
                </Typography>
                <Row
                  justifyContent="space-between"
                  alignItem="center"

                >
                  <Col sm={"auto"}>
                    <Typography color="primary" variant="h3" mb="0">
                      20
                    </Typography>
                    <Flex
                      alignItem="center"
                      gap={5}
                    >
                      <Typography
                        color="primary"
                        variant="body2"
                        mb="0"
                      >
                        15%
                      </Typography>
                      <Typography
                        color="default"
                        variant="body2"
                        colorVariant="light"
                        mb="0"
                      >
                        Increase
                      </Typography>
                    </Flex>
                  </Col>
                  <Col sm={3}>
                    <CircularProgressbar
                      value={25}
                      strokeWidth={15}
                      styles={buildStyles({
                        pathColor:theme.colors.secondary.main,
                      })}
                    />
                  </Col>
                </Row>
              </Empbx>
            </Col>
            <Col xl={4}  xxl={3} md={6} sm={12} xs={12}>
              <Empbx>
                <Typography variant="body1" strong color="primary" mb={10}>
                  Probation Period Candidagtes
                </Typography>
                <Row
                  justifyContent="space-between"
                  alignItem="center"

                >
                  <Col sm={"auto"}>
                    <Typography color="primary" variant="h3" mb="0">
                      20
                    </Typography>
                    <Flex
                      alignItem="center"
                      gap={5}
                    >
                      <Typography
                        color="success"
                        variant="body2"
                        mb="0"
                      >
                        15%
                      </Typography>
                      <Typography
                        color="default"
                        variant="body2"
                        colorVariant="light"
                        mb="0"
                      >
                        Increase
                      </Typography>
                    </Flex>
                  </Col>
                  <Col sm={3}>
                    <CircularProgressbar
                      value={30}
                      strokeWidth={15}
                      styles={buildStyles({
                        pathColor:theme.colors.success.main,
                      })}
                    />
                  </Col>
                </Row>
              </Empbx>
            </Col>
            <Col xl={4}  xxl={3} md={6} sm={12} xs={12}>
              <Empbx>
                <Typography variant="body1" strong color="primary" mb={10}>
                  Hired Candidates
                </Typography>
                <Row
                  justifyContent="space-between"
                  alignItem="center"

                >
                  <Col sm={"auto"}>
                    <Typography color="primary" variant="h3" mb="0">
                      20
                    </Typography>
                    <Flex
                      alignItem="center"
                      gap={5}
                    >
                      <Typography
                        color="warning"
                        variant="body2"
                        mb="0"
                      >
                        15%
                      </Typography>
                      <Typography
                        color="default"
                        variant="body2"
                        colorVariant="light"
                        mb="0"
                      >
                        Increase
                      </Typography>
                    </Flex>
                  </Col>
                  <Col sm={3}>
                    <CircularProgressbar
                      value={30}
                      strokeWidth={15}
                      styles={buildStyles({
                        pathColor:theme.colors.warning.main,
                      })}
                    />
                  </Col>
                </Row>
              </Empbx>
            </Col>
            <Col xl={4}  xxl={3} md={6} sm={12} xs={12}>
              <Empbx>
                <Typography variant="body1" strong color="primary" mb={10}>
                  Resign Candidates
                </Typography>
                <Row
                  justifyContent="space-between"
                  alignItem="center"

                >
                  <Col sm={"auto"}>
                    <Typography color="primary" variant="h3" mb="0">
                      20
                    </Typography>
                    <Flex
                      alignItem="center"
                      gap={5}
                    >
                      <Typography
                        color="danger"
                        variant="body2"
                        mb="0"
                      >
                        15%
                      </Typography>
                      <Typography
                        color="default"
                        variant="body2"
                        colorVariant="light"
                        mb="0"
                      >
                        Increase
                      </Typography>
                    </Flex>
                  </Col>
                  <Col sm={3}>
                    <CircularProgressbar
                      value={30}
                      strokeWidth={15}
                      styles={buildStyles({
                        pathColor:theme.colors.danger.main,
                      })}
                    />
                  </Col>
                </Row>
              </Empbx>
            </Col>
          </Row>

          <Row rowGap>
            <Col xl={4} xxl={3} md={6} sm={12} xs={12}>
              <Empbx>
                <Typography variant="body1" strong color="primary" mb={10}>
                  ESI Cover Employee
                </Typography>
                <Row
                  justifyContent="space-between"
                  alignItem="center"

                >
                  <Col sm={"auto"}>
                    <Typography color="primary" variant="h3" mb="0">
                      20
                    </Typography>
                    <Flex
                      alignItem="center"
                      gap={5}
                    >
                      <Typography
                        color="primary"
                        variant="body2"
                        mb="0"
                      >
                        15%
                      </Typography>
                      <Typography
                        color="default"
                        variant="body2"
                        colorVariant="light"
                        mb="0"
                      >
                        of Total Employee
                      </Typography>
                    </Flex>
                  </Col>
                  <Col sm={3}>
                    <EmpRound>
                      <TbReportMedical />
                    </EmpRound>
                  </Col>
                </Row>
              </Empbx>
            </Col>
            <Col xl={4} xxl={3} md={6} sm={12} xs={12}>
              <Empbx>
                <Typography variant="body1" strong color="primary" mb={10}>
                  EPF Cover Employee
                </Typography>
                <Row
                  justifyContent="space-between"
                  alignItem="center"

                >
                  <Col sm={"auto"}>
                    <Typography color="primary" variant="h3" mb="0">
                      20
                    </Typography>
                    <Flex
                      alignItem="center"
                      gap={5}
                    >
                      <Typography
                        color="primary"
                        variant="body2"
                        mb="0"
                      >
                        15%
                      </Typography>
                      <Typography
                        color="default"
                        variant="body2"
                        colorVariant="light"
                        mb="0"
                      >
                        of Total Employee
                      </Typography>
                    </Flex>
                  </Col>
                  <Col sm={3}>
                    <EmpRound>
                    <TbReceiptDollar />
                    </EmpRound>
                  </Col>
                </Row>
              </Empbx>
            </Col>
            <Col xl={4} xxl={3} md={6} sm={12} xs={12}>
              <Empbx>
                <Typography variant="body1" strong color="primary" mb={10}>
                  Weges Employee
                </Typography>
                <Row
                  justifyContent="space-between"
                  alignItem="center"

                >
                  <Col sm={"auto"}>
                    <Typography color="primary" variant="h3" mb="0">
                      20
                    </Typography>
                    <Flex
                      alignItem="center"
                      gap={5}
                    >
                      <Typography
                        color="primary"
                        variant="body2"
                        mb="0"
                      >
                        15%
                      </Typography>
                      <Typography
                        color="default"
                        variant="body2"
                        colorVariant="light"
                        mb="0"
                      >
                        Increase
                      </Typography>
                    </Flex>
                  </Col>
                  <Col sm={3}>
                    <EmpRound>
                      <TbDatabaseDollar />
                    </EmpRound>
                  </Col>
                </Row>
              </Empbx>
            </Col>
            <Col xl={4} xxl={3} md={6} sm={12} xs={12}>
              <Empbx>
                <Typography variant="body1" strong color="primary" mb={10}>
                  Salaried Employee
                </Typography>
                <Row
                  justifyContent="space-between"
                  alignItem="center"

                >
                  <Col sm={"auto"}>
                    <Typography color="primary" variant="h3" mb="0">
                      20
                    </Typography>
                    <Flex
                      alignItem="center"
                      gap={5}
                    >
                      <Typography
                        color="primary"
                        variant="body2"
                        mb="0"
                      >
                        15%
                      </Typography>
                      <Typography
                        color="default"
                        variant="body2"
                        colorVariant="light"
                        mb="0"
                      >
                        Increase
                      </Typography>
                    </Flex>
                  </Col>
                  <Col sm={3}>
                    <EmpRound>
                      <TbUserDollar />
                    </EmpRound>
                  </Col>
                </Row>
              </Empbx>
            </Col>
          </Row>

          <Row rowGap>
            <Col xl={4} lg={5} xs={12}>
              <Empbx mb="20" hight={100}>
                <Row alignItem="center">
                  <Col md={8}>
                    <Flex alignItem="center" gap={50}>
                      <Typography color="primary" variant="h6" strong mb="0">
                        Employee Work Place
                      </Typography>
                    </Flex>
                  </Col>
                  <Col md={"auto"} ml={"auto"}>
                    <Button
                      fullWidth
                      size="sm"
                      color="primary"
                      onClick={() => { }}
                      variant="outlined"
                    >
                      View All
                    </Button>
                  </Col>
                </Row>
                <Divider gap={20} />
                <Box>
                  <Box mb={20}>
                    <Flex
                      alignItem="center"
                      mb={10}
                      justifyContent="space-between"
                    >
                      <Typography
                        color="dark"
                        colorVariant="dark"
                        variant="h6"
                        mb="0"
                      >
                        Work from office
                      </Typography>

                      <Typography
                        color="dark"
                        colorVariant="dark"
                        variant="h6"
                        mb="0"
                      >
                        54 / 20%
                      </Typography>
                    </Flex>
                    <ProgressBarContainer>
                      <ProgressBar
                        style={{ backgroundColor: "#E98901", width: "50%" }}
                      ></ProgressBar>
                    </ProgressBarContainer>
                  </Box>

                  <Box mb={20}>
                    <Flex
                      alignItem="center"
                      mb={10}
                      justifyContent="space-between"
                    >
                      <Typography
                        color="dark"
                        colorVariant="dark"
                        variant="h6"
                        mb="0"
                      >
                        Work from home
                      </Typography>

                      <Typography
                        color="dark"
                        colorVariant="dark"
                        variant="h6"
                        mb="0"
                      >
                        05 / 10%
                      </Typography>
                    </Flex>
                    <ProgressBarContainer>
                      <ProgressBar
                        style={{ backgroundColor: "#71BB6A", width: "70%" }}
                      ></ProgressBar>
                    </ProgressBarContainer>
                  </Box>
                </Box>
              </Empbx>
              <Empbx hight={100}>
                <Row alignItem="center">
                  <Col md={8}>
                    <Flex alignItem="center" gap={50}>
                      <Typography color="primary" variant="h6" strong mb="0">
                        Employee By Gender
                      </Typography>
                    </Flex>
                  </Col>
                  <Col md={"auto"} ml={"auto"}>
                    <Button
                      size="sm"
                      fullWidth
                      color="primary"
                      onClick={() => { }}
                      variant="outlined"
                    >
                      View All
                    </Button>
                  </Col>
                </Row>
                <Divider gap={20} />
                <Box>
                  <Box mb={20}>
                    <Flex
                      alignItem="center"
                      mb={10}
                      justifyContent="space-between"
                    >
                      <Typography
                        color="dark"
                        colorVariant="dark"
                        variant="h6"
                        mb="0"
                      >
                        Male
                      </Typography>

                      <Typography
                        color="dark"
                        colorVariant="dark"
                        variant="h6"
                        mb="0"
                      >
                        54 / 20%
                      </Typography>
                    </Flex>
                    <ProgressBarContainer>
                      <ProgressBar
                        style={{ backgroundColor: "#3550A9", width: "50%" }}
                      ></ProgressBar>
                    </ProgressBarContainer>
                  </Box>

                  <Box mb={20}>
                    <Flex
                      alignItem="center"
                      mb={10}
                      justifyContent="space-between"
                    >
                      <Typography
                        color="dark"
                        colorVariant="dark"
                        variant="h6"
                        mb="0"
                      >
                        Female
                      </Typography>

                      <Typography
                        color="dark"
                        colorVariant="dark"
                        variant="h6"
                        mb="0"
                      >
                        05 / 10%
                      </Typography>
                    </Flex>
                    <ProgressBarContainer>
                      <ProgressBar
                        style={{ backgroundColor: "#E86C78", width: "70%" }}
                      ></ProgressBar>
                    </ProgressBarContainer>
                  </Box>
                </Box>
              </Empbx>
            </Col>
            <Col xl={8} lg={7} xs={12}>
              <Empbx mb="20" height={100}>
                <Row alignItem="center">
                  <Col md={8}>
                    <Flex alignItem="center" gap={50}>
                      <Typography color="primary" variant="h6" strong mb="0">
                      Salary Overview
                      </Typography>
                    </Flex>
                  </Col>
                  <Col md={"auto"} ml={"auto"}>
                    <Button
                      fullWidth
                      size="sm"
                      color="primary"
                      onClick={() => { }}
                      variant="outlined"
                    >
                      All Departments
                    </Button>
                  </Col>
                </Row>
                <Divider gap={20} />
                <BarChart />
              </Empbx>
            </Col>
          </Row>

          <Row rowGap>
            <Col lg={6}  xxl={4} xs={12}>
              <Empbx height={100}>
                <Row alignItem="center">
                  <Col md={8}>
                    <Flex alignItem="center" gap={50}>
                      <Typography color="primary" variant="h6" strong mb="0">
                        Recent Activities
                      </Typography>
                    </Flex>
                  </Col>
                  <Col md={"auto"} ml={"auto"}>
                    <Button
                      fullWidth
                      color="primary"
                      onClick={() => { }}
                      variant="outlined"
                      size="sm"
                    >
                      View All
                    </Button>
                  </Col>
                </Row>
                <Divider gap={20} />
                <Row alignItem="center" mb="12">
                  <Col md={8}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />

                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          HRMS Dashboard
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={4}>
                    <Typography
                      align="end"
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                    >
                      07:30PM
                    </Typography>
                  </Col>
                </Row>
                <Row alignItem="center" mb="12">
                  <Col md={8}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />

                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          HRMS Dashboard
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={4}>
                    <Typography
                      align="end"
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                    >
                      07:30PM
                    </Typography>
                  </Col>
                </Row>
                <Row alignItem="center" mb="12">
                  <Col md={8}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />

                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          HRMS Dashboard
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={4}>
                    <Typography
                      align="end"
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                    >
                      07:30PM
                    </Typography>
                  </Col>
                </Row>
                <Row alignItem="center" mb="12">
                  <Col md={8}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />

                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          HRMS Dashboard
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={4}>
                    <Typography
                      align="end"
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                    >
                      07:30PM
                    </Typography>
                  </Col>
                </Row>
                <Row alignItem="center" mb="12">
                  <Col md={8}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />

                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          HRMS Dashboard
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={4}>
                    <Typography
                      align="end"
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                    >
                      07:30PM
                    </Typography>
                  </Col>
                </Row>
              </Empbx>
            </Col>
            <Col lg={6}  xxl={4} xs={12}>
              <Empbx height={100}>
                <Row alignItem="center">
                  <Col md={8}>
                    <Flex alignItem="center" gap={50}>
                      <Typography color="primary" variant="h6" strong mb="0">
                        Todo
                      </Typography>
                    </Flex>
                  </Col>
                </Row>
                <Divider gap={28} />
                <AddpreferenceList>
                  <Addpreference>
                    <Flex alignItem="center">
                      <CgMenuGridO />
                    </Flex>
                    <Typography variant="h6" color="dark" colorVariant="dark" strong mb="0">
                      Add Meeting to Client
                    </Typography>
                  </Addpreference>
                  <Addpreference>
                    <Flex alignItem="center">
                      <CgMenuGridO />
                    </Flex>
                    <Typography variant="h6" color="dark" colorVariant="dark" strong mb="0">
                      Add Meeting to Client
                    </Typography>
                  </Addpreference>
                  <Addpreference>
                    <Flex alignItem="center">
                      <CgMenuGridO />
                    </Flex>
                    <Typography variant="h6" color="dark" colorVariant="dark" strong mb="0">
                      Add Meeting to Client
                    </Typography>
                  </Addpreference>
                  <Addpreference>
                    <Flex alignItem="center">
                      <CgMenuGridO />
                    </Flex>
                    <Typography variant="h6" color="dark" colorVariant="dark" strong mb="0">
                      Add Meeting to Client
                    </Typography>
                  </Addpreference>
                  <Addpreference>
                    <Flex alignItem="center">
                      <CgMenuGridO />
                    </Flex>
                    <Typography variant="h6" color="dark" colorVariant="dark" strong mb="0">
                      Add Meeting to Client
                    </Typography>
                  </Addpreference>
                  <Addpreference>
                    <Flex alignItem="center">
                      <CgMenuGridO />
                    </Flex>
                    <Typography variant="h6" color="dark" colorVariant="dark" strong mb="0">
                      Add Meeting to Client
                    </Typography>
                  </Addpreference>
                </AddpreferenceList>
              </Empbx>
            </Col>
            <Col lg={6}  xxl={4} xs={12}>
              <Empbx height={100}>
                <Row alignItem="center">
                  <Col md={8}>
                    <Flex alignItem="center" gap={50}>
                      <Typography color="primary" variant="h6" strong mb="0">
                        Next Birthday
                      </Typography>
                    </Flex>
                  </Col>
                  <Col md={"auto"} ml={"auto"}>
                    <Button
                      fullWidth
                      color="primary"
                      onClick={() => { }}
                      variant="outlined"
                      size="sm"
                    >
                      View All
                    </Button>
                  </Col>
                </Row>
                <Divider gap={20} />
                <Row alignItem="center" mb="12">
                  <Col md={7}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />
                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          Net Developer
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={5}>
                    <Typography
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                      align="end"
                    >
                      08th Jan, 2025
                    </Typography>
                  </Col>
                </Row>
                <Row alignItem="center" mb="12">
                  <Col md={7}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />
                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          Net Developer
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={5}>
                    <Typography
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                      align="end"
                    >
                      08th Jan, 2025
                    </Typography>
                  </Col>
                </Row>
                <Row alignItem="center" mb="12">
                  <Col md={7}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />
                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          Net Developer
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={5}>
                    <Typography
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                      align="end"
                    >
                      08th Jan, 2025
                    </Typography>
                  </Col>
                </Row>
                <Row alignItem="center" mb="12">
                  <Col md={7}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />
                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          Net Developer
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={5}>
                    <Typography
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                      align="end"
                    >
                      08th Jan, 2025
                    </Typography>
                  </Col>
                </Row>
                <Row alignItem="center" mb="12">
                  <Col md={7}>
                    <Flex alignItem="center" gap="10">
                      <Avatar
                        className={"avatarHover"}
                        size="sm"
                        color="primary"
                      />
                      <Box>
                        <Typography
                          color="dark"
                          colorVariant="dark"
                          variant="h6"
                          mb="0"
                          strong
                        >
                          Matty Dam
                        </Typography>
                        <Typography
                          color="default"
                          colorVariant="light"
                          variant="body2"
                          mb="0"
                        >
                          Net Developer
                        </Typography>
                      </Box>
                    </Flex>
                  </Col>
                  <Col xs={5}>
                    <Typography
                      color="dark"
                      colorVariant="dark"
                      variant="body2"
                      mb="0"
                      align="end"
                    >
                      08th Jan, 2025
                    </Typography>
                  </Col>
                </Row>
              </Empbx>
            </Col>
          </Row>

          <Row rowGap>
            <Col xl={8} lg={7}>
              <Empbx>
                <Row alignItem="center" mb="20">
                  <Col md={8}>
                    <Flex alignItem="center" gap={50}>
                      <Typography color="primary" variant="h6" strong mb="0">
                        Leave Request
                      </Typography>
                    </Flex>
                  </Col>
                  <Col md={"auto"} ml={"auto"}>
                    <Button
                      fullWidth
                      color="primary"
                      onClick={() => { }}
                      variant="outlined"
                      size="sm"
                    >
                      View All
                    </Button>
                  </Col>
                </Row>
                <Divider />
                <GlobalTable
                  headers={headers}
                  rows={data}
                  ActiveSort={false}
                  searchBox={false}
                  columnManagement={false}
                  avatar={true}
                  stickyHeader="true"
                />
              </Empbx>
            </Col>
            <Col xl={4} lg={5} >
              <Empbx mb="20" height={100}>
                <Row alignItem="center">
                  <Col md={8}>
                    <Flex alignItem="center" gap={50}>
                      <Typography color="primary" variant="h6" strong mb="0">
                      Attendance Overview
                      </Typography>
                    </Flex>
                  </Col>
                  <Col md={"auto"} ml={"auto"}>
                    <Button
                      fullWidth
                      size="sm"
                      color="primary"
                      onClick={() => { }}
                      variant="outlined"
                    >
                      Today
                    </Button>
                  </Col>
                </Row>
                <Divider gap={20} />
                <DoughnutChart/>
              </Empbx>
            </Col>
          </Row>
        </ScreenLayout>
      </ContentLayout> */}
    </>
  );
}

export default Dashboard;
