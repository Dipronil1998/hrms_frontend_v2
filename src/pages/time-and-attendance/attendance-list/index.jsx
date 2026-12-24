import React from "react";
import {
  AttendaceTable,
  AttendaceTbody,
  AttendaceTd,
  AttendaceTH,
  AttendaceThead,
  AttendaceTr,
  ContentBody,
  ContentHeading,
  ContentLayout,
  TableResponsive,
} from "../../style";
import {
  Col,
  Button,
  InputField,
  Row,
  Typography,
  Gap,
  Icon,
  Avatar,
  Flex,
} from "../../../ppui";
import { TbChecks, TbSearch, TbX } from "react-icons/tb";

const AttendanceList = () => {
  return (
    <>
      <ContentLayout>
        <ContentHeading>
          <Typography variant="h5" mb="0">
            Attendance Report
          </Typography>
        </ContentHeading>

  

        <Gap height={30} />
        <ContentBody >

        <Row rowGap px={20} py={20}>
          <Col sm={12} md={4} lg={3}>
            <InputField
              fullWidth
              placeholder="Search"
              type="search"
              prefix={<TbSearch />}
            />
          </Col>


          <Col sm={12} md={4} lg={3}>
            <InputField
              fullWidth
              placeholder="Select Month"
              type="month"
            />
          </Col>

          <Col sm={12} md={4} lg={3}>
            <Button
              fullWidth
              color="primary"
              variant="contained"
              onClick={() => {}}
            >
            Generate Attendance
            </Button>
          </Col>
       

          <Col sm={12} md={4} lg={3}>
            <Button
              fullWidth
              color="primary"
              variant="contained"
              onClick={() => {}}
            >
              Export
            </Button>
          </Col>
        </Row>

          <TableResponsive>
            <AttendaceTable>
              <AttendaceThead>
                <AttendaceTr>
                  <AttendaceTH>ID</AttendaceTH>
                  <AttendaceTH>Employee</AttendaceTH>
                  <AttendaceTH>1</AttendaceTH>
                  <AttendaceTH>2</AttendaceTH>
                  <AttendaceTH>3</AttendaceTH>
                  <AttendaceTH>4</AttendaceTH>
                  <AttendaceTH>5</AttendaceTH>
                  <AttendaceTH>6</AttendaceTH>
                  <AttendaceTH>7</AttendaceTH>
                  <AttendaceTH>8</AttendaceTH>
                  <AttendaceTH>9</AttendaceTH>
                  <AttendaceTH>10</AttendaceTH>
                  <AttendaceTH>11</AttendaceTH>
                  <AttendaceTH>12</AttendaceTH>
                  <AttendaceTH>13</AttendaceTH>
                  <AttendaceTH>14</AttendaceTH>
                  <AttendaceTH>15</AttendaceTH>
                  <AttendaceTH>16</AttendaceTH>
                  <AttendaceTH>17</AttendaceTH>
                  <AttendaceTH>18</AttendaceTH>
                  <AttendaceTH>19</AttendaceTH>
                  <AttendaceTH>20</AttendaceTH>
                  <AttendaceTH>21</AttendaceTH>
                  <AttendaceTH>22</AttendaceTH>
                  <AttendaceTH>23</AttendaceTH>
                  <AttendaceTH>24</AttendaceTH>
                  <AttendaceTH>25</AttendaceTH>
                  <AttendaceTH>26</AttendaceTH>
                  <AttendaceTH>27</AttendaceTH>
                  <AttendaceTH>28</AttendaceTH>
                  <AttendaceTH>29</AttendaceTH>
                  <AttendaceTH>30</AttendaceTH>
                  <AttendaceTH>31</AttendaceTH>
                </AttendaceTr>
              </AttendaceThead>

              <AttendaceTbody>
                <AttendaceTr>
                  <AttendaceTH>
                    <Typography variant="body1" mb="0">
                      D2534
                    </Typography>
                  </AttendaceTH>
                  <AttendaceTH>
                    <Flex gap={"6"} alignItem={"center"}>
                      <Avatar initials="JD" size="sm" />

                      <Typography variant="body1" mb="0">
                        John Doe
                      </Typography>
                    </Flex>
                  </AttendaceTH>
                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>
                </AttendaceTr>

                <AttendaceTr>
                <AttendaceTH>
                    <Typography variant="body1" mb="0">
                      D2534
                    </Typography>
                  </AttendaceTH>

                  <AttendaceTH>
                    <Flex gap={"6"} alignItem={"center"}>
                      <Avatar initials="JD" size="sm" />

                      <Typography variant="body1" mb="0">
                        John Doe
                      </Typography>
                    </Flex>
                  </AttendaceTH>
                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>
                </AttendaceTr>

                <AttendaceTr>
                <AttendaceTH>
                    <Typography variant="body1" mb="0">
                      D2534
                    </Typography>
                  </AttendaceTH>

                  <AttendaceTH>
                    <Flex gap={"6"} alignItem={"center"}>
                      <Avatar initials="JD" size="sm" />

                      <Typography variant="body1" mb="0">
                        John Doe
                      </Typography>
                    </Flex>
                  </AttendaceTH>
                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>
                  <AttendaceTd>
                    <Icon color="danger" size={"md"}>
                      {<TbX />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>

                  <AttendaceTd>
                    <Icon color="success" size={"md"}>
                      {<TbChecks />}
                    </Icon>
                  </AttendaceTd>
                </AttendaceTr>
              </AttendaceTbody>
            </AttendaceTable>
          </TableResponsive>
        </ContentBody>
      </ContentLayout>
    </>
  );
};

export default AttendanceList;
