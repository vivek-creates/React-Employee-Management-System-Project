import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider';

const AdminTaskCreate = () => {
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDate, setTaskDate] = useState('');
    const [taskAssign, setTaskAssign] = useState('');
    const [category, setCategory] = useState('');
    const [taskDescription, setTaskDescription] = useState('');
    const [newTask, setNewTask] = useState([]);

    const [userData, setUserData] = useContext(AuthContext);

    const submitHandler = (e) => {
        e.preventDefault();
        setNewTask({
            taskTitle, taskAssign, taskDate, category, taskDescription, "active": true,
            "completed": false,
            "newTask": false,
            "failed": false,
        })

        const data = userData;
        console.log(data)

        data.forEach((elem) => {
            if (elem.firstName == taskAssign) {
                elem.taskCounts.active += 1;
                elem.tasks.push(newTask)
            }
        })

        setUserData(data);

        console.log(data);

        setTaskAssign('');
        setTaskCategory('');
        setTaskDate('');
        setTaskTitle('');
        setTaskDescription('');
    }
    return (
        <form onSubmit={(e) => {
            submitHandler(e)
        }} className='h-1/2 flex px-4 py-5 justify-between text-white  bg-gray-700'>
            <div className='w-[40%] flex flex-col gap-5'>
                <div className='flex flex-col'>
                    <label >Task Title</label>
                    <input type="text" placeholder='Make a UI design'
                        className='bg-gray-300 px-2 py-3 rounded-md mt-1.5 outline-none text-black'
                        value={taskTitle}
                        onChange={(e) => {
                            setTaskTitle(e.target.value)
                        }} />
                </div>

                <div className='flex flex-col'>
                    <label htmlFor="">Date</label>
                    <input type="date" placeholder='dd/mm/yyyy'
                        className='bg-gray-300 px-2 py-3 rounded-md mt-1.5 outline-none  text-black'
                        value={taskDate}
                        onChange={(e) => {
                            setTaskDate(e.target.value);
                        }} />
                </div>

                <div className='flex flex-col'>
                    <label htmlFor="">Asign to</label>
                    <input type="text" placeholder='Employee name'
                        className='bg-gray-300 px-2 py-3 rounded-md mt-1.5 outline-none  text-black'
                        value={taskAssign}
                        onChange={(e) => {
                            setTaskAssign(e.target.value);
                        }} />
                </div>

                <div className='flex flex-col'>
                    <label htmlFor="">Category</label>
                    <input type="text" placeholder='Design, Dev, etc'
                        className='bg-gray-300 px-2 py-3 rounded-md mt-1.5 outline-none  text-black'
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value);
                        }} />
                </div>
            </div>

            <div className='w-[40%] flex flex-col gap-5'>
                <div className='flex flex-col'>
                    <label htmlFor="">Discription</label>
                    <textarea name="" id="" rows={10}
                        className='bg-gray-300 px-2 py-3 rounded-md mt-1.5 outline-none  text-black'
                        value={taskDescription}
                        onChange={(e) => {
                            setTaskDescription(e.target.value);
                        }}
                    ></textarea>
                </div>

                <button className='bg-red-800 py-3 rounded-lg hover:scale-95 outline-none'>Create Task</button>
            </div>
        </form>
    )
}

export default AdminTaskCreate