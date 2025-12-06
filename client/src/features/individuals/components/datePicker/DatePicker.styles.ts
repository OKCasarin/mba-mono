import { styled } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";

const DatePickerStyled = {
  container: styled(DatePicker)({
    '.MuiPickersInputBase-root': {
      color: 'white',
      borderRadius: '2px',
      borderWidth: '1px',
      borderColor: '#2196f3',
      border: '1px solid',
    },
    '.MuiButtonBase-root': {
      color: 'white',
    },
  }),
}

export default DatePickerStyled;