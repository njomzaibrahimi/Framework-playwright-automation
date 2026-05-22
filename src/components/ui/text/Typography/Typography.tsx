import { typography, TypographyVariantProps } from "@/components/ui/text/Typography/typography.cva";

type TypographyTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

interface TypographyPropsCva
  extends Omit<TypographyVariantProps, "size">,
    Required<Pick<TypographyVariantProps, "size">> {}

type TypographyProps = {
  ref?: React.Ref<HTMLHeadingElement>;
  as?: TypographyTag;
} & TypographyPropsCva &
  React.HTMLAttributes<HTMLElement>;

export const Typography = ({ as = "p", size, sizeMobile, variant, className, ...props }: TypographyProps) => {
  const Tag = as;

  return (
    <Tag
      className={typography({
        size,
        sizeMobile: sizeMobile ?? size,
        variant,
        className,
      })}
      {...props}
    />
  );
};
