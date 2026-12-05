export default function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No student records match your current search or filter.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="student-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Student</th>
            <th>Department</th>
            <th>Year</th>
            <th>CGPA</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <span className="mono-badge">{student.rollNumber}</span>
              </td>
              <td>
                <div className="student-name">{student.fullName}</div>
                <div className="student-sub">
                  {student.email} · {student.phone}
                </div>
              </td>
              <td>
                <span className="dept-badge">{student.department}</span>
              </td>
              <td>Year {student.year}</td>
              <td>
                <strong>{Number(student.cgpa).toFixed(2)}</strong>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    type="button"
                    className="btn btn-small btn-edit"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-small btn-delete"
                    onClick={() => onDelete(student.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
