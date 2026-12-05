import { useEffect, useState } from "react";
import { validateStudent } from "../utils/validation.js";

const INITIAL_FORM = {
  fullName: "",
  rollNumber: "",
  email: "",
  phone: "",
  department: "CSE",
  year: "3",
  cgpa: "",
};

const DEPARTMENTS = ["CSE", "IT", "ECE", "EEE", "MECH", "AI & DS"];

export default function StudentForm({
  onSave,
  editingStudent,
  onCancelEdit,
  existingStudents,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        fullName: editingStudent.fullName,
        rollNumber: editingStudent.rollNumber,
        email: editingStudent.email,
        phone: editingStudent.phone,
        department: editingStudent.department,
        year: String(editingStudent.year),
        cgpa: String(editingStudent.cgpa),
      });
      setErrors({});
    } else {
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  }, [editingStudent]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateStudent(
      formData,
      existingStudents,
      editingStudent ? editingStudent.id : null
    );
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      fullName: formData.fullName.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      department: formData.department,
      year: Number(formData.year),
      cgpa: Number(Number(formData.cgpa).toFixed(2)),
    });

    if (!editingStudent) {
      setFormData(INITIAL_FORM);
    }
    setErrors({});
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>{editingStudent ? "Edit Student Record" : "Register New Student"}</h2>
        {editingStudent && (
          <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
            Cancel Edit
          </button>
        )}
      </div>

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Akthar Ahamed SR"
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>

        <div className="field">
          <label htmlFor="rollNumber">Roll / Register Number *</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            value={formData.rollNumber}
            onChange={handleChange}
            placeholder="e.g. 211423104001"
          />
          {errors.rollNumber && <span className="error-text">{errors.rollNumber}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@college.edu"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="phone">Mobile Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit number"
          />
          {errors.phone && <span className="error-text">{errors.phone}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && <span className="error-text">{errors.department}</span>}
          </div>

          <div className="field">
            <label htmlFor="year">Year *</label>
            <select id="year" name="year" value={formData.year} onChange={handleChange}>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
            {errors.year && <span className="error-text">{errors.year}</span>}
          </div>

          <div className="field">
            <label htmlFor="cgpa">CGPA *</label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={formData.cgpa}
              onChange={handleChange}
              placeholder="8.75"
            />
            {errors.cgpa && <span className="error-text">{errors.cgpa}</span>}
          </div>
        </div>

        <button type="submit" className="btn btn-primary full-width">
          {editingStudent ? "Update Student" : "Register Student"}
        </button>
      </form>
    </section>
  );
}
