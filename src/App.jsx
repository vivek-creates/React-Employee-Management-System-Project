import { useContext, useEffect, useState } from "react";
import { Login } from "./components/auth/Login";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import EmployeeDashboard from "./components/dashboard/EmployeeDashboard";
import { setLocalStorage } from "./utils/LocalStorage";
import { AuthContext } from "./context/AuthProvider";


const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const [userData, setUserData] = useContext(AuthContext);

  useEffect(() => {
    const loggedUser = localStorage.getItem("loggedInUser");
    if (loggedUser) {
      setUser(loggedUser.role);
      setLoggedInUserData(loggedUser.data);
    }

  }, [])


  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    }

    else if (userData) {
      const employee = userData.find((e) => email == e.email && password == e.pass)
      if (employee) {
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "employee", data: employee }));
      }
    }
  }

  const logoutHandle = (logoutUser) => {
    setUser(logoutUser);
  }

  return (
    <div>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == "admin" ? < AdminDashboard logoutHandle={logoutHandle} /> : (user == "employee" ? <EmployeeDashboard logoutHandle={logoutHandle} data={loggedInUserData} /> : "")}

      {/* <EmployeeDashboard /> */}
      {/* <AdminDashboard /> */}
    </div>
  )
}

export default App;