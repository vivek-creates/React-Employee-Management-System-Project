import React from 'react'

const FailedTask = ({ data }) => {
    return (
        <div className='bg-purple-400 py-4 px-4 text-white rounded-lg'>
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
                    <button className='bg-red-500 w-28 px-2 py-0.5 text-sm rounded-md active:scale-95 cursor-pointer font-semibold'>Failed</button>

                </div>
            </div>

        </div>
    )
}

export default FailedTask