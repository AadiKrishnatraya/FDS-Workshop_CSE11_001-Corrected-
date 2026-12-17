// export default function EmployeeFilters({
//   search,
//   onSearchChange,
//   departmentFilter,
//   onDepartmentChange,
//   statusFilter,
//   onStatusChange,
//   departments,
// }) {
//   return (
//     <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
//       <input
//         placeholder="Search by ID, name, email, or designation..."
//         value={search}
//         onChange={(e) => onSearchChange(e.target.value)}
//         style={{ flex: 1, minWidth: 220, padding: 8 }}
//       />

//       <select
//         value={departmentFilter}
//         onChange={(e) => onDepartmentChange(e.target.value)}
//         style={{ padding: 8 }}
//       >
//         <option value="All">All Departments</option>
//         {departments.map((dept) => (
//           <option key={dept} value={dept}>
//             {dept}
//           </option>
//         ))}
//       </select>

//       <select
//         value={statusFilter}
//         onChange={(e) => onStatusChange(e.target.value)}
//         style={{ padding: 8 }}
//       >
//         <option value="All">All Statuses</option>
//         <option value="Active">Active</option>
//         <option value="Inactive">Inactive</option>
//       </select>
//     </div>
//   );
// }

export default function EmployeeFilters({
  search,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  statusFilter,
  onStatusChange,
  departments,
}) {
  return (
    <div className="card">
      <div className="filters-bar">
        <input
          className="input filters-search"
          placeholder="Search by ID, name, email, or designation..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <select
          className="select filters-select"
          value={departmentFilter}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="All">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          className="select filters-select"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
    </div>
  );
}