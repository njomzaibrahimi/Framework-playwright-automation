import { ToastContainer as ToastifyToastContainer, TypeOptions as ToastifyVariants } from "react-toastify";

import { TextButton } from "@/components/ui/buttons/TextButton/TextButton";
import { Loader } from "@/components/ui/status/Loader/Loader";
import { toastContainer, ToastVariantProps, toastWrapper } from "@/components/ui/status/Toast/toast.cva";
import { statusIcon, statusSeparator } from "@/components/ui/status/shared/status.cva";
import { Typography } from "@/components/ui/text/Typography/Typography";

export interface ToastAction {
  text: string;
  onPress: () => void;
}

export type ToastProps = ToastVariantProps & {
  text: string;
  isLoading?: boolean;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  actions?: ToastAction[];
};

export const Toast = ({ variant, text, isLoading = false, actions = [], icon: Icon }: ToastProps) => {
  return (
    <div className="flex w-auto flex-col items-center t:flex-row">
      <div className="flex items-start gap-3 px-4 py-3-5">
        {isLoading && <Loader size="default" className="shrink-0" />}
        {!isLoading && Icon && <Icon className={statusIcon({ variant })} />}
        <Typography size="label-2" className="text-text-default-primary">
          {text}
        </Typography>
      </div>
      {actions.length > 0 && (
        <>
          <div className={statusSeparator({ variant })} />
          <div className="flex w-full shrink-0 flex-wrap items-center justify-end gap-4 px-4 py-3 t:w-auto t:justify-center">
            {actions.map(({ text: buttonText, onPress }) => (
              <TextButton key={buttonText} onPress={onPress} color="secondary">
                {buttonText}
              </TextButton>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const toastifyVariantToVariant: Record<ToastifyVariants, ToastVariantProps["variant"]> = {
  success: "success",
  error: "error",
  warning: "warning",
  info: "neutral",
  default: "neutral",
};

export const ToastContainer = () => {
  return (
    <ToastifyToastContainer
      className={(params) => {
        return toastContainer({
          position: params?.position,
          className: params?.defaultClassName,
        });
      }}
      toastClassName={(params) => {
        const variantParam: ToastifyVariants = params?.type ?? "default";
        const variant = toastifyVariantToVariant[variantParam];
        return toastWrapper({
          variant,
          position: params?.position,
          className: params?.defaultClassName,
        });
      }}
      autoClose={2500}
      icon={false}
      closeButton={false}
      hideProgressBar
    />
  );
};
