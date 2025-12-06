import { CircularProgress, Popover } from "@mui/material";
import SelectPersonStyled from "./SelectPerson.styles";
import { ArrowDropDown, Close, X } from "@mui/icons-material";
import { useSelectPersonInput } from "./hooks/selectPersonInput";
import { useSelectPersonLabels } from "./hooks/selectPersonLabels";
import { useSelectPersonSearch } from "./hooks/selectPersonSearch";

export function SelectPerson() {
  const {
    data,
    value,
    open,
    isLoading,
    anchorEl,
    handleClick,
    handleClose,
    onChange,
  } = useSelectPersonInput();

  const {
    placeholder,
    searchPlaceholder,
  } = useSelectPersonLabels();

  const { input, onChangeSearch} = useSelectPersonSearch();

  return (
    <div>
      <SelectPersonStyled.button 
        onClick={handleClick}
      >
        {value?.full_name ?? placeholder}
        <div>
          <ArrowDropDown fontSize="small"/>
        </div>
      </SelectPersonStyled.button>
      <Popover 
        open={open} 
        onClose={handleClose}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <SelectPersonStyled.container>
          <SelectPersonStyled.textField
            value={input}
            onChange={onChangeSearch}
            style={{width: '100%'}}
            placeholder={searchPlaceholder}
          />
          {
            isLoading
            ? 
            <CircularProgress />
            :
            data.map((person) => 
              <SelectPersonStyled.item onClick={() => onChange(person)}>{person.full_name}</SelectPersonStyled.item>
            )
          }
        </SelectPersonStyled.container>
      </Popover>
    </div>  
  )
}