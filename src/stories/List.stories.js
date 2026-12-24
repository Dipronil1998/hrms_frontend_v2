// List.stories.js
import React from "react";

import { List, ListItem, ListText, ListIcon } from "../ppui/list"; // Adjust the import according to your file structure
export default {
  title: "Components/List",
  component: List,
};

// Sample data for the List
const items = [
  { id: 1, primary: "Item 1", secondary: "Description 1", icon: "📎" },
  { id: 2, primary: "Item 2", secondary: "Description 2", icon: "✅" },
  { id: 3, primary: "Item 3", icon: "⚙️" },
];

const Template = (args) => (
  <List {...args}>
    {items.map((item) => (
      <ListItem
        key={item.id}
        onClick={item.id === 2 ? () => alert("Item 2 clicked") : undefined}
      >
        <ListIcon>{item.icon}</ListIcon>
        <ListText primary={item.primary} secondary={item.secondary} />
      </ListItem>
    ))}
  </List>
);

// Default story
export const Default = Template.bind({});
Default.args = {
  color: "primary",
  size: "md",
  Colorvariant: "main",
  hover: "secondary",
  gap: "1rem",
  separator: true,
};

// Variant story with different props
export const NoSeparator = Template.bind({});
NoSeparator.args = {
  color: "secondary",
  size: "lg",
  Colorvariant: "light",
  hover: "primary",
  gap: "0.5rem",
  separator: false,
};

// Variant story with disabled item
export const WithDisabledItem = Template.bind({});
WithDisabledItem.args = {
  color: "primary",
  size: "md",
  Colorvariant: "main",
  hover: "secondary",
  gap: "1rem",
  separator: true,
};

// Modify the Template to show disabled item
const DisabledTemplate = (args) => (
  <List {...args}>
    {items.map((item, index) => (
      <ListItem
        key={item.id}
        onClick={item.id === 2 ? () => alert("Item 2 clicked") : undefined}
        disabled={index === 1} // Disable the second item
      >
        <ListIcon>{item.icon}</ListIcon>
        <ListText primary={item.primary} secondary={item.secondary} />
      </ListItem>
    ))}
  </List>
);

// Disabled item story
export const DefaultWithDisabled = DisabledTemplate.bind({});
DefaultWithDisabled.args = {
  color: "primary",
  size: "md",
  Colorvariant: "main",
  hover: "secondary",
  gap: "1rem",
  separator: true,
};
