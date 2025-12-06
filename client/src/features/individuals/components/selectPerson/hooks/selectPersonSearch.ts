import { useMemo, useState } from "react";
import { useIndividualsStore } from "../../../stores/individualsStore/individualsStore";
import { debounce } from "lodash";

const DELAY = 1000;

export function useSelectPersonSearch() {
  const { personSearch, setPersonSearch } = useIndividualsStore();

  const [input, setInput] = useState<string>(personSearch);
  
    const setPersonSearchDebounced = useMemo(
      () => debounce(
        (newValue: string) => {
          setPersonSearch(newValue);
        },
        DELAY
      ),
      [setPersonSearch]
    );
  
  const onChangeSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;

    setInput(newValue);
    setPersonSearchDebounced(newValue)
  }

  return {
    input, onChangeSearch,
  }
}