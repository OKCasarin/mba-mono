import { styled as MuiStyled, TextField } from "@mui/material";
import styled from "styled-components";

const SelectPersonStyled = {
  textField: MuiStyled(TextField)(
    {
      '& label.Mui-focused': {
        color: '#E0E3E7',
      },
      '& .MuiInput-underline:after': {
        borderBottomColor: '#E0E3E7',
      },
      '& .MuiOutlinedInput-root': {
        '& fieldset': {
          borderColor: '#E0E3E7',
          borderRadius: '8px',
        },
        '&:hover fieldset': {
          borderColor: '#E0E3E7',
        },
        '&.Mui-focused fieldset': {
          borderColor: '#E0E3E7',
        },
      },
      '& .MuiInputBase-input': {
        color: 'white',
      },
    }
  ),
  button: styled.button({
    backgroundColor: 'transparent',
    border: 'solid 1px white',
    color: 'white',
    padding: '12px',
    borderRadius: '4px',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
  }),
  container: styled.div({
    width: '240px',
    backgroundColor: 'rgb(23, 91, 41)',
    padding: '12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  }),
  item: styled.button({
    border: '1px solid white',
    borderRight: '0',
    borderLeft: '0',
    backgroundColor: 'transparent',
    color: 'white',
    cursor: 'pointer',
    padding: '8px',
    '&:hover': {
      backgroundColor: 'rgb(48, 118, 66)'
    }
  })
}

export default SelectPersonStyled;