import { Background } from "../../components/background/Background";
import { Box } from "../../components/box/Box";
import { Card } from "../../components/card/Card";
import { Table } from "../../components/table/Table";
import { useIndividualsTable } from "./hooks/individualsTable";
import IndividualsStyled from "./Individuals.styles";
import { SelectPerson } from "./components/selectPerson/SelectPerson";

import { useDatePickerInput } from "./hooks/datePickerInput";
import { DatePicker } from "./components/datePicker/DatePicker";
import { useInidividualsFilterLabels } from "./hooks/individualsFilterLabels";

export function Individuals() {
  const { data, isLoading, page, headers, setPage} = useIndividualsTable();
  const { startDateInput, endDateInput } = useDatePickerInput();
  const { searchLabel, startDateLabel, endDateLabel } = useInidividualsFilterLabels();

  return (
    <Background>
      <IndividualsStyled.container>
        <Box height="30%">
          <IndividualsStyled.filters>
            <Card title={searchLabel} width="30%">
              <SelectPerson />
            </Card>
            <Card title={startDateLabel} width="30%">
              <DatePicker {...startDateInput}/>
            </Card>
            <Card title={endDateLabel} width="30%">
              <DatePicker {...endDateInput}/>
            </Card>
          </IndividualsStyled.filters>
        </Box>
        <Table height="70%" data={data} page={page} headers={headers} isLoading={isLoading} setPage={setPage}/>
      </IndividualsStyled.container>
    </Background>
  )
}