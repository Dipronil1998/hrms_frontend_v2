import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement } from 'chart.js';
import { Typography, Box, Flex } from '../ppui';



// Register required Chart.js components
ChartJS.register(ArcElement);

const DoughnutChart = () => {
  const data = {
    labels: ['Present', 'Late', 'Permission', 'Absent'], // Labels for the bottom portion
    datasets: [
      {
        data: [59, 21, 2, 15],
        backgroundColor: [
          '#4CAF50',
          '#0A1D56',
          '#ffc107',
          '#e86c78',
        ],
        hoverBackgroundColor: [
          '#45A049',
          '#0A1D56',
          '#ffc107',
          '#e86c78',
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hide the legend
      },
      tooltip: {
        enabled: false, // Disable tooltips
      },
    },
    cutout: '70%', // Creates the donut effect
    rotation: -90, // Start at the top
    circumference: 180, // Show only the top half
  };

  return (
    <div style={{ width: '100%', height: '250px', margin: '0 auto', position: 'relative' }}>
      {/* <Speedometer> */}
        <Doughnut data={data} options={options} />
        <div
          style={{
            position: 'absolute',
            top: '76%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Typography color="primary" variant="h6" strong mb="0" align="center">
            Total Attendance
          </Typography>
          <Typography color="primary" variant="h4" strong align="center">122</Typography>
        </div>
        <Box>
          <Flex justifyContent="space-between">
            <Flex alignItem="center" gap={4}>
              <Typography align="end" variant="h5" strong mb="4" color="success">
                ■
              </Typography>
              <Typography align="end" variant="body2" strong mb="0">
                Present
              </Typography>
            </Flex>
            <Typography align="end" variant="body2" strong >
              59%
            </Typography>
          </Flex>
          <Flex justifyContent="space-between">
            <Flex alignItem="center" gap={4}>
              <Typography align="end" variant="h5" strong mb="4" color="primary">
                ■
              </Typography>
              <Typography align="end" variant="body2" strong mb="0">
                Late
              </Typography>
            </Flex>
            <Typography align="end" variant="body2" strong >
              59%
            </Typography>
          </Flex>
          <Flex justifyContent="space-between">
            <Flex alignItem="center" gap={4}>
              <Typography align="end" variant="h5" strong mb="4" color="warning">
                ■
              </Typography>
              <Typography align="end" variant="body2" strong mb="0">
                Permission
              </Typography>
            </Flex>
            <Typography align="end" variant="body2" strong >
              59%
            </Typography>
          </Flex>
          <Flex justifyContent="space-between">
            <Flex alignItem="center" gap={4}>
              <Typography align="end" variant="h5" strong mb="4" color="danger">
                ■
              </Typography>
              <Typography align="end" variant="body2" strong mb="0">
                Absent
              </Typography>
            </Flex>
            <Typography align="end" variant="body2" strong >
              59%
            </Typography>
          </Flex>
        </Box>
      {/* </Speedometer> */}
    </div>
  );
};

export default DoughnutChart;
