import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeFilters from "./components/EmployeeFilters";
import EmployeeTable from "./components/EmployeeTable";
import DepartmentManager from "./components/DepartmentManager";
import DepartmentEmployees from "./components/DepartmentEmployees";

const BASE_API = "http://localhost:3000/api";
const EMP_API = `${BASE_API}/employees`;
const DEPT_API = `${BASE_API}/departments`;

const emptyEmployeeForm = {
  employeeId: "",
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  salary: "",
  status: "Active",
};

const emptyDeptForm = {
  name: "",
  description: "",
  manager: "",
};

export default function App() {
  const [activeTab, setActiveTab] = useState("employees"); // "employees" | "departments"
  const [errorMsg, setErrorMsg] = useState("");

  // Employee state
  const [employees, setEmployees] = useState([]);
  const [allEmployees, setAllEmployees] = useState([]);
  const [empForm, setEmpForm] = useState(emptyEmployeeForm);
  const [editingEmpId, setEditingEmpId] = useState(null);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Department state
  const [departments, setDepartments] = useState([]);
  const [deptForm, setDeptForm] = useState(emptyDeptForm);
  const [editingDeptId, setEditingDeptId] = useState(null);
  const [selectedDeptId, setSelectedDeptId] = useState(null);
  const [selectedDeptName, setSelectedDeptName] = useState("");
  const [deptEmployees, setDeptEmployees] = useState([]);

  const fetchEmployees = async () => {
    try {
      setErrorMsg("");
      const res = await axios.get(EMP_API, {
        params: {
          search,
          department: departmentFilter,
          status: statusFilter,
        },
      });
      setEmployees(res.data);

      if (departmentFilter === "All" && statusFilter === "All" && !search.trim()) {
        setAllEmployees(res.data);
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to fetch employees");
    }
  };

  const fetchDepartments = async () => {
    try {
      setErrorMsg("");
      const res = await axios.get(DEPT_API);
      setDepartments(res.data);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to fetch departments");
    }
  };

  const fetchDepartmentEmployees = async (dept) => {
    try {
      setErrorMsg("");
      setSelectedDeptId(dept._id);
      setSelectedDeptName(dept.name);
      const res = await axios.get(`${DEPT_API}/${dept._id}/employees`);
      setDeptEmployees(res.data.employees || []);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to load department employees");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search, departmentFilter, statusFilter]);

  useEffect(() => {
    fetchDepartments();
  }, []);

  // Merge department names from both Department collection and existing Employees
  const departmentOptions = [
    ...new Set([
      ...departments.map((d) => d.name),
      ...allEmployees.map((e) => e.department),
    ].filter(Boolean)),
  ].sort();

  // Employee handlers
  const handleEmpChange = (e) => {
    setEmpForm({ ...empForm, [e.target.name]: e.target.value });
  };

  const handleEmpSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const payload = {
      ...empForm,
      salary: Number(empForm.salary),
    };

    try {
      if (editingEmpId) {
        await axios.put(`${EMP_API}/${editingEmpId}`, payload);
        setEditingEmpId(null);
      } else {
        await axios.post(EMP_API, payload);
      }
      setEmpForm(emptyEmployeeForm);
      fetchEmployees();
      fetchDepartments();
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to save employee");
    }
  };

  const handleEmpEdit = (emp) => {
    setErrorMsg("");
    setEditingEmpId(emp._id);
    setEmpForm({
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

  const handleEmpCancel = () => {
    setEditingEmpId(null);
    setEmpForm(emptyEmployeeForm);
    setErrorMsg("");
  };

  const handleEmpDelete = async (id) => {
    setErrorMsg("");
    try {
      await axios.delete(`${EMP_API}/${id}`);
      if (editingEmpId === id) {
        handleEmpCancel();
      }
      fetchEmployees();
      fetchDepartments();
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to delete employee");
    }
  };

  // Department handlers
  const handleDeptChange = (e) => {
    setDeptForm({ ...deptForm, [e.target.name]: e.target.value });
  };

  const handleDeptSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      if (editingDeptId) {
        const res = await axios.put(`${DEPT_API}/${editingDeptId}`, deptForm);
        setEditingDeptId(null);
        if (selectedDeptId === editingDeptId) {
          fetchDepartmentEmployees(res.data);
        }
      } else {
        await axios.post(DEPT_API, deptForm);
      }
      setDeptForm(emptyDeptForm);
      fetchDepartments();
    } catch (err) {
      setErrorMsg(err.response?.data?.error || "Failed to save department");
    }
  };

  const handleDeptEdit = (dept) => {
    setErrorMsg("");
    setEditingDeptId(dept._id);
    setDeptForm({
      name: dept.name || "",
      description: dept.description || "",
      manager: dept.manager?._id || "",
    });
  };

  const handleDeptCancel = () => {
    setEditingDeptId(null);
    setDeptForm(emptyDeptForm);
    setErrorMsg("");
  };

  const handleClearDeptSelection = () => {
    setSelectedDeptId(null);
    setSelectedDeptName("");
    setDeptEmployees([]);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h2>HRMS Workspace</h2>
          <p className="app-subtitle">
            {activeTab === "employees"
              ? "Module 2 — Employee Directory & Records"
              : "Module 3 — Department Management & Teams"}
          </p>
        </div>

        <div className="header-right">
          <div className="nav-tabs">
            <button
              type="button"
              className={`nav-tab ${activeTab === "employees" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("employees");
                setErrorMsg("");
              }}
            >
              Employees
            </button>
            <button
              type="button"
              className={`nav-tab ${activeTab === "departments" ? "active" : ""}`}
              onClick={() => {
                setActiveTab("departments");
                setErrorMsg("");
                fetchDepartments();
              }}
            >
              Departments
            </button>
          </div>

          <span className="count-pill">
            {activeTab === "employees"
              ? `${employees.length} ${employees.length === 1 ? "Employee" : "Employees"}`
              : `${departments.length} ${departments.length === 1 ? "Department" : "Departments"}`}
          </span>
        </div>
      </header>

      {errorMsg && <div className="error-banner">{errorMsg}</div>}

      {activeTab === "employees" ? (
        <>
          <EmployeeForm
            form={empForm}
            editingId={editingEmpId}
            onChange={handleEmpChange}
            onSubmit={handleEmpSubmit}
            onCancel={handleEmpCancel}
          />

          <EmployeeFilters
            search={search}
            onSearchChange={setSearch}
            departmentFilter={departmentFilter}
            onDepartmentChange={setDepartmentFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            departments={departmentOptions}
          />

          <EmployeeTable
            employees={employees}
            onEdit={handleEmpEdit}
            onDelete={handleEmpDelete}
          />
        </>
      ) : (
        <>
          <DepartmentManager
            departments={departments}
            employees={allEmployees}
            form={deptForm}
            editingId={editingDeptId}
            selectedDeptId={selectedDeptId}
            onChange={handleDeptChange}
            onSubmit={handleDeptSubmit}
            onEdit={handleDeptEdit}
            onCancel={handleDeptCancel}
            onSelectDepartment={fetchDepartmentEmployees}
          />

          <DepartmentEmployees
            departmentName={selectedDeptName}
            employees={deptEmployees}
            onClear={handleClearDeptSelection}
          />
        </>
      )}
    </div>
  );
}