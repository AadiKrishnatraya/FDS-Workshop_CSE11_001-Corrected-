export default function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <table border="1" cellPadding="8" cellSpacing="0" width="100%">
      <thead>
        <tr>
          <th>Emp ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Designation</th>
          <th>Salary</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp._id}>
            <td>{emp.employeeId}</td>
            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.department}</td>
            <td>{emp.designation}</td>
            <td>{emp.salary}</td>
            <td>{emp.status}</td>
            <td>
              <button onClick={() => onEdit(emp)}>Edit</button>{" "}
              <button onClick={() => onDelete(emp._id)}>Delete</button>
            </td>
          </tr>
        ))}
        {employees.length === 0 && (
          <tr>
            <td colSpan="8" align="center">
              No employees found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}