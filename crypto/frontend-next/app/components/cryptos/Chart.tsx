'use client';

import { useEffect, useRef } from "react";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import {
  Chart as ChartJS,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  CategoryScale,
} from "chart.js";
import { formatCurrency } from "@/app/src/utils";

ChartJS.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  Tooltip,
  CategoryScale
);

interface PricePoint {
  price: number;
  timestamp: string;
}

export default function Chart({ data }: { data: PricePoint[] }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current || data.length === 0) return;

    const chart = new ChartJS(canvasRef.current, {
      type: "line",
      data: {
        labels: data.map(d => format(new Date(d.timestamp), 'dd/MM/yyyy HH:mm', { locale: es })),
        datasets: [
          {
            label: "Precio USD",
            data: data.map(d => d.price),
            borderColor: "rgba(75, 192, 192, 1)",
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            pointBackgroundColor: "rgba(75, 192, 192, 1)",
            pointRadius: 0, // Sin puntos visibles
            pointHoverRadius: 7, // Solo aparecen al hacer hover
            tension: 0.3,
            borderWidth: 2,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false, // Oculta la leyenda
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${formatCurrency(context.parsed.y)}`;
              },
              title: function(context) {
                return context[0].label;
              }
            },
            displayColors: false,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleFont: { size: 14 },
            bodyFont: { size: 14 },
            padding: 12,
          },
        },
        scales: {
          y: {
            display: false, // Oculta el eje Y
            grid: {
              display: false,
            },
          },
          x: {
            display: false, // Oculta el eje X
            grid: {
              display: false,
            },
          },
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        },
        elements: {
          line: {
            tension: 0.4 
          }
        }
      },
    });

    return () => {
      chart.destroy();
    };
  }, [data]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}