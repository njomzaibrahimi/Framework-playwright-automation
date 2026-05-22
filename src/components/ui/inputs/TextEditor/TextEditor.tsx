import { mergeRefs } from "@react-aria/utils";
import { Color } from "@tiptap/extension-color";
import { Highlight } from "@tiptap/extension-highlight";
import { Link } from "@tiptap/extension-link";
import { Placeholder } from "@tiptap/extension-placeholder";
import { TextAlign } from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import { Underline } from "@tiptap/extension-underline";
import { EditorContent, EditorEvents, JSONContent, useEditor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { useFocusVisible, useFocusWithin, useHover, useLabel } from "react-aria";
import { Controller, FieldValues } from "react-hook-form";

import { FormField, FormFieldProps } from "@/components/ui/inputs/FormField/FormField";
import { ControlProps } from "@/components/ui/inputs/shared/form.types";
import { uiOutlineClass } from "@/components/ui/outline.clsx";
import { isEqual } from "@/util/isEqual";

import { TextEditorToolbar } from "./Toolbar/TextEditorToolbar";

const extensions = [
  StarterKit.configure({
    heading: {
      levels: [1, 2, 3],
    },
  }),
  TextAlign.configure({
    types: ["heading", "paragraph"],
  }),
  Underline,
  TextStyle,
  Color,
  Highlight.configure({
    multicolor: true,
  }),
  Link.configure({
    openOnClick: false,
    defaultProtocol: "https",
  }),
];

export interface TextEditorValue {
  html?: string | null;
  json?: JSONContent | null;
}

export type TextEditorBaseProps = FormFieldProps & {
  ref?: React.Ref<HTMLDivElement>;
  placeholder?: string;
  value?: TextEditorValue | null;
  onChange?: (value: TextEditorValue | null) => void;
  onBlur?: () => void;
};

const TextEditorBase = ({
  ref,
  placeholder,
  label,
  hideLabel,
  tooltipText,
  helperText,
  isRequired,
  rightContent,
  isDisabled,
  headerClassName,
  errorClassName,
  hideFormFieldElements,
  error,
  value,
  className,
  onChange,
  onBlur,
}: TextEditorBaseProps) => {
  const contentRef = useRef<JSONContent | null>(null);
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const [isFocused, setIsFocused] = useState(false);
  const { focusWithinProps } = useFocusWithin({ onFocusWithinChange: setIsFocused });
  const { isFocusVisible } = useFocusVisible();

  const formFieldProps: FormFieldProps = {
    error,
    label,
    tooltipText,
    helperText,
    isRequired,
    rightContent,
    hideFormFieldElements,
    hideLabel,
    isDisabled,
    headerClassName,
    errorClassName,
  };

  const { labelProps, fieldProps } = useLabel({ label });

  const editor = useEditor(
    {
      extensions: [...extensions, Placeholder.configure({ placeholder })],
      editorProps: {
        attributes: {
          class: "min-h-40 rounded-b-sm p-2 outline-none",
        },
      },
      onUpdate: (event: EditorEvents["update"]) => {
        onChange?.({ json: event.editor.getJSON(), html: event.editor.getHTML() });
      },
      immediatelyRender: false,
      editable: !isDisabled,
      onBlur,
    },
    [isDisabled],
  );

  useEffect(() => {
    const content = value?.json ?? null;
    if (editor) {
      const isSame = isEqual(content, editor.getJSON());
      if (!isSame) {
        editor.commands.setContent(content);
      }
    } else {
      const isSame = isEqual(content, contentRef.current);
      if (!isSame) {
        contentRef.current = content ?? null;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(() => {
    if (editor && contentRef.current) {
      editor.commands.setContent(contentRef.current);
      contentRef.current = null;
    }
  }, [editor]);

  return (
    <FormField {...formFieldProps} ref={ref} labelProps={labelProps} className={clsx("w-full", className)}>
      <div
        className={clsx(
          "w-full rounded-sm border border-solid border-elevation-outline-2 bg-elevation-background",
          uiOutlineClass,
          "focus-within:border focus-within:border-interactive-primary-idle",
          "focus-visible:outline-interactive-primary-focus",
          "hover:border hover:border-interactive-primary-hover",
        )}
        data-rac=""
        data-hovered={isHovered || undefined}
        data-disabled={isDisabled || undefined}
        data-focus-within={isFocused || undefined}
        data-focus-visible={(isFocused && isFocusVisible) || undefined}
        {...hoverProps}
        {...focusWithinProps}
        {...fieldProps}
      >
        <TextEditorToolbar editor={editor} />
        <EditorContent editor={editor} placeholder={placeholder} />
      </div>
    </FormField>
  );
};

export type TextEditorProps = TextEditorBaseProps;

export type ControlledTextEditorProps<TFieldValues extends FieldValues> = ControlProps<TextEditorProps, TFieldValues>;

export const TextEditor = <TFieldValues extends FieldValues>(props: ControlledTextEditorProps<TFieldValues>) => {
  if ("formControl" in props && props.formControl) {
    const { formControl, ref, ...innerProps } = props;

    return (
      <Controller
        control={formControl.control}
        name={formControl.name}
        render={({ field }) => (
          <TextEditorBase
            {...innerProps}
            ref={mergeRefs(ref, field.ref)}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            isDisabled={field.disabled || props.isDisabled}
          />
        )}
      />
    );
  }

  return <TextEditorBase {...props} />;
};
