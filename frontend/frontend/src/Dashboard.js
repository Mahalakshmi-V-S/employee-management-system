import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function Dashboard({ user, setUser }) {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [view, setView] = useState("employees");
  const [menuOpen, setMenuOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    salary: ""
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
  fetchEmployees();
  fetchDepartments();
  fetchUsers(); 
}, []);


  const fetchEmployees = () => {
  axios.get("http://localhost:5000/employees")
    .then(res => {
      setEmployees(res.data);   // IMPORTANT
    });
};

  const fetchDepartments = () => {
  axios
    .get("http://localhost:5000/departments")
    .then(res => setDepartments(res.data));
};

const fetchUsers = () => {
  axios
    .get("http://localhost:5000/users")
    .then(res => {
      console.log("USERS:", res.data); // 🔥 DEBUG LINE
      setUsers(res.data);
    })
    .catch(err => console.log(err));
};


  const addEmployee = () => {
  axios.post("http://localhost:5000/employees", {
    ...form,
    userRole: user.role   // ✅ ADD THIS
  })
  .then(() => {
    fetchEmployees();
    setForm({ name:"", email:"", role:"", salary:"" });
  });
};

const updateEmployee = () => {
  axios.put(`http://localhost:5000/employees/${editId}`, {
    ...form,
    userRole: user.role
  })
  .then(() => {
    fetchEmployees();
    setForm({ name:"", email:"", role:"", salary:"" });
    setEditId(null);
  })
  .catch(err => {
    console.log(err);
    alert("Update failed");
  });
};


  const deleteEmployee = (id) => {
  axios.delete(`http://localhost:5000/employees/${id}`, {
    data: { userRole: user.role }   // ✅ ADD THIS
  })
  .then(fetchEmployees);
};


  const editEmployee = (emp) => {
    setForm({
      name: emp.name,
      email: emp.email,
      role: emp.role,
      salary: emp.salary
    });
    setEditId(emp.id);
  };


  return (
    <div className={`layout ${menuOpen ? "menu-open" : ""}`}>

      <div
  className={`hamburger ${menuOpen ? "active" : ""}`}
  onClick={() => setMenuOpen(!menuOpen)}
>
  <span></span>
  <span></span>
  <span></span>
</div>
      {/* LEFT SIDEBAR */}
      <div className={`sidebar ${menuOpen ? "open" : "closed"}`}>
  <h2 className="logo">Master Data</h2>

  <button
    className={`menu ${view === "employees" ? "active" : ""}`}
    onClick={() => setView("employees")}
  >
    Employees
  </button>

  <button
    className={`menu ${view === "departments" ? "active" : ""}`}
    onClick={() => setView("departments")}
  >
    Departments
  </button>

  <button
  className={`menu ${view === "users" ? "active" : ""}`}
  onClick={() => setView("users")}
>
  Users
</button>


</div>


      {/* RIGHT CONTENT */}
      <div className="content">
        

  <div className="top-bar">
  <button
    className="logout-btn"
    onClick={() => setUser(null)}
  >
    Logout
  </button>
</div>


      {/* FORM – ONLY FOR EMPLOYEES */}
{view === "employees" && user.role === "admin" && (
  <div className="form-box">
    <input
      placeholder="Name"
      value={form.name}
      onChange={e => setForm({ ...form, name: e.target.value })}
    />

    <input
      placeholder="Email"
      value={form.email}
      onChange={e => setForm({ ...form, email: e.target.value })}
    />

    <input
      placeholder="Role"
      value={form.role}
      onChange={e => setForm({ ...form, role: e.target.value })}
    />

    <input
  type="number"
  placeholder="Salary"
  value={form.salary}
  onChange={e =>
    setForm({ ...form, salary: Number(e.target.value) })
  }
/>


    <button onClick={editId ? updateEmployee : addEmployee}>
      {editId ? "Update Employee" : "Add Employee"}
    </button>
  </div>
)}

        {/* EMPLOYEES TABLE */}
        {view === "employees" && (
          <>
            <h2 className="table-title">Employees</h2>

            <table className="styled-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Salary</th>
                  {user.role === "admin" && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {employees.map(e => (
                  <tr key={e.id}>
                    <td>{e.name}</td>
                    <td>{e.email}</td>
                    <td>{e.role}</td>
                    <td>{e.salary}</td>
                    {user.role === "admin" && (
  <td>
    <button
      className="edit-btn"
      onClick={() => editEmployee(e)}
    >
      Edit
    </button>

    <button
      className="delete-btn"
      onClick={() => deleteEmployee(e.id)}
    >
      Delete
    </button>
  </td>
)}



                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* DEPARTMENTS TABLE */}
        {view === "departments" && (
          <>
            <h2 className="table-title">Departments</h2>

            <table className="styled-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Manager</th>
                  <th>Location</th>
                  <th>Extension</th>
                </tr>
              </thead>
              <tbody>
                {departments.map(d => (
                  <tr key={d.id}>
                    <td>{d.department_name}</td>
                    <td>{d.manager_name}</td>
                    <td>{d.location}</td>
                    <td>{d.extension}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

         {/* USERS TABLE */}
{view === "users" && (
  <>
    <h2 className="table-title">Users</h2>

    <table className="styled-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan="3" style={{ textAlign: "center" }}>
              No users found
            </td>
          </tr>
        ) : (
          users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </>
)}

      </div>
    </div>
  );



}
export default Dashboard;

