import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import axios from 'axios';

const ChartPie = () => {
  const chartRef = useRef(null);
  const [chartInstance, setChartInstance] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/budget')
      .then(res => {
        const labels = res.data.myBudget.map(item => item.title);
        const data = res.data.myBudget.map(item => item.budget);

        const chartData = {
          labels,
          datasets: [
            {
              data,
              backgroundColor: [
                '#ffcd56','#ff6384','#36a2eb','#fd6b19','#4bc0c0','#9966ff','#ff9f40'
              ]
            }
          ]
        };

        if (chartInstance) {
          chartInstance.destroy(); // Remove previous chart
        }

        const newChartInstance = new Chart(chartRef.current, {
          type: 'pie',
          data: chartData
        });

        setChartInstance(newChartInstance);
      })
      .catch(err => console.error(err));
  }, []); // Runs once

  return <canvas ref={chartRef} width="400" height="400" />;
};

export default ChartPie;
