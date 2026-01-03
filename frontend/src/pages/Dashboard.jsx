
import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

const Dashboard = () => {
  return (
    <div className='bg-gray-400 w-full h-full flex'>
      <Sidebar />

      <div className='w-full'>
        <Navbar />
        <div>
          {/* <Outlet /> */}
        </div>
      </div>

    </div>
  )
}

export default Dashboard
