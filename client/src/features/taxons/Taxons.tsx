import { Background } from "../../components/background/Background";
import { useTaxonsTableInput } from "./hooks/taxonsTableInput";
import TaxonsStyled from "./Taxons.styles";
import { Table } from "../../components/table/Table";

export function Taxons() {
  const { data, page, headers, isLoading, setPage  } = useTaxonsTableInput();

  return (
    <Background>
      <TaxonsStyled.container>
        <Table data={data} page={page} headers={headers} isLoading={isLoading} setPage={setPage} />
      </TaxonsStyled.container>
    </Background>
  );
}