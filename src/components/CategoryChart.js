import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const CategoryChart = ({ books, categories }) => {
  const dataMap = {};

  categories.forEach((cat) => {
    dataMap[cat.name] = 0;
  });

  books.forEach((book) => {
    const cat = categories.find((c) => c.id === book.categoryId);
    if (cat) dataMap[cat.name]++;
  });

  const data = {
    labels: Object.keys(dataMap),
    datasets: [
      {
        data: Object.values(dataMap),
        backgroundColor: [
          "#6366f1",
          "#22c55e",
          "#f97316",
          "#ec4899",
          "#0ea5e9",
        ],
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
      <h3 className="font-semibold mb-4">Category Analytics 📊</h3>
      <Pie data={data} />
    </div>
  );
};

export default CategoryChart;
