import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "@/components/ui/buttons/Button/Button";

import { BottomSheet } from "./BottomSheet";

const meta: Meta<typeof BottomSheet> = {
  component: BottomSheet,
  args: {
    trigger: <Button>Open Sheet</Button>,
    onOpenChange: (open) => console.log("onOpenChange", open),
    onStateChange: (state) => console.log("onStateChange", state),
    children: (close) => (
      <div className="flex h-full flex-col items-center justify-center">
        <button type="button" onClick={close}>
          Close Sheet
        </button>
      </div>
    ),
  },
};

export default meta;

type Story = StoryObj<typeof BottomSheet>;

export const Default: Story = {};

export const Dismissable: Story = {
  args: {
    isDismissable: true,
  },
};

export const AutoHeight: Story = {
  args: {
    height: "auto",
  },
};
