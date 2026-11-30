import React from 'react'
import Adminheader from '../component/Adminheader'
import Sidebar from '../component/Sidebar'
import { ResponsiveContainer,BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,Pie, PieChart } from 'recharts'
import { generateMockData, RechartsDevtools } from '@recharts/devtools';
function Dashboard() {
  const data = generateMockData(6, 823);
  const data01 = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
  { name: 'Group D', value: 200 },
];
const data02 = [
  { name: 'A1', value: 100 },
  { name: 'A2', value: 300 },
  { name: 'B1', value: 100 },
  { name: 'B2', value: 80 },
  { name: 'B3', value: 40 },
  { name: 'B4', value: 30 },
  { name: 'B5', value: 50 },
  { name: 'C1', value: 100 },
  { name: 'C2', value: 200 },
  { name: 'D1', value: 150 },
  { name: 'D2', value: 50 },
];
  return (
    <>
      <Adminheader/>
      <div className="grid grid-cols-5">
        <div className="col-span-1">
          <Sidebar/>
        </div>
        <div className="col-span-4 p-5 md:p-10">
          <h1 className='text-2xl font-bold mb-8'>Dashboard</h1>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            <div className='bg-blue-600 text-white p-8 rounded-xl shadow text-center'>
              <h2 className='text-3xl font-bold'>Books</h2>
              <p className='mt-2 text-lg'>100+</p>
            </div>
            <div className='bg-green-600 text-white p-8 rounded-xl shadow text-center'>
              <h2 className='text-3xl font-bold'>Users</h2>
              <p className='mt-2 text-lg'>100+</p>
            </div>
            <div className='bg-orange-500 text-white p-8 rounded-xl shadow text-center'>
              <h2 className='text-3xl font-bold'>Employees</h2>
              <p className='mt-2 text-lg'>100+</p>
            </div>
          </div>
          {/* chart */}
           <div className='md:grid grid-cols-2 p-5 mt-10'>
 <div className='font-bold'>
book purchase ration
 </div>
 <div className='font-bold'>
growth ratio-(yearly)
 </div>
          </div>
          <div className='md:grid grid-cols-2 p-5 mt-10'>
 <div className='font-bold'>
{/*  */}
<ResponsiveContainer width={'300'} height={'300'}>
<BarChart
      
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid />
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend />
      <Bar fill="#8884d8" dataKey="x" radius={[10, 10, 0, 0]} />
      <Bar fill="#8884d8" dataKey="y" radius={[10, 10, 0, 0]} />
      <RechartsDevtools />
    </BarChart>
</ResponsiveContainer>
 </div>
 <div className='font-bold'>
<ResponsiveContainer width={'300'} height={'300'}>
<PieChart
      style={{ width: '100%', height: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
      responsive
    >
      <Pie
        data={data01}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius="50%"
        fill="#8884d8"
        stroke="white"
       
      />
      <Pie
        data={data02}
        dataKey="value"
        cx="50%"
        cy="50%"
        innerRadius="60%"
        outerRadius="80%"
        fill="#82ca9d"
        stroke="white"
        label
       
      />
      <Tooltip  />
      <RechartsDevtools />
    </PieChart>
</ResponsiveContainer>
 </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default Dashboard