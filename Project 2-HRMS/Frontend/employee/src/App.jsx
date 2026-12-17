import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeFilters from "./components/EmployeeFilters";
import EmployeeTable from "./components/EmployeeTable";

const API = "http://localhost:3000/api/employees";

const emptyForm = {
  employeeId: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  salary: "",
  status: "Active",
};

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [allDepartments, setAllDepartments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchEmployees = async () => {
    try {
      setErrorMsg("");
      const res = await axios.get(API, {
        params: {
          search,
          department: departmentFilter,
          status: statusFilter,
        },
      });
      setEmployees(res.data);

      if (departmentFilter === "All" && statusFilter === "All" && !search.trim()) {
        const uniqueDepts = [
          ...new Set(res.data.map((emp) => emp.department).filter(Boolean)),
        ];
        setAllDepartments(uniqueDepts);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to fetch employees");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search, departmentFilter, statusFilter]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const payload = {
      ...form,
      salary: Number(form.salary),
    };

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, payload);
        setEditingId(null);
      } else {
        await axios.post(API, payload);
      }

      setForm(emptyForm);
      fetchEmployees();
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to save employee");
    }
  };

  const handleEdit = (emp) => {
    setErrorMsg("");
    setEditingId(emp._id);
    setForm({
      employeeId: emp.employeeId || "",
      name: emp.name || "",
      email: emp.email || "",
      phone: emp.phone || "",
      department: emp.department || "",
      designation: emp.designation || "",
      salary: emp.salary ?? "",
      status: emp.status || "Active",
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setErrorMsg("");
  };

  const handleDelete = async (id) => {
    setErrorMsg("");
    try {
      await axios.delete(`${API}/${id}`);
      if (editingId === id) {
        handleCancel();
      }
      fetchEmployees();
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to delete employee");
    }
  };

    return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h2>Employee Management</h2>
          <p className="app-subtitle">HRMS Module 2 — Directory & Records</p>
        </div>
        <span className="count-pill">
          {employees.length} {employees.length === 1 ? "Employee" : "Employees"}
        </span>
      </header>

      {errorMsg && <div className="error-banner">{errorMsg}</div>}

      <EmployeeForm
        form={form}
        editingId={editingId}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />

      <EmployeeFilters
        search={search}
        onSearchChange={setSearch}
        departmentFilter={departmentFilter}
        onDepartmentChange={setDepartmentFilter}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        departments={allDepartments}
      />

      <EmployeeTable
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
