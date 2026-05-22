import type { Meta, StoryObj } from "@storybook/react";

import { CheckIcon } from "@/assets/icons/general/Check";
import { LinkIcon } from "@/assets/icons/ui/Link";
import { InlineIconButton } from "@/components/ui/buttons/InlineIconButton/InlineIconButton";
import { TextButton } from "@/components/ui/buttons/TextButton/TextButton";

import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  component: Alert,
  args: {},
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  args: {
    text: "This is a default sample of text, in order to display the default.",
    icon: CheckIcon,
  },
};

export const NoIcon: Story = {
  args: {
    text: "This is a default sample of text, in order to display the default.",
  },
};

export const RightContentActions: Story = {
  args: {
    text: "This is a default sample of text, in order to display the default.",
    icon: CheckIcon,
    hasSeparator: true,
    rightContent: (
      <>
        <TextButton onPress={() => {}} color="secondary">
          Action 1
        </TextButton>
        <TextButton onPress={() => {}} color="secondary">
          Action 2
        </TextButton>
      </>
    ),
  },
};

export const RightContentLink: Story = {
  args: {
    text: "This is a default sample of text, in order to display the default.",
    icon: CheckIcon,
    rightContent: <InlineIconButton label="Link" icon={LinkIcon} />,
  },
};

export const Loading: Story = {
  args: {
    text: "This is a default sample of text, in order to display the default.",
    isLoading: true,
    icon: CheckIcon,
  },
};
