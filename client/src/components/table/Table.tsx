import { CircularProgress, Table as MuiTable, TableBody, TableContainer, TableHead, TableRow } from "@mui/material";
import { TableProps } from "./Table.types";
import { Box } from "../box/Box";
import TableStyled from "./Table.styles";
import TableCellStyled from "./components/TableCell/TableCell.styles";
import { TableCell } from "./components/TableCell/TableCell";
import { Pagination } from "./components/pagination/Pagination";

export function Table({ data, headers, height, isLoading, page, setPage }: TableProps) {
  return (
    <TableContainer component={({ children }) => <Box height={height}>{children}</Box>}>
      {isLoading ? 
        <TableStyled.loading>
          <CircularProgress color="inherit" />
        </TableStyled.loading>
        :
        <>
          <MuiTable>
            <TableHead>
              {headers.map((header) => <TableCell>{header}</TableCell>)}
            </TableHead>
            <TableBody>
              {data.map((row) => <TableRow>
                {row.map((value) => <TableCell>{value}</TableCell>)}
              </TableRow>)}
            </TableBody>
          </MuiTable>
          <Pagination page={page} setPage={setPage}/>
        </>}
    </TableContainer>
  )
}