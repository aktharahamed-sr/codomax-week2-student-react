export function validateStudent(values, existingStudents, editingId = null) {
  const errors = {};

  const fullName = (values.fullName || "").trim();
  const rollNumber = (values.rollNumber || "").trim();
  const email = (values.email || "").trim();
  const phone = (values.phone || "").trim();
  const department = (values.department || "").trim();
  const year = String(values.year || "").trim();
  const cgpaNum = Number(values.cgpa);

  if (fullName.length < 3) {
    errors.fullName = "Full name must be at least 3 characters.";
  }

  if (!/^[A-Za-z0-9-]{3,20}$/.test(rollNumber)) {
    errors.rollNumber = "Roll number must be 3–20 alphanumeric characters.";
  } else {
    const duplicate = existingStudents.find(
      (s) => s.rollNumber.toLowerCase() === rollNumber.toLowerCase() && s.id !== editingId
    );
    if (duplicate) {
      errors.rollNumber = "This roll number is already registered.";
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  } else {
    const duplicateEmail = existingStudents.find(
      (s) => s.email.toLowerCase() === email.toLowerCase() && s.id !== editingId
    );
    if (duplicateEmail) {
      errors.email = "This email is already registered.";
    }
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!department) {
    errors.department = "Select a department.";
  }

  if (!["1", "2", "3", "4"].includes(year)) {
    errors.year = "Select a valid academic year (1–4).";
  }

  if (values.cgpa === "" || Number.isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
    errors.cgpa = "CGPA must be between 0.0 and 10.0.";
  }

  return errors;
}
