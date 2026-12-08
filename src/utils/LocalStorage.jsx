const employees = [
    {
        "id": 1,
        "firstName": "Rahul",
        "email": "emp1@gmail.com",
        "pass": "123",
        "taskCounts": {
            "active": 2,
            "newTask": 1,
            "completed": 1,
            "failed": 0
        },
        "tasks": [
            {
                "taskNumber": "active1",
                "active": true,
                "completed": false,
                "newTask": false,
                "failed": false,
                "taskTitle": "Design Login Page",
                "taskDescription": "Create a responsive login page using React and Tailwind CSS.",
                "taskDate": "2026-12-08",
                "category": "Design"
            },
            {
                "taskNumber": "active2",
                "active": true,
                "completed": false,
                "newTask": false,
                "failed": false,
                "taskTitle": "Build Dashboard",
                "taskDescription": "Develop an interactive employee dashboard.",
                "taskDate": "2026-12-09",
                "category": "Development"
            },
            {
                "taskNumber": "newTask1",
                "active": false,
                "completed": false,
                "newTask": true,
                "failed": false,
                "taskTitle": "Create Profile Section",
                "taskDescription": "Add an employee profile section with editable details.",
                "taskDate": "2026-12-10",
                "category": "Development"
            },
            {
                "taskNumber": "completed1",
                "active": false,
                "completed": true,
                "newTask": false,
                "failed": false,
                "taskTitle": "Create Navbar",
                "taskDescription": "Build a responsive navigation bar.",
                "taskDate": "2026-12-05",
                "category": "Design"
            }
        ]
    },
    {
        "id": 2,
        "firstName": "Aman",
        "email": "emp2@gmail.com",
        "pass": "123",
        "taskCounts": {
            "active": 1,
            "newTask": 2,
            "completed": 2,
            "failed": 0
        },
        "tasks": [
            {
                "taskNumber": "active1",
                "active": true,
                "completed": false,
                "newTask": false,
                "failed": false,
                "taskTitle": "Implement Authentication",
                "taskDescription": "Implement login and logout functionality.",
                "taskDate": "2026-12-08",
                "category": "Development"
            },
            {
                "taskNumber": "newTask1",
                "active": false,
                "completed": false,
                "newTask": true,
                "failed": false,
                "taskTitle": "Add Search Functionality",
                "taskDescription": "Add search functionality to filter employee records.",
                "taskDate": "2026-12-11",
                "category": "Development"
            },
            {
                "taskNumber": "newTask2",
                "active": false,
                "completed": false,
                "newTask": true,
                "failed": false,
                "taskTitle": "Prepare Documentation",
                "taskDescription": "Write technical documentation for the application.",
                "taskDate": "2026-12-12",
                "category": "Documentation"
            },
            {
                "taskNumber": "completed1",
                "active": false,
                "completed": true,
                "newTask": false,
                "failed": false,
                "taskTitle": "Create Registration Form",
                "taskDescription": "Design and implement an employee registration form.",
                "taskDate": "2026-12-03",
                "category": "Design"
            },
            {
                "taskNumber": "completed2",
                "active": false,
                "completed": true,
                "newTask": false,
                "failed": false,
                "taskTitle": "Build Footer",
                "taskDescription": "Create a reusable footer component.",
                "taskDate": "2026-12-04",
                "category": "Design"
            }
        ]
    },
    {
        "id": 3,
        "firstName": "Priya",
        "email": "emp3@gmail.com",
        "pass": "123",
        "taskCounts": {
            "active": 3,
            "newTask": 1,
            "completed": 1,
            "failed": 1
        },
        "tasks": [
            {
                "taskNumber": "active1",
                "active": true,
                "completed": false,
                "newTask": false,
                "failed": false,
                "taskTitle": "Develop Profile Page",
                "taskDescription": "Create a user profile page with editable information.",
                "taskDate": "2026-12-09",
                "category": "Development"
            },
            {
                "taskNumber": "active2",
                "active": true,
                "completed": false,
                "newTask": false,
                "failed": false,
                "taskTitle": "Create Admin Panel",
                "taskDescription": "Develop an admin panel for managing employees.",
                "taskDate": "2026-12-10",
                "category": "Development"
            },
            {
                "taskNumber": "active3",
                "active": true,
                "completed": false,
                "newTask": false,
                "failed": false,
                "taskTitle": "Design Task Cards",
                "taskDescription": "Design reusable cards to display employee tasks.",
                "taskDate": "2026-12-11",
                "category": "Design"
            },
            {
                "taskNumber": "newTask1",
                "active": false,
                "completed": false,
                "newTask": true,
                "failed": false,
                "taskTitle": "Add Notifications",
                "taskDescription": "Implement notifications for task updates.",
                "taskDate": "2026-12-12",
                "category": "Development"
            },
            {
                "taskNumber": "completed1",
                "active": false,
                "completed": true,
                "newTask": false,
                "failed": false,
                "taskTitle": "Design Landing Page",
                "taskDescription": "Create an attractive landing page.",
                "taskDate": "2026-12-04",
                "category": "Design"
            },
            {
                "taskNumber": "failed1",
                "active": false,
                "completed": false,
                "newTask": false,
                "failed": true,
                "taskTitle": "Fix Responsive Layout",
                "taskDescription": "Resolve mobile responsiveness issues.",
                "taskDate": "2026-12-01",
                "category": "Design"
            }
        ]
    },
    {
        "id": 4,
        "firstName": "Rohit",
        "email": "emp4@gmail.com",
        "pass": "123",
        "taskCounts": {
            "active": 0,
            "newTask": 2,
            "completed": 2,
            "failed": 1
        },
        "tasks": [
            {
                "taskNumber": "newTask1",
                "active": false,
                "completed": false,
                "newTask": true,
                "failed": false,
                "taskTitle": "Optimize Website",
                "taskDescription": "Improve website loading speed and performance.",
                "taskDate": "2026-12-10",
                "category": "Optimization"
            },
            {
                "taskNumber": "newTask2",
                "active": false,
                "completed": false,
                "newTask": true,
                "failed": false,
                "taskTitle": "Create Task Filters",
                "taskDescription": "Add filters based on task category and status.",
                "taskDate": "2026-12-11",
                "category": "Development"
            },
            {
                "taskNumber": "completed1",
                "active": false,
                "completed": true,
                "newTask": false,
                "failed": false,
                "taskTitle": "Create Footer Section",
                "taskDescription": "Build a reusable footer component.",
                "taskDate": "2026-12-05",
                "category": "Design"
            },
            {
                "taskNumber": "completed2",
                "active": false,
                "completed": true,
                "newTask": false,
                "failed": false,
                "taskTitle": "Design Dashboard",
                "taskDescription": "Complete the initial dashboard UI design.",
                "taskDate": "2026-12-06",
                "category": "Design"
            },
            {
                "taskNumber": "failed1",
                "active": false,
                "completed": false,
                "newTask": false,
                "failed": true,
                "taskTitle": "Database Connection",
                "taskDescription": "Resolve database connection errors.",
                "taskDate": "2026-12-02",
                "category": "Backend"
            }
        ]
    },
    {
        "id": 5,
        "firstName": "Sneha",
        "email": "emp5@gmail.com",
        "pass": "123",
        "taskCounts": {
            "active": 2,
            "newTask": 2,
            "completed": 1,
            "failed": 2
        },
        "tasks": [
            {
                "taskNumber": "active1",
                "active": true,
                "completed": false,
                "newTask": false,
                "failed": false,
                "taskTitle": "Develop Task Management",
                "taskDescription": "Build functionality to create and manage employee tasks.",
                "taskDate": "2026-12-09",
                "category": "Development"
            },
            {
                "taskNumber": "active2",
                "active": true,
                "completed": false,
                "newTask": false,
                "failed": false,
                "taskTitle": "Implement API",
                "taskDescription": "Integrate APIs for employee task management.",
                "taskDate": "2026-12-10",
                "category": "Backend"
            },
            {
                "taskNumber": "newTask1",
                "active": false,
                "completed": false,
                "newTask": true,
                "failed": false,
                "taskTitle": "Add Task Reports",
                "taskDescription": "Generate reports showing employee task progress.",
                "taskDate": "2026-12-12",
                "category": "Development"
            },
            {
                "taskNumber": "newTask2",
                "active": false,
                "completed": false,
                "newTask": true,
                "failed": false,
                "taskTitle": "Create Settings Page",
                "taskDescription": "Build an application settings page.",
                "taskDate": "2026-12-13",
                "category": "Design"
            },
            {
                "taskNumber": "completed1",
                "active": false,
                "completed": true,
                "newTask": false,
                "failed": false,
                "taskTitle": "Design Admin Panel",
                "taskDescription": "Complete the admin panel UI design.",
                "taskDate": "2026-12-06",
                "category": "Design"
            },
            {
                "taskNumber": "failed1",
                "active": false,
                "completed": false,
                "newTask": false,
                "failed": true,
                "taskTitle": "Test Login Functionality",
                "taskDescription": "Identify and fix bugs in the login workflow.",
                "taskDate": "2026-12-02",
                "category": "Testing"
            },
            {
                "taskNumber": "failed2",
                "active": false,
                "completed": false,
                "newTask": false,
                "failed": true,
                "taskTitle": "Fix Notification Bug",
                "taskDescription": "Resolve notification delivery issues.",
                "taskDate": "2026-12-03",
                "category": "Testing"
            }
        ]
    }
]




const admin = [{
    "id": 1,
    "firstName": "Admin",
    "email": "admin@me.com",
    "pass": "123"
}]

export const setLocalStorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("admin", JSON.stringify(admin));
}

export const getLocalStorage = () => {
    const employeesData = JSON.parse(localStorage.getItem("employees",));
    const adminData = JSON.parse(localStorage.getItem("admin"));
    return { employeesData, adminData };

}
