export default function DepartmentManager({
  departments,
  employees,
  form,
  editingId,
  selectedDeptId,
  onChange,
  onSubmit,
  onEdit,
  onCancel,
  onSelectDepartment,
}) {
  return (
    <>
      <div className="card">
        <h3 className="card-title">
          {editingId ? "Update Department" : "Create Department"}
        </h3>
        <form onSubmit={onSubmit} className="employee-form">
          <input
            className="input"
            name="name"
            placeholder="Department Name (e.g. Engineering)"
            value={form.name}
            onChange={onChange}
            required
          />
          <input
            className="input"
            name="description"
            placeholder="Description (optional)"
            value={form.description}
            onChange={onChange}
          />
          <select
            className="select"
            name="manager"
            value={form.manager}
            onChange={onChange}
          >
            <option value="">Assign Manager (Optional)</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.name} ({emp.employeeId} — {emp.designation})
              </option>
            ))}
          </select>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId ? "Update Department" : "Add Department"}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card table-card">
        <div className="table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Description</th>
                <th>Department Manager</th>
                <th>Employees</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => {
                const isSelected = selectedDeptId === dept._id;
                return (
                  <tr
                    key={dept._id}
                    className={isSelected ? "row-selected" : ""}
                  >
                    <td className="emp-name">{dept.name}</td>
                    <td className="emp-email">{dept.description || "—"}</td>
                    <td>
                      {dept.manager ? (
                        <span>
                          <strong>{dept.manager.name}</strong>{" "}
                          <span className="emp-email">
                            ({dept.manager.designation})
                          </span>
                        </span>
                      ) : (
                        <span className="emp-email">Unassigned</span>
                      )}
                    </td>
                    <td>
                      <span className="count-pill">{dept.employeeCount ?? 0}</span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button
                          type="button"
                          className="btn btn-sm btn-edit"
                          onClick={() => onSelectDepartment(dept)}
                        >
                          {isSelected ? "Viewing" : "View Team"}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => onEdit(dept)}
                        >
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {departments.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No departments created yet. Add one above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}