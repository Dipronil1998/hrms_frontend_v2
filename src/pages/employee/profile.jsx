import React, { useState } from "react";
import { TbCamera, TbPlaylistAdd, TbPlaylistX, TbUserEdit } from "react-icons/tb";
import { Button, Col, Divider, FabButton, Flex, Gap, InputField, Row, SelectField, Typography } from "../../ppui";
import { PhotoIcon, PhotoUpload } from "../style";
function EmployeeProfileUI() {
  const [showPresentAddress, setShowPresentAddress] = useState(false);

  const handleAddPresentAddress = () => {
    setShowPresentAddress(true);
  };

  const handleRemovePresentAddress = () => {
    setShowPresentAddress(false);
  };
  return (
    <>
      <Typography variant="h5">Basic Information</Typography>
      <Row mb={20} alignItem={"center"}>
        <Col sm={12} md={"auto"}>
          <PhotoUpload>
            <TbUserEdit />
            <PhotoIcon>
              <FabButton
                size="xs"
                variant="contained"
                color="primary"
                icon={<TbCamera />}
              />
            </PhotoIcon>
          </PhotoUpload>
        </Col>
        <Col col-xs={"auto"}>
          <Row rowGap>
            <Col sm={12} md={6} lg={6} xxl={4}>
              <InputField
                fullWidth
                label="First Name"
                placeholder="Type Here..."
                required
                type="text"
              />
            </Col>
            <Col sm={12} md={6} lg={6} xxl={4}>
              <InputField
                fullWidth
                label="Last Name"
                placeholder="Type Here..."
                required
                type="text"
              />
            </Col>
            <Col sm={12} md={6} lg={6} xxl={4}>
              <InputField
                type="number"
                fullWidth
                label="Contact Number"
                placeholder="Type Here..."
                required
              />
            </Col>
            <Col sm={12} md={6} lg={6} xxl={4}>
              <InputField
                type="email"
                fullWidth
                label="Email Id"
                placeholder="Type Here..."
                required
              />
            </Col>
            <Col  sm={12} md={6} lg={6} xxl={4}>
              <InputField
                type="number"
                fullWidth
                label="Alternative Contact Number"
                placeholder="Type Here..."
              />
            </Col>
            <Col  sm={12} md={6} lg={6} xxl={4}>

              <InputField
                type="email"
                fullWidth
                placeholder="Type Here..."
                label="Personal Email"
              />
            </Col>
          </Row>
        </Col>
      </Row>
      <Divider gap={20} />

      <Typography variant="h5">Employee Details</Typography>
      <Row rowGap mb={20}>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            label="Employment Type"
            options={[
              { id: "full_time", name: "Full Time" },
              { id: "part_time", name: "Part Time" },
              { id: "contractual", name: "Contractual" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            label="Employment Status"
            options={[
              { id: "provisionperiod", name: "Provision Period" },
              { id: "permanent", name: "Permanent" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <InputField
            type="number"
            fullWidth
            label="Provision Period"
            placeholder="Type Here..."
            value="60"
            valueSinc={true}
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <InputField
            type="date"
            fullWidth
            placeholder="Select Here..."
            label="Joining Date"
            valueSinc
            required
          />
        </Col>



        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            required
            label="Branch Name"
            options={[
              { id: "new York", name: "New York" },
              { id: "london", name: "London" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            required
            label="Department"
            options={[
              { id: "marketing", name: "Marketing" },
              { id: "sales", name: "Sales" },
              { id: "it", name: "IT" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            required
            label="Designation"
            options={[
              { id: "software engineer", name: "Software Engineer" },
              { id: "hr manager", name: "HR Manager" },
              { id: "sales associate", name: "Sales Associate" },
            ]}
            placeholder="Select Here..."
          />
        </Col>
        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            label="Shifts Type"
            options={[
              { id: "morning", name: "Morning shift" },
              { id: "day", name: "Day shift" },
              { id: "afternoon", name: "Afternoon shifs" },
              { id: "night", name: "Night shift" },
              { id: "rotating", name: "Rotating shifs" },
            ]}
            placeholder="Select Here..."
          />
        </Col>
        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <InputField
            type="date"
            fullWidth
            placeholder="Select Here..."
            label="Contract Start"
            valueSinc
            required
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <InputField
            type="date"
            fullWidth
            placeholder="Select Here..."
            label="Contract End"
            valueSinc
            required
          />
        </Col>
      </Row>
     
      <Divider gap={20} />
      <Typography variant="h5">Personal Information</Typography>
      <Row rowGap mb={20}>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <InputField
            type="date"
            fullWidth
            placeholder="Select Here..."
            label="Date Of Birth"
            valueSinc
            required
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            label="Blood Group"
            options={[
              { id: "A", name: "A+" },
              { id: "o", name: "O-" },
              { id: "b", name: "B+" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            required
            label="Gender"
            options={[
              { id: "male", name: "Male" },
              { id: "female", name: "Female" },
              { id: "others", name: "Others" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            label="Marital Status"
            options={[
              { id: "single", name: "Single" },
              { id: "married", name: "Married" },
              { id: "divorced", name: "Divorced" },
              { id: "windowed", name: "Windowed" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <InputField
            type="text"
            fullWidth
            placeholder="Type Here..."
            label="Guardian Name"
          />
        </Col>

        <Col sm={12} md={4} lg={4} xl={4} xxl={3}>
          <SelectField
            fullWidth
            label="Relation With Guardian"
            options={[
              { id: "father", name: "Father" },
              { id: "mother", name: "Mother" },
              { id: "uncle", name: "Uncle" },
              { id: "aunt", name: "Aunt" },
            ]}
            placeholder="Select Here..."
          />
        </Col>
      </Row>
      <Divider gap={20} />
      <Typography variant="h5">
        Permanent Address
      </Typography>
      <Row rowGap>
        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            required
            label="Address"
            placeholder="Type Here..."
            type="text"
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="City/District"
            placeholder="Type Here..."
            type="text"
            required
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="State"
            required
            options={[
              { id: "kolkata", name: "Kolkata" },
              { id: "mumbai", name: "Mumbai" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <SelectField
            fullWidth
            label="Country"
            options={[
              { id: "india", name: "India" },
              { id: "china", name: "China" },
            ]}
            placeholder="Select Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            required
            fullWidth
            label="Pincode"
            type="number"
            placeholder="Type Here..."
          />
        </Col>

        <Col sm={12} md={6} lg={4} xxl={3}>
          <InputField
            fullWidth
            label="Landmark"
            placeholder="Type Here..."
            type="text"
          />
        </Col>
        {!showPresentAddress && 
        <Col sm={12} md={6} lg={4} xxl={3}>
          <Button onClick={handleAddPresentAddress}  fullWidth icon={<TbPlaylistAdd />} color="primary">
            Add Present Address
          </Button>
        </Col>
        }
      </Row>
      {showPresentAddress && (
        <>
          <Divider gap={20} />
          <Typography variant="h5">Present Address</Typography>
          <Row rowGap>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField fullWidth required label="Address" placeholder="Type Here..." type="text" />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField fullWidth label="City/District" placeholder="Type Here..." type="text" required />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                fullWidth
                label="State"
                required
                options={[
                  { id: "kolkata", name: "Kolkata" },
                  { id: "mumbai", name: "Mumbai" },
                ]}
                placeholder="Select Here..."
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <SelectField
                fullWidth
                label="Country"
                options={[
                  { id: "india", name: "India" },
                  { id: "china", name: "China" },
                ]}
                placeholder="Select Here..."
              />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField required fullWidth label="Pincode" type="number" placeholder="Type Here..." />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <InputField fullWidth label="Landmark" placeholder="Type Here..." type="text" />
            </Col>
            <Col sm={12} md={6} lg={4} xxl={3}>
              <Button onClick={handleRemovePresentAddress} fullWidth icon={<TbPlaylistX/>} color="danger">
                Remove Present Address
              </Button>
            </Col>
          </Row>
        </>
      )}      

      <Gap height={100} />

      <Flex justifyContent="flex-end" gap={"10"}>
        <Button onClick={() => { }} variant="outlined">
          Cancel
        </Button>
        <Button color="primary" onClick={() => { }} variant="outlined">
          Save & Exit
        </Button>
        <Button color="primary" onClick={() => { }} variant="contained">
          Next
        </Button>
      </Flex>
    </>
  );
}

export default EmployeeProfileUI;
