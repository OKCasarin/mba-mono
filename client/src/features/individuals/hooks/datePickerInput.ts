import { DatePickerProps } from "../components/datePicker/DatePicker.types";
import { useIndividualsStore } from "../stores/individualsStore/individualsStore";

export function useDatePickerInput() {
  const { startDate, endDate, setStartDate, setEndDate } = useIndividualsStore();

  const startDateInput: DatePickerProps = {
    value: startDate,
    onChange: setStartDate,
  }

  const endDateInput: DatePickerProps = {
    value: endDate,
    onChange: setEndDate,
  }

  return {
    startDateInput,
    endDateInput,
  }
}