import React from 'react';
import { Avatar } from '../ppui/avatar'; // Adjust the path as necessary

export default {
  title: 'Display/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select', options: ['small', 'medium', 'large'] },
    },
    shape: {
      control: { type: 'select', options: ['circle', 'square'] },
    },
    initials: { control: 'text' },
  },
};

const Template = (args) => <Avatar {...args} />;

export const Default = Template.bind({});
Default.args = {
  initials: 'JD',
};

export const WithImage = Template.bind({});
WithImage.args = {
  image: 'https://via.placeholder.com/150',
  alt: 'User Avatar',
};

export const LargeAvatar = Template.bind({});
LargeAvatar.args = {
  size: 'large',
  initials: 'JD',
};

export const SmallSquareAvatar = Template.bind({});
SmallSquareAvatar.args = {
  size: 'small',
  shape: 'square',
  initials: 'AB',
};

export const AvatarWithImageFallback = Template.bind({});
AvatarWithImageFallback.args = {
  size: 'large',
  initials: 'EM',
  image: '', // If image URL is broken or not provided
};
