"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { Checkbox, createTheme, IconButton, ThemeProvider } from "@mui/material";
import { CryptoUpdateData } from "@/app/src/schema";


const handleClick = (crypto: CryptoUpdateData) => {
  console.log(crypto);
};


const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#1e1e1e",
      paper: "#2e2e2e",
    },
    text: {
      primary: "#ffffff",
    },
  },
});

export default function Table({
  columns,
  rows,
}: {
  columns: any;
  rows: any;
}) {
  return (
    <ThemeProvider theme={darkTheme}>
      <Box sx={{ height: "100%", width: "100%", display: 'flex', flexDirection: 'column' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
              },
            },
          }}
          pageSizeOptions={[10]}
          //checkboxSelection
          disableRowSelectionOnClick
          getRowId={(row) => row.id}
        />
      </Box>
    </ThemeProvider>
  );
}
