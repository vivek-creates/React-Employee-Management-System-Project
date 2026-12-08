import React from 'react'
import Navbar from '../others/Navbar'
import Task from '../others/Task'
import TaskShowCard from '../others/TaskShowCard'

const EmployeeDashboard = ({ data, logoutHandle }) => {
    return (
        <div className='h-screen bg-gray-900 px-10 w-screen overflow-auto'>
            <Navbar data={data} logoutHandle={logoutHandle} />
            <Task data={data} />
            <TaskShowCard data={data} />
        </div>
    )
}

export default EmployeeDashboard