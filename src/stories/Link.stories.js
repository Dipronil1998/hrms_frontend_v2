import React from "react";
import { MemoryRouter } from "react-router-dom";

import { Link } from "../ppui/link";
import { theme } from "../theme";

export default {
  title: "Display/Link",
  component: Link,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  argTypes: {
    color: {
      control: { type: "select", options: Object.keys(theme.colors) },
    },
    underline: {
      control: { type: "select", options: ["none", "hover", "always"] },
    },
    size: {
      control: { type: "select", options: ["small", "medium", "large"] },
    },
  },
};

// Template for the Link stories
const Template = (args) => <Link {...args} />;

// Default Link story
export const Default = Template.bind({});
Default.args = {
  to: "/example", // Ensure this route exists
  children: "Click here",
  color: "primary",
  underline: "none",
  size: "medium",
  "aria-label": "Click here for more information", // Accessibility improvement
};

// Underlined Link
export const UnderlinedLink = Template.bind({});
UnderlinedLink.args = {
  to: "/example",
  children: "Underlined Link",
  color: "success",
  underline: "always",
  size: "medium",
  "aria-label": "Underlined link for success action", // Accessibility improvement
};

// Hover Link
export const HoverLink = Template.bind({});
HoverLink.args = {
  to: "/example",
  children: "Hover Link",
  color: "info",
  underline: "hover",
  size: "medium",
  "aria-label": "Link that changes on hover", // Accessibility improvement
};

// Large Custom Color Link
export const CustomColorLink = Template.bind({});
CustomColorLink.args = {
  to: "/example",
  children: "Custom Color Link",
  color: "danger",
  underline: "none",
  size: "large",
  "aria-label": "Danger link", // Accessibility improvement
};

// Example with Custom Text
export const DynamicTextLink = Template.bind({});
DynamicTextLink.args = {
  to: "/example",
  children: "Dynamic Text Link", // Example of descriptive text
  color: "default",
  underline: "hover",
  size: "medium",
};
