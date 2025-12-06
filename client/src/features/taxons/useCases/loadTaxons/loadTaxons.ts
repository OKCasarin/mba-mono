import taxonsService from "../../services/taxons/taxonsService";
import { useQuery } from "@tanstack/react-query";
import { LoadTaxonsProps } from "./loadTaxons.types";

const QUERY_KEY = 'load-taxons';

export function useLoadTaxons({ page }: LoadTaxonsProps) {
  const loadTaxons = async () => {
    try {
      const data = await taxonsService.getTaxons({ page });
      return data;
    } catch (e) {
      console.error(e);
    }
  };

  const query = useQuery({ queryKey: [QUERY_KEY, page], queryFn: loadTaxons });
  return query;
}