export default function DepartmentEmployees({
  departmentName,
  employees,
  onClear,
}) {
  if (!departmentName) return null;

  return (
    <div className="card table-card">
      <div className="dept-detail-header">
        <div>
          <h3 className="card-title" style={{ marginBottom: "0.2rem" }}>
            {departmentName} — Employees
          </h3>
          <p className="app-subtitle">
            {employees.length} {employees.length === 1 ? "member" : "members"} in this department
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onClear}
        >
          Close
        </button>
      </div>

      <div className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Emp ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Designation</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id}>
                <td>
                  <span className="emp-id">{emp.employeeId}</span>
                </td>
                <td className="emp-name">{emp.name}</td>
                <td className="emp-email">{emp.email}</td>
                <td>{emp.designation}</td>
                <td>
                  <span
                    className={`badge ${
                      emp.status === "Active" ? "badge-active" : "badge-inactive"
                    }`}
                  >
                    {emp.status}
                  </span>
                </td>
              </tr>
            ))}
            {employees.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-state">
                  No employees assigned to {departmentName} yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}