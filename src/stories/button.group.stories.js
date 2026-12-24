import React from "react";

import { Button, ButtonGroup } from "../ppui/button"; // Adjust the path as necessary

export default {
  title: "Elements/ButtonGroup",
  component: ButtonGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: {
        type: "select",
        options: [
          "default",
          "primary",
          "secondary",
          "success",
          "danger",
          "warning",
          "info",
          "light",
          "dark",
        ],
      },
    },
    variant: {
      control: {
        type: "select",
        options: ["text", "outlined", "filled", "contained"],
      },
    },
    direction: {
      control: { type: "select", options: ["row", "column"] },
    },
    align: {
      control: { type: "select", options: ["left", "center", "right"] },
    },
    spacing: {
      control: {
        type: "select",
        options: ["none", "small", "medium", "large"],
      },
    },
  },
  args: {
    align: "center",
    spacing: "none",
    direction: "row",
    color: "primary",
    variant: "contained",
    children: [
      <Button key="1">Button 1</Button>,
      <Button key="2">Button 2</Button>,
      <Button key="3">Button 3</Button>,
    ],
  },
};

const Template = (args) => <ButtonGroup {...args}>{args.children}</ButtonGroup>;

// Primary Button Group
export const Primary = Template.bind({});
Primary.args = {
  color: "primary",
  variant: "contained",
  direction: "row",
};

// Secondary Button Group
export const Secondary = Template.bind({});
Secondary.args = {
  color: "secondary",
  variant: "outlined",
  direction: "row",
};

// Success Button Group
export const Success = Template.bind({});
Success.args = {
  color: "success",
  variant: "filled",
  direction: "row",
};

// Column Button Group
export const ColumnDirection = Template.bind({});
ColumnDirection.args = {
  color: "info",
  variant: "contained",
  direction: "column",
};

// Button Group with Align Center
export const CenterAligned = Template.bind({});
CenterAligned.args = {
  color: "warning",
  variant: "outlined",
  direction: "row",
  align: "center",
};

// Button Group with Align Right
export const RightAligned = Template.bind({});
RightAligned.args = {
  color: "danger",
  variant: "filled",
  direction: "row",
  align: "right",
};

// Button Group with Different Spacing
export const DifferentSpacing = Template.bind({});
DifferentSpacing.args = {
  color: "light",
  variant: "contained",
  direction: "row",
  spacing: "large",
};
