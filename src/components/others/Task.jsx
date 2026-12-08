import React from 'react'

const Task = ({ data }) => {
    return (
        <div className="flex-1 flex gap-6 justify-between">

            <div className="bg-blue-800 h-1/5 w-1/4 text-white rounded-md flex flex-col justify-center px-8 gap-3 py-4">
                <h1 className='text-5xl font-bold'>{data.taskCounts.newTask}</h1>
                <h2 className='text-4xl font-bold'>New Task</h2>
            </div>

            <div className="bg-green-800 h-1/5 w-1/4 text-white rounded-md flex flex-col justify-center px-8 gap-3 py-4">
                <h1 className='text-5xl font-bold'>{data.taskCounts.completed}</h1>
                <h2 className='text-4xl font-bold'>Completed</h2>
            </div>

            <div className="bg-yellow-600 h-1/5 w-1/4 text-white rounded-md flex flex-col justify-center px-8 gap-3 py-4">
                <h1 className='text-5xl font-bold'>{data.taskCounts.active}</h1>
                <h2 className='text-4xl font-bold'>Accepted</h2>
            </div>

            <div className="bg-red-800 h-1/5 w-1/4 text-white rounded-md flex flex-col justify-center px-8 gap-3 py-4">
                <h1 className='text-5xl font-bold'>{data.taskCounts.failed}</h1>
                <h2 className='text-4xl font-bold'>Failed</h2>
            </div>
        </div>
    )
}

export default Task