import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider';

const AdminAllTAsk = () => {
    const [userData, setUserData] = useContext(AuthContext);
    return (
        <div className='mt-6 bg-gray-700 h-70 px-5 py-4 flex flex-col overflow-scroll gap-2'>
            <div className='flex  bg-red-400 justify-between text-black px-4 py-3 rounded-lg text-lg font-semibold'>
                <h2>Name</h2>
                <h2>active</h2>
                <h2>NewTask</h2>
                <h2>completed</h2>
                <h2>failed</h2>
            </div>

            {userData.map((e, idx) => {
                return (<div key={idx} className='flex border-2 border-emerald-400 justify-between items-center text-white px-4 py-3 rounded-lg'>
                    <h2 className=''>{e.firstName}</h2>
                    <h2 className=' text-blue-400'>{e.taskCounts.active}</h2>
                    <h2 className=' text-yellow-400'>{e.taskCounts.newTask}</h2>
                    <h2 className=' text-green-400'>{e.taskCounts.completed}</h2>
                    <h2 className=' text-red-400'>{e.taskCounts.failed}</h2>
                </div>)
            })}
        </div>
    )
}

export default AdminAllTAsk