import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Table from "../ui/Table";
import { formatCurrency, formatPercentage } from "@/app/src/utils";
import { CryptoUpdateData } from "@/app/src/schema";
import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { Checkbox } from "@mui/material";
import { useStore } from "@/app/src/store";
import { dataCrypto } from "@/app/src/data";
import Link from "next/link";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: '100%',
  bgcolor: "background.paper",
  border: "solid #000",
  boxShadow: 24,
  p: 0,
};

export default function ModalTable({
  handleOpen,
  handleClose,
  open,
}: {
  handleOpen: () => void;
  handleClose: () => void;
  open: boolean;
}) {

  const cryptoMyList = useStore((state) => state.cryptoMyList)
  const cryptoList = useStore((state) => state.cryptoList)
  const addMyCryptoList = useStore((state) => state.addMyCryptoList)

  const findCryptoId = (id: number) => !!cryptoMyList.find((item) => item === id)

  const columns: GridColDef<CryptoUpdateData>[] = [
      {
        field: "actions",
        type: "actions",
        headerName: "",
        width: 60,
        renderCell: (params: GridRenderCellParams) => <Checkbox 
          size="small" 
          onChange={() => addMyCryptoList(params.row.id)}
          checked={findCryptoId(params.row.id)}  
        />,
      },
      {
        field: "logoUrl",
        headerName: "Logo",
        width: 80,
        renderCell: (params) => (
          <img 
            src={params.value} 
            alt={params.row.name}
            style={{ width: 30, height: 30 }}
          />
        ),
        sortable: false,
        filterable: false,
      },
      {
        field: "name",
        headerName: "Nombre",
        width: 180,
        editable: false,
        renderCell: (params) => (
        <Link onClick={handleClose} className="hover:text-cyan-400" href={`/${params.row.slug}`}>{params.row.name}</Link>
        )
      },
      {
        field: "symbol",
        headerName: "Símbolo",
        width: 100,
        editable: false,
      },
      {
        field: "priceHistory.priceUsd",
        headerName: "Precio USD",
        width: 120,
        type: "number",
        renderCell: (params: GridRenderCellParams) =>(
          <>{formatCurrency(params.row.priceHistory.priceUsd)}</>
        ),
      },
      {
        field: "priceHistory.volume_24h",
        headerName: "Volumen 24h",
        width: 150,
        type: "number",
        renderCell: (params: GridRenderCellParams) =>(
          <>{formatCurrency(params.row.priceHistory.volume_24h)}</>
        ),
      },
      {
        field: "priceHistory.percent_change_1h",
        headerName: "1h %",
        width: 100,
        type: "number",
        renderCell: (params: GridRenderCellParams<CryptoUpdateData>) => (
          <span style={{ 
            color: params.row.priceHistory.percent_change_1h >= 0 ? '#4CAF50' : '#F44336',
            fontWeight: 500 
          }}>
            {formatPercentage(params.row.priceHistory.percent_change_1h)}
          </span>
        ),
      },
      {
        field: "priceHistory.percent_change_24h",
        headerName: "24h %",
        width: 100,
        type: "number",
        renderCell: (params: GridRenderCellParams<CryptoUpdateData>) => (
          <span style={{ 
            color: params.row.priceHistory.percent_change_24h >= 0 ? '#4CAF50' : '#F44336',
            fontWeight: 500 
          }}>
            {formatPercentage(params.row.priceHistory.percent_change_24h)}
          </span>
        ),
      },
      {
        field: "priceHistory.percent_change_7d",
        headerName: "7d %",
        width: 100,
        type: "number",
        renderCell: (params: GridRenderCellParams<CryptoUpdateData>) => (
          <span style={{ 
            color: params.row.priceHistory.percent_change_7d >= 0 ? '#4CAF50' : '#F44336',
            fontWeight: 500 
          }}>
            {formatPercentage(params.row.priceHistory.percent_change_7d)}
          </span>
        ),
      },
      {
        field: "priceHistory.percent_change_30d",
        headerName: "30d %",
        width: 100,
        type: "number",
        renderCell: (params: GridRenderCellParams<CryptoUpdateData>) => (
          <span style={{ 
            color: params.row.priceHistory.percent_change_30d >= 0 ? '#4CAF50' : '#F44336',
            fontWeight: 500 
          }}>
            {formatPercentage(params.row.priceHistory.percent_change_30d)}
          </span>
        ),
      },
      {
        field: "priceHistory.percent_change_60d",
        headerName: "60d %",
        width: 100,
        type: "number",
        renderCell: (params: GridRenderCellParams<CryptoUpdateData>) => (
          <span style={{ 
            color: params.row.priceHistory.percent_change_60d >= 0 ? '#4CAF50' : '#F44336',
            fontWeight: 500 
          }}>
            {formatPercentage(params.row.priceHistory.percent_change_60d)}
          </span>
        ),
      },
      {
        field: "priceHistory.percent_change_90d",
        headerName: "90d %",
        width: 100,
        type: "number",
        renderCell: (params: GridRenderCellParams<CryptoUpdateData>) => (
          <span style={{ 
            color: params.row.priceHistory.percent_change_90d >= 0 ? '#4CAF50' : '#F44336',
            fontWeight: 500 
          }}>
            {formatPercentage(params.row.priceHistory.percent_change_90d)}
          </span>
        ),
      },
      {
        field: "priceHistory.volume_change_24h",
        headerName: "Vol Change 24h",
        width: 150,
        type: "number",
        renderCell: (params: GridRenderCellParams<CryptoUpdateData>) => (
          <span style={{ 
            color: params.row.priceHistory.volume_change_24h >= 0 ? '#4CAF50' : '#F44336',
            fontWeight: 500 
          }}>
            {formatPercentage(params.row.priceHistory.volume_change_24h)}
          </span>
        ),
      },
    ];

  return (
    <div>
      <button
        onClick={handleOpen}
        className="bg-green-500 text-white font-bold py-2 px-4 rounded hover:bg-green-600"
      >
        Mis Cryptos
      </button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Table columns={columns} rows={cryptoList.filter((crypto) => cryptoMyList.includes(crypto.id))}/>
        </Box>
      </Modal>
    </div>
  );
}
