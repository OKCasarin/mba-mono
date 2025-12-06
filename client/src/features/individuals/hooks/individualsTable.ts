import { Individual } from "../model/Inidividual";
import { useIndividualsStore } from "../stores/individualsStore/individualsStore";
import { useLoadIndividuals } from "../useCases/loadIndividuals/loadIndividuals";
import { useIndividualsTableLabel } from "./individualsTableLabels";

export function useIndividualsTable() {
  const { data, isLoading } = useLoadIndividuals();
  const { page, setPage } = useIndividualsStore();

  const headers = useIndividualsTableLabel();

  return {
    data: convertToTableData(data ?? []),
    isLoading,
    page,
    headers,
    setPage,
  }
}

function convertToTableData(data: Array<Individual>): Array<Array<string>> {
  return data.map((individual) => [
    individual.id,
    individual.family,
    individual.scientificName,
    individual.identifiedBy,
    individual.locationName,
  ])
}