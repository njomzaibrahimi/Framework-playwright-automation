import clsx from "clsx";
import { Link as AriaLink, LinkProps as AriaLinkProps } from "react-aria-components";

import { uiOutlineClass } from "@/components/ui/outline.clsx";

type LinkProps = React.PropsWithChildren<AriaLinkProps> & {
  className?: string;
};

export const Link = (props: LinkProps) => {
  return (
    <AriaLink
      {...props}
      className={clsx(
        uiOutlineClass,
        "text-interactive-primary-idle underline focus-visible:outline-interactive-primary-focus",
        "active:text-interactive-primary-pressed hover:text-interactive-primary-hover focus-visible:text-interactive-primary-focus",
        props.className,
      )}
    />
  );
};
