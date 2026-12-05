import test from "node:test";
import assert from "node:assert/strict";
import { validateStudent } from "./validation.js";

const existing = [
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
];

test("accepts valid new student", () => {
  const errors = validateStudent(
    {
      fullName: "Divya Krishnan",
      rollNumber: "211423104099",
      email: "divya.k@example.edu",
      phone: "9876501234",
      department: "CSE",
      year: "3",
      cgpa: "9.2",
    },
    existing
  );
  assert.deepEqual(errors, {});
});

test("rejects duplicate rollNumber and email on create, allows same on edit", () => {
  const createErrors = validateStudent(
    {
      fullName: "Another Student",
      rollNumber: "211423104001",
      email: "aktharahamed08@gmail.com",
      phone: "9876501234",
      department: "CSE",
      year: "3",
      cgpa: "8.5",
    },
    existing
  );
  assert.ok(createErrors.rollNumber);
  assert.ok(createErrors.email);

  const editErrors = validateStudent(
    {
      fullName: "Akthar Ahamed SR",
      rollNumber: "211423104001",
      email: "aktharahamed08@gmail.com",
      phone: "9876543210",
      department: "CSE",
      year: "3",
      cgpa: "8.9",
    },
    existing,
    "stu-1"
  );
  assert.deepEqual(editErrors, {});
});

test("rejects invalid phone and out-of-range CGPA", () => {
  const errors = validateStudent(
    {
      fullName: "Al",
      rollNumber: "12",
      email: "bad-email",
      phone: "12345",
      department: "",
      year: "9",
      cgpa: "11.5",
    },
    existing
  );
  assert.ok(errors.fullName);
  assert.ok(errors.rollNumber);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.department);
  assert.ok(errors.year);
  assert.ok(errors.cgpa);
});
