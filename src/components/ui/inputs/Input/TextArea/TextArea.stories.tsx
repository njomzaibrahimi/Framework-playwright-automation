import type { Meta, StoryObj } from "@storybook/react";

import { TextArea } from "@/components/ui/inputs/Input/TextArea/TextArea";

const meta: Meta<typeof TextArea> = {
  component: TextArea,
};

export default meta;

type Story = StoryObj<typeof TextArea>;

export const Default: Story = {
  args: {
    label: "First name",
    isRequired: true,
    tooltipText: "Additional helper information",
    helperText: "This is a helper text",
    onChange: (val) => console.log("onChange", val),
    hideLabel: false,
    isClearable: false,
  },
};

export const HiddenLabel: Story = {
  args: {
    ...Default.args,
    hideLabel: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "First name",
    value: "John",
    isRequired: true,
    tooltipText: "Additional helper information",
    helperText: "This is a helper text",
    isDisabled: true,
  },
};
