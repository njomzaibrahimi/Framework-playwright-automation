import { useArgs } from "@storybook/preview-api";
import type { Meta, StoryObj } from "@storybook/react";

import { Modal } from "@/components/ui/overlays/Modal/Modal";

const meta: Meta<typeof Modal> = {
  title: "components/ui/overlays/Modal",
  render: function Component(args) {
    const [, setArgs] = useArgs();

    const onClose = () => {
      setArgs({ isOpen: false });
    };

    // Forward all args and overwrite onValueChange
    return (
      <>
        <div>Main content</div>
        <Modal {...args} onClose={onClose} />
      </>
    );
  },
};
export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  args: {
    isOpen: true,
    children: <div>Modal content</div>,
  },
};

export const Tall: Story = {
  args: {
    isOpen: true,
    children: <div className="h-[3000px]">Modal content</div>,
  },
};
