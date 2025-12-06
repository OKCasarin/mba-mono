import { useQuery } from "@tanstack/react-query";
import personService from "../../services/personService/personService";
import { useIndividualsStore } from "../../stores/individualsStore/individualsStore";
import individualService from "../../services/individualService/individualService";
import { IndividualServiceProps } from "../../services/individualService/individualService.types";

const QUERY_KEY = 'load-individuals';

export function useLoadIndividuals() {
  const { 
    page,
    person,
    startDate,
    endDate
  } = useIndividualsStore();

  const params: IndividualServiceProps = {
    page,
    personId: person?.id,
    startDate: dateToString(startDate?.toDate()),
    endDate: dateToString(endDate?.toDate()),
  }

  const loadIndividuals = async () => {
    try {
      const data = await individualService.getIndividuals(params);
      return data;
    } catch (e) {
      console.error(e);
    }
  };

  const query = useQuery({ queryKey: [QUERY_KEY, params], queryFn: loadIndividuals });
  return query;
}

function dateToString(date?: Date): string | undefined {
  if (!date) return undefined;

  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2, '0')}-${date.getDate()}`;
}