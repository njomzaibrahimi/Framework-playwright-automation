import type { Meta, StoryObj } from "@storybook/react";

import { MenuIcon } from "@/assets/icons/general/Menu";
import { IconButton } from "@/components/ui/buttons/IconButton/IconButton";
import { PillButton } from "@/components/ui/buttons/PillButton/PillButton";

import { Menu } from "./Menu";

const meta: Meta<typeof Menu> = {
  component: Menu,
  args: {
    items: [
      { label: "Profile", href: "https://www.google.com", target: "_blank" },
      {
        content: <span className="text-info-error">Some other text</span>,
        label: "Some other text",
        className: "focus-visible:!bg-elevation-surface-2",
      },
      {
        label: "Disabled item",
        isDisabled: true,
      },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof Menu>;

export const Default: Story = {
  args: {
    trigger: <PillButton>Open menu</PillButton>,
  },
};

export const WithIconButton: Story = {
  args: {
    trigger: <IconButton icon={MenuIcon} label="Menu" />,
  },
};

export const Nested: Story = {
  args: {
    trigger: <PillButton>Open menu</PillButton>,
    items: [
      { label: "Profile", href: "https://www.google.com", target: "_blank" },
      {
        content: <span className="text-info-error">Some other text</span>,
        label: "Some other text",
        className: "focus-visible:!bg-elevation-surface-2",
      },
      {
        label: "Disabled item",
        isDisabled: true,
      },
      {
        label: "Submenu",
        children: [
          {
            label: "Submenu item 1",
            children: [
              { label: "Submenu item 1.1 - Disabled", isDisabled: true },
              { label: "Submenu item 1.2" },
              { label: "Submenu item 1.3" },
            ],
          },
          {
            label: "Submenu item 2 - Disabled",
            children: [{ label: "Submenu item 2.1" }, { label: "Submenu item 2.2" }, { label: "Submenu item 2.3" }],
            isDisabled: true,
          },
          { label: "Submenu item 3" },
        ],
      },
    ],
  },
};
