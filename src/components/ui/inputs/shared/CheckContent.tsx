import { typography } from "@/components/ui/text/Typography/typography.cva";

export const CheckContent = ({ children }: React.PropsWithChildren) => {
  return (
    <div
      className={typography({
        size: "label-1",
        className: "text-interactive-text-on-bg group-disabled:text-interactive-text-disabled",
      })}
    >
      {children}
    </div>
  );
};
