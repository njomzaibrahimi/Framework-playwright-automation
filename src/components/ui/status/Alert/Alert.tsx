import { alert, AlertVariantProps } from "@/components/ui/status/Alert/alert.cva";
import { Loader } from "@/components/ui/status/Loader/Loader";
import { statusIcon, statusSeparator } from "@/components/ui/status/shared/status.cva";
import { Typography } from "@/components/ui/text/Typography/Typography";

type AlertProps = AlertVariantProps & {
  text: string;
  isLoading?: boolean;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  rightContent?: React.ReactNode;
  hasSeparator?: boolean;
  className?: string;
};

export const Alert = ({
  variant,
  text,
  isLoading = false,
  rightContent,
  hasSeparator,
  icon: Icon,
  className,
}: AlertProps) => {
  return (
    <div className={alert({ variant, className })}>
      <div className="flex w-auto flex-col items-center t:flex-row">
        <div className="flex w-full items-start gap-3 px-4 py-3-5">
          {isLoading && <Loader size="default" className="shrink-0" />}
          {!isLoading && Icon && <Icon className={statusIcon({ variant })} />}
          <Typography size="label-2" className="text-text-default-primary">
            {text}
          </Typography>
        </div>
        {!!rightContent && (
          <>
            {hasSeparator && <div className={statusSeparator({ variant })} />}
            <div className="flex w-full shrink-0 flex-wrap items-center justify-end gap-4 px-4 py-3 t:w-auto t:justify-center">
              {rightContent}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
