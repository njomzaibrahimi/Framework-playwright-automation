import type { Meta, StoryObj } from "@storybook/react";

import { DateRangePicker } from "./DateRangePicker";

const meta: Meta<typeof DateRangePicker> = {
  component: DateRangePicker,
  args: {},
};

export default meta;

type Story = StoryObj<typeof DateRangePicker>;

export const Default: Story = {
  args: {
    label: "Date Range",
    onChange: (val) => console.log("onChange", val),
    isClearable: true,
  },
};

export const WithDefaultValue: Story = {
  args: {
    ...Default.args,
    label: "Date Range with Default",
    value: {
      start: "2024-01-15",
      end: "2024-01-22",
    },
  },
};

export const ISODateOnly: Story = {
  args: {
    ...Default.args,
    label: "Date Range (ISO Date only)",
    fullIso: false,
    value: {
      start: "2024-01-15T00:00:00.000Z",
      end: "2024-01-22T00:00:00.000Z",
    },
  },
};

export const Filled: Story = {
  args: {
    ...Default.args,
    variant: "filled",
  },
};

export const Inline: Story = {
  args: {
    ...Default.args,
    variant: "inline",
  },
};

export const HiddenLabel: Story = {
  args: {
    ...Default.args,
    hideLabel: true,
  },
};

export const WithoutSidebar: Story = {
  args: {
    ...Default.args,
    hideSidebar: true,
  },
};

export const Required: Story = {
  args: {
    ...Default.args,
    label: "Required Date Range",
    isRequired: true,
    isClearable: false,
  },
};

export const WithHelperText: Story = {
  args: {
    ...Default.args,
    label: "Project Duration",
    helperText: "Select the start and end dates for your project",
    tooltipText: "Choose dates within the current year",
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    label: "Disabled Date Range",
    isDisabled: true,
    value: {
      start: "2024-01-15T00:00:00.000Z",
      end: "2024-01-22T00:00:00.000Z",
    },
  },
};

export const Error: Story = {
  args: {
    ...Default.args,
    error: "Please select a valid date range",
  },
};
