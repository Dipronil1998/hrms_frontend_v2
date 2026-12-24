import { action } from "@storybook/addon-actions";
import React from "react";
import { FaPlus, FaCheck, FaTrash } from "react-icons/fa"; // Importing icons from react-icons

import { FabButton } from "../ppui";
import { logger } from "../utils/logger.js"; // Update with the correct path to your component

export default {
  title: "Elements/FabButton",
  component: FabButton,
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
        options: ["icon", "outlined", "filled", "contained"],
      },
    },
    Colorvariant: {
      control: { type: "select", options: ["main", "light", "dark"] },
    },
    shape: {
      control: { type: "select", options: ["rounded", "box", "extended"] },
    },
    size: {
      control: { type: "select", options: ["sm", "md", "lg"] },
    },
    disabled: { control: "boolean" },
    fullWidth: { control: "boolean" },
  },
  args: {
    onClick: action("clicked"),
  },
};

const Template = (args) => <FabButton {...args} />;

// Default Icon Button (Plus)
export const Default = Template.bind({});
Default.args = {
  icon: <FaPlus />, // Using FontAwesome Plus icon
  color: "default",
  variant: "icon",
  shape: "rounded", // Default rounded shape
  onClick: () => logger.log("FabButton Clicked!"),
};

// Contained Icon Button (Check) with Extended Shape
export const ContainedSuccessExtended = Template.bind({});
ContainedSuccessExtended.args = {
  icon: <FaCheck />, // Using FontAwesome Check icon
  children: "Extended", // Using FontAwesome Check icon
  color: "success",
  variant: "contained",
  shape: "extended", // Extended shape for more horizontal space
};

// Outlined Danger Button (Trash) with Box Shape
export const OutlinedDangerBox = Template.bind({});
OutlinedDangerBox.args = {
  icon: <FaTrash />, // Using FontAwesome Trash icon
  color: "danger",
  variant: "outlined",
  shape: "box", // Box shape for sharp corners
};

// Filled Primary Button (Plus) with Rounded Shape
export const FilledPrimaryRounded = Template.bind({});
FilledPrimaryRounded.args = {
  icon: <FaPlus />, // Plus icon
  color: "primary",
  variant: "filled",
  shape: "rounded", // Rounded shape for softer appearance
};

// Secondary Contained Icon with Extended Shape
export const ContainedSecondaryExtended = Template.bind({});
ContainedSecondaryExtended.args = {
  icon: <FaCheck />, // Using FontAwesome Check icon
  children: "Extended", // Using FontAwesome Check icon
  color: "secondary",
  variant: "contained",
  shape: "extended", // Extended shape
};

// Warning Outlined Button with Box Shape
export const OutlinedWarningBox = Template.bind({});
OutlinedWarningBox.args = {
  icon: <FaTrash />, // Trash icon
  color: "warning",
  variant: "outlined",
  shape: "box", // Box shape for sharp edges
};

// Success Icon Button (Check) in Small Size
export const SmallSuccessIcon = Template.bind({});
SmallSuccessIcon.args = {
  icon: <FaCheck />, // Check icon
  color: "success",
  variant: "icon",
  size: "sm", // Small size for the icon button
};

// Large Danger Icon Button (Trash) with Rounded Shape
export const LargeDangerIconRounded = Template.bind({});
LargeDangerIconRounded.args = {
  icon: <FaTrash />, // Trash icon
  color: "danger",
  variant: "icon",
  size: "lg", // Large size for the icon button
  shape: "rounded", // Rounded shape for large icon
};
