import { Dayjs } from "dayjs";
import { Person } from "../../model/Person";

export interface IndividualsStoreState {
  personSearch: string;
  page: number;
  person: Person | null;
  startDate: Dayjs | null;
  endDate: Dayjs| null;
}

export interface IndividualsStore extends IndividualsStoreState {
  setPersonSearch: (personSearch: string) => void;
  setPage: (page: number) => void;
  setPerson: (person: Person | null) => void;
  setStartDate: (startDate: Dayjs | null) => void;
  setEndDate: (endDate: Dayjs | null) => void;
  clearDate: () => void;
}