import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { ViewIcon } from "@/assets/icons/general/View";
import { ViewOffIcon } from "@/assets/icons/general/ViewOff";
import { TextInput, TextInputProps } from "@/components/ui/inputs/Input/TextInput/TextInput";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";

export type PasswordInputProps = Omit<TextInputProps, "type" | "action" | "trailingIcon" | "unit">;

export type ControlledPasswordInputProps<TFieldValues extends FieldValues> = ControlProps<
  PasswordInputProps,
  TFieldValues
>;

export const PasswordInput = <TFieldValues extends FieldValues>(props: ControlledPasswordInputProps<TFieldValues>) => {
  const { t } = useTranslation();
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <TextInput
      {...props}
      // @ts-expect-error Type "password" is allowed inside the PasswordInput component
      type={isRevealed ? "text" : "password"}
      action={{
        icon: isRevealed ? ViewIcon : ViewOffIcon,
        altText: t(isRevealed ? "ui.password.hide" : "ui.password.reveal"),
        onClick: () => setIsRevealed(!isRevealed),
      }}
    />
  );
};
