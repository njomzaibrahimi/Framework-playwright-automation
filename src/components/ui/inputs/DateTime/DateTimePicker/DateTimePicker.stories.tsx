import type { Meta, StoryObj } from "@storybook/react";

import { DateTimePicker } from "./DateTimePicker";

const meta: Meta<typeof DateTimePicker> = {
  component: DateTimePicker,
  args: {
    label: "Date",
    disableDropdown: false,
    onChange: (val) => console.log("onChange", val),
    isClearable: false,
  },
};

export default meta;

type Story = StoryObj<typeof DateTimePicker>;

export const Default: Story = {};

export const Filled: Story = {
  args: {
    variant: "filled",
  },
};

export const Inline: Story = {
  args: {
    variant: "inline",
  },
};

export const HiddenLabel: Story = {
  args: {
    hideLabel: true,
  },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    error: "This is an error message",
  },
};

export const TimeOptional: Story = {
  args: {
    isTimeOptional: true,
  },
};
