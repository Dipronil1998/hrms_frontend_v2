import React from "react";
import { Typography } from "../ppui";

export default {
  title: "Components/Typography",
  component: Typography,
  tags: ["autodocs"],
};

const Template = (args) => <Typography {...args} />;

export const Default = Template.bind({});
Default.args = {
  children: "This is default Typography text",
};

export const Headings = () => (
  <>
    <Typography variant="h1">Heading 1</Typography>
    <Typography variant="h2">Heading 2</Typography>
    <Typography variant="h3">Heading 3</Typography>
    <Typography variant="h4">Heading 4</Typography>
    <Typography variant="h5">Heading 5</Typography>
    <Typography variant="h6">Heading 6</Typography>
  </>
);

export const BodyText = () => (
  <>
    <Typography variant="body1">This is body1 text</Typography>
    <Typography variant="body2">This is body2 text</Typography>
  </>
);

export const AlignedText = () => (
  <>
    <Typography align="left">This is left aligned text</Typography>
    <Typography align="center">This is center aligned text</Typography>
    <Typography align="right">This is right aligned text</Typography>
    <Typography align="justify">
      This is justified text. Lorem ipsum dolor sit amet, consectetur adipiscing
      elit. Vestibulum euismod, nisl at consectetur sagittis, ipsum tortor
      egestas lectus, vitae lacinia justo lorem at eros.
    </Typography>
  </>
);

export const StrongAndItalic = () => (
  <>
    <Typography strong>This is bold (strong) text</Typography>
    <Typography italic>This is italicized text</Typography>
    <Typography strong italic>
      This is bold and italicized text
    </Typography>
  </>
);

export const CustomColorAndSize = () => (
  <>
    <Typography color="primary" fontSize={18}>
      This is custom-colored and sized text
    </Typography>
    <Typography color="secondary" fontSize={{ xs: 14, md: 18 }}>
      This is responsive font size (changes based on screen size)
    </Typography>
    <Typography bgColor="lightGray" color="error" fontSize={20} p={10}>
      This is text with custom background color and padding
    </Typography>
  </>
);

export const WithEllipsis = () => (
  <div style={{ width: "200px" }}>
    <Typography ellipsis>
      This is a long text that will be truncated with ellipsis if it overflows
      the container.
    </Typography>
  </div>
);
