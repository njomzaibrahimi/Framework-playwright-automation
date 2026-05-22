import type { Meta, StoryObj } from "@storybook/react";

import { NumberInput } from "@/components/ui/inputs/Input/NumberInput/NumberInput";

const meta: Meta<typeof NumberInput> = {
  component: NumberInput,
};

export default meta;

type Story = StoryObj<typeof NumberInput>;

export const Default: Story = {
  args: {
    label: "Number",
    isRequired: true,
    onChange: (val) => console.log("onChange", val),
    hideLabel: false,
    isClearable: false,
  },
};
