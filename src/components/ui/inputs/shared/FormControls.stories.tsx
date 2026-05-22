import type { Meta, StoryObj } from "@storybook/react";
import { z } from "zod";

import { Button } from "@/components/ui/buttons/Button/Button";
import { Checkbox } from "@/components/ui/inputs/Checkbox/Checkbox";
import { DatePicker } from "@/components/ui/inputs/DateTime/DatePicker/DatePicker";
import { DateRangePicker } from "@/components/ui/inputs/DateTime/DateRangePicker/DateRangePicker";
import { DateTimePicker } from "@/components/ui/inputs/DateTime/DateTimePicker/DateTimePicker";
import { TimePicker } from "@/components/ui/inputs/DateTime/TimePicker/TimePicker";
import { NumberInput } from "@/components/ui/inputs/Input/NumberInput/NumberInput";
import { PasswordInput } from "@/components/ui/inputs/Input/PasswordInput/PasswordInput";
import { TextArea } from "@/components/ui/inputs/Input/TextArea/TextArea";
import { TextInput } from "@/components/ui/inputs/Input/TextInput/TextInput";
import { RadioGroup } from "@/components/ui/inputs/RadioGroup/RadioGroup";
import { Autocomplete } from "@/components/ui/inputs/Selection/Autocomplete/Autocomplete";
import { Select } from "@/components/ui/inputs/Selection/Select/Select";
import { Slider } from "@/components/ui/inputs/Slider/Slider";
import { TextEditor } from "@/components/ui/inputs/TextEditor/TextEditor";
import { Toggle } from "@/components/ui/inputs/Toggle/Toggle";
import { useForm } from "@/hooks/useForm";

enum OptionEnum {
  Option1 = "option-1",
  Option2 = "option-2",
}

const FormSchema = z.object({
  input: z.string(),
  numberInput: z.number(),
  textArea: z.string(),
  password: z.string(),
  selectSingleMode: z.nativeEnum(OptionEnum),
  selectMultipleMode: z.array(z.nativeEnum(OptionEnum)),
  autocompleteSingleMode: z.nativeEnum(OptionEnum),
  autocompleteMultipleMode: z.array(z.nativeEnum(OptionEnum)),
  slider: z.number(),
  rangeSlider: z.array(z.number()),
  checkbox: z.boolean(),
  toggle: z.boolean(),
  radioGroup: z.nativeEnum(OptionEnum),
  date: z.string(),
  dateRange: z.object({ start: z.string().nullable(), end: z.string().nullable() }),
  time: z.string(),
  dateTime: z.string(),
  textEditor: z.object({ html: z.string().optional(), json: z.record(z.any()) }),
});
type FormType = z.infer<typeof FormSchema>;

const options = [
  { id: OptionEnum.Option1, label: "Option 1" },
  { id: OptionEnum.Option2, label: "Option 2" },
];

interface Props {
  defaultValues?: FormType;
  disabled?: boolean;
  isClearable?: boolean;
}

const FormStory = ({ defaultValues, disabled, isClearable }: Props) => {
  const { control, handleSubmit, reset } = useForm({
    zodSchema: FormSchema,
    defaultValues,
    disabled,
  });

  const onSubmit = (values: FormType) => {
    console.log("onSubmit", values);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <TextInput
        formControl={{ control, name: "input" }}
        label="Input label"
        placeholder="Input placeholder"
        isClearable={isClearable}
      />

      <NumberInput
        formControl={{ control, name: "numberInput" }}
        label="Number input label"
        placeholder="Number input placeholder"
        isClearable={isClearable}
      />

      <TextArea
        formControl={{ control, name: "textArea" }}
        label="TextArea label"
        placeholder="TextArea placeholder"
        isClearable={isClearable}
      />

      <PasswordInput
        formControl={{ control, name: "password" }}
        label="Password label"
        placeholder="Password placeholder"
        isClearable={isClearable}
      />

      <Select
        formControl={{ control, name: "selectSingleMode" }}
        label="Select single mode label"
        placeholder="Select option..."
        items={options}
        isClearable={isClearable}
      />

      <Select
        formControl={{ control, name: "selectMultipleMode" }}
        selectionMode="multiple"
        label="Select multiple mode label"
        placeholder="Select option..."
        items={options}
        isClearable={isClearable}
      />

      <Autocomplete
        formControl={{ control, name: "autocompleteSingleMode" }}
        label="Autocomplete single mode label"
        placeholder="Select option..."
        items={options}
        isClearable={isClearable}
      />

      <Autocomplete
        formControl={{ control, name: "autocompleteMultipleMode" }}
        selectionMode="multiple"
        label="Autocomplete multiple mode label"
        placeholder="Select option..."
        items={options}
        isClearable={isClearable}
      />

      <Slider formControl={{ control, name: "slider" }} label="Percentage" unit="%" />

      <Slider isRange formControl={{ control, name: "rangeSlider" }} label="Range" unit="%" />

      <Checkbox formControl={{ control, name: "checkbox" }}>Checkbox text</Checkbox>

      <Toggle formControl={{ control, name: "toggle" }}>Toggle text</Toggle>

      <RadioGroup
        formControl={{ control, name: "radioGroup" }}
        label="RadioGroup label"
        options={[
          { value: OptionEnum.Option1, label: "Option 1" },
          { value: OptionEnum.Option2, label: "Option 2" },
        ]}
      />

      <DatePicker formControl={{ control, name: "date" }} label="DatePicker label" isClearable={isClearable} />

      <DateRangePicker
        formControl={{ control, name: "dateRange" }}
        label="DateRangePicker label"
        isClearable={isClearable}
      />

      <TimePicker formControl={{ control, name: "time" }} label="TimePicker label" isClearable={isClearable} />

      <DateTimePicker
        formControl={{ control, name: "dateTime" }}
        label="DateTimePicker label"
        isClearable={isClearable}
      />

      <TextEditor label="TextEditor label" formControl={{ control, name: "textEditor" }} />

      <div className="flex gap-4">
        <Button type="submit">Submit</Button>
        <Button variant="secondary" onPress={() => reset()}>
          Reset
        </Button>
      </div>
    </form>
  );
};

const meta: Meta<typeof FormStory> = {
  component: FormStory,
};

export default meta;

type Story = StoryObj<typeof FormStory>;

export const Default: Story = {
  args: {
    isClearable: false,
  },
};

export const WithDefaultValues: Story = {
  args: {
    defaultValues: {
      input: "Input value",
      numberInput: 3,
      textArea: "TextArea value",
      password: "123",
      selectSingleMode: OptionEnum.Option1,
      selectMultipleMode: [OptionEnum.Option1],
      autocompleteSingleMode: OptionEnum.Option1,
      autocompleteMultipleMode: [OptionEnum.Option1],
      slider: 50,
      rangeSlider: [10, 90],
      checkbox: true,
      toggle: true,
      radioGroup: OptionEnum.Option1,
      date: "2025-03-04",
      dateRange: { start: "2025-03-01", end: "2025-03-15" },
      time: new Date(2025, 2, 4, 16, 0, 0).toISOString(),
      dateTime: new Date(2025, 2, 4).toISOString(),
      textEditor: {
        json: {
          type: "doc",
          content: [
            {
              type: "paragraph",
              attrs: {
                textAlign: null,
              },
              content: [
                {
                  type: "text",
                  text: "Sample text",
                },
              ],
            },
          ],
        },
      },
    },
    isClearable: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
