// Create the bar chart
const chart = new Chart(progressChartCtx, {
  type: 'bar', // Chart type
  data: {
    labels: [], // Activity names (added later)
    datasets: [{
      label: 'Check-ins',
      data: [], // Number of check-ins (filled later)
      backgroundColor: 'rgba(0, 153, 255, 0.6)'
    }]
  },
  options: {
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 } // show 1, 2, 3... not 0.5, 1.5 etc
      }
    }
  }
});

// Function to update chart data based on activity history
function updateChart() {
  chart.data.labels = activities.map(a => a.name); // Set activity names
  chart.data.datasets[0].data = activities.map(a => a.history.length); // Set number of check-ins
  chart.update(); // Refresh the chart
}
