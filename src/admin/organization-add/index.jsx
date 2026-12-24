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
} from "../../ppui";
import { ContentBody, ContentLayout, PhotoUpload } from "../../pages/style";
import { TbEye, TbUserEdit } from "react-icons/tb";
function AdminOrganizationAdd() {
  return (
    <>
      <ContentLayout>
        <ContentBody Padding>
          <Typography variant="h5">Basic Information</Typography>
          <Row>
            <Col sm={12} md={"auto"}>
              <PhotoUpload>
                <TbUserEdit />
              </PhotoUpload>
            </Col>
            <Col col-xs={"auto"}>
              <Row rowGap>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    fullWidth
                    label="Organization Name"
                    placeholder="Type Here"
                  />
                </Col>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    fullWidth
                    label="Domain Name"
                    type="text"
                    placeholder="Type Here"
                  />
                </Col>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    fullWidth
                    label="Phone"
                    type="tel"
                    placeholder="Type Here"
                  />
                </Col>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    fullWidth
                    label="Landline"
                    type="tel"
                    placeholder="Type Here"
                  />
                </Col>
                <Col sm={12} md={6} lg={6} xxl={4}>
                  <InputField
                    fullWidth
                    label="Email"
                    type="email"
                    placeholder="Type Here"
                    valueSinc={true}
                  />
                </Col>
              </Row>
            </Col>
          </Row>
          <Divider gap={20} />
          <Typography variant="h5">Organization Details</Typography>
          <Row rowGap>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
              required
                fullWidth
                label="Organization Category"
                options={[
                  { id: "option1", name: "Private Limited Company" },
                  { id: "option2", name: "Public Limited Company" },
                  { id: "option3", name: "Partnerships" },
                  { id: "option4", name: "LLP Registration" },
                  { id: "option5", name: "One Person Company" },
                ]}
                defaultValue="fixed"
                placeholder="Select Here..."
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                fullWidth
                label="Industry Type"
                options={[
                  { id: "option1", name: "Iron and Steel" },
                  { id: "option2", name: "Tea" },
                  { id: "option3", name: "Leather" },
                  { id: "option4", name: "Jute" },
                  { id: "option5", name: "FMCG" },
                ]}
                defaultValue="fixed"
                placeholder="Select Here..."
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                fullWidth
                label="Organization PAN"
                placeholder="Type Here"
                type="tel"
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                fullWidth
                label="Organization TAN"
                placeholder="Type Here"
                type="tel"
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                fullWidth
                label="Date of Establishment"
                type="date"
                placeholder="Type Here"
                valueSinc
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
            <SelectField
                required
                fullWidth
                label="Payment Type"
                options={[
                  { id: "option1", name: "Salary" },
                  { id: "option2", name: "Wages" },
                ]}
                defaultValue="fixed"
                placeholder="Select Here..."
              />
            </Col>
          </Row>
          <Divider gap={20} />
          <Typography variant="h5">Organization Address</Typography>
          <Row rowGap>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                fullWidth
                label="Address"
                placeholder="Type Here"
                type="text"
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                fullWidth
                label="City/District"
                placeholder="Type Here"
                type="text"
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
            <SelectField
                required
                fullWidth
                label="State"
                options={[
                     { id: "option1", name: "Andhra Pradesh" },
                     { id: "option2", name: "Arunachal Pradesh" },
                     { id: "option3", name: "Assam" },
                     { id: "option4", name: "Bihar" },
                     { id: "option5", name: "Chhattisgarh" },
                     { id: "option6", name: "Goa" },
                     { id: "option7", name: "Gujarat" },
                     { id: "option8", name: "Haryana" },
                     { id: "option9", name: "Himachal Pradesh" },
                     { id: "option10", name: "Jharkhand" },
                     { id: "option11", name: "Karnataka" },
                     { id: "option12", name: "Kerala" },
                     { id: "option13", name: "Madhya Pradesh" },
                     { id: "option14", name: "Maharashtra" },
                     { id: "option15", name: "Manipur" },
                     { id: "option16", name: "Meghalaya" },
                     { id: "option17", name: "Mizoram" },
                     { id: "option18", name: "Nagaland" },
                     { id: "option19", name: "Odisha" },
                     { id: "option20", name: "Punjab" },
                     { id: "option21", name: "Rajasthan" },
                     { id: "option22", name: "Sikkim" },
                     { id: "option23", name: "Tamil Nadu" },
                     { id: "option24", name: "Telangana" },
                     { id: "option25", name: "Tripura" },
                     { id: "option26", name: "Uttar Pradesh" },
                     { id: "option27", name: "Uttarakhand" },
                     { id: "option28", name: "West Bengal" },
                     { id: "option29", name: "Andaman and Nicobar Islands" },
                     { id: "option30", name: "Chandigarh" },
                     { id: "option31", name: "Dadra and Nagar Haveli and Daman and Diu" },
                     { id: "option32", name: "Delhi" },
                     { id: "option33", name: "Jammu and Kashmir" },
                     { id: "option34", name: "Ladakh" },
                     { id: "option35", name: "Lakshadweep" },
                     { id: "option36", name: "Puducherry" }
                ]}
                defaultValue="fixed"
                placeholder="Select Here..."
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
            <SelectField
                required
                fullWidth
                label="Country"
                options={[
                  { id: "option1", name: "India" },
                ]}
                defaultValue="fixed"
                placeholder="Select Here..."
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                fullWidth
                label="Pincode"
                type="number"
                placeholder="Type Here"
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                fullWidth
                label="Locality"
                placeholder="Type Here"
                type="text"
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField
                fullWidth
                label="Landmark"
                placeholder="Type Here"
                type="text"
              />
            </Col>
          </Row>
          <Divider gap={20} />
          <Typography variant="h5">Login Credential</Typography>
          <Flex direction="column" gap={20}>
            <Row rowGap>
              <Col lg={8} xxl={6}>
                <Row rowGap>
                  <Col sm={12} md={6}>
                    <InputField
                      fullWidth
                      label="Password"
                      placeholder="Type Here"
                      type="password"
                      valueSinc={true}
                      prefix={<TbEye />
                      }
                    />
                  </Col>
                  <Col sm={12} md={6}>
                    <InputField
                      fullWidth
                      label="Confirm Password"
                      placeholder="Type Here"
                      type="password"
                      prefix={<TbEye />
                      }
                    />
                  </Col>
                  <Col sm={12} md={6}>
                    <InputField
                      fullWidth
                      label="First Name"
                      placeholder="First Name"
                      type="text"
                    />
                  </Col>
                  <Col sm={12} md={6}>
                    <InputField
                      fullWidth
                      label="Last Name"
                      placeholder="Last Name"
                      type="text"
                    />
                  </Col>
                </Row>
              </Col>
            </Row>
          </Flex>
          <Gap height={100} />
          <Flex justifyContent="flex-end" gap={"10"}>
            <Button onClick={() => {}} variant="outlined">
              Cancle
            </Button>
            <Button color="primary" onClick={() => {}} variant="outlined">
              Save & Exit
            </Button>
          </Flex>
        </ContentBody>
      </ContentLayout>
    </>
  );
}
export default AdminOrganizationAdd;
