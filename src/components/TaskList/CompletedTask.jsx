import React from 'react'

const CompletedTask = ({ data }) => {
    return (
        <div className='bg-green-700 py-4 px-4 text-white rounded-lg'>
            <div className="flex justify-between items-center">
                <h5 className='bg-red-800 px-2 py-1 rounded-sm text-sm'>{data.category}</h5>
                <p className='text-sm'>{data.taskDate}</p>
            </div>
            <div className="flex justify-between">
                <div>
                    <h1 className='text-3xl font-semibold '>{data.taskTitle}</h1>
                    <h2>{data.taskDescription}</h2>
                </div>
                <div className='flex gap-5'>
                    <button className='bg-blue-500 px-2 w-28 py-0.5 text-sm rounded-md active:scale-95 cursor-pointer font-semibold'>Complete</button>
                </div>
            </div>

        </div>
    )
}

export default CompletedTask