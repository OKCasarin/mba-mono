import { Dayjs } from "dayjs";

export interface DatePickerProps {
  value: Dayjs | null;
  onChange: (date: Dayjs | null) => void;
}