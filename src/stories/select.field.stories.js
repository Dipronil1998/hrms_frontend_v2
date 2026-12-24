import React from "react";
import { SelectField } from "../ppui";

export default {
  title: "Components/SelectField",
  component: SelectField,
  tags: ["autodocs"],
  argTypes: {
    onChange: { action: "changed" },
  },
};

const Template = (args) => <SelectField {...args} />;

const options = [
  { value: "ape", label: "AppleApple" },
  { value: "ban", label: "Banana-Banana" },
  { value: "orange", label: "Orange-Orange" },
  { value: "grape", label: "Grape" },
  { value: "mango", label: "Mango" },
  { value: "kiwi", label: "Exotic Green Kiwi Fruit" },
  { value: "pear", label: "Juicy Williams Pear" },
  { value: "peach", label: "Sweet and Succulent Peach" },
  { value: "plum", label: "Plump Red Plum Fruit" },
  { value: "watermelon", label: "Refreshing Watermelon Slice" },
  { value: "pineapple", label: "Tropical Golden Pineapple" },
  { value: "strawberry", label: "Delicious Fresh Strawberry" },
  { value: "blueberry", label: "Nutritious Blueberry Bunch" },
  { value: "blackberry", label: "Rich Dark Blackberry Fruit" },
  { value: "apricot", label: "Ripe Apricot Delight" },
  { value: "cantaloupe", label: "Sweet Cantaloupe Melon" },
];

export const Default = Template.bind({});
Default.args = {
  label: "Default Select",
  options: options,
  placeholder: "Choose a fruit",
};
export const Searchable = Template.bind({});
Searchable.args = {
  label: "Searchable Select",
  options: options,
  searchable: true,
  placeholder: "Type to search...",
};

export const MultipleSelect = Template.bind({});
MultipleSelect.args = {
  label: "Multiple Select",
  options: options,
  multiple: true,
  placeholder: "Choose multiple fruits",
};

export const MultipleSelectSearch = Template.bind({});
MultipleSelect.args = {
  label: "Searchable Multiple Select ",
  options: options,
  multiple: true,
  searchable: true,
  placeholder: "Choose multiple fruits",
};

export const SizeSmall = Template.bind({});
SizeSmall.args = {
  label: "Small Select",
  options: options,
  size: "sm",
};

export const SizeLarge = Template.bind({});
SizeLarge.args = {
  label: "Large Select",
  options: options,
  size: "lg",
};

export const PrimaryColor = Template.bind({});
PrimaryColor.args = {
  label: "Primary Color Select",
  options: options,
  color: "primary",
};

export const ErrorState = Template.bind({});
ErrorState.args = {
  label: "Select with Error",
  options: options,
  error: true,
  helperText: "This field has an error",
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: "Disabled Select",
  options: options,
  disabled: true,
};

export const FullWidth = Template.bind({});
FullWidth.args = {
  label: "Full Width Select",
  options: options,
  fullWidth: true,
};

export const RequiredField = Template.bind({});
RequiredField.args = {
  label: "Required Select",
  options: options,
  required: true,
  placeholder: "Choose a fruit",
};

export const CustomSuffix = Template.bind({});
CustomSuffix.args = {
  label: "Select with Suffix",
  options: options,
  suffix: <span>🔍</span>,
};

export const CustomNoOptionsMessage = Template.bind({});
CustomNoOptionsMessage.args = {
  label: "Custom No Options Message",
  options: [],
  noOptionsMessage: "No fruits found",
  searchable: true,
};
