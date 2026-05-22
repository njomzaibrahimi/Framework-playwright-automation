import { Button } from "@/components/ui/buttons/Button/Button";
import { Modal, ModalProps } from "@/components/ui/overlays/Modal/Modal";
import { Typography } from "@/components/ui/text/Typography/Typography";

export type ActionModalProps = {
  heading: string;
  description: string;
  primaryAction: {
    label: string;
    onPress: () => void;
  };
  secondaryAction?: {
    label: string;
    onPress: () => void;
  };
} & ModalProps;

export const ActionModal = ({
  heading,
  description,
  primaryAction,
  secondaryAction,
  ...modalProps
}: ActionModalProps) => {
  return (
    <Modal {...modalProps}>
      <Typography size="title-5" variant="prominent-1" as="h2">
        {heading}
      </Typography>
      <Typography size="body-3">{description}</Typography>

      <div className="flex w-full flex-wrap gap-4 pt-1">
        <Button variant="secondary" size="small" onPress={primaryAction.onPress} className="min-w-40 flex-1 shrink-0">
          {primaryAction.label}
        </Button>

        {secondaryAction && (
          <Button
            variant="outlined"
            size="small"
            onPress={secondaryAction?.onPress}
            className="min-w-40 flex-1 shrink-0"
          >
            {secondaryAction?.label}
          </Button>
        )}
      </div>
    </Modal>
  );
};
