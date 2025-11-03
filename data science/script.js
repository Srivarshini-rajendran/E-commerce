// Example sales data (in ₹ Lakhs)
const seasons = ["Winter", "Spring", "Summer", "Autumn"];
const sales = [48, 65, 95, 70]; // You can edit this data

// Calculate stats
const maxSale = Math.max(...sales);
const minSale = Math.min(...sales);
const totalSale = sales.reduce((a, b) => a + b, 0);

document.getElementById("maxSeason").innerText =
  seasons[sales.indexOf(maxSale)] + " (" + maxSale + "L)";
document.getElementById("minSeason").innerText =
  seasons[sales.indexOf(minSale)] + " (" + minSale + "L)";
document.getElementById("totalSales").innerText = totalSale + "L";

// Create chart
const ctx = document.getElementById("salesChart").getContext("2d");
new Chart(ctx, {
  type: "bar",
  data: {
    labels: seasons,
    datasets: [
      {
        label: "Sales (in ₹ Lakhs)",
        data: sales,
        backgroundColor: ["#60a5fa", "#34d399", "#facc15", "#f87171"],
        borderRadius: 8,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true, position: "top" },
      title: { display: true, text: "Seasonal Sales Distribution" },
    },
    scales: {
      y: { beginAtZero: true },
    },
  },
});
