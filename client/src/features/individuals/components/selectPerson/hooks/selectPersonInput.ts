import { useState } from "react";
import { useLoadPersons } from "../../../useCases/loadPersons/loadPersons";
import { useIndividualsStore } from "../../../stores/individualsStore/individualsStore";

export function useSelectPersonInput() {
  const { data, isLoading } = useLoadPersons();
  const { person, setPerson } = useIndividualsStore();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
      
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    setAnchorEl(event.currentTarget);
  };

  function handleClose() {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return {
    data: data ?? [],
    isLoading,
    value: person,
    open,
    anchorEl,
    handleClick,
    handleClose,
    onChange: setPerson,
  }
}