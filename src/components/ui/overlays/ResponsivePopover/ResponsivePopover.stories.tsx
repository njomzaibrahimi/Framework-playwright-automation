import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

import { Button } from "@/components/ui/buttons/Button/Button";

import { ResponsivePopover } from "./ResponsivePopover";

const ResponsivePopoverStory = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ResponsivePopover
      trigger={<Button>Open</Button>}
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      sheetLabel="Responsive Popover"
      popoverClassName="w-80"
    >
      <div>Content</div>
    </ResponsivePopover>
  );
};

const meta: Meta<typeof ResponsivePopoverStory> = {
  component: ResponsivePopoverStory,
};

export default meta;

type Story = StoryObj<typeof ResponsivePopoverStory>;

export const Default: Story = {
  args: {},
};
