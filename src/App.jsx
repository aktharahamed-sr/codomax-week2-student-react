import { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import StatsSummary from "./components/StatsSummary.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

const STORAGE_KEY = "codomax_week2_students_v1";

const DEFAULT_STUDENTS = [
  {
    id: "stu-1",
    fullName: "Akthar Ahamed SR",
    rollNumber: "211423104001",
    email: "aktharahamed08@gmail.com",
    phone: "9876543210",
    department: "CSE",
    year: 3,
    cgpa: 8.85,
  },
  {
    id: "stu-2",
    fullName: "Priya Dharshini R",
    rollNumber: "211423205014",
    email: "priya.r@example.edu",
    phone: "9840123456",
    department: "IT",
    year: 3,
    cgpa: 9.1,
  },
  {
    id: "stu-3",
    fullName: "Karthik Subramanian",
    rollNumber: "211423106022",
    email: "karthik.s@example.edu",
    phone: "9790112233",
    department: "ECE",
    year: 2,
    cgpa: 8.4,
  },
];

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_STUDENTS;
    } catch {
      return DEFAULT_STUDENTS;
    }
  });

  const [editingStudent, setEditingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [banner, setBanner] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return students.filter((student) => {
      const matchesDept =
        departmentFilter === "ALL" || student.department === departmentFilter;
      const matchesQuery =
        !query ||
        student.fullName.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query);
      return matchesDept && matchesQuery;
    });
  }, [students, searchQuery, departmentFilter]);

  const handleSaveStudent = (payload) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((item) =>
          item.id === editingStudent.id ? { ...item, ...payload } : item
        )
      );
      setBanner(`Updated record for ${payload.fullName}.`);
      setEditingStudent(null);
    } else {
      const newStudent = {
        id: `stu-${Date.now()}`,
        ...payload,
      };
      setStudents((prev) => [newStudent, ...prev]);
      setBanner(`Registered ${payload.fullName} successfully.`);
    }
  };

  const handleDeleteStudent = (id) => {
    const target = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingStudent && editingStudent.id === id) {
      setEditingStudent(null);
    }
    if (target) {
      setBanner(`Deleted record for ${target.fullName}.`);
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="container">
          <span className="eyebrow">Codomax Internship · Week 2 React Project</span>
          <h1>Student Registration &amp; Management App</h1>
          <p>
            Manage student registrations with form validation, live search, department
            filtering, inline editing, and deletion.
          </p>
        </div>
      </header>

      <main className="container main-content">
        <StatsSummary students={students} />

        {banner && (
          <div className="status-banner" role="status">
            <span>{banner}</span>
            <button type="button" onClick={() => setBanner("")} aria-label="Dismiss message">
              ×
            </button>
          </div>
        )}

        <div className="workspace-grid">
          <StudentForm
            onSave={handleSaveStudent}
            editingStudent={editingStudent}
            onCancelEdit={() => setEditingStudent(null)}
            existingStudents={students}
          />

          <section className="panel">
            <div className="panel-header">
              <h2>Student Directory</h2>
            </div>
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              departmentFilter={departmentFilter}
              onDepartmentChange={setDepartmentFilter}
              totalCount={students.length}
              filteredCount={filteredStudents.length}
            />
            <StudentList
              students={filteredStudents}
              onEdit={setEditingStudent}
              onDelete={handleDeleteStudent}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
