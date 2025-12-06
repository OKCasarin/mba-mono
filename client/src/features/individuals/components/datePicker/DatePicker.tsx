import DatePickerStyled from "./DatePicker.styles";
import { DatePickerProps } from "./DatePicker.types";

export function DatePicker({ value, onChange}: DatePickerProps) {
  return (
    <DatePickerStyled.container value={value} onChange={onChange}/>
  )
}