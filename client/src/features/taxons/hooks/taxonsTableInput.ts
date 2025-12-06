import { useState } from "react";
import { useLoadTaxons } from "../useCases/loadTaxons/loadTaxons";
import { useTaxonsTableLabels } from "./taxonsTableLabels";
import { Taxon } from "../model/taxon";

export function useTaxonsTableInput() {
  const [page, setPage] = useState<number>(0);

  const { data, isFetching, isLoading } = useLoadTaxons({ page });
  const headers = useTaxonsTableLabels();

  return {
    data: convertToTableData(data ?? []),
    headers,
    isFetching,
    isLoading,
    page,
    setPage
  }
}

function convertToTableData(data: Array<Taxon>): Array<Array<string>> {
    return data.map((taxon) => [
      String(taxon.id),
      taxon.taxonRank,
      taxon.scientificName,
      taxon.parentName ?? '-'
    ]);
  }