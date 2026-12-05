export default function StatsSummary({ students }) {
  const total = students.length;
  const departments = new Set(students.map((s) => s.department)).size;
  const avgCgpa =
    total > 0
      ? (students.reduce((sum, s) => sum + Number(s.cgpa), 0) / total).toFixed(2)
      : "0.00";

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Registered Students</span>
        <strong className="stat-value">{total}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Departments Represented</span>
        <strong className="stat-value">{departments}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Average CGPA</span>
        <strong className="stat-value">{avgCgpa}</strong>
      </div>
    </div>
  );
}
