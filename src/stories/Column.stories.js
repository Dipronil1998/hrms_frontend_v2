import React from "react";
import styled from "styled-components";
import { Col, Row } from "../ppui";


export default {
  title: "Layout/Row and Col",
  component: Row,
  parameters: {
    // layout: 'centered',
  },
  tags: ["autodocs"],
  argTypes: {
    specing: {
      control: { type: "object" },
    },
    cols: {
      control: { type: "number", min: 1, max: 12 },
    },
  },
};

const StyledBox = styled.div`
  background-color: #f0f0f0;
  padding: 20px;
  border: 1px solid #ccc;
  text-align: center;
  margin-bottom: 10px;
`;

const Template = (args) => (
  <Row {...args}>
    <Col sm={12} md={6} lg={4} xl={3}>
      <StyledBox>Column 1</StyledBox>
    </Col>
    <Col sm={12} md={6} lg={4} xl={3}>
      <StyledBox>Column 2</StyledBox>
    </Col>
    <Col sm={12} md={6} lg={4} xl={3}>
      <StyledBox>Column 3</StyledBox>
    </Col>
    <Col sm={12} md={6} lg={4} xl={3}>
      <StyledBox>Column 4</StyledBox>
    </Col>
  </Row>
);

export const Default = Template.bind({});
Default.args = {
  specing: { sm: 10, md: 20, lg: 30, xl: 40 },
};

export const CustomSpacing = Template.bind({});
CustomSpacing.args = {
  specing: { sm: 5, md: 15, lg: 25, xl: 35 },
};

export const OneColumn = Template.bind({});
OneColumn.args = {
  specing: { sm: 10, md: 20, lg: 30, xl: 40 },
  children: (
    <Col sm={12}>
      <StyledBox>One Column - Full Width</StyledBox>
    </Col>
  ),
};

export const ThreeColumns = Template.bind({});
ThreeColumns.args = {
  specing: { sm: 10, md: 20, lg: 30, xl: 40 },
  children: (
    <>
      <Col sm={4}>
        <StyledBox>Column 1</StyledBox>
      </Col>
      <Col sm={4}>
        <StyledBox>Column 2</StyledBox>
      </Col>
      <Col sm={4}>
        <StyledBox>Column 3</StyledBox>
      </Col>
    </>
  ),
};
