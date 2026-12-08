import React, { useContext } from 'react'
import Navbar from '../others/Navbar'
import AdminTaskCreate from '../others/AdminTaskCreate'
import AdminAllTAsk from '../others/AdminAllTAsk'



const AdminDashboard = ({ logoutHandle }) => {

    return (
        <div className='bg-gray-900 h-screen px-10'>
            <Navbar logoutHandle={logoutHandle} />
            <AdminTaskCreate />
            <AdminAllTAsk />
        </div>
    )
}

export default AdminDashboard