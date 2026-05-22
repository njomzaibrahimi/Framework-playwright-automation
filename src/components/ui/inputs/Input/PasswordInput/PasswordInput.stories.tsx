import type { Meta, StoryObj } from "@storybook/react";

import { PasswordInput } from "@/components/ui/inputs/Input/PasswordInput/PasswordInput";

const meta: Meta<typeof PasswordInput> = {
  component: PasswordInput,
};

export default meta;

type Story = StoryObj<typeof PasswordInput>;

export const Default: Story = {
  args: {
    label: "Password",
    isRequired: true,
    onChange: (val) => console.log("onChange", val),
    hideLabel: false,
    isClearable: false,
  },
};
