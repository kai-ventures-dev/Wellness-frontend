import React from 'react';
import { Link } from 'react-router-dom';
import { FaWalking } from "react-icons/fa";
import { FaRegLaughBeam } from "react-icons/fa";
import { SlEnergy } from "react-icons/sl";
import { HiLightBulb } from "react-icons/hi";
import {Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend} from 'chart.js';
import { Chart } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const HealthActionTracking = () => {
  const chartData = {
    labels: ['Apr 09', '10', '12', '14', '16', '18', '20', '22'],
    datasets: [
      {
        type: 'line',
        label: 'Glucose',
        data: [140, 120, 150, 135, 160, 120, 175, 210],
        borderColor: '#FFA500',
        backgroundColor: '#FFA500',
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: '#FFA500',
      },
      {
        type: 'line',
        label: 'High Reading',
        data: [null, null, 160, 165, null, null, 175, null],
        borderColor: '#FF4444',
        backgroundColor: '#FF4444',
        borderWidth: 0,
        pointRadius: 6,
        pointBackgroundColor: '#FF4444',
      },
      {
        type: 'bar',
        label: 'Exercise',
        data: [null, 30, 45, null, null, 35, 50, null],
        backgroundColor: '#90EE90',
        barThickness: 15,
        borderRadius: 5,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: false,
        min: 100,
        max: 260,
        grid: {
          drawBorder: false,
          color: '#E5E5E5',
        },
        ticks: {
          stepSize: 40,
          font: {
            size: 12
          }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 12
          }
        }
      }
    },
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
          boxWidth: 8,
          boxHeight: 8,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    }
  };

  return (
    <>
     
    <h4 className="text-xl font-semibold m-4">Health Action Tracking</h4>
    <div className="max-w-7xl mt-4 mx-auto bg-white rounded-xl overflow-hidden space-y-4">
    <div className="menu-container my-3">
  <ul className="flex space-x-14" style={{textDecoration:'none', color:'gray'}}>
    <li><Link to="/" style={{textDecoration:'none', color:'gray'}}>Track Actions</Link></li>
    <li><Link to="/activities" style={{textDecoration:'none',color:'gray'}}>View Activities</Link></li>
    <li><Link to="/impact" style={{textDecoration:'none', color:'black', fontWeight:'bold'}}>Impact Analysis</Link></li>
  </ul>
    </div>
    <hr/>
    <div className='flex items-center justify-between'>
    <h5 className="text-xl font-semibold mx-4">Health Metrics</h5>
    <button className="text-gray-400 bg-white mx-4 font-medium border border-gray-300 px-3 h-12 text-center inline-flex items-center" style={{borderRadius:'30px'}} type="button">Last Week
    <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
    </svg>
    </button>
    </div>
    <div className="grid grid-cols-4 gap-4 px-4">

    <div className="bg-white p-2 rounded-3xl h-26 border-1 border-gray-300">
    <div className='text-gray-500 font-semibold'>Glucose Average</div>
    <div className='font-semibold text-2xl my-1'>156 mg/dl</div>
    <div className='text-red-600'>12% since last month</div>
    </div>
    <div className="bg-white p-2 rounded-3xl h-26 border-1 border-gray-300">
    <div className='text-gray-500 font-semibold'>Activity Minutes</div>
    <div className='font-semibold text-2xl my-1'>186</div>
    <div className='text-green-600'>23% since last month</div>
    </div>
    <div className="bg-white p-2 rounded-3xl h-26 border-1 border-gray-300">
    <div className='text-gray-500 font-semibold'>Glucose Average</div>
    <div className='font-semibold text-2xl my-1'>38 mg/dL</div>
    <div className='text-green-600'>5% since last month</div>
    </div>
    <div className="bg-white p-2 rounded-3xl h-26 border-1 border-gray-300">
    <div className='text-gray-500 font-semibold'>Average Energy</div>
    <div className='font-semibold text-2xl my-1'>Medium</div>
    <div className='text-green-600'>Improving Trend</div>
    </div>
</div>
    <div className="text-xl font-semibold mt-4 m-4">Glucose VS Exercise</div>
    <div className="px-4">
        <div className="bg-white p-1 rounded-lg border border-gray-200 shadow-sm" style={{ height: '400px' }}>
          <Chart type='bar' options={chartOptions} data={chartData} />
        </div>
      </div>

  <div className="text-xl font-semibold mt-4 m-4">Correlations</div>
 <div className="grid grid-cols-3 gap-4 px-4">
    <div className="bg-white p-2 rounded-3xl h-26 border-1 border-gray-300 flex">
    <div className='w-1/5'><FaWalking className='text-blue-400 bg-blue-200  p-2 h-12 w-12 rounded-full my-4 mx-2'/></div>
    <div className='w-4/5'>
    <div className='text-black font-semibold text-xl my-1'>Exercise & Glucose</div>
    <div className='text-gray-500'>30+ min exercise reduces glucose <br/>by avg. 18%</div>
    </div>
    </div>

     <div className="bg-white p-2 rounded-3xl h-26 border-1 border-gray-300 flex">
    <div className='w-1/5'><FaRegLaughBeam  className='text-blue-400 bg-blue-200  p-2 h-12 w-12 rounded-full my-4 mx-2'/></div>
    <div className='w-4/5'>
    <div className='text-black font-semibold text-xl my-1'>Mood & Activity</div>
    <div className='text-gray-500'>Better mood on days with physical <br/>activity</div>
    </div>
    </div>
     <div className="bg-white p-2 rounded-3xl h-26 border-1 border-gray-300 flex">
    <div className='w-1/5'><SlEnergy className='text-blue-400 bg-blue-200  p-2 h-12 w-12 rounded-full my-4 mx-2'/></div>
    <div className='w-4/5'>
    <div className='text-black font-semibold text-xl my-1'>Energy & Sleep Quality</div>
    <div className='text-gray-500'>Energy levels improve with <br/>consistent sleep</div>
    </div>
    </div>
    </div>

    <div className="text-xl font-semibold mt-4 m-4 ">AI Insights</div>
    <div className=" p-2 mx-4 my-4 rounded-3xl h-26 border-1 border-gray-300 bg-sky-100 flex">
    <div className='w-[10%] flex justify-center'><HiLightBulb  className='text-blue-400 bg-blue-200  p-2 h-12 w-12 rounded-full my-4 mx-2'/></div>
    <div className='w-[90%]'>
    <div className='text-black font-semibold text-lg my-1'>Pattern Detected</div>
    <div className='text-gray-500 text-md'>Your glucose levels are consistently lower after afternoon exercise sessions
      compared to morning workouts. Consider scheduling more <br/>activities in the 2-5 PM window for optimal glucose management.</div>
    </div>
    </div>
    </div>

    </>
  );
};

export default HealthActionTracking;