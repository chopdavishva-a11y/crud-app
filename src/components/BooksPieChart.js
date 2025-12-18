import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const BooksPieChart = ({ books }) => {
  // category-wise count
  const categoryCount = {};

  books.forEach((book) => {
    categoryCount[book.category] = (categoryCount[book.category] || 0) + 1;
  });
  const data = {
    labels: Object.keys(categoryCount),
    datasets: [
      {
        label: "Books Count",
        data: Object.values(categoryCount),
        backgroundColor: [
          "#6366f1", // indigo
          "#22c55e", // green
          "#f97316", // orange
          "#ec4899", // pink
          "#0ea5e9", // sky
        ],
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-6 rounded-xl shadow">
      <h3 className="text-lg font-semibold mb-4">Category-wise Books 🥧</h3>
      <Pie data={data} />
    </div>
  );
};

export default BooksPieChart;
