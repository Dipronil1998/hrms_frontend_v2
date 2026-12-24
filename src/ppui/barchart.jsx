// BarChart.js
import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

const BarChart = () => {
  const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const data = {
    labels: labels,
    datasets: [
      {
        label: 'Salary Overview',
        data: [65, 59, 80, 81, 56, 55, 40,80, 81, 56, 55, 40],
        backgroundColor: [
          '#0A1D56',
          '#ffc107',
          '#28a745',
          '#e86c78',
          '#4c73f2',
          '#ff9100',
          '#475467',
          '#D0D5DD',
          '#d234d2',
          '#05fbe2',
          '#9a4bd3',
          '#fd4040',
        ],
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default BarChart;
