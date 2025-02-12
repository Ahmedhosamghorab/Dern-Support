import { Pie } from 'react-chartjs-2';
import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
} from 'chart.js';
import fetchDetails from '../../utils/api/dailyDetails';
import Loader from '../Loader';

ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale);

export default function PieChart() {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetchDetails(setDetails);
  }, []);
  if (!details) {
    return <Loader />;
  }

  const data = {
    labels: ['individual', 'Businesses'],
    datasets: [
      {
        label: 'Users Dataset',
        data: [details.individual_count, details.businesses_count],
        backgroundColor: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)'],
        hoverOffset: 4,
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
        text: 'Users Roles',
      },
    },
  };

  return (
    <div className="max-md:w-full bg-black p-5">
      <h1 className="text-white font-bold text-3xl mb-5 text-center">User Roles</h1>
      <div className="w-full h-[400px] p-5 rounded-2xl flex justify-center bg-gray-800">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
}