import { useQuery } from "@tanstack/react-query";
import personService from "../../services/personService/personService";
import { useIndividualsStore } from "../../stores/individualsStore/individualsStore";

const QUERY_KEY = 'load-persons';

export function useLoadPersons() {
  const { personSearch } = useIndividualsStore();

  const loadPersons = async () => {
    try {
      const data = await personService.getPersons({ search: personSearch });
      return data;
    } catch (e) {
      console.error(e);
    }
  };

  const query = useQuery({ queryKey: [QUERY_KEY, personSearch], queryFn: loadPersons });
  return query;
}