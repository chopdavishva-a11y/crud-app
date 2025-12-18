import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

const BooksChart = ({ books }) => {
  const data = {
    labels: books.map((b) => b.title),
    datasets: [
      {
        label: "Book Price (₹)",
        data: books.map((b) => Number(b.price)),
        backgroundColor: "rgba(99, 102, 241, 0.7)", // indigo
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-6 rounded-xl shadow">
      <h3 className="text-lg font-semibold mb-4">
        Books Price Chart 📊
      </h3>
      <Bar data={data} options={options} />
    </div>
  );
};

export default BooksChart;
