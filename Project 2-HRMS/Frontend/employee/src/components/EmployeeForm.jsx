// export default function EmployeeForm({
//   form,
//   editingId,
//   onChange,
//   onSubmit,
//   onCancel,
// }) {
//   return (
//     <form
//       onSubmit={onSubmit}
//       style={{
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
//         gap: 10,
//         marginBottom: 20,
//       }}
//     >
//       <input
//         name="employeeId"
//         placeholder="Employee ID (e.g. EMP102)"
//         value={form.employeeId}
//         onChange={onChange}
//         required
//       />
//       <input
//         name="name"
//         placeholder="Full Name"
//         value={form.name}
//         onChange={onChange}
//         required
//       />
//       <input
//         name="email"
//         type="email"
//         placeholder="Email"
//         value={form.email}
//         onChange={onChange}
//         required
//       />
//       <input
//         name="phone"
//         placeholder="Phone"
//         value={form.phone}
//         onChange={onChange}
//       />
//       <input
//         name="department"
//         placeholder="Department (e.g. IT)"
//         value={form.department}
//         onChange={onChange}
//         required
//       />
//       <input
//         name="designation"
//         placeholder="Designation"
//         value={form.designation}
//         onChange={handleChangeSafe(onChange)}
//         required
//       />
//       <input
//         name="salary"
//         type="number"
//         placeholder="Salary"
//         min="0"
//         value={form.salary}
//         onChange={onChange}
//         required
//       />
//       <select name="status" value={form.status} onChange={onChange}>
//         <option value="Active">Active</option>
//         <option value="Inactive">Inactive</option>
//       </select>

//       <div style={{ gridColumn: "1 / -1", display: "flex", gap: 8 }}>
//         <button type="submit">{editingId ? "Update Employee" : "Add Employee"}</button>
//         {editingId && (
//           <button type="button" onClick={onCancel}>
//             Cancel
//           </button>
//         )}
//       </div>
//     </form>
//   );
// }

// function handleChangeSafe(onChange) {
//   return (e) => onChange(e);
// }

export default function EmployeeForm({
  form,
  editingId,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <div className="card">
      <h3 className="card-title">
        {editingId ? "Edit Employee" : "Add New Employee"}
      </h3>
      <form onSubmit={onSubmit} className="employee-form">
        <input
          className="input"
          name="employeeId"
          placeholder="Employee ID (e.g. EMP102)"
          value={form.employeeId}
          onChange={onChange}
          required
        />
        <input
          className="input"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={onChange}
          required
        />
        <input
          className="input"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          required
        />
        <input
          className="input"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={onChange}
        />
        <input
          className="input"
          name="department"
          placeholder="Department (e.g. IT)"
          value={form.department}
          onChange={onChange}
          required
        />
        <input
          className="input"
          name="designation"
          placeholder="Designation"
          value={form.designation}
          onChange={onChange}
          required
        />
        <input
          className="input"
          name="salary"
          type="number"
          placeholder="Salary"
          min="0"
          value={form.salary}
          onChange={onChange}
          required
        />
        <select
          className="select"
          name="status"
          value={form.status}
          onChange={onChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? "Update Employee" : "Add Employee"}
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
  );
}