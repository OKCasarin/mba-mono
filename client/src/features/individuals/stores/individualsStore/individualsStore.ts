import { create } from "zustand";
import { IndividualsStore } from "./individualsStore.types";
import { individualsStoreInitialState } from "./individualsStoreInitialState";
import { Person } from "../../model/Person";
import { Dayjs } from "dayjs";

export const useIndividualsStore = create<IndividualsStore>((set) => ({
  ...individualsStoreInitialState,

  setPersonSearch: (personSearch: string) => set((state) => ({
    ...state,
    personSearch,
  })),

  setPage: (page: number) => set((state) => ({
    ...state,
    page,
  })),

  setPerson: (person: Person | null) => set((state) => ({
    ...state,
    page: 0,
    person,
  })),

  setStartDate: (startDate: Dayjs | null) => set((state) => ({
    ...state,
    page: 0,
    startDate,
  })),

  setEndDate: (endDate: Dayjs | null) => set((state) => ({
    ...state,
    page: 0,
    endDate,
  })),

  clearDate: () => set((state) => ({
    ...state,
    page: 0,
    startDate: undefined,
    endDate: undefined,
  })),
}));