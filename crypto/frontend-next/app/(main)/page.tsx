"use client";
import Box from "@mui/material/Box";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { Checkbox, createTheme, ThemeProvider } from "@mui/material";
import { useCryptoSocket } from "../hooks/crypto/useCryptoSocket";
import Table from "../components/ui/Table";
import { CryptoUpdateData } from "../src/schema";
import { formatCurrency, formatPercentage } from '../src/utils'
import { useStore } from "../src/store";
import { useEffect } from "react";
import { dataCrypto } from "../src/data";
import Link from "next/link";
import { socketStore } from "../src/scketStore";

export default function Home() {

  const cryptoList = useStore((state) => state.cryptoList)
  const cryptoMyList = useStore((state) => state.cryptoMyList)
  const addCryptoList = useStore((state) => state.addCryptoList)
  const addMyCryptoList = useStore((state) => state.addMyCryptoList)

  const cryptoData = socketStore((state) => state.cryptoData)  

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
        <Link className="hover:text-cyan-400" href={`/${params.row.slug}`}>{params.row.name}</Link>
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
  
  useEffect(() => {
    addCryptoList(cryptoData)
  }, [cryptoData])

  return (
    <>
      <Table columns={columns} rows={cryptoList} />
    </>
  );
}
