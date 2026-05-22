import type { Meta, StoryObj } from "@storybook/react";
import { ToastPosition } from "react-toastify";

import { CheckIcon } from "@/assets/icons/general/Check";
import { Button } from "@/components/ui/buttons/Button/Button";

import { ToastAction, ToastContainer } from "./Toast";
import { useToast } from "./useToast";

interface ToastConsumerProps {
  position: ToastPosition;
  actions?: ToastAction[];
}

export const ToastStory = ({ actions, position }: ToastConsumerProps) => {
  return (
    <>
      <ToastContainer />
      <ToastConsumer position={position} actions={actions} />
    </>
  );
};

const ToastConsumer = ({ position, actions }: ToastConsumerProps) => {
  const { successToast, errorToast, neutralToast, warningToast } = useToast();

  return (
    <div className="flex flex-col gap-2">
      <Button
        variant="primary"
        onPress={() =>
          successToast({
            icon: CheckIcon,
            text: "This is a default sample of text, in order to display the default.",
            position,
            actions,
          })
        }
      >
        Success
      </Button>
      <Button
        variant="primary"
        onPress={() =>
          errorToast({
            icon: CheckIcon,
            text: "This is a default sample of text, in order to display the default.",
            position,
            actions,
          })
        }
      >
        Error
      </Button>
      <Button
        variant="primary"
        onPress={() =>
          neutralToast({
            icon: CheckIcon,
            text: "This is a default sample of text, in order to display the default.",
            position,
            actions,
          })
        }
      >
        Neutral
      </Button>
      <Button
        variant="primary"
        onPress={() =>
          warningToast({
            icon: CheckIcon,
            text: "This is a default sample of text, in order to display the default.",
            position,
            actions,
          })
        }
      >
        Warning
      </Button>
    </div>
  );
};

const meta: Meta<typeof ToastStory> = {
  component: ToastStory,
  args: {
    position: "top-right",
    actions: [
      {
        text: "Action 1",
        onPress: () => {},
      },
      {
        text: "Action 2",
        onPress: () => {},
      },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof ToastStory>;

export const Default: Story = {};
