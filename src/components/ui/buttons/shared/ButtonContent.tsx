import { clsx } from "clsx";

import { ButtonVariantProps } from "@/components/ui/buttons/Button/button.cva";
import { buttonContent, ButtonContentVariantProps } from "@/components/ui/buttons/shared/buttonContent.cva";
import { Loader } from "@/components/ui/status/Loader/Loader";
import { Typography } from "@/components/ui/text/Typography/Typography";

type ButtonContentProps = ButtonContentVariantProps &
  Pick<ButtonVariantProps, "size"> & {
    ref?: React.Ref<HTMLHeadingElement>;
    text: string;
    isLoading?: boolean;
    icon?: React.FC<React.SVGProps<SVGSVGElement>>;
    iconClassName?: string;
    hideText?: boolean;
  };

export const ButtonContent = ({
  ref,
  text,
  isLoading,
  icon: Icon,
  iconClassName,
  hideText,
  iconPosition,
  size,
}: ButtonContentProps) => {
  let iconOrLoader = null;
  if (isLoading) {
    iconOrLoader = <Loader className="shrink-0" />;
  } else if (Icon) {
    iconOrLoader = <Icon className={clsx("shrink-0", size === "xs" ? "size-4" : "size-6", iconClassName)} />;
  }

  return (
    <span className={buttonContent({ iconPosition: iconOrLoader ? iconPosition : null })}>
      {iconOrLoader}
      <Typography
        as="span"
        size="label-2"
        variant="prominent-1"
        className={clsx("hyphens-auto t:truncate", hideText && "sr-only")}
        ref={ref}
      >
        {text}
      </Typography>
    </span>
  );
};
