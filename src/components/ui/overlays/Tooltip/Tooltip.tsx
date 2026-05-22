import {
  OverlayArrow as AriaOverlayArrow,
  Tooltip as AriaTooltip,
  TooltipTrigger as AriaTooltipTrigger,
  TooltipProps as AriaTooltipProps,
} from "react-aria-components";

import { PointerHorizontalIcon } from "@/assets/icons/ui/PointerHorizontal";
import { PointerVerticalIcon } from "@/assets/icons/ui/PointerVertical";
import { Typography } from "@/components/ui/text/Typography/Typography";

type TooltipProps = React.PropsWithChildren &
  AriaTooltipProps & {
    text: string;
  };

export const Tooltip = ({ children, text, ...tooltipProps }: TooltipProps) => {
  return (
    <AriaTooltipTrigger delay={0} closeDelay={0}>
      {children}
      <AriaTooltip
        className="group max-w-64 rounded-sm bg-interactive-secondary-idle px-3 py-2 shadow-2"
        {...tooltipProps}
        offset={13}
      >
        <AriaOverlayArrow>
          <PointerHorizontalIcon className="h-2-5 w-5 text-interactive-secondary-idle group-placement-left:hidden group-placement-right:hidden group-placement-top:rotate-180" />
          <PointerVerticalIcon className="h-5 w-2-5 text-interactive-secondary-idle group-placement-left:rotate-180 group-placement-top:hidden group-placement-bottom:hidden" />
        </AriaOverlayArrow>
        <Typography size="label-2" className="text-text-inverted-tertiary">
          {text}
        </Typography>
      </AriaTooltip>
    </AriaTooltipTrigger>
  );
};
