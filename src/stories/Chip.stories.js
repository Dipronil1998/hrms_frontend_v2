import React from "react";

import { Chip } from "../ppui/chip";
import { theme } from "../theme";
export default {
  title: "Display/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: { type: "select", options: Object.keys(theme.colors) }, // Dynamically get color keys from theme
    },
    size: {
      control: { type: "select", options: ["small", "medium", "large"] },
    },
    variant: {
      control: {
        type: "select",
        options: ["filled", "outlined", "text", "contained"],
      },
    },
    onClick: {
      action: "clicked", // Log click actions
    },
    dot: {
      control: { type: "boolean" }, // Control for dot
    },
  },
};
// Template for the Chip stories
const Template = (args) => <Chip {...args} />;

// Default Chip story
export const Default = Template.bind({});
Default.args = {
  label: "Default Chip",
  color: "primary",
  size: "medium",
  variant: "filled",
  dot: false,
};

// Filled Chip with dot
export const FilledChipWithDot = Template.bind({});
FilledChipWithDot.args = {
  label: "Filled Chip with Dot",
  color: "success",
  size: "medium",
  variant: "filled",
  dot: true,
};

// Contained Chip with dot
export const ContainedChipWithDot = Template.bind({});
ContainedChipWithDot.args = {
  label: "Contained Chip with Dot",
  color: "info",
  size: "medium",
  variant: "contained",
  dot: true,
};

// Outlined Chip with dot
export const OutlinedChipWithDot = Template.bind({});
OutlinedChipWithDot.args = {
  label: "Outlined Chip with Dot",
  color: "secondary",
  size: "medium",
  variant: "outlined",
  dot: true,
};

// Text Chip with dot
export const TextChipWithDot = Template.bind({});
TextChipWithDot.args = {
  label: "Text Chip with Dot",
  color: "warning",
  size: "medium",
  variant: "text",
  dot: true,
};

// Large Filled Chip
export const LargeFilledChip = Template.bind({});
LargeFilledChip.args = {
  label: "Large Filled Chip",
  color: "danger",
  size: "large",
  variant: "filled",
  dot: false,
};

// Small Outlined Chip
export const SmallOutlinedChip = Template.bind({});
SmallOutlinedChip.args = {
  label: "Small Outlined Chip",
  color: "default",
  size: "small",
  variant: "outlined",
  dot: false,
};

// Medium Text Chip
export const MediumTextChip = Template.bind({});
MediumTextChip.args = {
  label: "Medium Text Chip",
  color: "primary",
  size: "medium",
  variant: "text",
  dot: false,
};
