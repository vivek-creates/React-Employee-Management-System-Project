import React, { useState } from 'react'

const Navbar = ({ data, logoutHandle }) => {
    const logoutHandles = () => {
        logoutHandle(null);
        localStorage.setItem("loggedInUser", "");
    }
    return (
        <div className='bg-gray-900  py-5 text-white flex justify-between items-center'>
            <h3 className='flex flex-col text-xl'>Hello, <span className='font-bold text-3xl'>user</span></h3>
            <button onClick={logoutHandles} className='bg-red-800 outline-none px-3 py-2 rounded-md hover:scale-95 cursor-pointer'>Log out</button>
        </div>
    )
}

export default Navbar