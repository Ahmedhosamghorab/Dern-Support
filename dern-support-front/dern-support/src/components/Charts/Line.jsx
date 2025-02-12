import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// تسجيل المكونات اللازمة لChart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const data = {
  labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
  datasets: [
    {
      label: 'My First Dataset',
      data: [65, 59, 80, 81, 56, 55, 40],
      fill: false,
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1,
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Chart.js Line Chart Example',
    },
  },
};

export default function LineChart() {
  return (
    <div className="max-md:w-full bg-black  p-5">
      <h1 className="text-white font-bold text-3xl mb-5 text-center">Home</h1>
      <div className="w-full h-[400px] p-5 rounded-2xl flex justify-center bg-gray-800">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
