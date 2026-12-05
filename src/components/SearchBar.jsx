export default function SearchBar({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  totalCount,
  filteredCount,
}) {
  return (
    <div className="search-toolbar">
      <div className="search-input-wrap">
        <input
          type="search"
          aria-label="Search students"
          placeholder="Search by name, roll number, email, or department..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <select
        aria-label="Filter by department"
        value={departmentFilter}
        onChange={(e) => onDepartmentChange(e.target.value)}
      >
        <option value="ALL">All Departments</option>
        <option value="CSE">CSE</option>
        <option value="IT">IT</option>
        <option value="ECE">ECE</option>
        <option value="EEE">EEE</option>
        <option value="MECH">MECH</option>
        <option value="AI & DS">AI &amp; DS</option>
      </select>

      <span className="result-count">
        Showing {filteredCount} of {totalCount}
      </span>
    </div>
  );
}
