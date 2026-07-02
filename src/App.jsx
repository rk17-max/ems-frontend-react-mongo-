import { useEffect, useState } from "react";
import "./App.css";

function App() {
const [employees, setEmployees] = useState([]);
const [editId, setEditId] = useState(null);

const [formData, setFormData] = useState({
name: "",
department: "",
salary: "",
});

const [searchTerm, setSearchTerm] = useState("");
const [departmentFilter, setDepartmentFilter] = useState("");

const API_URL = "https://ems-backend-mongo.vercel.app/employees";

// FETCH EMPLOYEES
const getEmployees = async () => {
try {
const response = await fetch(API_URL);
const data = await response.json();
setEmployees(data);
} catch (error) {
console.error("Error fetching employees:", error);
}
};

useEffect(() => {
getEmployees();
}, []);

// HANDLE INPUT
const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
};

// ADD OR UPDATE EMPLOYEE
const addEmployee = async (e) => {
e.preventDefault();


try {
  if (editId) {
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        salary: Number(formData.salary),
      }),
    });

    setEditId(null);
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        salary: Number(formData.salary),
      }),
    });
  }

  setFormData({
    name: "",
    department: "",
    salary: "",
  });

  getEmployees();
} catch (error) {
  console.error("Error saving employee:", error);
}


};

// EDIT EMPLOYEE
const editEmployee = (employee) => {
setFormData({
name: employee.name,
department: employee.department,
salary: employee.salary,
});


setEditId(employee._id);

};

// DELETE EMPLOYEE
const deleteEmployee = async (_id) => {
try {
await fetch(`${API_URL}/${_id}`, {
method: "DELETE",
});


  getEmployees();
} catch (error) {
  console.error("Error deleting employee:", error);
}


};

// UNIQUE DEPARTMENTS
const departments = [
...new Set(employees.map((employee) => employee.department)),
];

// SEARCH + FILTER
const filteredEmployees = employees.filter((employee) => {
const matchesSearch = employee.name
.toLowerCase()
.includes(searchTerm.toLowerCase());


const matchesDepartment =
  departmentFilter === "" ||
  employee.department === departmentFilter;

return matchesSearch && matchesDepartment;


});
const totalEmployees = employees.length;

const filteredCount = filteredEmployees.length;

return ( <div className="container"> <h1>Employee Management System</h1>


  <form onSubmit={addEmployee} className="form">
    <input
      type="text"
      name="name"
      placeholder="Employee Name"
      value={formData.name}
      onChange={handleChange}
      required
    />

    <input
      type="text"
      name="department"
      placeholder="Department"
      value={formData.department}
      onChange={handleChange}
      required
    />

    <input
      type="number"
      name="salary"
      placeholder="Salary"
      value={formData.salary}
      onChange={handleChange}
      required
    />

    <button type="submit">
      {editId ? "Update Employee" : "Add Employee"}
    </button>
  </form>

  {/* Search and Filter */}

  <div
    style={{
      display: "flex",
      gap: "15px",
      marginBottom: "25px",
      flexWrap: "wrap",
    }}
  >
    <input
      type="text"
      placeholder="Search Employee..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{
        flex: 1,
        padding: "12px",
        borderRadius: "10px",
        border: "none",
      }}
    />

    <select
      value={departmentFilter}
      onChange={(e) => setDepartmentFilter(e.target.value)}
      style={{
        padding: "12px",
        borderRadius: "10px",
        border: "none",
        minWidth: "220px",
      }}
    >
      <option value="">All Departments</option>

      {departments.map((dept) => (
        <option key={dept} value={dept}>
          {dept}
        </option>
      ))}
    </select>
  </div>
  <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    padding: "15px 20px",
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    borderRadius: "12px",
    color: "white",
    fontWeight: "600",
  }}
>
  <span>Total Employees: {totalEmployees}</span>

  <span>Showing: {filteredCount}</span>
</div>

  <div className="employee-grid">
    {filteredEmployees.length === 0 ? (
      <p className="no-data">No employees found.</p>
    ) : (
      filteredEmployees.map((employee) => (
        <div key={employee.id} className="card">
          <h3>{employee.name}</h3>

          <p>
            <strong>Department:</strong> {employee.department}
          </p>

          <p>
            <strong>Salary:</strong> ₹{employee.salary}
          </p>

          <button
            className="edit-btn"
            onClick={() => editEmployee(employee)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteEmployee(employee._id)}
          >
            Delete
          </button>
        </div>
      ))
    )}
  </div>
</div>


);
}

export default App;
